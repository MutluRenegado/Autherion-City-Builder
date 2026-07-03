/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LibraryEntry } from './libraryTypes';

export const ENCYCLOPEDIA_ENTRIES: Record<string, LibraryEntry> = {
  // === OVERVIEW SECTION ===
  world_intro: {
    id: 'world_intro',
    name: 'Introduction to Atherion',
    type: 'overview',
    category: 'World Lore',
    description: 'Welcome to the sky islands of Atherion, a broken world of floating lands, magical currents, and endless winds.',
    icon: '🌍',
    era: 1,
    details: {
      content: `After the Great Shattering, the surface of the world became uninhabitable, consumed by a toxic shroud. Humanity fled to the skies, discovering floating landmasses held aloft by Gravitite crystals. 

Atherion is an archipelago of these floating islands. Here, civilizations carve out settlements, managing resources, micro-climates, and trade across the skyways. As a Mayor, your duty is to build a prosperous capital in this new frontier.`,
      facts: [
        { label: 'Geography', value: 'Floating sky islands' },
        { label: 'Core Element', value: 'Gravitite Ore' },
        { label: 'Environment', value: 'High altitude, variable winds' }
      ]
    },
    relatedIds: ['story_overview', 'civ_atherion']
  },
  story_overview: {
    id: 'story_overview',
    name: 'Story of the Sky Metropolis',
    type: 'overview',
    category: 'World Lore',
    description: 'The narrative of the pioneers who established the first sustainable sky colony.',
    icon: '📖',
    era: 1,
    details: {
      content: `Led by the visionary Kaelion and the engineer Isara, a small fleet of airships departed the overcrowded central sky-continents in search of the Great Sky Reef. 

Upon discovering a cluster of fertile, unoccupied islands, they established "Atherion Colony". The colony's survival depends on balancing food production, mining the precious minerals within the sky cores, and defending the borders from sky pirates and rival factions.`,
      characters: ['Kaelion', 'Isara']
    },
    relatedIds: ['world_intro', 'leader_kaelion', 'leader_isara']
  },
  gameplay_loop: {
    id: 'gameplay_loop',
    name: 'Core Gameplay Loop',
    type: 'overview',
    category: 'Gameplay',
    description: 'Understanding the basic flow of establishing, expanding, and optimizing your sky city.',
    icon: '🔁',
    era: 1,
    details: {
      content: `Your journey as Mayor follows a core gameplay loop designed to expand your town into a legendary empire:

1. **Establish Foundation**: Build Roads to connect tiles, and place Residential Houses to attract citizens.
2. **Gather Resources**: Build Lumber Camps, Water Pumps, and Farms to satisfy basic survival needs.
3. **Establish Industries**: Refine raw goods (e.g., Grain into Flour at a Mill, and Flour into Bread at a Bakery) to generate high-value products.
4. **Develop Commerce**: Sell surplus items at the Global Market or establish Trade Contracts with regional neighbors to earn Coins.
5. **Research & Upgrade**: Earn Experience (XP) from construction and progression. Use research points to unlock advanced technologies, buildings, and units.
6. **Era Progression**: Reach level milestones to advance your city through the Eras (Pioneer, Village, Town, City, and beyond).`
    },
    relatedIds: ['beginner_guide', 'economy_guide']
  },
  victory_cond: {
    id: 'victory_cond',
    name: 'Victory & Progression Goals',
    type: 'overview',
    category: 'Gameplay',
    description: 'How to achieve final victory and unlock the pinnacle of civilization.',
    icon: '🏆',
    era: 1,
    details: {
      content: `Your ultimate goal is to lead your colony to the pinnacle of sky civilization:

*   **Reach the Legendary Final Era**: Advance your city through 101 Eras. Eras are unlocked automatically as your colony level increases.
*   **Achieve a Rating of S+**: Build up your city's prestige score (1,000+ points) by unlocking achievements and maintaining high citizen demographics.
*   **Uncover All Technologies**: Research the entire technology tree to master the sky islands.
*   **Unlock All Achievements**: Complete economic, scientific, expansion, and hidden achievements.`
    },
    relatedIds: ['gameplay_loop', 'ach_legendary']
  },
  beginner_guide: {
    id: 'beginner_guide',
    name: 'Beginner Guide',
    type: 'overview',
    category: 'Guides',
    description: 'Essential strategies for the first few days of your settlement.',
    icon: '💡',
    era: 1,
    details: {
      content: `Starting a city on a floating island can be daunting. Follow these simple tips to get started:

1. **Manage your Treasury**: Do not spend all your starting Coins immediately. Keep a buffer for building maintenance.
2. **Keep Buildings Connected**: Buildings must be adjacent to Roads to operate and receive services.
3. **Balance Basic Goods**: Ensure your citizens have a steady supply of Water, Wood, and Food. If shortages occur, production rates will collapse.
4. **Establish Lumber & Water Early**: A Lumber Camp and Water Pump are essential for basic construction.
5. **Watch the Level Unlocks**: As you gain XP, check the progression tab to see what new buildings (like Farms or Mills) are unlocked next.`
    },
    relatedIds: ['gameplay_loop', 'help_guide']
  },

  // === CIVILIZATIONS ===
  civ_atherion: {
    id: 'civ_atherion',
    name: 'The Kingdom of Atherion',
    type: 'civilization',
    category: 'Civilizations',
    description: 'The primary pioneer colony, famous for its engineering prowess and democratic governance.',
    icon: '🏛️',
    era: 1,
    details: {
      history: 'Founded by refugees from the Core Islands, Atherion seeks to establish a democratic metropolis where science and commerce thrive.',
      bonuses: [
        { name: 'Engineering Focus', description: 'Road construction costs 20% less.' },
        { name: 'Democratic Tax', description: 'Base tax income from Residential zones is increased by 10%.' }
      ],
      uniqueBuilding: 'Marketplace (Base Commerce)',
      uniqueUnit: 'Sky Builder (Civilian)',
      startingAdvantages: 'Starts with +100 Coins and 50 Wood.'
    },
    relatedIds: ['leader_kaelion', 'leader_isara', 'building_Market']
  },
  civ_zephyr: {
    id: 'civ_zephyr',
    name: 'Zephyr Coalition',
    type: 'civilization',
    category: 'Civilizations',
    description: 'A merchant network of sky-traders, famous for dominating regional supply lines.',
    icon: '⛵',
    era: 2,
    details: {
      history: 'A guild of merchant captains who banded together to dominate the commercial trade routes of the Sky Archipelago.',
      bonuses: [
        { name: 'Skyway Merchants', description: 'Trading prices are 10% more favorable.' },
        { name: 'Cargo Capacity', description: 'Storage capacity for all industrial buildings is increased by 25%.' }
      ],
      uniqueBuilding: 'Regional Trade Depot',
      uniqueUnit: 'Merchant Cog (Naval)',
      startingAdvantages: 'First trade contract is free; starts with +500 Coins.'
    },
    relatedIds: ['leader_sterling', 'resource_Furniture']
  },
  civ_vulkan: {
    id: 'civ_vulkan',
    name: 'Vulkan Empire',
    type: 'civilization',
    category: 'Civilizations',
    description: 'A heavy industrial society focused on metallurgy, mining, and military fortification.',
    icon: '🌋',
    era: 3,
    details: {
      history: 'Hailing from the volcanic crags of the lower sky-strata, the Vulkan people are master miners and metalworkers.',
      bonuses: [
        { name: 'Deep Core Mining', description: 'Mines produce 20% more Coal and Iron Ore.' },
        { name: 'Heavy Smelting', description: 'Steel production time is reduced by 15%.' }
      ],
      uniqueBuilding: 'Blast Furnace',
      uniqueUnit: 'Iron Swordsman (Military)',
      startingAdvantages: 'Starts with 50 Stone and 20 Coal.'
    },
    relatedIds: ['leader_drake', 'building_Mine']
  },
  civ_aurora: {
    id: 'civ_aurora',
    name: 'Aurora Ascendant',
    type: 'civilization',
    category: 'Civilizations',
    description: 'A religious and scientific order dedicated to studying the magical forces of the sky.',
    icon: '✨',
    era: 3,
    details: {
      history: 'An ancient order of scholars and mystics who built observatories on the highest peaks to harness sky energy.',
      bonuses: [
        { name: 'Mystic Archive', description: 'Research generation is increased by 20%.' },
        { name: 'Aetheric Shield', description: 'Disaster damages are reduced by 30%.' }
      ],
      uniqueBuilding: 'Sky Observatory',
      uniqueUnit: 'Emissary Sage (Special)',
      startingAdvantages: 'Starts with +100 Research Points.'
    },
    relatedIds: ['leader_vaelen', 'tech_agriculture']
  },

  // === LEADERS ===
  leader_kaelion: {
    id: 'leader_kaelion',
    name: 'Kaelion the Founder',
    type: 'leader',
    category: 'Leaders',
    description: 'The charismatic diplomat and founder of Atherion.',
    icon: '👤',
    era: 1,
    details: {
      bio: 'Formerly a diplomat in the Core Senate, Kaelion left the corrupt capital to guide the sky refugees towards a free, self-sustaining settlement.',
      bonuses: '+15% trade contract speed and +5% overall citizen happiness.',
      personality: 'Diplomatic, calm, and visionary.',
      specialAbility: 'Founders Decree: Instantly resolves financial crises once per game, granting a small cash injection.'
    },
    relatedIds: ['civ_atherion', 'story_overview']
  },
  leader_isara: {
    id: 'leader_isara',
    name: 'Isara the Engineer',
    type: 'leader',
    category: 'Leaders',
    description: 'The master architect and designer of Atherion\'s sky vessels.',
    icon: '🔧',
    era: 1,
    details: {
      bio: 'Isara designed the Gravitite engines that carried the pioneers to the Sky Reef. She oversees all physical construction and machinery in the colony.',
      bonuses: 'All industrial buildings build 15% faster and consume 10% less maintenance.',
      personality: 'Pragmatic, detail-oriented, and industrious.',
      specialAbility: 'Overclock Grid: Boosts all production building efficiencies by 25% for 3 days.'
    },
    relatedIds: ['civ_atherion', 'story_overview']
  },
  leader_sterling: {
    id: 'leader_sterling',
    name: 'Baroness Sterling',
    type: 'leader',
    category: 'Leaders',
    description: 'The wealthy merchant lord of the Zephyr Coalition.',
    icon: '💎',
    era: 2,
    details: {
      bio: 'Sterling worked her way up from a cabin girl on a trade airship to the leader of the wealthiest merchant alliance in the archipelago.',
      bonuses: '+20% selling price on luxury goods and -10% market inflation.',
      personality: 'Cunning, ambitious, and charismatic.',
      specialAbility: 'Market Manipulation: Sets all global market resource prices to their baseline value instantly.'
    },
    relatedIds: ['civ_zephyr']
  },
  leader_drake: {
    id: 'leader_drake',
    name: 'Grand Marshal Drake',
    type: 'leader',
    category: 'Leaders',
    description: 'The iron-willed protector of the Vulkan borderlands.',
    icon: '🛡️',
    era: 3,
    details: {
      bio: 'A military veteran who defended the lower sky mining camps for decades. Drake believes that order and security are the foundations of civilization.',
      bonuses: 'Military units have +15% health and +10% attack power.',
      personality: 'Stern, protective, and disciplined.',
      specialAbility: 'Fortress Protocol: Places the city in lockdown, making buildings invulnerable to disasters for 2 days.'
    },
    relatedIds: ['civ_vulkan']
  },
  leader_vaelen: {
    id: 'leader_vaelen',
    name: 'Elder Vaelen',
    type: 'leader',
    category: 'Leaders',
    description: 'The ancient arch-mage and scholar of Aurora Ascendant.',
    icon: '🧙‍♂️',
    era: 3,
    details: {
      bio: 'Vaelen has spent over a century studying the magical weather patterns and Gravitite fields of Atherion, unlocking secrets of the universe.',
      bonuses: '+25% research speed and +15% efficiency on science structures.',
      personality: 'Wise, cryptic, and peaceful.',
      specialAbility: 'Aetheric Storm: Summons a mystical aurora weather event that doubles all research output for 1 day.'
    },
    relatedIds: ['civ_aurora']
  },

  // === UNITS ===
  unit_builder: {
    id: 'unit_builder',
    name: 'Sky Builder',
    type: 'unit',
    category: 'Civilian Units',
    description: 'Constructs roads, housing, and industrial zones across the sky island.',
    icon: '👷',
    era: 1,
    details: {
      stats: { HP: 100, Speed: 3, Efficiency: '100%' },
      cost: { Coins: 50, Wood: 10 },
      strengths: 'Essential for expansion; low upkeep cost.',
      weaknesses: 'Defenseless against military threats.',
      unlockRequirements: 'Pioneer Era (Era 1), Town Hall / Base camp.'
    },
    relatedIds: ['civ_atherion']
  },
  unit_farmer: {
    id: 'unit_farmer',
    name: 'Colony Farmer',
    type: 'unit',
    category: 'Civilian Units',
    description: 'Manages crops, harvests grain, and delivers food supplies to the city.',
    icon: '👩‍🌾',
    era: 1,
    details: {
      stats: { HP: 100, Speed: 2, HarvestRate: '2 units/s' },
      cost: { Coins: 60, Food: 5 },
      strengths: 'Keeps the food supply chain active.',
      weaknesses: 'Slow moving; requires Farm building.',
      unlockRequirements: 'Level 5 (Farm unlocked).'
    },
    relatedIds: ['building_Farm']
  },
  unit_miner: {
    id: 'unit_miner',
    name: 'Deep Core Miner',
    type: 'unit',
    category: 'Civilian Units',
    description: 'Extracts heavy ores, coal, and stone from deep sky shafts.',
    icon: '⛏️',
    era: 2,
    details: {
      stats: { HP: 120, Speed: 2, MiningRate: '1.5 units/s' },
      cost: { Coins: 80, Tools: 2 },
      strengths: 'Excellent ore extraction rates.',
      weaknesses: 'Vulnerable to seismic shifts/disasters.',
      unlockRequirements: 'Level 12 (Mine unlocked).'
    },
    relatedIds: ['building_Mine']
  },
  unit_swordsman: {
    id: 'unit_swordsman',
    name: 'Iron Swordsman',
    type: 'unit',
    category: 'Military Units',
    description: 'Standard infantry unit deployed to defend the city borders.',
    icon: '⚔️',
    era: 2,
    details: {
      stats: { HP: 180, Attack: 25, Defense: 15, Speed: 3 },
      cost: { Coins: 150, IronTools: 5 },
      strengths: 'High health and melee defense; excellent for hold-the-line tactics.',
      weaknesses: 'Slow speed; vulnerable to ranged air units.',
      unlockRequirements: 'Level 18 (Blacksmith unlocked).'
    },
    relatedIds: ['building_Blacksmith']
  },
  unit_archer: {
    id: 'unit_archer',
    name: 'Sky Archer',
    type: 'unit',
    category: 'Military Units',
    description: 'Ranged unit firing arrows across island gaps to intercept invaders.',
    icon: '🏹',
    era: 2,
    details: {
      stats: { HP: 120, Attack: 18, Defense: 5, Range: 4, Speed: 4 },
      cost: { Coins: 120, Wood: 15 },
      strengths: 'Can attack across island gaps and target air units.',
      weaknesses: 'Low health; weak in melee combat.',
      unlockRequirements: 'Level 15 (Workshop unlocked).'
    },
    relatedIds: ['building_Workshop']
  },
  unit_balloon: {
    id: 'unit_balloon',
    name: 'Scout Balloon',
    type: 'unit',
    category: 'Air Units',
    description: 'Lighter-than-air scouting balloon used to survey neighboring islands.',
    icon: '🎈',
    era: 3,
    details: {
      stats: { HP: 150, Sight: 10, Speed: 5 },
      cost: { Coins: 200, Wood: 20, Firewood: 10 },
      strengths: 'Ignores terrain gaps; huge sight radius for exploration.',
      weaknesses: 'Zero combat power; easily destroyed by archers.',
      unlockRequirements: 'Level 25 (Services/Observatory unlocked).'
    },
    relatedIds: ['civ_aurora']
  },
  unit_engineer: {
    id: 'unit_engineer',
    name: 'Engineers',
    type: 'unit',
    category: 'Civilian Units',
    description: 'Specialized workforce that optimizes factory machinery and upgrades structures.',
    icon: '👨‍🔬',
    era: 2,
    details: {
      stats: { HP: 100, Speed: 3, Efficiency: '150%' },
      cost: { Coins: 120, IronTools: 2 },
      strengths: 'Speeds up upgrading of industrial plants.',
      weaknesses: 'High upkeep; defenseless.',
      unlockRequirements: 'Level 10 (Workshop unlocked).'
    },
    relatedIds: ['building_Workshop']
  },
  unit_settler: {
    id: 'unit_settler',
    name: 'Settlers',
    type: 'unit',
    category: 'Civilian Units',
    description: 'Pioneers sent to establish new outpost centers on distant sky islands.',
    icon: '🏕️',
    era: 1,
    details: {
      stats: { HP: 100, Speed: 2, ColonizationRate: '100%' },
      cost: { Coins: 250, Food: 20, Wood: 30 },
      strengths: 'Can claim new territory chunks.',
      weaknesses: 'Extremely slow; expensive.',
      unlockRequirements: 'Pioneer Era (Era 1).'
    },
    relatedIds: ['civ_atherion']
  },
  unit_cavalry: {
    id: 'unit_cavalry',
    name: 'Sky Cavalry',
    type: 'unit',
    category: 'Military Units',
    description: 'Mounted scouts riding tamed sky-griffins, capable of rapid interception.',
    icon: '🏇',
    era: 3,
    details: {
      stats: { HP: 220, Attack: 30, Defense: 10, Speed: 6 },
      cost: { Coins: 200, Weapons: 5, Food: 15 },
      strengths: 'Extreme speed; ignores gap penalties; flanking bonus.',
      weaknesses: 'Vulnerable to fortified wall defenses.',
      unlockRequirements: 'Level 22 (Era 3).'
    },
    relatedIds: ['civ_vulkan']
  },
  unit_navy: {
    id: 'unit_navy',
    name: 'Merchant Cog',
    type: 'unit',
    category: 'Naval Units',
    description: 'Heavy armed sky-ships defending trade pathways against raiders.',
    icon: '🚢',
    era: 3,
    details: {
      stats: { HP: 450, Attack: 50, Defense: 30, Speed: 4 },
      cost: { Coins: 500, Steel: 10, Weapons: 8 },
      strengths: 'Colossal fire-power and armor.',
      weaknesses: 'Slowest speed; cannot traverse dry land slots.',
      unlockRequirements: 'Level 28 (Regional Trade Hub).'
    },
    relatedIds: ['civ_zephyr']
  },

  // === ACHIEVEMENTS ===
  ach_founder: {
    id: 'ach_founder',
    name: 'City Founder',
    type: 'achievement',
    category: 'Expansion',
    description: 'Found your first sky island colony and survive the initial week.',
    icon: '🏠',
    era: 1,
    details: {
      requirements: 'Establish a colony and build 10 Residential houses.',
      reward: 'Unlocks Pioneer Custom Flag.',
      progressKey: 'buildingsBuilt',
      targetValue: 10
    }
  },
  ach_tycoon: {
    id: 'ach_tycoon',
    name: 'Economic Tycoon',
    type: 'achievement',
    category: 'Economy',
    description: 'Accumulate a legendary treasury balance through trade.',
    icon: '💰',
    era: 2,
    details: {
      requirements: 'Accumulate 10,000 Coins in your treasury.',
      reward: 'Unlocks Gilded Border theme.',
      progressKey: 'moneyEarned',
      targetValue: 10000
    }
  },
  ach_scientist: {
    id: 'ach_scientist',
    name: 'Master Scholar',
    type: 'achievement',
    category: 'Science',
    description: 'Unlock advanced scientific methodologies.',
    icon: '🔬',
    era: 2,
    details: {
      requirements: 'Unlock 5 technologies in the technology tree.',
      reward: 'Unlocks Mage Tower decor.',
      progressKey: 'techsResearched',
      targetValue: 5
    }
  },
  ach_hidden: {
    id: 'ach_hidden',
    name: 'Aetheric Traveler',
    type: 'achievement',
    category: 'Hidden Achievements',
    description: 'Establish contact with a mysterious outer sky tribe.',
    icon: '🌌',
    era: 3,
    details: {
      requirements: 'Meet a non-player civilization (level 15+).',
      reward: 'Unlocks custom airship design.',
      progressKey: 'level',
      targetValue: 15
    }
  },
  ach_legendary: {
    id: 'ach_legendary',
    name: 'Arch-Metropolis',
    type: 'achievement',
    category: 'Legendary Achievements',
    description: 'Build a colossal city in the clouds with 500+ citizens.',
    icon: '👑',
    era: 4,
    details: {
      requirements: 'Reach a population of 500 citizens.',
      reward: 'Unlocks Legendary Crown statue building.',
      progressKey: 'population',
      targetValue: 500
    }
  },

  // === GUIDES (Economy, Diplomacy, Combat, Help) ===
  economy_guide: {
    id: 'economy_guide',
    name: 'Economy & Production Chains',
    type: 'economy',
    category: 'Guides',
    description: 'A deep dive into income tax, inflation, market trends, and supply lines.',
    icon: '📊',
    era: 1,
    details: {
      content: `### 1. Treasury & Income
Your income comes from two main sources:
*   **Residential Taxes**: Every resident in a House pays daily taxes. Keeping them happy (supplying Water, Bread) increases this tax yield.
*   **Market Commerce**: Selling refined products at the Market generates substantial lump sums.

### 2. Supply Chains
Raw resources should not be stockpiled in their raw state. Always refine them:
*   \`Grain\` → \`Flour\` → \`Bread\` (Increases value from $4 to $25)
*   \`Wood\` → \`Firewood\` (Provides heating and baking power)
*   \`Iron Ore\` + \`Coal\` → \`Iron Tools\` (Unlocks heavy manufacturing)

### 3. Market Volatility
Every transaction at the Global Market influences prices. Buying increases demand and inflates the cost; selling floods the market, reducing prices. Prices naturally drift back to their baseline value over time.`,
    },
    relatedIds: ['gameplay_loop', 'building_Market', 'resource_Wood']
  },
  diplomacy_guide: {
    id: 'diplomacy_guide',
    name: 'Diplomacy & Skyways',
    type: 'diplomacy',
    category: 'Guides',
    description: 'Establishing relations, forming trade pacts, and declaring wars in the sky archipelago.',
    icon: '🤝',
    era: 2,
    details: {
      content: `### 1. Reputation & Influence
Rival civilizations will judge you based on your city rating (Prestige), your faction choices, and your military strength.
*   **High Reputation**: Unlocks trade discounts and mutual defense treaties.
*   **Low Reputation**: Prompts cargo embargos or aggressive skirmishes.

### 2. Trade Agreements
Once you establish contact with a civilization, you can sign a Trade Agreement. This opens up Commodity Trade contracts, allowing you to buy or sell resources automatically in the Regional Exchange.

### 3. Treaties & Declarations
*   **Non-Aggression Pact**: Guarantees peace for a set number of days.
*   **Alliance**: Pulls allies into defensive wars.
*   **War Declaration**: Closes trade routes and permits military blockades.`
    },
    relatedIds: ['civ_zephyr', 'civ_aurora']
  },
  combat_guide: {
    id: 'combat_guide',
    name: 'Combat & Defense Manual',
    type: 'combat',
    category: 'Guides',
    description: 'Defending your floating islands and deploying sky militia.',
    icon: '🛡️',
    era: 2,
    details: {
      content: `### 1. Defensive Placement
Since sky islands are separated by clouds, bottle-necks are your greatest defense.
*   **Choke Points**: Place guard towers or archer squads near the island bridges.
*   **Fortifications**: Walls and fortresses block invaders from pillaging residential neighborhoods.

### 2. Unit Synergy
*   **Swordsmen**: Block melee attackers.
*   **Archers**: Defeat flying airships and attack from safety across cliffs.
*   **Airships/Balloons**: Grant aerial reconnaissance and bombard heavy fortifications.

### 3. Experience & Promotions
Units that survive combat accumulate Experience Points. When leveling up, they can be promoted, granting permanent buffs like increased attack range, health recovery, or damage multipliers.`
    },
    relatedIds: ['unit_swordsman', 'unit_archer']
  },
  help_guide: {
    id: 'help_guide',
    name: 'FAQ & Controls Reference',
    type: 'help',
    category: 'Guides',
    description: 'Controls, FAQ, and strategies for Atherion.',
    icon: '❓',
    era: 1,
    details: {
      content: `### Controls Reference
*   **Left Click**: Select building / Place active tool.
*   **Right Click / Drag**: Rotate and pan the camera.
*   **Scroll Wheel**: Zoom camera.
*   **Escape**: Close current modal / Deselect active tool.
*   **Keys 1-9**: Quick-select building tools (Road, House, Park, etc.).
*   **Keyboard L**: Open Library Encyclopedia.

### Frequently Asked Questions
**Q: Why are my buildings not operating?**
A: Ensure they are placed next to a Road, and that you have enough citizens to fulfill the "workforce required" statistic.

**Q: How do I earn research points?**
A: Research points are generated by building observatories or research hubs, or completing achievements.

**Q: How does inflation work?**
A: If you hold too many Coins without spending them, market prices for resources will increase. Spend money on upgrades to keep inflation low.`
    },
    relatedIds: ['gameplay_loop', 'beginner_guide']
  }
};
