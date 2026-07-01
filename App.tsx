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
import { CinematicOverlay } from './components/cinematic/CinematicOverlay';
import { DialogueOverlay } from './components/cinematic/DialogueOverlay';
import { AuthOverlay } from './components/multiplayer/AuthOverlay';
import { networkClient } from './engine/network/NetworkClient';
import { eventBus } from './engine/events/EventBus';
import { authService } from './services/social/AuthService';
import { LocalTransport } from './engine/network/LocalServerHost';
import { CityAnalytics } from './components/CityAnalytics';
import { aiService } from './services/ai/AIService';
import { soundManager } from './services/soundManager';

// Engine Core Import
import { engine } from './engine/EngineCore';

// Premium game monetization and cloud services
import { monetizationService } from './services/monetization/MonetizationService';
import { economyService } from './services/economy';
import { commerceService } from './services/commerce';
import { cloudStorageService } from './services/cloud/CloudStorageService';
import { appConfigService } from './services/core/AppConfigService';
import { progressionService, ProgressionState } from './services/progression';
import { marketService, MarketState } from './services/market';
import { ECONOMY_CONFIG } from './config/economy/economy.config';
import { BuildingComponent } from './engine/ecs/components/BuildingComponent';
import { ProductionComponent } from './engine/ecs/components/ProductionComponent';
import { WorkplaceComponent } from './engine/ecs/components/WorkplaceComponent';
import { HousingComponent } from './engine/ecs/components/HousingComponent';
import { PROGRESSION_CONFIG } from './config/progression/progression.config';
import { XP_CONFIG } from './config/progression/xp.config';

import { DevDashboard } from './components/DevDashboard';
import { GameStore } from './components/GameStore';

import { PresenceBar } from './components/multiplayer/PresenceBar';
import { TeamDashboard } from './components/multiplayer/TeamDashboard';
import { CityChatDrawer } from './components/multiplayer/CityChatDrawer';
import { TradeMarketModal } from './components/trade/TradeMarketModal';
import { WorkspaceVotingModal } from './components/voting/WorkspaceVotingModal';
import { AIAdvisorsModal } from './components/ai/AIAdvisorsModal';
import { RegionalMapView } from './components/region/RegionalMapView';
import { SettingsModal } from './components/SettingsModal';

// Make services accessible globally for SaveManager
if (typeof window !== 'undefined') {
  (window as any).economyService = economyService;
  (window as any).commerceService = commerceService;
  (window as any).progressionService = progressionService;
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
  grid[center + 1][center + 1].buildingType = BuildingType.Market;
  grid[center + 2][center + 1].buildingType = BuildingType.LumberCamp;
  grid[center - 2][center - 1].buildingType = BuildingType.Park;

  return grid;
};

function App() {
  // --- Game State ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [aiEnabled, setAiEnabled] = useState(true);

  const [grid, setGrid] = useState<Grid>(createInitialGrid);
  const [stats, setStats] = useState<CityStats>({ money: economyService.getState().coins, population: 20, day: 1, weather: WeatherType.Sunny });
  const [progression, setProgression] = useState(progressionService.getState());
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
    setProgression(progressionService.getState());
  }, []);
  
  // --- Save State ---
  const [hasSave, setHasSave] = useState(false);
  const [savePreview, setSavePreview] = useState<any>(null);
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
        const savedProg = localStorage.getItem('skymetropolis_progression');
        if (savedProg) progressionService.setState(JSON.parse(savedProg));

        const savedCom = localStorage.getItem('skymetropolis_commerce');
        if (savedCom) commerceService.setState(JSON.parse(savedCom));
        const parsed = JSON.parse(saved);
        if (parsed.progression) {
          setSavePreview({
            level: parsed.progression.level,
            era: parsed.progression.era,
            xp: parsed.progression.xp,
            nextLevelXp: PROGRESSION_CONFIG.LEVELS[parsed.progression.level]?.requiredXp || 0,
            name: 'AtherionHQ' // Future support for multiple cities
          });
        }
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

  // Sync Progression Service Events
  useEffect(() => {
    const handleProgressionUpdate = () => {
      setProgression(progressionService.getState());
    };
    progressionService.on('XP_GAINED', handleProgressionUpdate);
    progressionService.on('LEVEL_UP', handleProgressionUpdate);
    progressionService.on('ERA_COMPLETE', handleProgressionUpdate);
    progressionService.on('BUILDING_UNLOCKED', handleProgressionUpdate);
    return () => {
      progressionService.off('XP_GAINED', handleProgressionUpdate);
      progressionService.off('LEVEL_UP', handleProgressionUpdate);
      progressionService.off('ERA_COMPLETE', handleProgressionUpdate);
      progressionService.off('BUILDING_UNLOCKED', handleProgressionUpdate);
    };
  }, []);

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
    
    const newGoal = await aiService.generateCityGoal(statsRef.current, gridRef.current);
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
    const news = await aiService.generateNewsEvent(statsRef.current, null);
    if (news) addNewsItem(news);
  }, [addNewsItem]);


  // --- Initial Setup ---
  useEffect(() => {
    // Initialize Local Multiplayer Mock Network
    networkClient.connect(new LocalTransport());
    
    // Listen for authorized server builds from other players
    const handleRemoteBuild = (msg: any) => {
      if (msg.senderId === networkClient.getLocalClientId()) return; // Ignored if it's our own optimistic build
      const { x, y, tool, entityId } = msg.payload;
      
      setGrid(prev => {
        const newGrid = prev.map(row => [...row]);
        const oldTile = newGrid[y][x];

        // Destroy previous ECS entity if exists
        if (oldTile.entityId !== undefined) {
          engine.ecs.destroyEntity(oldTile.entityId);
        }

        newGrid[y][x] = { ...oldTile, buildingType: tool, entityId };
        return newGrid;
      });

      if (tool !== BuildingType.None) {
        soundManager.playPlace();
        // Activity Feed Integration
        const buildingConfig = BUILDINGS[tool as BuildingType];
        addNewsItem({
          id: 'activity-' + Date.now() + Math.random(),
          text: `👥 [TEAM] ${msg.senderId.split('_')[0]} built a ${buildingConfig?.name || 'Structure'}.`,
          type: 'positive'
        });
      } else {
        soundManager.playDemolish();
      }
    };

    eventBus.on('SERVER_CMD_BUILD_REQUEST', handleRemoteBuild);
    
    return () => {
      eventBus.off('SERVER_CMD_BUILD_REQUEST', handleRemoteBuild);
    }
  }, []);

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
          const isBusiness = tile.buildingType === BuildingType.Market || tile.buildingType === BuildingType.LumberCamp || tile.buildingType === BuildingType.Bakery || tile.buildingType === BuildingType.Mill || tile.buildingType === BuildingType.Workshop || tile.buildingType === BuildingType.Blacksmith || tile.buildingType === BuildingType.Mine || tile.buildingType === BuildingType.Farm || tile.buildingType === BuildingType.WaterPump;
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
          monetizationService.trackEvent('population_growth', { amount: popDiff, current_population: newPop });
          if (newPop % 50 === 0) {
            progressionService.addXp(XP_CONFIG.ACTIONS.POPULATION_MILESTONE, 'population_milestone');
          }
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

    const oldTile = currentGrid[y][x];

    // Cost Check
    const cost = tool === BuildingType.None ? 5 : BUILDINGS[tool].cost;
    if (!economyService.removeCoins(cost, 'construction')) {
        addNewsItem({id: Date.now().toString(), text: "Not enough funds!", type: 'negative'});
        return;
    }
    
    setStats(prev => ({ ...prev, money: economyService.getState().coins }));

    // Place building / Bulldoze logic
    const newGrid = currentGrid.map(row => [...row]);

    // Destroy previous ECS entity if exists
    if (oldTile.entityId !== undefined) {
        engine.ecs.destroyEntity(oldTile.entityId);
    }

    // Create new ECS entity
    let entityId: number | undefined;
    if (tool !== BuildingType.None && tool !== BuildingType.Road) {
        const buildingConfig = BUILDINGS[tool];
        const bComp = new BuildingComponent(tool, 1);
        
        // Accumulate components dynamically
        const components: any[] = [bComp];
        
        const indConfig = ECONOMY_CONFIG.INDUSTRIES[tool];
        if (indConfig) {
            components.push(new ProductionComponent(indConfig.defaultRecipeId));
        }
        
        if (buildingConfig && buildingConfig.workersReq && buildingConfig.workersReq > 0) {
            components.push(new WorkplaceComponent(buildingConfig.workersReq, 50));
        }
        
        if (buildingConfig && buildingConfig.housingCap && buildingConfig.housingCap > 0) {
            components.push(new HousingComponent(buildingConfig.housingCap, 50));
        }

        entityId = engine.ecs.createEntity(...components);
    }

    newGrid[y][x] = { ...oldTile, buildingType: tool, entityId };
    setGrid(newGrid);
    
    if (tool === BuildingType.None) {
        soundManager.playDemolish();
        monetizationService.trackEvent('building_demolished', { x, y });
    } else {
        soundManager.playPlace();
        monetizationService.trackEvent('building_placed', { building_type: tool, x, y, cost });
        
        // Progression XP and Stats
        progressionService.trackBuildingBuilt();
        const actionKey = `BUILD_${tool.toUpperCase()}` as keyof typeof XP_CONFIG.ACTIONS;
        const xpReward = XP_CONFIG.ACTIONS[actionKey] || 5;
        progressionService.addXp(xpReward, 'build_' + tool);
        
        // Generate immediate news of construction
        aiService.generateNewsEvent(currentStats, tool).then((news: NewsItem | null) => {
          if (news) addNewsItem(news);
        });
        
        const buildingConfig = BUILDINGS[tool];
        if (Math.random() < 0.25 && buildingConfig) {
          appConfigService.pushConstructionComplete(buildingConfig.name);
        }
    }

    // Server-Authoritative Networking (Optimistic UI completed above)
    networkClient.dispatchCommand('CMD_BUILD_REQUEST', {
      x, y, tool, entityId
    });

  }, [selectedTool, addNewsItem, gameStarted]);

  const handleClaimReward = () => {
    if (currentGoal && currentGoal.completed) {
      economyService.addCoins(currentGoal.reward, 'goal_completion');
      setStats(prev => ({ ...prev, money: economyService.getState().coins }));
      
      progressionService.addXp(XP_CONFIG.ACTIONS.COMPLETE_MISSION, 'mission_complete');
      
      addNewsItem({id: Date.now().toString(), text: `Goal achieved! ${currentGoal.reward} deposited to treasury.`, type: 'positive'});
      monetizationService.trackEvent('achievement_unlocked', { description: currentGoal.description, reward: currentGoal.reward });
      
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
        progression: progressionService.getState(),
        savedAt: Date.now()
      };
      localStorage.setItem("skymetropolis_save", JSON.stringify(saveData));
      localStorage.setItem("skymetropolis_progression", JSON.stringify(progressionService.getState()));
      localStorage.setItem("skymetropolis_commerce", JSON.stringify(commerceService.getState()));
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
    engine.ecs.clearEntities();
    engine.loop.setSpeed(1);
    economyService.resetAllProgress();
    commerceService.resetProgress();
    progressionService.resetProgress();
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

    monetizationService.trackEvent('new_player_start', { ai_enabled: enabled });
    monetizationService.trackEvent('new_player', { ai_enabled: enabled });
    monetizationService.trackEvent('city_created', { name: 'SkyMetropolis', ai_enabled: enabled });

    // Start background storage auto-sync daemon
    cloudStorageService.startAutoSyncLoop(() => ({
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
      let cloudSave = await cloudStorageService.loadCityFromCloud();
      let saved = cloudSave ? JSON.stringify(cloudSave) : null;
      
      if (!saved) {
        saved = localStorage.getItem("skymetropolis_save");
      }
      
      if (saved) {
        const parsed = JSON.parse(saved);
        const { grid: savedGrid, stats: savedStats, currentGoal: savedGoal, aiEnabled: savedAi, newsFeed: savedNews, history: savedHistory, economy: savedEco, purchases: savedPurchases, progression: savedProgression } = parsed;
        
        if (savedGrid) setGrid(savedGrid);
        if (savedEco) economyService.setState(savedEco);
        if (savedProgression) progressionService.setState(savedProgression);
        if (savedPurchases) monetizationService.resetPurchases();
        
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

        monetizationService.trackEvent('returning_player_resume', { day: finalStats.day });
        monetizationService.trackEvent('returning_player', { day: finalStats.day });

        // Start background storage auto-sync daemon
        cloudStorageService.startAutoSyncLoop(() => ({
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
    const success = await cloudStorageService.saveGame(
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
      localStorage.removeItem("skymetropolis_progression");
      localStorage.removeItem("skymetropolis_commerce");
      engine.loop.setSpeed(1);
      economyService.resetAllProgress();
      commerceService.resetProgress();
      progressionService.resetProgress();
      monetizationService.resetPurchases();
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
      
      {/* Auth Screen Overlay */}
      {!isAuthenticated && (
        <AuthOverlay onAuthenticated={() => setIsAuthenticated(true)} />
      )}

      {/* Start Screen Overlay */}
      {isAuthenticated && !gameStarted && (
        <StartScreen onStart={handleStart} onResume={handleResume} hasSave={hasSave} savePreview={savePreview} />
      )}

      {/* UI Layer */}
      {gameStarted && (
        <UIOverlay
          stats={stats}
          progression={progression}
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
          history={history}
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

      <TeamDashboard isOpen={showWorkspace} onClose={() => setShowWorkspace(false)} />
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