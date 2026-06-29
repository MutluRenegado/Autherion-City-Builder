/**
 * Copyright (c) 2026 Yoga Products Top Limited.
 * All Rights Reserved.
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Grid, TileData, BuildingType, CityStats, AIGoal, NewsItem, WeatherType, HistoryRecord } from './types';
import { GRID_SIZE, BUILDINGS, TICK_RATE_MS, INITIAL_MONEY, WEATHERS } from './constants';
import IsoMap from './components/IsoMap';
import UIOverlay from './components/UIOverlay';
import StartScreen from './components/StartScreen';
import { CityAnalytics } from './components/CityAnalytics';
import { generateCityGoal, generateNewsEvent } from './services/geminiService';
import { soundManager } from './services/soundManager';

// Engine Core Import
import { engine } from './engine/EngineCore';

// Premium game monetization and cloud services
import { analyticsService } from './services/analytics';
import { adService } from './services/ads';
import { economyService } from './services/economy';
import { billingService } from './services/billing';
import { firebaseService } from './services/firebase';
import { cloudService } from './services/cloud';
import { storageService } from './services/storage';
import { notificationService } from './services/notifications';
import { configService } from './services/config';

import { DevDashboard } from './components/DevDashboard';
import { GameStore } from './components/GameStore';

import { PresenceBar } from './components/multiplayer/PresenceBar';
import { WorkspaceModal } from './components/multiplayer/WorkspaceModal';
import { CityChatDrawer } from './components/multiplayer/CityChatDrawer';
import { TradeMarketModal } from './components/trade/TradeMarketModal';
import { WorkspaceVotingModal } from './components/voting/WorkspaceVotingModal';
import { AIAdvisorsModal } from './components/ai/AIAdvisorsModal';
import { RegionalMapView } from './components/region/RegionalMapView';
import { SettingsModal } from './components/SettingsModal';

// Make economyService accessible globally for SaveManager
if (typeof window !== 'undefined') {
  (window as any).economyService = economyService;
}

// Initialize grid with beautiful central starting town layout (roads, houses, shops, factories, parks)
const createInitialGrid = (): Grid => {
  const grid: Grid = [];
  const center = Math.floor(GRID_SIZE / 2);

  for (let y = 0; y < GRID_SIZE; y++) {
    const row: TileData[] = [];
    const chunkY = Math.floor(y / 10);
    for (let x = 0; x < GRID_SIZE; x++) {
      const chunkX = Math.floor(x / 10);
      row.push({ 
        x, 
        y, 
        buildingType: BuildingType.None,
        objectId: `obj_${x}_${y}`,
        chunkId: `chunk_${chunkX}_${chunkY}`,
        ownerId: 'player_local',
        timestamp: Date.now(),
        version: 1,
        upgradeLevel: 1,
        constructionProgress: 100
      });
    }
    grid.push(row);
  }

  // Pre-place starter roads forming a central hub around center
  for (let x = center - 2; x <= center + 2; x++) {
    grid[center][x].buildingType = BuildingType.Road;
  }
  for (let y = center - 2; y <= center + 2; y++) {
    grid[y][center].buildingType = BuildingType.Road;
  }

  // Starter buildings around the central intersection
  grid[center - 1][center - 1].buildingType = BuildingType.Residential;
  grid[center - 1][center + 1].buildingType = BuildingType.Residential;
  grid[center + 1][center - 1].buildingType = BuildingType.Residential;
  grid[center + 1][center + 1].buildingType = BuildingType.Commercial;
  grid[center + 2][center + 1].buildingType = BuildingType.Industrial;
  grid[center - 2][center - 1].buildingType = BuildingType.Park;

  return grid;
};

function App() {
  // --- Game State ---
  const [gameStarted, setGameStarted] = useState(false);
  const [aiEnabled, setAiEnabled] = useState(true);

  const [grid, setGrid] = useState<Grid>(createInitialGrid);
  const [stats, setStats] = useState<CityStats>({ money: economyService.getState().coins, population: 20, day: 1, weather: WeatherType.Sunny });
  const [selectedTool, setSelectedTool] = useState<BuildingType>(BuildingType.Road);
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [showAnalytics, setShowAnalytics] = useState(false);

  // Premium UI states
  const [showStore, setShowStore] = useState(false);
  const [showDev, setShowDev] = useState(false);
  const [showWorkspace, setShowWorkspace] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showTrade, setShowTrade] = useState(false);
  const [showVoting, setShowVoting] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [showRegion, setShowRegion] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [stateNonce, setStateNonce] = useState(0);

  const triggerStateNonce = useCallback(() => {
    setStateNonce(prev => prev + 1);
    setStats(prev => ({
      ...prev,
      money: economyService.getState().coins
    }));
  }, []);
  
  // --- Save State ---
  const [hasSave, setHasSave] = useState(false);
  const lastSavedDayRef = useRef<number>(0);

  // --- AI State ---
  const [currentGoal, setCurrentGoal] = useState<AIGoal | null>(null);
  const [isGeneratingGoal, setIsGeneratingGoal] = useState(false);
  const [newsFeed, setNewsFeed] = useState<NewsItem[]>([]);
  
  // Refs for accessing state inside intervals without dependencies
  const gridRef = useRef(grid);
  const statsRef = useRef(stats);
  const goalRef = useRef(currentGoal);
  const aiEnabledRef = useRef(aiEnabled);
  const historyRef = useRef(history);

  // Check if save exists on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("skymetropolis_save");
      if (saved) {
        setHasSave(true);
      }
    } catch (e) {
      console.error("Failed to check localStorage:", e);
    }
  }, []);

  // Sync refs
  useEffect(() => { gridRef.current = grid; }, [grid]);
  useEffect(() => { statsRef.current = stats; }, [stats]);
  useEffect(() => { goalRef.current = currentGoal; }, [currentGoal]);
  useEffect(() => { aiEnabledRef.current = aiEnabled; }, [aiEnabled]);
  useEffect(() => { historyRef.current = history; }, [history]);

  // Goal completion sound trigger
  useEffect(() => {
    if (currentGoal?.completed) {
      soundManager.playGoalComplete();
    }
  }, [currentGoal?.completed]);

  // --- AI Logic Wrappers ---

  const addNewsItem = useCallback((item: NewsItem) => {
    setNewsFeed(prev => [...prev.slice(-12), item]); // Keep last few
  }, []);

  const fetchNewGoal = useCallback(async () => {
    if (isGeneratingGoal || !aiEnabledRef.current) return;
    setIsGeneratingGoal(true);
    // Short delay for visual effect
    await new Promise(r => setTimeout(r, 500));
    
    const newGoal = await generateCityGoal(statsRef.current, gridRef.current);
    if (newGoal) {
      setCurrentGoal(newGoal);
    } else {
      // Retry soon if failed, but only if AI still enabled
      if(aiEnabledRef.current) setTimeout(fetchNewGoal, 5000);
    }
    setIsGeneratingGoal(false);
  }, [isGeneratingGoal]); 

  const fetchNews = useCallback(async () => {
    // chance to fetch news per tick
    if (!aiEnabledRef.current || Math.random() > 0.15) return; 
    const news = await generateNewsEvent(statsRef.current, null);
    if (news) addNewsItem(news);
  }, [addNewsItem]);


  // --- Initial Setup ---
  useEffect(() => {
    if (!gameStarted) return;

    addNewsItem({ id: Date.now().toString(), text: "Welcome to SkyMetropolis. Terrain generation complete.", type: 'positive' });
    
    if (aiEnabled) {
      // @google/genai-api-key-fix: The API key's availability is a hard requirement and should not be checked in the UI.
      fetchNewGoal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameStarted]);


  // --- Game Loop ---
  useEffect(() => {
    if (!gameStarted) return;

    const intervalId = setInterval(() => {
      const currentStats = statsRef.current;
      const nextDay = currentStats.day + 1;
      let nextWeather = currentStats.weather;

      if (nextDay > 1 && (nextDay - 1) % 30 === 0) {
        const choices = Object.values(WeatherType).filter(w => w !== currentStats.weather);
        nextWeather = choices[Math.floor(Math.random() * choices.length)];
        
        const weatherConfig = WEATHERS[nextWeather];
        addNewsItem({
          id: Date.now().toString() + Math.random(),
          text: `WEATHER BULLETIN: ${weatherConfig.icon} It is now ${weatherConfig.name}! ${weatherConfig.description}`,
          type: nextWeather === WeatherType.Sunny ? 'positive' : nextWeather === WeatherType.Stormy ? 'negative' : 'neutral'
        });
      }

      // 1. Calculate income/pop gen reflecting the current weather modifiers
      let dailyIncome = 0;
      let dailyPopGrowth = 0;
      let buildingCounts: Record<string, number> = {};

      const weatherConfig = WEATHERS[nextWeather];

      gridRef.current.flat().forEach(tile => {
        if (tile.buildingType !== BuildingType.None) {
          const config = BUILDINGS[tile.buildingType];
          
          // Apply weather building modifier
          const buildingMod = weatherConfig.buildingModifiers[tile.buildingType] ?? 1.0;
          
          // Apply general multiplier if Commercial/Industrial
          const isBusiness = tile.buildingType === BuildingType.Commercial || tile.buildingType === BuildingType.Industrial;
          let income = Math.round(config.incomeGen * buildingMod * (isBusiness ? weatherConfig.incomeMultiplier : 1.0));
          
          // Integrate Economy Service Income Multiplier (Booster/Seasonal)
          income = Math.round(income * economyService.getIncomeMultiplier());

          // Pop gen modifier (e.g. Parks grow faster in Rain)
          const popGen = Math.round(config.popGen * (tile.buildingType === BuildingType.Park ? buildingMod : 1.0));

          dailyIncome += income;
          dailyPopGrowth += popGen;
          buildingCounts[tile.buildingType] = (buildingCounts[tile.buildingType] || 0) + 1;
        }
      });

      // Cap population growth by residential count just for some logic
      const resCount = buildingCounts[BuildingType.Residential] || 0;
      const maxPop = resCount * 50; // 50 people per house max

      // 2. Update Stats
      let finalPop = 0;
      let finalMoney = 0;
      setStats(prev => {
        let newPop = prev.population + dailyPopGrowth;
        if (newPop > maxPop) newPop = maxPop; // limit
        if (resCount === 0 && prev.population > 0) newPop = Math.max(0, prev.population - 5); // people leave if no homes

        const popDiff = newPop - prev.population;
        if (popDiff > 0) {
          analyticsService.trackEvent('population_growth', { amount: popDiff, current_population: newPop });
        }

        // Feed daily tax revenues directly to our central Economy service
        if (dailyIncome > 0) {
          economyService.addCoins(dailyIncome, 'daily_taxes');
        }

        const newStats = {
          money: economyService.getState().coins,
          population: newPop,
          day: nextDay,
          weather: nextWeather,
        };
        
        finalPop = newStats.population;
        finalMoney = newStats.money;
        
        // 3. Check Goal Completion
        const goal = goalRef.current;
        if (aiEnabledRef.current && goal && !goal.completed) {
          let isMet = false;
          if (goal.targetType === 'money' && newStats.money >= goal.targetValue) isMet = true;
          if (goal.targetType === 'population' && newStats.population >= goal.targetValue) isMet = true;
          if (goal.targetType === 'building_count' && goal.buildingType) {
            if ((buildingCounts[goal.buildingType] || 0) >= goal.targetValue) isMet = true;
          }

          if (isMet) {
            setCurrentGoal({ ...goal, completed: true });
          }
        }

        return newStats;
      });

      // Update history tracking for chart
      setHistory(prev => {
        const newRecord: HistoryRecord = {
          day: nextDay,
          money: finalMoney,
          population: finalPop
        };
        return [...prev.slice(-29), newRecord];
      });

      // 4. Trigger news
      fetchNews();

    }, TICK_RATE_MS);

    return () => clearInterval(intervalId);
  }, [fetchNews, gameStarted, addNewsItem]);


  // --- Interaction Logic ---

  const handleTileClick = useCallback((x: number, y: number) => {
    if (!gameStarted) return; // Prevent clicking through start screen

    const currentGrid = gridRef.current;
    const currentStats = statsRef.current;
    const tool = selectedTool; // Capture current tool
    
    if (x < 0 || x >= GRID_SIZE || y < 0 || y >= GRID_SIZE) return;

    const currentTile = currentGrid[y][x];
    const buildingConfig = BUILDINGS[tool];

    // Bulldoze logic
    if (tool === BuildingType.None) {
      if (currentTile.buildingType !== BuildingType.None) {
        const demolishCost = 5;
        if (economyService.getState().coins >= demolishCost) {
            economyService.spendCoins(demolishCost, 'demolish_building');
            const newGrid = currentGrid.map(row => [...row]);
            newGrid[y][x] = { ...currentTile, buildingType: BuildingType.None };
            setGrid(newGrid);
            setStats(prev => ({ ...prev, money: economyService.getState().coins }));
            soundManager.playDemolish();
            
            analyticsService.trackEvent('building_demolished', { x, y });
        } else {
            addNewsItem({id: Date.now().toString(), text: "Cannot afford demolition costs.", type: 'negative'});
        }
      }
      return;
    }

    // Placement Logic
    if (currentTile.buildingType === BuildingType.None) {
      if (economyService.getState().coins >= buildingConfig.cost) {
        // Deduct cost from EconomyService
        economyService.spendCoins(buildingConfig.cost, 'build_' + tool);
        setStats(prev => ({ ...prev, money: economyService.getState().coins }));
        
        // Place building
        const newGrid = currentGrid.map(row => [...row]);
        newGrid[y][x] = { ...currentTile, buildingType: tool };
        setGrid(newGrid);
        soundManager.playPlace();
        
        // Track placement event
        analyticsService.trackEvent('building_placed', { building_type: tool, x, y, cost: buildingConfig.cost });
        
        // Generate immediate news of construction
        generateNewsEvent(currentStats, tool).then(news => {
          if (news) addNewsItem(news);
        });
        
        // Trigger simulated push notification occasionally for complete construction
        if (Math.random() < 0.25) {
          notificationService.pushConstructionComplete(buildingConfig.name);
        }
      } else {
        // Not enough money feedback
        addNewsItem({id: Date.now().toString() + Math.random(), text: `Treasury insufficient for ${buildingConfig.name}.`, type: 'negative'});
        analyticsService.trackEvent('building_placement_failed', { reason: 'insufficient_funds', cost: buildingConfig.cost });
      }
    }
  }, [selectedTool, addNewsItem, gameStarted]);

  const handleClaimReward = () => {
    if (currentGoal && currentGoal.completed) {
      economyService.addCoins(currentGoal.reward, 'goal_completion');
      setStats(prev => ({ ...prev, money: economyService.getState().coins }));
      
      addNewsItem({id: Date.now().toString(), text: `Goal achieved! ${currentGoal.reward} deposited to treasury.`, type: 'positive'});
      analyticsService.trackEvent('achievement_unlocked', { description: currentGoal.description, reward: currentGoal.reward });
      
      setCurrentGoal(null);
      fetchNewGoal();
    }
  };

  const saveGame = useCallback((
    currentGrid: Grid,
    currentStats: CityStats,
    currentGoal: AIGoal | null,
    currentAi: boolean,
    currentNews: NewsItem[]
  ) => {
    try {
      const saveData = {
        grid: currentGrid,
        stats: currentStats,
        currentGoal,
        aiEnabled: currentAi,
        newsFeed: currentNews,
        history: historyRef.current,
        savedAt: Date.now()
      };
      localStorage.setItem("skymetropolis_save", JSON.stringify(saveData));
      setHasSave(true);
    } catch (err) {
      console.error("Failed to save city:", err);
    }
  }, []);

  // --- Auto-Save Every 10 Days ---
  useEffect(() => {
    if (!gameStarted) return;
    
    // Auto save on Day 10, 20, 30... and make sure we only save once per day
    if (stats.day > 1 && stats.day % 10 === 0 && lastSavedDayRef.current !== stats.day) {
      lastSavedDayRef.current = stats.day;
      saveGame(grid, stats, currentGoal, aiEnabled, newsFeed);
      addNewsItem({
        id: 'autosave-' + Date.now() + Math.random(),
        text: `💾 SkyMetropolis auto-saved successfully on Day ${stats.day}!`,
        type: 'positive'
      });
    }
  }, [stats.day, grid, currentGoal, aiEnabled, newsFeed, gameStarted, addNewsItem, saveGame]);

  const handleStart = (enabled: boolean) => {
    economyService.resetAllProgress();
    setGrid(createInitialGrid());
    
    // Start Authoritative Engine Core
    engine.start();
    
    const startingCoins = economyService.getState().coins;
    setStats({ money: startingCoins, population: 20, day: 1, weather: WeatherType.Sunny });
    setHistory([{ day: 1, money: startingCoins, population: 20 }]);
    setCurrentGoal(null);
    setNewsFeed([
      { id: Date.now().toString() + Math.random(), text: "Welcome to SkyMetropolis! Starter town layout initialized.", type: 'positive' }
    ]);
    setAiEnabled(enabled);
    setGameStarted(true);

    analyticsService.trackEvent('new_player_start', { ai_enabled: enabled });
    analyticsService.trackEvent('new_player', { ai_enabled: enabled });
    analyticsService.trackEvent('city_created', { name: 'SkyMetropolis', ai_enabled: enabled });

    // Start background storage auto-sync daemon
    storageService.startAutoSyncLoop(() => ({
      grid: gridRef.current,
      stats: statsRef.current,
      history: historyRef.current,
      currentGoal: goalRef.current,
      aiEnabled: aiEnabledRef.current,
      newsFeed: newsFeedRef.current || []
    }));
  };

  const newsFeedRef = useRef(newsFeed);
  useEffect(() => { newsFeedRef.current = newsFeed; }, [newsFeed]);

  const handleResume = async () => {
    try {
      // Lazy load from Cloud Firestore Save document if available
      let cloudSave = await cloudService.loadCityFromCloud();
      let saved = cloudSave ? JSON.stringify(cloudSave) : null;
      
      if (!saved) {
        saved = localStorage.getItem("skymetropolis_save");
      }
      
      if (saved) {
        const parsed = JSON.parse(saved);
        const { grid: savedGrid, stats: savedStats, currentGoal: savedGoal, aiEnabled: savedAi, newsFeed: savedNews, history: savedHistory, economy: savedEco, purchases: savedPurchases } = parsed;
        
        if (savedGrid) setGrid(savedGrid);
        if (savedEco) economyService.setState(savedEco);
        if (savedPurchases) billingService.resetPurchases();
        
        const currentCoins = economyService.getState().coins;
        const finalStats = {
          ...savedStats,
          money: currentCoins
        };
        setStats(finalStats);

        if (savedHistory) setHistory(savedHistory);
        else setHistory([{ day: finalStats.day || 1, money: currentCoins, population: finalStats.population }]);
        if (savedGoal !== undefined) setCurrentGoal(savedGoal);
        if (savedAi !== undefined) setAiEnabled(savedAi);
        if (savedNews) setNewsFeed(savedNews);
        
        lastSavedDayRef.current = finalStats.day || 0;
        setGameStarted(true);

        analyticsService.trackEvent('returning_player_resume', { day: finalStats.day });
        analyticsService.trackEvent('returning_player', { day: finalStats.day });

        // Start background storage auto-sync daemon
        storageService.startAutoSyncLoop(() => ({
          grid: gridRef.current,
          stats: statsRef.current,
          history: historyRef.current,
          currentGoal: goalRef.current,
          aiEnabled: aiEnabledRef.current,
          newsFeed: newsFeedRef.current || []
        }));

        // Add news message after a brief delay so it registers
        setTimeout(() => {
          addNewsItem({
            id: 'resume-' + Date.now() + Math.random(),
            text: `💾 Welcome back! Resumed AtherionHQ from Day ${finalStats.day || 1}.`,
            type: 'positive'
          });
        }, 200);
      }
    } catch (err) {
      console.error("Failed to resume game:", err);
    }
  };

  const handleManualSave = useCallback(async () => {
    const success = await storageService.saveGame(
      grid,
      stats,
      history,
      currentGoal,
      aiEnabled,
      newsFeed
    );
    if (success) {
      setHasSave(true);
      addNewsItem({
        id: 'manual-save-' + Date.now() + Math.random(),
        text: `💾 Game manually saved on Day ${stats.day}!`,
        type: 'positive'
      });
    }
  }, [grid, stats, history, currentGoal, aiEnabled, newsFeed, addNewsItem]);

  const handleWipeSave = useCallback(() => {
    try {
      localStorage.removeItem("skymetropolis_save");
      localStorage.removeItem("skymetropolis_economy");
      localStorage.removeItem("skymetropolis_purchases");
      economyService.resetAllProgress();
      billingService.resetPurchases();
      setHasSave(false);
      addNewsItem({
        id: 'wipe-save-' + Date.now() + Math.random(),
        text: `🗑️ Saved game deleted from Local Storage.`,
        type: 'negative'
      });
    } catch (err) {
      console.error("Failed to delete save:", err);
    }
  }, [addNewsItem]);

  return (
    <div className="relative w-screen h-screen overflow-hidden selection:bg-transparent selection:text-transparent bg-sky-900">
      {/* 3D Rendering Layer - Always visible now, providing background for start screen */}
      <IsoMap 
        grid={grid} 
        onTileClick={handleTileClick} 
        hoveredTool={selectedTool}
        population={stats.population}
        weather={stats.weather}
      />
      
      {/* Start Screen Overlay */}
      {!gameStarted && (
        <StartScreen onStart={handleStart} onResume={handleResume} hasSave={hasSave} />
      )}

      {/* UI Layer */}
      {gameStarted && (
        <UIOverlay
          stats={stats}
          selectedTool={selectedTool}
          onSelectTool={setSelectedTool}
          currentGoal={currentGoal}
          newsFeed={newsFeed}
          onClaimReward={handleClaimReward}
          isGeneratingGoal={isGeneratingGoal}
          aiEnabled={aiEnabled}
          onManualSave={handleManualSave}
          onWipeSave={handleWipeSave}
          hasSave={hasSave}
          onToggleAnalytics={() => setShowAnalytics(true)}
          onToggleStore={() => setShowStore(true)}
          onToggleDev={() => setShowDev(true)}
          onToggleChat={() => setShowChat(prev => !prev)}
          onToggleTrade={() => setShowTrade(true)}
          onToggleVoting={() => setShowVoting(true)}
          onToggleAI={() => setShowAI(true)}
          onToggleRegion={() => setShowRegion(true)}
          onToggleSettings={() => setShowSettings(true)}
          onOpenWorkspaceModal={() => setShowWorkspace(true)}
        />
      )}

      {showAnalytics && (
        <CityAnalytics
          history={history}
          onClose={() => setShowAnalytics(false)}
        />
      )}

      {showStore && (
        <GameStore
          onClose={() => setShowStore(false)}
          onStateChangeTrigger={triggerStateNonce}
        />
      )}

      {showDev && (
        <DevDashboard
          onClose={() => setShowDev(false)}
          onStateChangeTrigger={triggerStateNonce}
        />
      )}

      <WorkspaceModal isOpen={showWorkspace} onClose={() => setShowWorkspace(false)} />
      <CityChatDrawer isOpen={showChat} onClose={() => setShowChat(false)} />
      <TradeMarketModal isOpen={showTrade} onClose={() => setShowTrade(false)} />
      <WorkspaceVotingModal isOpen={showVoting} onClose={() => setShowVoting(false)} />
      <AIAdvisorsModal isOpen={showAI} onClose={() => setShowAI(false)} stats={stats} grid={grid} />
      <RegionalMapView isOpen={showRegion} onClose={() => setShowRegion(false)} />
      <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />

      {/* CSS for animations and utility */}
      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: translateX(0); } }
        .animate-fade-in { animation: fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        
        .mask-image-b { -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 15%); mask-image: linear-gradient(to bottom, transparent 0%, black 15%); }
        
        /* Vertical text for toolbar label */
        .writing-mode-vertical { writing-mode: vertical-rl; text-orientation: mixed; }
        
        /* Custom scrollbar for news */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }
      `}</style>
    </div>
  );
}

export default App;