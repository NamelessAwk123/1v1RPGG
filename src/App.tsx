/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Swords, Shield, Zap, Heart, Info, RotateCcw, Trophy, ChevronRight, Lock, Star, Sparkles, Map as MapIcon, Layout, Gem, ArrowUpCircle, Gift, Package, Coins, Users, X } from 'lucide-react';
import { HEROES, ITEMS, STAGES, WORLD_MAPS } from './constants';
import { Hero, Item, HeroState, DamageType, BattleLog, Skill, BattleHistoryEntry, UserData, UnlockedHero, Stage, WorldMap, ItemTier, OwnedItem, GlobalUpgrades } from './types';
import BattleArena3D from './components/BattleArena3D';

const TIER_EXP_MULTIPLIER: Record<ItemTier, number> = {
  [ItemTier.BASIC]: 1,
  [ItemTier.SUPERIOR]: 1.5,
  [ItemTier.RARE]: 2,
  [ItemTier.EPIC]: 3,
  [ItemTier.LEGEND]: 5,
  [ItemTier.MYTHIC]: 10,
  [ItemTier.GODLY]: 20,
};

const TIER_BASE_EXP: Record<ItemTier, number> = {
  [ItemTier.BASIC]: 100,
  [ItemTier.SUPERIOR]: 200,
  [ItemTier.RARE]: 500,
  [ItemTier.EPIC]: 1000,
  [ItemTier.LEGEND]: 2500,
  [ItemTier.MYTHIC]: 5000,
  [ItemTier.GODLY]: 10000,
};

const getExpToNextLevel = (level: number, tier: ItemTier) => {
  return Math.floor((level * 100) * TIER_EXP_MULTIPLIER[tier]);
};

const getItemStatWithLevel = (baseStat: number | undefined, level: number) => {
  if (!baseStat) return 0;
  return Math.floor(baseStat * (1 + (level - 1) * 0.1));
};

const ITEM_GACHA_PROBABILITIES = {
  [ItemTier.BASIC]: 0.50,
  [ItemTier.SUPERIOR]: 0.30,
  [ItemTier.RARE]: 0.14,
  [ItemTier.EPIC]: 0.04,
  [ItemTier.LEGEND]: 0.015,
  [ItemTier.MYTHIC]: 0.004,
  [ItemTier.GODLY]: 0.001
};

const DAILY_CHEST_PROBABILITIES = [
  { type: 'gold', amount: 150, weight: 0.30 },
  { type: 'gold', amount: 200, weight: 0.20 },
  { type: 'gold', amount: 300, weight: 0.15 },
  { type: 'gold', amount: 350, weight: 0.10 },
  { type: 'diamond', amount: 10, weight: 0.10 },
  { type: 'diamond', amount: 15, weight: 0.085 },
  { type: 'diamond', amount: 20, weight: 0.05 },
  { type: 'combo', gold: 350, diamond: 20, weight: 0.015 },
];

const TIER_COLORS: Record<string, string> = {
  [ItemTier.BASIC]: 'border-white/20 text-white/60',
  [ItemTier.SUPERIOR]: 'border-emerald-500/50 text-emerald-400',
  [ItemTier.RARE]: 'border-blue-500/50 text-blue-400',
  [ItemTier.EPIC]: 'border-purple-500/50 text-purple-400',
  [ItemTier.LEGEND]: 'border-amber-500/50 text-amber-400',
  [ItemTier.MYTHIC]: 'border-rose-500/50 text-rose-400',
  [ItemTier.GODLY]: 'border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.3)] text-amber-300',
};

const PVP_RANKS = [
  { name: 'Đồng', minPoints: 0, color: 'text-orange-400', icon: '🥉' },
  { name: 'Bạc', minPoints: 100, color: 'text-slate-300', icon: '🥈' },
  { name: 'Vàng', minPoints: 200, color: 'text-yellow-400', icon: '🥇' },
  { name: 'Bạch Kim', minPoints: 300, color: 'text-cyan-300', icon: '💎' },
  { name: 'Kim Cương', minPoints: 400, color: 'text-blue-400', icon: '💠' },
  { name: 'Tinh Anh', minPoints: 500, color: 'text-purple-400', icon: '🌟' },
  { name: 'Cao Thủ', minPoints: 600, color: 'text-rose-500', icon: '👑' },
];

const getRank = (points: number) => {
  for (let i = PVP_RANKS.length - 1; i >= 0; i--) {
    if (points >= PVP_RANKS[i].minPoints) return PVP_RANKS[i];
  }
  return PVP_RANKS[0];
};

const SummoningCircle = ({ color = "amber" }: { color?: "amber" | "emerald" | "rose" }) => {
  const colorClasses = {
    amber: "border-amber-500 shadow-amber-500/50",
    emerald: "border-emerald-500 shadow-emerald-500/50",
    rose: "border-rose-500 shadow-rose-500/50"
  };

  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* Outer Ring */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className={`absolute inset-0 border-4 border-dashed rounded-full opacity-20 ${colorClasses[color]}`}
      />
      {/* Middle Ring */}
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className={`absolute inset-4 border-2 border-double rounded-full opacity-40 ${colorClasses[color]}`}
      />
      {/* Inner Ring */}
      <motion.div 
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{ 
          rotate: { duration: 5, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
        className={`absolute inset-12 border-4 rounded-full shadow-[0_0_30px_rgba(0,0,0,0.5)] flex items-center justify-center ${colorClasses[color]}`}
      >
        <Sparkles className={color === 'amber' ? 'text-amber-400' : color === 'emerald' ? 'text-emerald-400' : 'text-rose-400'} size={48} />
      </motion.div>
      
      {/* Runes/Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ 
            y: [0, -20, 0],
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity, 
            delay: i * 0.25,
            ease: "easeInOut"
          }}
          className={`absolute w-1 h-1 rounded-full ${color === 'amber' ? 'bg-amber-400' : color === 'emerald' ? 'bg-emerald-400' : 'bg-rose-400'}`}
          style={{ 
            left: `${50 + 40 * Math.cos((i * 45 * Math.PI) / 180)}%`,
            top: `${50 + 40 * Math.sin((i * 45 * Math.PI) / 180)}%`
          }}
        />
      ))}
    </div>
  );
};

export default function App() {
  const [gameState, setGameState] = useState<'mode_selection' | 'world_map' | 'map' | 'selection' | 'item_selection' | 'battle' | 'game_over' | 'gacha' | 'item_gacha' | 'forge' | 'global_upgrades' | 'pvp_lobby'>('mode_selection');
  const [gameMode, setGameMode] = useState<'pvp' | 'pve'>('pvp');
  const [selectedMap, setSelectedMap] = useState<WorldMap | null>(null);
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [player1, setPlayer1] = useState<HeroState | null>(null);
  const [player2, setPlayer2] = useState<HeroState | null>(null);
  const [turn, setTurn] = useState<1 | 2>(1);
  const [battleLogs, setBattleLogs] = useState<BattleLog[]>([]);
  const [winner, setWinner] = useState<HeroState | null>(null);
  const [selectedHero, setSelectedHero] = useState<Hero | null>(null);
  const [selectedOwnedItems, setSelectedOwnedItems] = useState<OwnedItem[]>([]);
  const [selectedItems, setSelectedItems] = useState<Item[]>([]);
  const [battleHistory, setBattleHistory] = useState<BattleHistoryEntry[]>([]);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isPresetting, setIsPresetting] = useState<boolean>(false);
  const [damageNumbers, setDamageNumbers] = useState<{ id: string; value: number; type: 'damage' | 'heal' | 'crit'; x: number; y: number }[]>([]);
  const [activeSkill, setActiveSkill] = useState<Skill | 'attack' | null>(null);
  
  // Gacha & Collection State
  const [userData, setUserData] = useState<UserData>(() => {
    const saved = localStorage.getItem('rpg_user_data');
    if (saved) {
      const data = JSON.parse(saved);
      // Fix for existing users who might have 0 stars
      data.unlockedHeroes = data.unlockedHeroes.map((h: any) => ({
        ...h,
        stars: Math.max(1, h.stars || 0)
      }));
      if (!data.clearedStages) data.clearedStages = [];
      if (!data.clearedMaps) data.clearedMaps = [];
      if (data.diamonds === undefined) data.diamonds = 0;
      if (!data.globalUpgrades) {
        data.globalUpgrades = {
          hp: 0,
          attack: 0,
          magic: 0,
          armor: 0,
          magicResist: 0,
          critRate: 0,
          critDamage: 0
        };
      }
      data.ownedItems = (data.ownedItems || []).map((item: any) => ({
        ...item,
        level: item.level || 1,
        exp: item.exp || 0
      }));
      if (data.pvpPoints === undefined) data.pvpPoints = 0;
      if (data.pvpMatchesToday === undefined) data.pvpMatchesToday = 0;
      
      // Reset daily matches if it's a new day
      const now = Date.now();
      const todayDate = new Date(now).toDateString();

      const lastPvPMatch = data.lastPvPMatch || 0;
      const lastPvPMatchDate = new Date(lastPvPMatch).toDateString();
      if (lastPvPMatchDate !== todayDate) {
        data.pvpMatchesToday = 0;
      }

      return data;
    }
    // Khởi đầu với 1 tướng ngẫu nhiên, 500 vàng và không có trang bị
    const initialHeroId = HEROES[Math.floor(Math.random() * HEROES.length)].id;
    return {
      gold: 500,
      diamonds: 0,
      unlockedHeroes: [{ heroId: initialHeroId, stars: 1, copies: 1 }],
      ownedItems: [],
      clearedStages: [],
      clearedMaps: [],
      globalUpgrades: {
        hp: 0,
        attack: 0,
        magic: 0,
        armor: 0,
        magicResist: 0,
        critRate: 0,
        critDamage: 0
      },
      pvpPoints: 0,
      pvpMatchesToday: 0,
    };
  });

  const [gachaResults, setGachaResults] = useState<{ hero: Hero, isNew: boolean }[]>([]);
  const [itemGachaResults, setItemGachaResults] = useState<Item[]>([]);
  const [isGachaRolling, setIsGachaRolling] = useState(false);
  const [isItemGachaRolling, setIsItemGachaRolling] = useState(false);

  // Forge State
  const [forgeMainItem, setForgeMainItem] = useState<OwnedItem | null>(null);
  const [forgeMaterialItems, setForgeMaterialItems] = useState<OwnedItem[]>([]);
  const [isForging, setIsForging] = useState(false);

  useEffect(() => {
    localStorage.setItem('rpg_user_data', JSON.stringify(userData));
  }, [userData]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedHistory = localStorage.getItem('battle_history');
    if (savedHistory) {
      try {
        setBattleHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to load battle history', e);
      }
    }
  }, []);

  // AI Turn Logic
  useEffect(() => {
    if (gameState === 'battle' && turn === 2 && !winner) {
      const timer = setTimeout(() => {
        const ai = player2!;
        const availableSkills = ai.skills.filter(s => s.currentCooldown === 0);
        
        if (availableSkills.length > 0) {
          // AI Logic: 70% chance to use Ultimate if available, otherwise random skill
          const ultimate = availableSkills.find(s => s.isUltimate);
          if (ultimate && Math.random() < 0.7) {
            executeAction(ultimate);
          } else {
            const randomSkill = availableSkills[Math.floor(Math.random() * availableSkills.length)];
            executeAction(randomSkill);
          }
        } else {
          executeAction('attack');
        }
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [turn, gameState, gameMode, winner]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [battleLogs]);

  const selectMode = (mode: 'pvp' | 'pve') => {
    setGameMode(mode);
    if (mode === 'pve') {
      setGameState('world_map');
    } else {
      setGameState('selection');
    }
  };

  const selectMap = (map: WorldMap) => {
    setSelectedMap(map);
    setGameState('map');
  };

  const selectStage = (stage: Stage) => {
    setSelectedStage(stage);
    setGameState('selection');
  };

  const addLog = (message: string, type: BattleLog['type'] = 'info') => {
    setBattleLogs(prev => [...prev, { id: Math.random().toString(), message, type }]);
  };

  const handleHeroSelect = (hero: Hero) => {
    setSelectedHero(hero);
    setSelectedOwnedItems([]);
    setGameState('item_selection');
  };

  const createHeroState = (hero: Hero, ownedItems: OwnedItem[], userData: UserData, stars: number, multiplier: number): HeroState => {
    const totalHp = ownedItems.reduce((acc, oi) => {
      const i = ITEMS.find(item => item.id === oi.itemId)!;
      return acc + getItemStatWithLevel(i.stats.hp, oi.level);
    }, 0);
    const totalAttack = ownedItems.reduce((acc, oi) => {
      const i = ITEMS.find(item => item.id === oi.itemId)!;
      return acc + getItemStatWithLevel(i.stats.attack, oi.level);
    }, 0);
    const totalMagic = ownedItems.reduce((acc, oi) => {
      const i = ITEMS.find(item => item.id === oi.itemId)!;
      return acc + getItemStatWithLevel(i.stats.magic, oi.level);
    }, 0);
    const totalArmor = ownedItems.reduce((acc, oi) => {
      const i = ITEMS.find(item => item.id === oi.itemId)!;
      return acc + getItemStatWithLevel(i.stats.armor, oi.level);
    }, 0);
    const totalMagicResist = ownedItems.reduce((acc, oi) => {
      const i = ITEMS.find(item => item.id === oi.itemId)!;
      return acc + getItemStatWithLevel(i.stats.magicResist, oi.level);
    }, 0);
    const totalCritRate = ownedItems.reduce((acc, oi) => {
      const i = ITEMS.find(item => item.id === oi.itemId)!;
      return acc + (i.stats.critRate || 0);
    }, 0);
    const totalCritDamage = ownedItems.reduce((acc, oi) => {
      const i = ITEMS.find(item => item.id === oi.itemId)!;
      return acc + (i.stats.critDamage || 0);
    }, 0);

    // Global Upgrades
    const gu = userData.globalUpgrades;
    const hpBonus = 1 + (gu.hp * 0.02);
    const attackBonus = 1 + (gu.attack * 0.02);
    const magicBonus = 1 + (gu.magic * 0.02);
    const armorBonus = 1 + (gu.armor * 0.02);
    const magicResistBonus = 1 + (gu.magicResist * 0.02);
    const critRateBonus = 1 + (gu.critRate * 0.02);
    const critDamageBonus = 1 + (gu.critDamage * 0.02);

    const items = ownedItems.map(oi => ITEMS.find(i => i.id === oi.itemId)!);

    return {
      ...hero,
      maxHp: Math.floor((hero.baseHp + totalHp) * multiplier * hpBonus),
      currentHp: Math.floor((hero.baseHp + totalHp) * multiplier * hpBonus),
      items: items,
      activeBuffs: [],
      isStunned: false,
      stunDuration: 0,
      baseAttack: Math.floor((hero.baseAttack + totalAttack) * multiplier * attackBonus),
      baseMagic: Math.floor((hero.baseMagic + totalMagic) * multiplier * magicBonus),
      baseArmor: Math.floor((hero.baseArmor + totalArmor) * multiplier * armorBonus),
      baseMagicResist: Math.floor((hero.baseMagicResist + totalMagicResist) * multiplier * magicResistBonus),
      critRate: ((hero.baseCritRate || 5) + totalCritRate) * critRateBonus,
      critDamage: ((hero.baseCritDamage || 150) + totalCritDamage) * critDamageBonus,
      stars: stars,
      hasImmortalityUsed: false,
      hasEndlessBattleProc: false,
      hasAthenaShield: false,
      athenaShieldAmount: 0,
      activeItemCooldowns: {},
      ownedItemIds: ownedItems.map(oi => oi.id),
      energy: 0,
      isAi: false,
      effects: []
    };
  };

  const startBattle = (hero: Hero, ownedItems: OwnedItem[], stage?: Stage) => {
    const unlocked = userData.unlockedHeroes.find(h => h.heroId === hero.id);
    const stars = unlocked?.stars || 0;
    const multiplier = 1 + (stars * 0.1);

    const heroState = createHeroState(hero, ownedItems, userData, stars, multiplier);

    if (!player1) {
      setPlayer1(heroState);
      const currentStage = stage || selectedStage;
      if (gameMode === 'pve' || stage) {
        const aiHero = currentStage 
          ? HEROES.find(h => h.id === currentStage.aiHeroId) || HEROES[0]
          : HEROES[Math.floor(Math.random() * HEROES.length)];
        
        const aiStars = currentStage ? currentStage.aiStars : 1;
        const difficultyMultiplier = currentStage ? currentStage.difficulty : 1.0;
        const aiMultiplier = (1 + (aiStars * 0.1)) * difficultyMultiplier;
        
        const aiState: HeroState = {
          ...aiHero,
          maxHp: Math.floor(aiHero.baseHp * aiMultiplier),
          currentHp: Math.floor(aiHero.baseHp * aiMultiplier),
          items: [],
          activeBuffs: [],
          isStunned: false,
          stunDuration: 0,
          baseAttack: Math.floor(aiHero.baseAttack * aiMultiplier),
          baseMagic: Math.floor(aiHero.baseMagic * aiMultiplier),
          baseArmor: Math.floor(aiHero.baseArmor * aiMultiplier),
          baseMagicResist: Math.floor(aiHero.baseMagicResist * aiMultiplier),
          critRate: aiHero.baseCritRate || 5,
          critDamage: aiHero.baseCritDamage || 150,
          stars: aiStars,
          hasImmortalityUsed: false,
          hasEndlessBattleProc: false,
          hasAthenaShield: false,
          athenaShieldAmount: 0,
          activeItemCooldowns: {}
        };
        setPlayer2(aiState);
        setGameState('battle');
        addLog(`Trận đấu bắt đầu! Bạn đối đầu với ${aiHero.name} tại ${currentStage?.name || 'Đấu trường'}.`, 'info');
      } else if (gameMode === 'pvp') {
        const aiHero = HEROES[Math.floor(Math.random() * HEROES.length)];
        const rank = getRank(userData.pvpPoints);
        const rankIndex = PVP_RANKS.findIndex(r => r.name === rank.name);
        
        // Difficulty scales with rank: Bronze (0) -> Master (6)
        const pvpMultiplier = 1.0 + (rankIndex * 0.2);
        const aiStars = Math.min(50, 1 + rankIndex * 5);
        const aiMultiplier = (1 + (aiStars * 0.1)) * pvpMultiplier;

        const aiState: HeroState = {
          ...aiHero,
          maxHp: Math.floor(aiHero.baseHp * aiMultiplier),
          currentHp: Math.floor(aiHero.baseHp * aiMultiplier),
          items: [],
          activeBuffs: [],
          isStunned: false,
          stunDuration: 0,
          baseAttack: Math.floor(aiHero.baseAttack * aiMultiplier),
          baseMagic: Math.floor(aiHero.baseMagic * aiMultiplier),
          baseArmor: Math.floor(aiHero.baseArmor * aiMultiplier),
          baseMagicResist: Math.floor(aiHero.baseMagicResist * aiMultiplier),
          critRate: (aiHero.baseCritRate || 5) + (rankIndex * 2),
          critDamage: (aiHero.baseCritDamage || 150) + (rankIndex * 5),
          stars: aiStars,
          hasImmortalityUsed: false,
          hasEndlessBattleProc: false,
          hasAthenaShield: false,
          athenaShieldAmount: 0,
          activeItemCooldowns: {},
          energy: 0,
          isAi: true,
          effects: []
        };
        setPlayer2(aiState);
        setGameState('battle');
        addLog(`Trận đấu PvP bắt đầu! Bạn đối đầu với ${aiHero.name} (Hạng ${rank.name}).`, 'info');
      } else {
        setGameState('selection');
      }
    } else {
      setPlayer2(heroState);
      setGameState('battle');
      addLog('Trận đấu bắt đầu!', 'info');
    }
    
    setSelectedHero(null);
    setSelectedOwnedItems([]);
  };

  const handleItemSelect = (ownedItem: OwnedItem) => {
    const item = ITEMS.find(i => i.id === ownedItem.itemId)!;
    if (selectedHero) {
      // Check if already selected (by instance ID)
      const existingIdx = selectedOwnedItems.findIndex(oi => oi.id === ownedItem.id);
      if (existingIdx !== -1) {
        // Deselect
        setSelectedOwnedItems(selectedOwnedItems.filter(oi => oi.id !== ownedItem.id));
        return;
      }

      // Check if same item TYPE is already selected
      if (selectedOwnedItems.some(oi => oi.itemId === item.id)) {
        addLog('Bạn đã chọn loại trang bị này rồi!', 'info');
        return;
      }
      
      const damageCount = selectedOwnedItems.filter(oi => ITEMS.find(i => i.id === oi.itemId)?.category === 'damage').length;
      const tankCount = selectedOwnedItems.filter(oi => ITEMS.find(i => i.id === oi.itemId)?.category === 'tank').length;

      if (item.category === 'damage' && damageCount >= 2) {
        addLog('Bạn chỉ có thể chọn tối đa 2 món đồ sát thương!', 'info');
        return;
      }
      if (item.category === 'tank' && tankCount >= 2) {
        addLog('Bạn chỉ có thể chọn tối đa 2 món đồ chống chịu!', 'info');
        return;
      }

      const newSelectedOwnedItems = [...selectedOwnedItems, ownedItem];
      
      if (newSelectedOwnedItems.length < 4) {
        setSelectedOwnedItems(newSelectedOwnedItems);
        return;
      }

      if (isPresetting) {
        if (gameMode === 'pvp') {
          setUserData(prev => ({
            ...prev,
            pvpPresetHeroId: selectedHero.id,
            pvpPresetOwnedItemIds: newSelectedOwnedItems.map(oi => oi.id)
          }));
        } else {
          setUserData(prev => ({
            ...prev,
            presetHeroId: selectedHero.id,
            presetOwnedItemIds: newSelectedOwnedItems.map(oi => oi.id)
          }));
        }
        setIsPresetting(false);
        setGameState(gameMode === 'pvp' ? 'pvp_lobby' : 'mode_selection');
        setSelectedHero(null);
        setSelectedOwnedItems([]);
        addLog('Đã lưu đội hình mặc định!', 'info');
        return;
      }

      startBattle(selectedHero, newSelectedOwnedItems);
    }
  };

  const calculateDamage = (attacker: HeroState, defender: HeroState, skill: Skill | 'attack') => {
    let rawDamage = 0;
    let type: DamageType = DamageType.PHYSICAL;

    // Calculate total stats including items and buffs
    const buffAttack = attacker.activeBuffs.reduce((acc, b) => acc + (b.stats?.attack || 0), 0);
    const buffMagic = attacker.activeBuffs.reduce((acc, b) => acc + (b.stats?.magic || 0), 0);

    const totalAttack = attacker.baseAttack + buffAttack;
    const totalMagic = attacker.baseMagic + buffMagic;
    
    const totalArmor = defender.baseArmor + defender.activeBuffs.reduce((acc, b) => acc + (b.stats?.armor || 0), 0);
    const totalMagicResist = defender.baseMagicResist + defender.activeBuffs.reduce((acc, b) => acc + (b.stats?.magicResist || 0), 0);

    if (typeof skill === 'string') {
      // Formula: (base + base * (current_stat / 600) * 0.4) / 2
      rawDamage = (attacker.baseAttack + (attacker.baseAttack * (totalAttack / 600) * 0.4)) / 2;
      type = DamageType.PHYSICAL;
    } else {
      // Formula: base + base * (current_stat / 600)
      // For TRUE damage, use the higher of attack or magic if not specified
      let stat = 0;
      if (skill.type === DamageType.PHYSICAL) {
        stat = totalAttack;
      } else if (skill.type === DamageType.MAGICAL) {
        stat = totalMagic;
      } else {
        // TRUE damage scales with the higher stat
        stat = Math.max(totalAttack, totalMagic);
      }
      
      const scaling = skill.scaling || 0.8;
      rawDamage = skill.damage + (stat * scaling);
      type = skill.type;
    }

    // Critical Hit Logic
    const isCrit = Math.random() * 100 < attacker.critRate;
    if (isCrit) {
      rawDamage = rawDamage * (attacker.critDamage / 100);
    }

    // Blade of Despair: +25% damage if target HP < 50%
    if (attacker.items.some(i => i.id === 'blade_despair') && defender.currentHp < defender.maxHp * 0.5) {
      rawDamage *= 1.25;
    }

    // Endless Battle: Next basic attack x1.5 damage
    if (typeof skill === 'string' && attacker.hasEndlessBattleProc) {
      rawDamage *= 1.5;
    }

    // Divine Glaive: Kill if HP < 7%
    if (attacker.items.some(i => i.id === 'divine_glaive') && defender.currentHp < defender.maxHp * 0.07) {
      rawDamage = defender.currentHp;
    }

    // Apply defense reduction
    if (type === DamageType.PHYSICAL) {
      const reduction = totalArmor / (totalArmor + 100);
      rawDamage = rawDamage * (1 - reduction);
    } else if (type === DamageType.MAGICAL) {
      const reduction = totalMagicResist / (totalMagicResist + 100);
      rawDamage = rawDamage * (1 - reduction);
    }

    // Immunity Logic
    if (defender.activeBuffs.some(b => b.id === 'winter_immune')) {
      rawDamage = 0;
    }
    if (defender.activeBuffs.some(b => b.id === 'won_immune') && (type === DamageType.PHYSICAL || typeof skill === 'string')) {
      rawDamage = 0;
    }

    return { damage: Math.floor(rawDamage), isCrit };
  };

  const executeAction = async (skill: Skill | 'attack') => {
    if (isAnimating) return;
    
    let attacker = turn === 1 ? player1! : player2!;
    let defender = turn === 1 ? player2! : player1!;

    // Check if stunned
    if (attacker.isStunned) {
      addLog(`${attacker.name} đang bị choáng và không thể hành động!`, 'info');
      
      // Update attacker state
      const updatedAttacker = { 
        ...attacker, 
        isStunned: attacker.stunDuration > 1,
        stunDuration: Math.max(0, attacker.stunDuration - 1)
      };

      // Reduce cooldowns even when stunned
      updatedAttacker.skills = updatedAttacker.skills.map(s => 
        s.currentCooldown > 0 ? { ...s, currentCooldown: s.currentCooldown - 1 } : s
      );

      // Reduce buffs duration
      updatedAttacker.activeBuffs = updatedAttacker.activeBuffs
        .map(b => ({ ...b, duration: b.duration - 1 }))
        .filter(b => b.duration > 0);

      if (turn === 1) setPlayer1(updatedAttacker);
      else setPlayer2(updatedAttacker);

      setTurn(turn === 1 ? 2 : 1);
      return;
    }

    setIsAnimating(true);
    setActiveSkill(skill);
    
    let damage = 0;
    let isCrit = false;
    let actionName = '';
    let logType: BattleLog['type'] = 'damage';

    if (typeof skill === 'string') {
      actionName = 'Đánh thường';
      const result = calculateDamage(attacker, defender, 'attack');
      damage = result.damage;
      isCrit = result.isCrit;
    } else {
      actionName = skill.name;
      const result = calculateDamage(attacker, defender, skill);
      damage = result.damage;
      isCrit = result.isCrit;
    }

    // Athena's Shield: Absorbs magic damage
    if (defender.items.some(i => i.id === 'athena_shield') && typeof skill !== 'string' && skill.type === DamageType.MAGICAL) {
      if (!defender.hasAthenaShield) {
        defender.hasAthenaShield = true;
        let shieldAmount = Math.floor(defender.maxHp * 0.25);
        // Oracle: Increase shield by 30%
        if (defender.items.some(i => i.id === 'oracle')) {
          shieldAmount = Math.floor(shieldAmount * 1.3);
        }
        defender.athenaShieldAmount = shieldAmount;
        addLog(`${defender.name} kích hoạt Khiên Thần Athena!`, 'info');
      }
    }

    if (defender.athenaShieldAmount > 0 && typeof skill !== 'string' && skill.type === DamageType.MAGICAL) {
      const absorbed = Math.min(damage, defender.athenaShieldAmount);
      damage -= absorbed;
      defender.athenaShieldAmount -= absorbed;
      addLog(`${defender.name} hấp thụ ${absorbed} sát thương ma pháp bằng khiên!`, 'info');
    }

    // Blade Armor: Reflect 25% physical damage
    let reflectedDamage = 0;
    if (defender.items.some(i => i.id === 'blade_armor') && (typeof skill === 'string' || (typeof skill !== 'string' && skill.type === DamageType.PHYSICAL))) {
      reflectedDamage = Math.floor(damage * 0.25);
    }

    // Endless Battle: Heal 2% HP after proc
    let endlessBattleHeal = 0;
    if (typeof skill === 'string' && attacker.hasEndlessBattleProc) {
      endlessBattleHeal = Math.floor(attacker.maxHp * 0.02);
      // Oracle: Increase heal by 30%
      if (attacker.items.some(i => i.id === 'oracle')) {
        endlessBattleHeal = Math.floor(endlessBattleHeal * 1.3);
      }
      attacker.hasEndlessBattleProc = false;
      addLog(`${attacker.name} hồi ${endlessBattleHeal} HP từ Vô Tận Chiến Thương!`, 'heal');
    } else if (typeof skill !== 'string' && attacker.items.some(i => i.id === 'endless_battle')) {
      attacker.hasEndlessBattleProc = true;
    }

    // Bloodlust Axe: Heal 20% of skill damage
    let bloodlustHeal = 0;
    if (typeof skill !== 'string' && attacker.items.some(i => i.id === 'bloodlust_axe')) {
      bloodlustHeal = Math.floor(damage * 0.2);
      // Oracle: Increase heal by 30%
      if (attacker.items.some(i => i.id === 'oracle')) {
        bloodlustHeal = Math.floor(bloodlustHeal * 1.3);
      }
      addLog(`${attacker.name} hồi ${bloodlustHeal} HP từ Rìu Huyết Chiến!`, 'heal');
    }

    // Ice Queen Wand: Slow enemy
    if (typeof skill !== 'string' && attacker.items.some(i => i.id === 'ice_queen_wand')) {
      defender.activeBuffs.push({
        id: 'ice_queen_slow',
        name: 'Làm chậm',
        duration: 1,
        stats: { attack: -15, magic: -15 }
      });
      addLog(`${defender.name} bị làm chậm bởi Trượng Băng Giá!`, 'info');
    }

    if (isCrit) logType = 'crit';

    // Wait for animation
    await new Promise(resolve => setTimeout(resolve, 800));

    let newDefenderHp = Math.max(0, defender.currentHp - damage);
    
    // Immortality: Resurrect
    if (newDefenderHp <= 0 && defender.items.some(i => i.id === 'immortality') && !defender.hasImmortalityUsed) {
      newDefenderHp = Math.floor(defender.maxHp * 0.1);
      defender.hasImmortalityUsed = true;
      addLog(`${defender.name} đã hồi sinh nhờ Khiên Bất Tử!`, 'info');
    }

    // Add damage numbers
    const damageId = Math.random().toString();
    setDamageNumbers(prev => [...prev, { 
      id: damageId, 
      value: damage, 
      type: isCrit ? 'crit' : 'damage', 
      x: turn === 1 ? 70 : 30, 
      y: 40 
    }]);
    setTimeout(() => setDamageNumbers(prev => prev.filter(d => d.id !== damageId)), 1000);

    // Calculate lifesteal
    const totalLifestealPercent = attacker.items.reduce((acc, item) => acc + (item.stats.lifesteal || 0), 0);
    let lifestealAmount = Math.floor(damage * (totalLifestealPercent / 100));
    
    // Oracle: Increase lifesteal by 30%
    if (attacker.items.some(i => i.id === 'oracle')) {
      lifestealAmount = Math.floor(lifestealAmount * 1.3);
    }
    
    if (lifestealAmount > 0) {
      const healId = Math.random().toString();
      setDamageNumbers(prev => [...prev, { 
        id: healId, 
        value: lifestealAmount, 
        type: 'heal', 
        x: turn === 1 ? 30 : 70, 
        y: 40 
      }]);
      setTimeout(() => setDamageNumbers(prev => prev.filter(d => d.id !== healId)), 1000);
      addLog(`${attacker.name} hút ${lifestealAmount} HP!`, 'heal');
    }

    let updatedDefender = { ...defender, currentHp: newDefenderHp };
    let updatedAttacker: HeroState;

    updatedAttacker = { 
      ...attacker, 
      currentHp: Math.min(attacker.maxHp, attacker.currentHp + lifestealAmount + endlessBattleHeal + bloodlustHeal - reflectedDamage) 
    };

    if (reflectedDamage > 0) {
      addLog(`${attacker.name} nhận ${reflectedDamage} sát thương phản lại từ Giáp Gai!`, 'damage');
    }

    // Update cooldowns
    updatedAttacker.skills = updatedAttacker.skills.map(s => {
      if (typeof skill !== 'string' && s.id === skill.id) {
        let cd = s.cooldown;
        if (s.isUltimate && updatedAttacker.items.some(i => i.id === 'fleeting_time')) {
          cd = Math.ceil(cd * 0.7);
        }
        return { ...s, currentCooldown: cd };
      }
      return { ...s, currentCooldown: Math.max(0, s.currentCooldown - 1) };
    });

    // Update item cooldowns
    const newActiveItemCooldowns = { ...updatedAttacker.activeItemCooldowns };
    Object.keys(newActiveItemCooldowns).forEach(key => {
      if (typeof skill !== 'string' && key === skill.id) {
        newActiveItemCooldowns[key] = skill.cooldown;
      } else {
        newActiveItemCooldowns[key] = Math.max(0, newActiveItemCooldowns[key] - 1);
      }
    });
    updatedAttacker.activeItemCooldowns = newActiveItemCooldowns;

    // Update buffs
    updatedAttacker.activeBuffs = updatedAttacker.activeBuffs
      .map(b => ({ ...b, duration: b.duration - 1 }))
      .filter(b => b.duration > 0);

    if (turn === 1) {
      setPlayer1(updatedAttacker);
      setPlayer2(updatedDefender);
    } else {
      setPlayer2(updatedAttacker);
      setPlayer1(updatedDefender);
    }

    const critText = isCrit ? ' (CHÍ MẠNG!)' : '';
    addLog(`${attacker.name} sử dụng ${actionName}${critText} gây ${damage} sát thương lên ${defender.name}!`, logType);

    if (newDefenderHp <= 0) {
      setTimeout(() => {
        setWinner(attacker);
        setGameState('game_over');
        addLog(`${defender.name} đã gục ngã! ${attacker.name} giành chiến thắng!`, 'info');

        // Thưởng vàng
        const isPlayerWinner = turn === 1;
        setUserData(prev => {
          const isStageWin = isPlayerWinner && gameMode === 'pve' && selectedStage;
          const isPvPWin = isPlayerWinner && gameMode === 'pvp';
          
          let totalGoldEarned = 0;
          let diamondReward = 0;
          let pointsChange = 0;

          if (gameMode === 'pve') {
            const stageReward = isStageWin ? selectedStage!.reward : 0;
            const baseReward = isPlayerWinner ? 100 : 50;
            totalGoldEarned = baseReward + stageReward;
            
            if (isStageWin) {
              if (prev.clearedStages.includes(selectedStage!.id)) {
                diamondReward = 1;
              } else {
                diamondReward = 20;
              }
            }
          } else if (gameMode === 'pvp') {
            if (isPlayerWinner) {
              totalGoldEarned = 200;
              diamondReward = 5;
              pointsChange = 20;
            } else {
              totalGoldEarned = 50;
              diamondReward = 0;
              pointsChange = -10;
            }
          }

          let newPvPPoints = Math.max(0, prev.pvpPoints + pointsChange);
          
          // Check for rank up reward
          const oldRank = getRank(prev.pvpPoints);
          const newRank = getRank(newPvPPoints);
          if (newRank.minPoints > oldRank.minPoints) {
            diamondReward += 30;
          }

          let newClearedStages = [...prev.clearedStages];
          if (isStageWin && !newClearedStages.includes(selectedStage!.id)) {
            newClearedStages.push(selectedStage!.id);
          }

          let newClearedMaps = [...prev.clearedMaps];
          if (isStageWin && selectedMap) {
            const allStagesInMapCleared = selectedMap.stageIds.every(id => 
              id === selectedStage!.id || newClearedStages.includes(id)
            );
            if (allStagesInMapCleared && !newClearedMaps.includes(selectedMap.id)) {
              newClearedMaps.push(selectedMap.id);
            }
          }

          if (gameMode === 'pve' || gameMode === 'pvp') {
            const newEntry: BattleHistoryEntry = {
              id: Math.random().toString(36).substr(2, 9),
              playerHero: player1!.name,
              aiHero: player2!.name,
              result: isPlayerWinner ? 'win' : 'loss',
              timestamp: Date.now(),
              date: new Date().toLocaleDateString(),
              goldEarned: totalGoldEarned,
              playerHpRemaining: turn === 1 ? updatedAttacker.currentHp : updatedDefender.currentHp,
              aiHpRemaining: turn === 1 ? updatedDefender.currentHp : updatedAttacker.currentHp,
            };

            setBattleHistory(prevHistory => {
              const updated = [newEntry, ...prevHistory].slice(0, 10);
              localStorage.setItem('battle_history', JSON.stringify(updated));
              return updated;
            });
          }

          return {
            ...prev,
            gold: prev.gold + totalGoldEarned,
            diamonds: prev.diamonds + diamondReward,
            clearedStages: newClearedStages,
            clearedMaps: newClearedMaps,
            pvpPoints: newPvPPoints,
            lastPvPMatch: gameMode === 'pvp' ? Date.now() : prev.lastPvPMatch,
            pvpMatchesToday: gameMode === 'pvp' ? prev.pvpMatchesToday + 1 : prev.pvpMatchesToday,
          };
        });
        setIsAnimating(false);
        setActiveSkill(null);
      }, 500);
    } else {
      setTimeout(() => {
        setTurn(turn === 1 ? 2 : 1);
        setIsAnimating(false);
        setActiveSkill(null);
      }, 500);
    }
  };

  const handleForge = () => {
    if (!forgeMainItem || forgeMaterialItems.length === 0 || isForging) return;

    setIsForging(true);
    
    setTimeout(() => {
      setUserData(prev => {
        const newOwnedItems = [...prev.ownedItems];
        const mainItemIndex = newOwnedItems.findIndex(oi => oi.id === forgeMainItem.id);
        if (mainItemIndex === -1) return prev;

        const mainItem = { ...newOwnedItems[mainItemIndex] };
        const mainItemBase = ITEMS.find(i => i.id === mainItem.itemId)!;

        let totalExpGained = 0;
        forgeMaterialItems.forEach(mat => {
          const matBase = ITEMS.find(i => i.id === mat.itemId)!;
          const baseExp = TIER_BASE_EXP[matBase.tier];
          // Add 50% of the material's accumulated EXP
          let accumulatedExp = 0;
          for (let l = 1; l < mat.level; l++) {
            accumulatedExp += getExpToNextLevel(l, matBase.tier);
          }
          totalExpGained += Math.floor((baseExp + accumulatedExp + mat.exp) * 0.5);
        });

        mainItem.exp += totalExpGained;

        // Level up logic
        while (mainItem.level < 50 && mainItem.exp >= getExpToNextLevel(mainItem.level, mainItemBase.tier)) {
          mainItem.exp -= getExpToNextLevel(mainItem.level, mainItemBase.tier);
          mainItem.level += 1;
        }

        if (mainItem.level >= 50) {
          mainItem.level = 50;
          mainItem.exp = 0;
        }

        newOwnedItems[mainItemIndex] = mainItem;

        // Remove material items
        const materialIds = forgeMaterialItems.map(m => m.id);
        const filteredItems = newOwnedItems.filter(oi => !materialIds.includes(oi.id));

        return {
          ...prev,
          ownedItems: filteredItems
        };
      });

      setForgeMainItem(null);
      setForgeMaterialItems([]);
      setIsForging(false);
      addLog('Cường hóa thành công!', 'info');
    }, 1000);
  };
  const handleGacha = (count: number = 1) => {
    const cost = count * 50;
    if (userData.gold < cost || isGachaRolling) return;

    setIsGachaRolling(true);
    setGachaResults([]);

    setTimeout(() => {
      const results: { hero: Hero, isNew: boolean }[] = [];
      const cost = count * 50;
      
      // Calculate results outside to avoid StrictMode double-run issues
      let tempUnlocked = [...userData.unlockedHeroes];
      for (let i = 0; i < count; i++) {
        const selectedHero = HEROES[Math.floor(Math.random() * HEROES.length)];
        const existingIndex = tempUnlocked.findIndex(h => h.heroId === selectedHero.id);
        let isNew = false;
        if (existingIndex !== -1) {
          const h = tempUnlocked[existingIndex];
          const newCopies = h.copies + 1;
          const newStars = Math.min(50, newCopies);
          tempUnlocked[existingIndex] = { ...h, copies: newCopies, stars: newStars };
        } else {
          tempUnlocked.push({ heroId: selectedHero.id, stars: 1, copies: 1 });
          isNew = true;
        }
        results.push({ hero: selectedHero, isNew });
      }

      setGachaResults(results);
      setUserData(prev => ({
        ...prev,
        gold: prev.gold - cost,
        unlockedHeroes: tempUnlocked
      }));
      setIsGachaRolling(false);
    }, 2000);
  };

  const rollItemGacha = (count: number = 1) => {
    const cost = count * 50;
    if (userData.gold < cost || isItemGachaRolling) return;

    setIsItemGachaRolling(true);
    setItemGachaResults([]);

    setTimeout(() => {
      const results: Item[] = [];
      for (let i = 0; i < count; i++) {
        const rand = Math.random();
        let tier: ItemTier = ItemTier.BASIC;
        
        let cumulative = 0;
        for (const [t, prob] of Object.entries(ITEM_GACHA_PROBABILITIES)) {
          cumulative += prob;
          if (rand < cumulative) {
            tier = t as ItemTier;
            break;
          }
        }

        const tierItems = ITEMS.filter(item => item.tier === tier);
        const rolledItem = tierItems.length > 0 
          ? tierItems[Math.floor(Math.random() * tierItems.length)]
          : ITEMS[Math.floor(Math.random() * ITEMS.length)];
        results.push(rolledItem);
      }
      
      setItemGachaResults(results);
      
      setUserData(prev => {
        const newOwnedItems = [...(prev.ownedItems || [])];
        
        results.forEach(item => {
          newOwnedItems.push({
            id: Math.random().toString(36).substr(2, 9),
            itemId: item.id,
            level: 1,
            exp: 0
          });
        });

        return {
          ...prev,
          gold: prev.gold - cost,
          ownedItems: newOwnedItems
        };
      });
      
      setIsItemGachaRolling(false);
    }, 1500);
  };

  const upgradeGlobalStat = (stat: keyof GlobalUpgrades) => {
    const currentLevel = userData.globalUpgrades[stat];
    const maxLevel = stat === 'critRate' ? 30 : 100;
    if (currentLevel >= maxLevel) return;

    const cost = 10 + currentLevel * 2;
    if (userData.diamonds < cost) {
      alert('Không đủ kim cương!');
      return;
    }

    setUserData(prev => ({
      ...prev,
      diamonds: prev.diamonds - cost,
      globalUpgrades: {
        ...prev.globalUpgrades,
        [stat]: currentLevel + 1
      }
    }));
  };

  const claimDailyReward = () => {
    const now = Date.now();
    const lastClaim = userData.lastDailyReward || 0;
    const oneDay = 24 * 60 * 60 * 1000;

    if (now - lastClaim < oneDay) {
      const remaining = oneDay - (now - lastClaim);
      const hours = Math.floor(remaining / (60 * 60 * 1000));
      const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
      alert(`Bạn đã nhận quà hôm nay rồi! Thử lại sau ${hours}h ${minutes}m.`);
      return;
    }

    const rand = Math.random();
    let cumulative = 0;
    let reward: any = null;

    for (const r of DAILY_CHEST_PROBABILITIES) {
      cumulative += r.weight;
      if (rand < cumulative) {
        reward = r;
        break;
      }
    }

    if (!reward) reward = DAILY_CHEST_PROBABILITIES[0];

    let goldGain = 0;
    let diamondGain = 0;

    if (reward.type === 'gold') goldGain = reward.amount;
    else if (reward.type === 'diamond') diamondGain = reward.amount;
    else if (reward.type === 'combo') {
      goldGain = reward.gold;
      diamondGain = reward.diamond;
    }

    setUserData(prev => ({
      ...prev,
      gold: prev.gold + goldGain,
      diamonds: prev.diamonds + diamondGain,
      lastDailyReward: now
    }));

    alert(`Chúc mừng! Bạn nhận được: ${goldGain > 0 ? goldGain + ' Vàng' : ''} ${diamondGain > 0 ? (goldGain > 0 ? ' và ' : '') + diamondGain + ' Kim cương' : ''}`);
  };

  const resetGame = () => {
    setGameState('mode_selection');
    setPlayer1(null);
    setPlayer2(null);
    setTurn(1);
    setBattleLogs([]);
    setWinner(null);
    setSelectedHero(null);
    setSelectedItems([]);
    setSelectedStage(null);
    setSelectedMap(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="border-b border-white/10 p-4 flex justify-between items-center bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <Swords className="text-black" size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight uppercase italic">Mythic Duel</h1>
        </div>
        <button 
          onClick={resetGame}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all text-sm font-medium"
        >
          <RotateCcw size={16} /> Làm mới
        </button>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <AnimatePresence mode="wait">
          {gameState === 'mode_selection' && (
            <motion.div 
              key="mode_selection"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="max-w-4xl mx-auto py-20 space-y-12"
            >
              <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left space-y-4">
                  <h2 className="text-6xl font-black tracking-tighter uppercase italic bg-gradient-to-b from-white to-white/20 bg-clip-text text-transparent">
                    Chọn chế độ chơi
                  </h2>
                  <p className="text-white/40 text-lg uppercase tracking-widest font-bold">Thử thách bản thân hoặc đối đầu bạn bè</p>
                </div>
                
                <div className="flex items-center gap-4 bg-white/5 p-6 rounded-[2rem] border border-white/10 backdrop-blur-xl">
                  <div className="text-right space-y-2">
                    <p className="text-[10px] font-black uppercase italic text-white/40">Tài sản của bạn</p>
                    <div className="flex flex-col items-end">
                      <p className="text-3xl font-black italic text-amber-400">{userData.gold} <span className="text-sm">VÀNG</span></p>
                      <p className="text-2xl font-black italic text-blue-400 flex items-center gap-2">
                        {userData.diamonds} <Gem size={18} />
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <button 
                      onClick={() => setGameState('gacha')}
                      className="px-8 py-4 bg-amber-500 text-black font-black uppercase italic rounded-2xl hover:bg-amber-400 transition-all shadow-xl shadow-amber-500/20 flex items-center gap-2"
                    >
                      <Sparkles size={20} />
                      Gacha Tướng
                    </button>
                    <button 
                      onClick={() => setGameState('item_gacha')}
                      className="px-8 py-4 bg-emerald-500 text-black font-black uppercase italic rounded-2xl hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 flex items-center gap-2"
                    >
                      <Shield size={20} />
                      Gacha Trang Bị
                    </button>
                    <button 
                      onClick={() => setGameState('forge')}
                      className="px-8 py-4 bg-purple-500 text-black font-black uppercase italic rounded-2xl hover:bg-purple-400 transition-all shadow-xl shadow-purple-500/20 flex items-center gap-2"
                    >
                      <Zap size={20} />
                      Cường Hóa
                    </button>
                    <button 
                      onClick={() => setGameState('global_upgrades')}
                      className="px-8 py-4 bg-rose-500 text-black font-black uppercase italic rounded-2xl hover:bg-rose-400 transition-all shadow-xl shadow-rose-500/20 flex items-center gap-2"
                    >
                      <ArrowUpCircle size={20} />
                      Nâng Cấp Chung
                    </button>
                    <button 
                      onClick={claimDailyReward}
                      className="px-8 py-4 bg-blue-500 text-black font-black uppercase italic rounded-2xl hover:bg-blue-400 transition-all shadow-xl shadow-blue-500/20 flex items-center gap-2"
                    >
                      <Gift size={20} />
                      Quà Hàng Ngày
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <motion.button
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => selectMode('pve')}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 text-left transition-all hover:border-emerald-500/50 hover:bg-emerald-500/5"
                >
                  <div className="relative z-10 space-y-4">
                    <div className="bg-emerald-500 w-12 h-12 rounded-2xl flex items-center justify-center text-black">
                      <Zap size={24} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold uppercase italic">Đấu với AI</h3>
                      <p className="text-white/50 mt-2">Luyện tập kỹ năng với đối thủ máy thông minh.</p>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Zap size={120} />
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setGameState('pvp_lobby')}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 text-left transition-all hover:border-rose-500/50 hover:bg-rose-500/5"
                >
                  <div className="relative z-10 space-y-4">
                    <div className="bg-rose-500 w-12 h-12 rounded-2xl flex items-center justify-center text-black">
                      <Swords size={24} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold uppercase italic">Đấu Hạng (PvP)</h3>
                      <p className="text-white/50 mt-2">Thử thách bản thân trong đấu trường xếp hạng khốc liệt.</p>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Swords size={120} />
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsPresetting(true);
                    setGameState('selection');
                  }}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 text-left transition-all hover:border-blue-500/50 hover:bg-blue-500/5"
                >
                  <div className="relative z-10 space-y-4">
                    <div className="bg-blue-500 w-12 h-12 rounded-2xl flex items-center justify-center text-black">
                      <Layout size={24} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold uppercase italic">Đội hình</h3>
                      <p className="text-white/50 mt-2">Thiết lập tướng và trang bị mặc định cho trận đấu.</p>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Layout size={120} />
                  </div>
                </motion.button>
              </div>

              {battleHistory.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                    <Trophy className="text-amber-400" size={24} />
                    <h3 className="text-2xl font-bold uppercase italic">Lịch sử đấu (AI)</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {battleHistory.map((entry) => (
                      <div 
                        key={entry.id}
                        className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
                      >
                        <div className="flex items-center gap-6">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Bạn</span>
                            <span className="text-lg font-bold italic uppercase">{entry.playerHero}</span>
                          </div>
                          <div className="flex items-center gap-3 text-white/20">
                            <div className="h-px w-8 bg-current" />
                            <span className="text-xs font-black italic">VS</span>
                            <div className="h-px w-8 bg-current" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">AI</span>
                            <span className="text-lg font-bold italic uppercase">{entry.aiHero}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-8">
                          <div className="text-right">
                            <p className="text-[10px] text-white/40 uppercase font-bold mb-1">Kết quả</p>
                            <span className={`text-sm font-black uppercase italic ${entry.result === 'win' ? 'text-emerald-400' : 'text-rose-400'}`}>
                              {entry.result === 'win' ? 'Chiến thắng' : 'Thất bại'}
                            </span>
                          </div>
                          <div className="text-right hidden sm:block">
                            <p className="text-[10px] text-white/40 uppercase font-bold mb-1">Thời gian</p>
                            <span className="text-xs text-white/60 font-mono">
                              {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(entry.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {gameState === 'pvp_lobby' && (
            <motion.div
              key="pvp_lobby"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-4xl mx-auto space-y-12 py-12"
            >
              <div className="text-center space-y-4">
                <h2 className="text-7xl font-black uppercase italic tracking-tighter text-rose-500">Đấu Trường PvP</h2>
                <div className="flex items-center justify-center gap-4">
                  <div className="px-6 py-2 bg-white/5 rounded-full border border-white/10 flex items-center gap-3">
                    <span className="text-2xl">{getRank(userData.pvpPoints).icon}</span>
                    <span className={`text-xl font-black uppercase italic ${getRank(userData.pvpPoints).color}`}>
                      {getRank(userData.pvpPoints).name}
                    </span>
                    <span className="text-white/40 font-mono">({userData.pvpPoints} Điểm)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-black/40 rounded-[2.5rem] border-2 border-white/10 p-10 space-y-8">
                  <h3 className="text-2xl font-black uppercase italic text-white/60">Thông tin mùa giải</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
                      <span className="text-white/40 font-bold uppercase text-xs">Số trận hôm nay</span>
                      <span className="text-xl font-black italic">{userData.pvpMatchesToday} / 3</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
                      <span className="text-white/40 font-bold uppercase text-xs">Phần thưởng thắng</span>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-yellow-400 font-black">200 <Trophy size={14} /></span>
                        <span className="flex items-center gap-1 text-cyan-400 font-black">5 <Gem size={14} /></span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
                      <span className="text-white/40 font-bold uppercase text-xs">Thưởng lên hạng</span>
                      <span className="flex items-center gap-1 text-cyan-400 font-black">30 <Gem size={14} /></span>
                    </div>
                  </div>
                </div>

                <div className="bg-black/40 rounded-[2.5rem] border-2 border-white/10 p-10 flex flex-col justify-center items-center space-y-8">
                  <div className="w-32 h-32 bg-rose-500/20 rounded-full flex items-center justify-center text-rose-500 animate-pulse">
                    <Swords size={64} />
                  </div>
                  <div className="text-center space-y-2">
                    <h4 className="text-2xl font-black uppercase italic">Sẵn sàng chiến đấu?</h4>
                    <p className="text-white/40 text-sm">Tìm kiếm đối thủ xứng tầm và leo hạng ngay!</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 w-full">
                    <button
                      onClick={() => {
                        if (userData.pvpMatchesToday >= 3) {
                          alert('Bạn đã hết lượt đấu PvP hôm nay! (Tối đa 3 trận/ngày)');
                          return;
                        }
                        setGameMode('pvp');
                        setGameState('selection');
                      }}
                      disabled={userData.pvpMatchesToday >= 3}
                      className={`w-full py-5 rounded-3xl font-black uppercase italic text-xl transition-all ${
                        userData.pvpMatchesToday >= 3
                          ? 'bg-white/5 text-white/20 cursor-not-allowed'
                          : 'bg-rose-500 text-black hover:bg-rose-400 shadow-xl shadow-rose-500/20'
                      }`}
                    >
                      {userData.pvpMatchesToday >= 3 ? 'Hết lượt đấu' : 'Tìm trận đấu'}
                    </button>
                    <button
                      onClick={() => {
                        if (userData.pvpMatchesToday >= 3) {
                          alert('Bạn đã hết lượt đấu PvP hôm nay! (Tối đa 3 trận/ngày)');
                          return;
                        }
                        if (!userData.pvpPresetHeroId) {
                          alert('Bạn chưa cài đặt đội hình mặc định cho PvP!');
                          return;
                        }
                        const hero = HEROES.find(h => h.id === userData.pvpPresetHeroId);
                        if (!hero) return;
                        const ownedItems = (userData.pvpPresetOwnedItemIds || []).map(id => userData.ownedItems.find(oi => oi.id === id)).filter(Boolean) as OwnedItem[];
                        setGameMode('pvp');
                        startBattle(hero, ownedItems);
                      }}
                      disabled={userData.pvpMatchesToday >= 3}
                      className={`w-full py-4 rounded-3xl font-bold uppercase italic text-sm transition-all border-2 ${
                        userData.pvpMatchesToday >= 3
                          ? 'border-white/5 text-white/20 cursor-not-allowed'
                          : 'border-rose-500/50 text-rose-500 hover:bg-rose-500/10'
                      }`}
                    >
                      Sử dụng đội hình mặc định
                    </button>
                    <button
                      onClick={() => {
                        setIsPresetting(true);
                        setGameMode('pvp');
                        setGameState('selection');
                      }}
                      className="w-full py-3 rounded-2xl bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                    >
                      Thiết lập đội hình mặc định
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 rounded-[2.5rem] border-2 border-white/10 p-10 space-y-8">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <Trophy className="text-rose-400" size={24} />
                  <h3 className="text-2xl font-bold uppercase italic">Lịch sử đấu PvP</h3>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {battleHistory.filter(e => e.goldEarned === 200 || e.goldEarned === 50).length > 0 ? (
                    battleHistory.filter(e => e.goldEarned === 200 || e.goldEarned === 50).slice(0, 5).map((entry) => (
                      <div 
                        key={entry.id}
                        className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
                      >
                        <div className="flex items-center gap-6">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Bạn</span>
                            <span className="text-lg font-bold italic uppercase">{entry.playerHero}</span>
                          </div>
                          <div className="flex items-center gap-3 text-white/20">
                            <div className="h-px w-8 bg-current" />
                            <span className="text-xs font-black italic">VS</span>
                            <div className="h-px w-8 bg-current" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Đối thủ</span>
                            <span className="text-lg font-bold italic uppercase">{entry.aiHero}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-8">
                          <div className="text-right">
                            <p className="text-[10px] text-white/40 uppercase font-bold mb-1">Kết quả</p>
                            <span className={`text-sm font-black uppercase italic ${entry.result === 'win' ? 'text-emerald-400' : 'text-rose-400'}`}>
                              {entry.result === 'win' ? '+20 Điểm' : '-10 Điểm'}
                            </span>
                          </div>
                          <div className="text-right hidden sm:block">
                            <p className="text-[10px] text-white/40 uppercase font-bold mb-1">Thời gian</p>
                            <span className="text-xs text-white/60 font-mono">
                              {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 bg-white/5 rounded-3xl border border-dashed border-white/10">
                      <p className="text-white/20 font-bold uppercase italic">Chưa có trận đấu nào</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={() => setGameState('mode_selection')}
                  className="px-12 py-5 bg-white/5 text-white font-black uppercase italic rounded-3xl hover:bg-white/10 transition-all border border-white/10"
                >
                  Quay lại
                </button>
              </div>
            </motion.div>
          )}

      {gameState === 'world_map' && (
            <motion.div
              key="world_map"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 py-10"
            >
              <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-emerald-500 font-bold uppercase tracking-widest text-sm">
                    <MapIcon size={16} /> Chế độ cốt truyện
                  </div>
                  <h2 className="text-5xl font-black tracking-tighter uppercase italic">Chọn khu vực</h2>
                  <p className="text-white/40 max-w-xl">Khám phá các vùng đất mới và chinh phục những thử thách huyền thoại.</p>
                </div>
                <button 
                  onClick={() => setGameState('mode_selection')}
                  className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all text-sm font-bold uppercase italic"
                >
                  Quay lại
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {WORLD_MAPS.map((map) => {
                  const isUnlocked = !map.requiredClearedStageId || userData.clearedStages.includes(map.requiredClearedStageId);
                  const isCleared = userData.clearedMaps.includes(map.id);
                  
                  return (
                    <motion.div
                      key={map.id}
                      whileHover={isUnlocked ? { y: -10, scale: 1.02 } : {}}
                      onClick={() => isUnlocked && selectMap(map)}
                      className={`relative group overflow-hidden rounded-[2.5rem] border-2 cursor-pointer transition-all duration-500 ${
                        isCleared 
                          ? 'border-emerald-500/50 bg-emerald-500/5' 
                          : isUnlocked 
                            ? 'border-white/10 bg-white/5 hover:border-emerald-500/30' 
                            : 'border-white/5 bg-black/40 grayscale opacity-60'
                      }`}
                    >
                      <div className="h-64 overflow-hidden relative">
                        <img 
                          src={map.image} 
                          alt={map.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                        
                        {!isUnlocked && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                            <div className="bg-white/10 p-4 rounded-full border border-white/20">
                              <Lock size={32} className="text-white/40" />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="p-8 space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-3xl font-black uppercase italic tracking-tight">{map.name}</h3>
                            <p className="text-white/40 text-sm mt-1">{map.description}</p>
                          </div>
                          {isCleared && (
                            <div className="bg-emerald-500 p-2 rounded-xl shadow-lg shadow-emerald-500/20">
                              <Trophy size={16} className="text-black" />
                            </div>
                          )}
                        </div>
                        
                        {!isUnlocked && map.requiredClearedStageId && (
                          <p className="text-rose-400 text-xs font-bold uppercase italic">
                            Yêu cầu: Vượt qua màn {map.requiredClearedStageId}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {gameState === 'map' && selectedMap && (
            <motion.div
              key="map"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 py-10"
            >
              <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-emerald-500 font-bold uppercase tracking-widest text-sm">
                    <MapIcon size={16} /> {selectedMap.name}
                  </div>
                  <h2 className="text-5xl font-black tracking-tighter uppercase italic">Chọn màn chơi</h2>
                  <p className="text-white/40 max-w-xl">{selectedMap.description}</p>
                </div>
                <button 
                  onClick={() => setGameState('world_map')}
                  className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all text-sm font-bold uppercase italic"
                >
                  Quay lại bản đồ
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {selectedMap.stageIds.map((stageId, index) => {
                  const stage = STAGES.find(s => s.id === stageId)!;
                  const isUnlocked = index === 0 || userData.clearedStages.includes(selectedMap.stageIds[index - 1]);
                  const isCleared = userData.clearedStages.includes(stage.id);
                  
                  return (
                    <motion.div
                      key={stage.id}
                      whileHover={isUnlocked ? { y: -10, scale: 1.02 } : {}}
                      className={`relative group overflow-hidden rounded-[2.5rem] border-2 transition-all duration-500 ${
                        isCleared 
                          ? 'border-emerald-500/50 bg-emerald-500/5' 
                          : isUnlocked 
                            ? 'border-white/10 bg-white/5 hover:border-emerald-500/30' 
                            : 'border-white/5 bg-black/40 grayscale opacity-60'
                      }`}
                    >
                      {/* Stage Image/Background */}
                      <div className="h-48 overflow-hidden relative">
                        <img 
                          src={stage.image} 
                          alt={stage.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                        
                        {/* Difficulty Badge */}
                        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest">
                          Độ khó: {stage.difficulty.toFixed(1)}x
                        </div>

                        {!isUnlocked && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                            <div className="bg-white/10 p-4 rounded-full border border-white/20">
                              <Lock size={32} className="text-white/40" />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="p-8 space-y-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-2xl font-black uppercase italic tracking-tight">{stage.name}</h3>
                            <p className="text-white/40 text-sm line-clamp-2 mt-1">{stage.description}</p>
                          </div>
                          {isCleared && (
                            <div className="bg-emerald-500 p-2 rounded-xl shadow-lg shadow-emerald-500/20">
                              <Trophy size={16} className="text-black" />
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                          <div className="space-y-1">
                            <p className="text-[10px] font-bold uppercase text-white/20 tracking-widest">Phần thưởng</p>
                            <p className="text-amber-400 font-black italic">{stage.reward} VÀNG</p>
                          </div>
                          
                          {isUnlocked && !isCleared ? (
                            <div className="flex flex-col gap-2">
                              <button
                                onClick={() => selectStage(stage)}
                                className="bg-emerald-500 text-black hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 px-6 py-3 rounded-2xl font-black uppercase italic transition-all"
                              >
                                Thách đấu
                              </button>
                              {userData.presetHeroId && userData.presetOwnedItemIds && userData.presetOwnedItemIds.length === 4 && (
                                <button
                                  onClick={() => {
                                    const hero = HEROES.find(h => h.id === userData.presetHeroId);
                                    const ownedItems = userData.presetOwnedItemIds?.map(id => userData.ownedItems.find(oi => oi.id === id)).filter(Boolean) as OwnedItem[];
                                    if (hero && ownedItems.length === 4) {
                                      setGameMode('pve');
                                      setSelectedStage(stage);
                                      startBattle(hero, ownedItems, stage);
                                    } else {
                                      addLog('Đội hình mặc định không hợp lệ!', 'info');
                                    }
                                  }}
                                  className="px-6 py-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[10px] font-black uppercase italic hover:bg-blue-500 hover:text-black transition-all"
                                >
                                  Vào trận (Mặc định)
                                </button>
                              )}
                            </div>
                          ) : isCleared ? (
                            <div className="px-6 py-3 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-black uppercase italic text-center text-sm">
                              Đã hoàn thành
                            </div>
                          ) : (
                            <div className="text-[10px] font-bold uppercase text-white/20 italic">
                              Chưa mở khóa
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Progress Indicator */}
                      <div className="absolute top-4 left-4 flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${isCleared ? 'bg-emerald-500' : isUnlocked ? 'bg-amber-500' : 'bg-white/20'}`} />
                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Màn {stage.id}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {gameState === 'selection' && (
            <motion.div 
              key="selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="space-y-2">
                {isPresetting && (
                  <div className="inline-block px-4 py-1 rounded-full bg-blue-500/20 border border-blue-500/50 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-4">
                    Chế độ: Thiết lập đội hình mặc định
                  </div>
                )}
                <h2 className="text-5xl font-black uppercase italic tracking-tighter">
                  {isPresetting ? 'Chọn tướng mặc định' : player1 ? 'Người chơi 2 chọn tướng' : 'Người chơi 1 chọn tướng'}
                </h2>
                <p className="text-white/40 font-bold uppercase text-xs tracking-widest">Sẵn sàng cho cuộc chiến sinh tử</p>
                {gameMode === 'pvp' && !isPresetting && (
                  <button
                    onClick={() => {
                      setIsPresetting(true);
                      setGameMode('pvp');
                    }}
                    className="mt-4 px-6 py-2 bg-rose-500/20 border border-rose-500/50 text-rose-500 text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-rose-500 hover:text-black transition-all"
                  >
                    Thiết lập đội hình mặc định PvP
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {HEROES.map((hero) => {
                  const unlocked = userData.unlockedHeroes.find(h => h.heroId === hero.id);
                  const isLocked = !unlocked;
                  const isSelected = player1?.id === hero.id;

                  return (
                    <motion.div
                      key={hero.id}
                      whileHover={!isLocked && !isSelected ? { scale: 1.05, y: -5 } : {}}
                      whileTap={!isLocked && !isSelected ? { scale: 0.95 } : {}}
                      onClick={() => !isLocked && !isSelected && handleHeroSelect(hero)}
                      className={`relative group cursor-pointer overflow-hidden rounded-2xl border-2 transition-all ${
                        isLocked 
                          ? 'border-white/5 grayscale opacity-50' 
                          : isSelected 
                            ? 'border-white/10 opacity-50 grayscale' 
                            : 'border-white/10 hover:border-emerald-500/50'
                      }`}
                    >
                      <img 
                        src={hero.image} 
                        alt={hero.name} 
                        className="w-full aspect-[2/3] object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
                      
                      {isLocked && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px]">
                          <Lock size={40} className="text-white/20 mb-2" />
                          <span className="text-[10px] font-black uppercase italic text-white/40">Chưa sở hữu</span>
                        </div>
                      )}

                      {!isLocked && unlocked.stars > 0 && (
                        <div className="absolute top-2 right-2 flex flex-wrap justify-end gap-0.5 z-10 max-w-[60px]">
                          {[...Array(((unlocked.stars - 1) % 10) + 1)].map((_, i) => {
                            const tier = Math.floor((unlocked.stars - 1) / 10);
                            const colors = [
                              'fill-white text-white',
                              'fill-emerald-400 text-emerald-400',
                              'fill-blue-400 text-blue-400',
                              'fill-purple-400 text-purple-400',
                              'fill-rose-500 text-rose-500'
                            ];
                            return <Star key={i} size={10} className={colors[tier] || colors[4]} />;
                          })}
                        </div>
                      )}

                      {/* Hero Info Overlay */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 p-4 flex flex-col justify-end space-y-3">
                        <div className="grid grid-cols-2 gap-2 text-[10px] font-bold uppercase">
                          <div className="flex items-center gap-1 text-rose-400"><Heart size={10} /> {hero.baseHp}</div>
                          <div className="flex items-center gap-1 text-emerald-400"><Swords size={10} /> {hero.baseAttack}</div>
                          <div className="flex items-center gap-1 text-blue-400"><Zap size={10} /> {hero.baseMagic}</div>
                          <div className="flex items-center gap-1 text-slate-400"><Shield size={10} /> {hero.baseArmor}</div>
                        </div>
                        <div className="space-y-1 overflow-y-auto max-h-[120px] scrollbar-hide">
                          <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest sticky top-0 bg-black/80 py-1">Kỹ năng:</p>
                          {hero.skills.map(skill => (
                            <div key={skill.id} className="text-[9px] border-b border-white/5 pb-1 mb-1 flex gap-2 items-start">
                              <img 
                                src={skill.image} 
                                alt={skill.name} 
                                className="w-6 h-6 rounded bg-white/10 object-cover shrink-0"
                                referrerPolicy="no-referrer"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center">
                                  <span className={skill.isUltimate ? 'text-amber-400 font-bold' : 'text-white/80'}>{skill.name}</span>
                                  <span className="text-emerald-400 font-mono">DMG: {skill.damage}</span>
                                </div>
                                <p className="text-[8px] text-white/50 leading-tight italic line-clamp-1">{skill.description}</p>
                                <div className="text-[8px] text-white/30 flex justify-end gap-2 mt-0.5">
                                  <span>CD: {skill.cooldown}s</span>
                                  <span>{skill.type}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1 group-hover:opacity-0 transition-opacity">
                        <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">{hero.title}</p>
                        <h3 className="text-xl font-bold uppercase italic">{hero.name}</h3>
                      </div>
                      {isSelected && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                          <p className="font-bold uppercase tracking-tighter text-white/40">Đã chọn</p>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={() => {
                    setGameState('mode_selection');
                    setIsPresetting(false);
                    setPlayer1(null);
                    setPlayer2(null);
                  }}
                  className="px-8 py-4 bg-white/5 text-white font-black uppercase italic rounded-2xl hover:bg-white/10 transition-all border border-white/10"
                >
                  {isPresetting ? 'Hủy thiết lập' : 'Quay lại trang chủ'}
                </button>
              </div>
            </motion.div>
          )}

          {gameState === 'gacha' && (
            <motion.div 
              key="gacha"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-6xl mx-auto space-y-12 py-12"
            >
              <div className="text-center space-y-4">
                <h2 className="text-7xl font-black uppercase italic tracking-tighter">Triệu hồi</h2>
                <p className="text-white/40 font-bold uppercase text-xs tracking-widest">Dùng Vàng để triệu hồi anh hùng mới</p>
                
                <div className="flex flex-col items-center gap-4">
                  <div className="inline-flex items-center gap-2 px-6 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full">
                    <span className="text-amber-400 font-black italic">{userData.gold} VÀNG</span>
                  </div>
                </div>
              </div>

              <div className={`relative min-h-[400px] rounded-[3rem] overflow-hidden border-2 border-white/10 bg-black/40 flex items-center justify-center p-8`}>
                <AnimatePresence mode="wait">
                  {isGachaRolling ? (
                    <motion.div 
                      key="rolling"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center gap-8"
                    >
                      <SummoningCircle color="amber" />
                      <div className="text-center space-y-2">
                        <p className="text-2xl font-black uppercase italic tracking-[0.2em] text-amber-400 animate-pulse">Đang triệu hồi...</p>
                        <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Các vì sao đang hội tụ</p>
                      </div>
                    </motion.div>
                  ) : gachaResults.length > 0 ? (
                    <motion.div 
                      key="result"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="w-full space-y-8"
                    >
                      <div className={`grid gap-4 ${gachaResults.length === 1 ? 'place-items-center' : 'grid-cols-2 md:grid-cols-5'}`}>
                        {gachaResults.map(({ hero, isNew }, idx) => (
                          <motion.div
                            key={`${hero.id}-${idx}`}
                            initial={{ opacity: 0, scale: 0.5, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative group"
                          >
                            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 shadow-lg transition-all duration-500 border-white/20 shadow-white/5">
                              <img src={hero.image} alt={hero.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              
                              {/* New Badge */}
                              {isNew && (
                                <motion.div 
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: "spring", delay: idx * 0.1 + 0.5 }}
                                  className="absolute top-2 right-2 bg-emerald-500 text-black text-[8px] font-black px-2 py-0.5 rounded-full z-20 shadow-lg shadow-emerald-500/50"
                                >
                                  NEW!
                                </motion.div>
                              )}

                              {/* Stars on Gacha Result */}
                              <div className="absolute top-10 right-2 flex flex-wrap justify-end gap-0.5 z-10 max-w-[40px]">
                                {(() => {
                                  const unlocked = userData.unlockedHeroes.find(h => h.heroId === hero.id);
                                  const stars = unlocked?.stars || 1;
                                  const tier = Math.floor((stars - 1) / 10);
                                  const colors = [
                                    'fill-white text-white',
                                    'fill-emerald-400 text-emerald-400',
                                    'fill-blue-400 text-blue-400',
                                    'fill-purple-400 text-purple-400',
                                    'fill-rose-500 text-rose-500'
                                  ];
                                  return [...Array(((stars - 1) % 10) + 1)].map((_, i) => (
                                    <Star key={i} size={8} className={colors[tier] || colors[4]} />
                                  ));
                                })()}
                              </div>

                              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                              <div className="absolute bottom-3 left-3 right-3 text-center">
                                <p className="text-[8px] font-black text-amber-400 uppercase tracking-widest mb-0.5">{hero.title}</p>
                                <h3 className="text-sm font-black uppercase italic text-white truncate">{hero.name}</h3>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      
                      <div className="flex flex-wrap justify-center gap-4">
                        <button 
                          onClick={() => handleGacha(1)}
                          disabled={userData.gold < 50}
                          className="px-8 py-4 bg-amber-500 text-black font-black uppercase italic rounded-2xl hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20 disabled:opacity-50"
                        >
                          Triệu hồi tiếp (50)
                        </button>
                        <button 
                          onClick={() => handleGacha(10)}
                          disabled={userData.gold < 500}
                          className="px-8 py-4 bg-amber-600 text-black font-black uppercase italic rounded-2xl hover:bg-amber-500 transition-all shadow-lg shadow-amber-600/20 disabled:opacity-50"
                        >
                          Triệu hồi x10 (500)
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="text-center space-y-8">
                      <div className="w-32 h-32 mx-auto bg-white/5 rounded-full flex items-center justify-center border-2 border-dashed border-white/20">
                        <Sparkles size={48} className="text-white/20" />
                      </div>
                      <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <button 
                          onClick={() => handleGacha(1)}
                          disabled={userData.gold < 50}
                          className={`px-12 py-6 rounded-3xl font-black uppercase italic text-2xl transition-all ${
                            userData.gold >= 50 
                              ? 'bg-amber-500 text-black hover:bg-amber-400 shadow-xl shadow-amber-500/20' 
                              : 'bg-white/5 text-white/20 cursor-not-allowed border border-white/10'
                          }`}
                        >
                          Triệu hồi x1 (50)
                        </button>
                        <button 
                          onClick={() => handleGacha(10)}
                          disabled={userData.gold < 500}
                          className={`px-12 py-6 rounded-3xl font-black uppercase italic text-2xl transition-all ${
                            userData.gold >= 500 
                              ? 'bg-amber-600 text-black hover:bg-amber-500 shadow-xl shadow-amber-600/20' 
                              : 'bg-white/5 text-white/20 cursor-not-allowed border border-white/10'
                          }`}
                        >
                          Triệu hồi x10 (500)
                        </button>
                      </div>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={() => {
                    setGameState('mode_selection');
                    setGachaResults([]);
                  }}
                  className="px-8 py-4 bg-white/5 text-white font-black uppercase italic rounded-2xl hover:bg-white/10 transition-all border border-white/10"
                >
                  Quay lại trang chủ
                </button>
              </div>
            </motion.div>
          )}

          {gameState === 'item_gacha' && (
            <motion.div 
              key="item_gacha"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-6xl mx-auto space-y-12 py-12"
            >
              <div className="text-center space-y-4">
                <h2 className="text-7xl font-black uppercase italic tracking-tighter text-emerald-500">Kho Báu</h2>
                <p className="text-white/40 font-bold uppercase text-xs tracking-widest">Tìm kiếm những trang bị thần thoại</p>
                
                <div className="flex flex-col items-center gap-4">
                  <div className="inline-flex items-center gap-2 px-6 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                    <span className="text-emerald-400 font-black italic">{userData.gold} VÀNG</span>
                  </div>

                  {/* Item Drop Rates Display */}
                  <div className="flex flex-wrap justify-center gap-3 text-[8px] font-black uppercase italic tracking-widest bg-white/5 p-3 rounded-2xl border border-white/10 max-w-2xl">
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      <span className="text-white/60">Basic: {ITEM_GACHA_PROBABILITIES[ItemTier.BASIC] * 100}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span className="text-emerald-400">Superior: {ITEM_GACHA_PROBABILITIES[ItemTier.SUPERIOR] * 100}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span className="text-blue-400">Rare: {ITEM_GACHA_PROBABILITIES[ItemTier.RARE] * 100}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      <span className="text-purple-400">Epic: {ITEM_GACHA_PROBABILITIES[ItemTier.EPIC] * 100}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span className="text-amber-400">Legend: {ITEM_GACHA_PROBABILITIES[ItemTier.LEGEND] * 100}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      <span className="text-rose-400">Mythic: {ITEM_GACHA_PROBABILITIES[ItemTier.MYTHIC] * 100}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_5px_rgba(252,211,77,0.5)]" />
                      <span className="text-amber-300">Godly: {ITEM_GACHA_PROBABILITIES[ItemTier.GODLY] * 100}%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`relative min-h-[400px] rounded-[3rem] overflow-hidden border-2 border-white/10 bg-black/40 flex items-center justify-center p-8`}>
                <AnimatePresence mode="wait">
                  {isItemGachaRolling ? (
                    <motion.div 
                      key="rolling"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center gap-8"
                    >
                      <SummoningCircle color="emerald" />
                      <div className="text-center space-y-2">
                        <p className="text-2xl font-black uppercase italic tracking-[0.2em] text-emerald-400 animate-pulse">Đang tìm kiếm...</p>
                        <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Kho báu cổ đại đang mở ra</p>
                      </div>
                    </motion.div>
                  ) : itemGachaResults.length > 0 ? (
                    <motion.div 
                      key="result"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="w-full space-y-8"
                    >
                      <div className={`grid gap-4 ${itemGachaResults.length === 1 ? 'place-items-center' : 'grid-cols-2 md:grid-cols-5'}`}>
                        {itemGachaResults.map((item, idx) => (
                          <motion.div
                            key={`${item.id}-${idx}`}
                            initial={{ opacity: 0, scale: 0.5, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative group"
                          >
                            <div className={`relative aspect-square rounded-2xl overflow-hidden border-2 bg-white/5 p-4 flex flex-col items-center justify-center text-center ${TIER_COLORS[item.tier]}`}>
                                <img src={item.image} alt={item.name} className="w-16 h-16 object-contain mb-2" referrerPolicy="no-referrer" />
                                <p className="text-[8px] font-black uppercase tracking-widest mb-1 opacity-60">{item.tier}</p>
                                <h3 className="text-xs font-black uppercase italic truncate w-full">{item.name}</h3>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      
                      <div className="flex flex-wrap justify-center gap-4">
                        <button 
                          onClick={() => rollItemGacha(1)}
                          disabled={userData.gold < 50}
                          className="px-8 py-4 bg-emerald-500 text-black font-black uppercase italic rounded-2xl hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50"
                        >
                          Mở tiếp (50)
                        </button>
                        <button 
                          onClick={() => rollItemGacha(10)}
                          disabled={userData.gold < 500}
                          className="px-8 py-4 bg-emerald-600 text-black font-black uppercase italic rounded-2xl hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/20 disabled:opacity-50"
                        >
                          Mở x10 (500)
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="text-center space-y-8">
                      <div className="w-32 h-32 mx-auto bg-white/5 rounded-full flex items-center justify-center border-2 border-dashed border-white/20">
                        <Shield size={48} className="text-white/20" />
                      </div>
                      <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <button 
                          onClick={() => rollItemGacha(1)}
                          disabled={userData.gold < 50}
                          className={`px-12 py-6 rounded-3xl font-black uppercase italic text-2xl transition-all ${
                            userData.gold >= 50 
                              ? 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-xl shadow-emerald-500/20' 
                              : 'bg-white/5 text-white/20 cursor-not-allowed border border-white/10'
                          }`}
                        >
                          Mở x1 (50)
                        </button>
                        <button 
                          onClick={() => rollItemGacha(10)}
                          disabled={userData.gold < 500}
                          className={`px-12 py-6 rounded-3xl font-black uppercase italic text-2xl transition-all ${
                            userData.gold >= 500 
                              ? 'bg-emerald-600 text-black hover:bg-emerald-500 shadow-xl shadow-emerald-600/20' 
                              : 'bg-white/5 text-white/20 cursor-not-allowed border border-white/10'
                          }`}
                        >
                          Mở x10 (500)
                        </button>
                      </div>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={() => {
                    setGameState('mode_selection');
                    setItemGachaResults([]);
                  }}
                  className="px-8 py-4 bg-white/5 text-white font-black uppercase italic rounded-2xl hover:bg-white/10 transition-all border border-white/10"
                >
                  Quay lại trang chủ
                </button>
              </div>
            </motion.div>
          )}

          {gameState === 'global_upgrades' && (
            <motion.div 
              key="global_upgrades"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto py-12 space-y-12"
            >
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] font-black uppercase tracking-[0.2em]">
                  <ArrowUpCircle size={12} /> Hệ thống nâng cấp
                </div>
                <h2 className="text-7xl font-black uppercase italic tracking-tighter text-rose-500">Nâng Cấp Chung</h2>
                <p className="text-white/40 font-bold uppercase text-xs tracking-widest">Tăng vĩnh viễn chỉ số cho tất cả các tướng</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(Object.keys(userData.globalUpgrades) as Array<keyof GlobalUpgrades>).map((stat) => {
                  const level = userData.globalUpgrades[stat];
                  const maxLevel = stat === 'critRate' ? 30 : 100;
                  const cost = 10 + level * 2;
                  const bonus = level * 2;
                  
                  const statLabels: Record<keyof GlobalUpgrades, string> = {
                    hp: 'Máu tối đa',
                    attack: 'Sát thương vật lý',
                    magic: 'Sát thương phép',
                    armor: 'Giáp vật lý',
                    magicResist: 'Kháng phép',
                    critRate: 'Tỉ lệ chí mạng',
                    critDamage: 'Sát thương chí mạng'
                  };

                  return (
                    <div 
                      key={stat as string}
                      className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6 hover:border-rose-500/30 transition-all group"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-2xl font-black uppercase italic text-white/80">{statLabels[stat]}</h3>
                          <p className="text-rose-400 font-black italic">+{bonus}% <span className="text-[10px] text-white/20 uppercase not-italic ml-2">Hiện tại</span></p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Cấp độ</p>
                          <p className="text-2xl font-black italic text-white">{level}<span className="text-white/20">/{maxLevel}</span></p>
                        </div>
                      </div>

                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(level / maxLevel) * 100}%` }}
                          className="h-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]"
                        />
                      </div>

                      <button
                        onClick={() => upgradeGlobalStat(stat)}
                        disabled={level >= maxLevel || userData.diamonds < cost}
                        className={`w-full py-4 rounded-2xl font-black uppercase italic flex items-center justify-center gap-3 transition-all ${
                          level >= maxLevel 
                            ? 'bg-white/5 text-white/20 cursor-not-allowed' 
                            : userData.diamonds >= cost
                              ? 'bg-rose-500 text-black hover:bg-rose-400 shadow-lg shadow-rose-500/20'
                              : 'bg-rose-500/20 text-rose-500/40 cursor-not-allowed border border-rose-500/20'
                        }`}
                      >
                        {level >= maxLevel ? (
                          'Đã đạt cấp tối đa'
                        ) : (
                          <>
                            Nâng cấp ({cost} <Gem size={16} />)
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={() => setGameState('mode_selection')}
                  className="px-12 py-5 bg-white/5 text-white font-black uppercase italic rounded-3xl hover:bg-white/10 transition-all border border-white/10"
                >
                  Quay lại trang chủ
                </button>
              </div>
            </motion.div>
          )}

          {gameState === 'forge' && (
            <motion.div 
              key="forge"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-6xl mx-auto space-y-12 py-12"
            >
              <div className="text-center space-y-4">
                <h2 className="text-7xl font-black uppercase italic tracking-tighter text-purple-500">Lò Rèn</h2>
                <p className="text-white/40 font-bold uppercase text-xs tracking-widest">Nâng cấp sức mạnh trang bị của bạn</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Item Selection */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-black/40 rounded-[2rem] border-2 border-white/10 p-8 min-h-[400px]">
                    <h3 className="text-xl font-black uppercase italic mb-6 text-white/60">Chọn trang bị chính</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {userData.ownedItems.map(oi => {
                        const item = ITEMS.find(i => i.id === oi.itemId)!;
                        const isMain = forgeMainItem?.id === oi.id;
                        const isMaterial = forgeMaterialItems.some(m => m.id === oi.id);
                        
                        return (
                          <button
                            key={oi.id}
                            onClick={() => {
                              if (isMaterial) return;
                              setForgeMainItem(isMain ? null : oi);
                            }}
                            className={`relative p-4 rounded-2xl border-2 transition-all text-left ${
                              isMain ? 'border-purple-500 bg-purple-500/10' : 
                              isMaterial ? 'border-white/5 bg-white/2 opacity-20 cursor-not-allowed' :
                              `${TIER_COLORS[item.tier]} bg-white/5 hover:border-white/30`
                            }`}
                          >
                            <img src={item.image} alt={item.name} className="w-12 h-12 object-contain mb-2" referrerPolicy="no-referrer" />
                            <p className="text-xs font-black uppercase italic truncate">{item.name}</p>
                            <div className="flex justify-between items-center mt-1">
                              <p className="text-[10px] text-white/40 font-bold">Cấp {oi.level}</p>
                              <p className="text-[8px] font-black uppercase opacity-60">{item.tier}</p>
                            </div>
                            <div className="mt-2 space-y-0.5">
                              {item.stats.hp && <p className="text-[8px] text-emerald-400">+{getItemStatWithLevel(item.stats.hp, oi.level)} HP</p>}
                              {item.stats.attack && <p className="text-[8px] text-rose-400">+{getItemStatWithLevel(item.stats.attack, oi.level)} ATK</p>}
                              {item.stats.magic && <p className="text-[8px] text-blue-400">+{getItemStatWithLevel(item.stats.magic, oi.level)} MAG</p>}
                            </div>
                            {isMain && <div className="absolute top-2 right-2 w-2 h-2 bg-purple-500 rounded-full animate-pulse" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-black/40 rounded-[2rem] border-2 border-white/10 p-8">
                    <h3 className="text-xl font-black uppercase italic mb-6 text-white/60">Chọn nguyên liệu (Trang bị sẽ bị mất)</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {userData.ownedItems.map(oi => {
                        const item = ITEMS.find(i => i.id === oi.itemId)!;
                        const isMain = forgeMainItem?.id === oi.id;
                        const isMaterial = forgeMaterialItems.some(m => m.id === oi.id);
                        
                        return (
                          <button
                            key={oi.id}
                            onClick={() => {
                              if (isMain) return;
                              if (isMaterial) {
                                setForgeMaterialItems(prev => prev.filter(m => m.id !== oi.id));
                              } else {
                                setForgeMaterialItems(prev => [...prev, oi]);
                              }
                            }}
                            className={`relative p-4 rounded-2xl border-2 transition-all text-left ${
                              isMaterial ? 'border-rose-500 bg-rose-500/10' : 
                              isMain ? 'border-white/5 bg-white/2 opacity-20 cursor-not-allowed' :
                              `${TIER_COLORS[item.tier]} bg-white/5 hover:border-white/30`
                            }`}
                          >
                            <img src={item.image} alt={item.name} className="w-10 h-10 object-contain mb-2" referrerPolicy="no-referrer" />
                            <p className="text-[10px] font-black uppercase italic truncate">{item.name}</p>
                            <div className="flex justify-between items-center">
                              <p className="text-[8px] text-white/40 font-bold">Cấp {oi.level}</p>
                              <p className="text-[6px] font-black uppercase opacity-60">{item.tier}</p>
                            </div>
                            {isMaterial && <div className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Forge Summary */}
                <div className="space-y-6">
                  <div className="bg-purple-500/10 rounded-[2rem] border-2 border-purple-500/20 p-8 sticky top-8">
                    <h3 className="text-2xl font-black uppercase italic mb-8 text-purple-400">Kết quả dự kiến</h3>
                    
                    {forgeMainItem ? (
                      <div className="space-y-8">
                        <div className="flex items-center gap-4">
                          <div className="w-20 h-20 bg-white/5 rounded-2xl border-2 border-purple-500/50 p-2">
                            <img src={ITEMS.find(i => i.id === forgeMainItem.itemId)?.image} alt="Main" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <p className="text-xl font-black uppercase italic">{ITEMS.find(i => i.id === forgeMainItem.itemId)?.name}</p>
                            <p className="text-purple-400 font-bold">Cấp {forgeMainItem.level} → {
                              (() => {
                                let tempLevel = forgeMainItem.level;
                                let tempExp = forgeMainItem.exp;
                                const mainItemBase = ITEMS.find(i => i.id === forgeMainItem.itemId)!;
                                
                                let totalExpGained = 0;
                                forgeMaterialItems.forEach(mat => {
                                  const matBase = ITEMS.find(i => i.id === mat.itemId)!;
                                  const baseExp = TIER_BASE_EXP[matBase.tier];
                                  let accumulatedExp = 0;
                                  for (let l = 1; l < mat.level; l++) {
                                    accumulatedExp += getExpToNextLevel(l, matBase.tier);
                                  }
                                  totalExpGained += Math.floor((baseExp + accumulatedExp + mat.exp) * 0.5);
                                });

                                tempExp += totalExpGained;
                                while (tempLevel < 50 && tempExp >= getExpToNextLevel(tempLevel, mainItemBase.tier)) {
                                  tempExp -= getExpToNextLevel(tempLevel, mainItemBase.tier);
                                  tempLevel += 1;
                                }
                                return Math.min(50, tempLevel);
                              })()
                            }</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <p className="text-xs font-black uppercase italic text-white/40">Nguyên liệu: {forgeMaterialItems.length} món</p>
                          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-purple-500"
                              initial={{ width: 0 }}
                              animate={{ width: `${(forgeMainItem.exp / getExpToNextLevel(forgeMainItem.level, ITEMS.find(i => i.id === forgeMainItem.itemId)!.tier)) * 100}%` }}
                            />
                          </div>
                        </div>

                        <button
                          onClick={handleForge}
                          disabled={forgeMaterialItems.length === 0 || isForging}
                          className={`w-full py-6 rounded-2xl font-black uppercase italic text-xl transition-all ${
                            forgeMaterialItems.length > 0 && !isForging
                              ? 'bg-purple-500 text-black hover:bg-purple-400 shadow-xl shadow-purple-500/20'
                              : 'bg-white/5 text-white/20 cursor-not-allowed border border-white/10'
                          }`}
                        >
                          {isForging ? 'Đang rèn...' : 'Bắt đầu cường hóa'}
                        </button>
                      </div>
                    ) : (
                      <div className="py-20 text-center space-y-4">
                        <Zap size={48} className="mx-auto text-white/10" />
                        <p className="text-white/20 font-bold uppercase text-sm">Vui lòng chọn trang bị chính</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={() => {
                    if (isPresetting) {
                      setGameState('selection');
                    } else {
                      setGameState('mode_selection');
                      setSelectedHero(null);
                      setSelectedOwnedItems([]);
                    }
                  }}
                  className="px-8 py-4 bg-white/5 text-white font-black uppercase italic rounded-2xl hover:bg-white/10 transition-all border border-white/10"
                >
                  {isPresetting ? 'Quay lại chọn tướng' : 'Quay lại trang chủ'}
                </button>
              </div>
            </motion.div>
          )}

          {gameState === 'item_selection' && selectedHero && (
            <motion.div 
              key="item_selection"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="text-center space-y-2">
                {isPresetting && (
                  <div className="inline-block px-4 py-1 rounded-full bg-blue-500/20 border border-blue-500/50 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-4">
                    Chế độ: Thiết lập đội hình mặc định
                  </div>
                )}
                <h2 className="text-3xl font-bold tracking-tighter uppercase italic">
                  Trang bị khởi đầu ({selectedOwnedItems.length}/4)
                </h2>
                <div className="flex justify-center gap-6 text-xs font-bold uppercase tracking-widest">
                  <span className={selectedOwnedItems.filter(oi => ITEMS.find(i => i.id === oi.itemId)?.category === 'damage').length === 2 ? 'text-emerald-400' : 'text-white/40'}>
                    Sát thương: {selectedOwnedItems.filter(oi => ITEMS.find(i => i.id === oi.itemId)?.category === 'damage').length}/2
                  </span>
                  <span className={selectedOwnedItems.filter(oi => ITEMS.find(i => i.id === oi.itemId)?.category === 'tank').length === 2 ? 'text-emerald-400' : 'text-white/40'}>
                    Chống chịu: {selectedOwnedItems.filter(oi => ITEMS.find(i => i.id === oi.itemId)?.category === 'tank').length}/2
                  </span>
                </div>
                <p className="text-white/50">Chọn 2 món đồ sát thương và 2 món đồ chống chịu cho {selectedHero.name}.</p>
                
                {selectedOwnedItems.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex justify-center gap-2">
                      {selectedOwnedItems.map((oi, idx) => {
                        const item = ITEMS.find(i => i.id === oi.itemId)!;
                        return (
                          <button 
                            key={idx} 
                            onClick={() => setSelectedOwnedItems(prev => prev.filter((_, i) => i !== idx))}
                            className={`text-[10px] px-2 py-1 rounded-full border uppercase font-bold transition-colors group ${
                              item.category === 'damage' 
                                ? 'bg-rose-500/20 border-rose-500/50 text-rose-400' 
                                : 'bg-blue-500/20 border-blue-500/50 text-blue-400'
                            } hover:bg-white/10 hover:border-white/20 hover:text-white`}
                            title="Click để xóa"
                          >
                            {item.name} (Cấp {oi.level}) <span className="ml-1 opacity-0 group-hover:opacity-100">×</span>
                          </button>
                        );
                      })}
                    </div>
                    
                    {/* Damage Preview */}
                    <div className="bg-white/5 rounded-2xl p-4 max-w-md mx-auto border border-white/10">
                      <p className="text-[10px] text-white/40 uppercase font-bold mb-2">Ước tính sát thương (Công thức mới):</p>
                      <div className="grid grid-cols-1 gap-2">
                        {/* Basic Attack Preview */}
                        <div className="flex justify-between items-center text-xs border-b border-white/5 pb-1 mb-1">
                          <span className="text-white/60">Đánh thường (Giảm 50% & 60% Bonus)</span>
                          <div className="flex items-center gap-2">
                            {(() => {
                              const totalAttackBonus = selectedOwnedItems.reduce((acc, oi) => {
                                const item = ITEMS.find(i => i.id === oi.itemId)!;
                                return acc + getItemStatWithLevel(item.stats.attack, oi.level);
                              }, 0);
                              const totalAttack = selectedHero.baseAttack + totalAttackBonus;
                              const total = Math.floor((selectedHero.baseAttack + (selectedHero.baseAttack * (totalAttack / 600) * 0.4)) / 2);
                              return (
                                <>
                                  <span className="text-white/30 font-mono">({selectedHero.baseAttack} + Bonus*0.4) / 2</span>
                                  <span className="text-emerald-400 font-bold font-mono">{total}</span>
                                </>
                              );
                            })()}
                          </div>
                        </div>
                        {/* Skills Preview */}
                        {selectedHero.skills.map(skill => {
                          const totalAttackBonus = selectedOwnedItems.reduce((acc, oi) => {
                            const item = ITEMS.find(i => i.id === oi.itemId)!;
                            return acc + getItemStatWithLevel(item.stats.attack, oi.level);
                          }, 0);
                          const totalMagicBonus = selectedOwnedItems.reduce((acc, oi) => {
                            const item = ITEMS.find(i => i.id === oi.itemId)!;
                            return acc + getItemStatWithLevel(item.stats.magic, oi.level);
                          }, 0);
                          const totalAttack = selectedHero.baseAttack + totalAttackBonus;
                          const totalMagic = selectedHero.baseMagic + totalMagicBonus;
                          
                          let stat = 0;
                          if (skill.type === DamageType.PHYSICAL) {
                            stat = totalAttack;
                          } else if (skill.type === DamageType.MAGICAL) {
                            stat = totalMagic;
                          } else {
                            stat = Math.max(totalAttack, totalMagic);
                          }
                          
                          const scaling = skill.scaling || 0.8;
                          const total = Math.floor(skill.damage + (stat * scaling));
                          
                          return (
                            <div key={skill.id} className="flex justify-between items-center text-xs">
                              <span className={skill.isUltimate ? 'text-amber-400' : 'text-white/60'}>{skill.name}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-white/30 font-mono">{skill.damage} +</span>
                                <span className="text-emerald-400 font-bold font-mono">{total}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
                {(userData.ownedItems || []).length === 0 ? (
                  <div className="col-span-2 py-20 text-center space-y-4">
                    <p className="text-white/20 font-black uppercase italic text-2xl">Bạn chưa có trang bị nào</p>
                    <button 
                      onClick={() => setGameState('item_gacha')}
                      className="px-6 py-3 bg-emerald-500 text-black font-black uppercase italic rounded-xl hover:bg-emerald-400 transition-all"
                    >
                      Đến kho báu ngay
                    </button>
                  </div>
                ) : (
                  userData.ownedItems.map((ownedItem) => {
                    const item = ITEMS.find(i => i.id === ownedItem.itemId)!;
                    const isSelected = selectedOwnedItems.some(oi => oi.id === ownedItem.id);
                    const isDuplicate = !isSelected && selectedOwnedItems.some(oi => oi.itemId === item.id);
                    const damageCount = selectedOwnedItems.filter(oi => ITEMS.find(i => i.id === oi.itemId)?.category === 'damage').length;
                    const tankCount = selectedOwnedItems.filter(oi => ITEMS.find(i => i.id === oi.itemId)?.category === 'tank').length;
                    const isDisabled = !isSelected && (isDuplicate || (item.category === 'damage' && damageCount >= 2) || (item.category === 'tank' && tankCount >= 2));

                    const tierColors: Record<string, string> = {
                      [ItemTier.BASIC]: 'border-white/10 bg-white/5',
                      [ItemTier.SUPERIOR]: 'border-emerald-500/30 bg-emerald-500/5',
                      [ItemTier.RARE]: 'border-blue-500/30 bg-blue-500/5',
                      [ItemTier.EPIC]: 'border-purple-500/30 bg-purple-500/5',
                      [ItemTier.LEGEND]: 'border-amber-500/30 bg-amber-500/5',
                      [ItemTier.MYTHIC]: 'border-rose-500/30 bg-rose-500/5',
                      [ItemTier.GODLY]: 'border-amber-400/50 bg-amber-400/10',
                    };

                    return (
                      <motion.button
                        key={ownedItem.id}
                        whileHover={!isDisabled ? { x: 5, backgroundColor: 'rgba(255,255,255,0.05)' } : {}}
                        whileTap={!isDisabled ? { scale: 0.98 } : {}}
                        onClick={() => handleItemSelect(ownedItem)}
                        disabled={isDisabled}
                        className={`flex items-center gap-4 p-4 rounded-2xl border transition-all group ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.1)]'
                            : isDisabled 
                              ? 'border-white/5 bg-white/2 opacity-40 cursor-not-allowed' 
                              : `${tierColors[item.tier]} hover:border-emerald-500/50`
                        }`}
                      >
                        <img src={item.image} alt={item.name} className="w-12 h-12 object-contain" referrerPolicy="no-referrer" />
                        <div className="space-y-1 text-left flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className={`text-sm font-bold uppercase italic truncate transition-colors ${!isDisabled && 'group-hover:text-emerald-400'}`}>
                              {item.name}
                            </h4>
                            <span className="text-[10px] text-emerald-400 font-bold">Cấp {ownedItem.level}</span>
                            <span className={`text-[7px] px-1 py-0.5 rounded uppercase font-bold ${
                              item.category === 'damage' ? 'bg-rose-500/20 text-rose-400' : 'bg-blue-500/20 text-blue-400'
                            }`}>
                              {item.category === 'damage' ? 'Sát thương' : 'Chống chịu'}
                            </span>
                          </div>
                          <p className="text-white/40 text-[10px] truncate">{item.description}</p>
                          <p className="text-[8px] font-black uppercase tracking-widest opacity-40">{item.tier}</p>
                        </div>
                        {!isDisabled && <ChevronRight className="text-white/20 group-hover:text-emerald-400" size={14} />}
                      </motion.button>
                    );
                  })
                )}
              </div>

              <div className="flex justify-center gap-4">
                <button 
                  onClick={() => {
                    setGameState(isPresetting ? (gameMode === 'pvp' ? 'pvp_lobby' : 'mode_selection') : 'selection');
                    setSelectedHero(null);
                    setSelectedOwnedItems([]);
                  }}
                  className="px-8 py-4 bg-white/5 text-white font-black uppercase italic rounded-2xl hover:bg-white/10 transition-all border border-white/10"
                >
                  Quay lại
                </button>
              </div>
            </motion.div>
          )}

          {gameState === 'battle' && player1 && player2 && (
            <motion.div 
              key="battle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              {/* Pseudo-3D RPG Battle Arena */}
              <div className="relative min-h-[500px]">
                <BattleArena3D 
                  key={`${player1.id}-${player2.id}`}
                  player1={player1} 
                  player2={player2} 
                  turn={turn} 
                  isAnimating={isAnimating} 
                  activeSkill={activeSkill}
                />

                {/* Damage Numbers Overlay */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[3rem]">
                  <AnimatePresence>
                    {damageNumbers.map(d => (
                      <motion.div
                        key={d.id}
                        initial={{ opacity: 0, y: 0, scale: 0.5 }}
                        animate={{ 
                          opacity: 1, 
                          y: -100, 
                          scale: d.type === 'crit' ? 2.5 : 1.5,
                          rotate: d.type === 'crit' ? [0, -10, 10, 0] : 0
                        }}
                        exit={{ opacity: 0 }}
                        className={`absolute z-50 font-black text-3xl italic pointer-events-none ${
                          d.type === 'damage' ? 'text-rose-500' : 
                          d.type === 'crit' ? 'text-rose-600 drop-shadow-[0_0_10px_rgba(225,29,72,0.5)]' :
                          'text-emerald-400'
                        }`}
                        style={{ left: `${d.x}%`, top: `${d.y}%` }}
                      >
                        {d.type === 'damage' || d.type === 'crit' ? `-${d.value}` : `+${d.value}`}
                        {d.type === 'crit' && <span className="block text-[10px] uppercase not-italic tracking-tighter">CRIT!</span>}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* RPG Controls & Logs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Stats & Buffs */}
                <div className="lg:col-span-3 space-y-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                    <h4 className="text-[10px] font-black uppercase italic text-white/40 border-b border-white/5 pb-2">Trạng thái của bạn</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-black/40 p-2 rounded-xl border border-white/5">
                        <p className="text-[8px] uppercase font-bold text-white/40">Công</p>
                        <p className="text-sm font-black italic text-emerald-400">{player1.baseAttack}</p>
                      </div>
                      <div className="bg-black/40 p-2 rounded-xl border border-white/5">
                        <p className="text-[8px] uppercase font-bold text-white/40">Phép</p>
                        <p className="text-sm font-black italic text-blue-400">{player1.baseMagic}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {player1.activeBuffs.map(b => (
                        <span key={b.id} className="text-[8px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 font-bold uppercase">{b.name}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Menu */}
                <div className="lg:col-span-6">
                  <div className="p-4 rounded-3xl bg-white/5 border border-white/10">
                    {turn === 1 && !isAnimating ? (
                      <div className="grid grid-cols-2 gap-3">
                        <button 
                          onClick={() => executeAction('attack')}
                          className="col-span-2 p-4 rounded-2xl bg-white text-black font-black uppercase italic hover:bg-emerald-400 transition-all flex items-center justify-center gap-3 group"
                        >
                          <Swords size={20} /> Đánh thường
                        </button>
                        {player1.skills.map((skill) => (
                          <button
                            key={skill.id}
                            disabled={skill.currentCooldown > 0}
                            onClick={() => executeAction(skill)}
                            className={`p-3 rounded-2xl border-2 flex items-center gap-3 transition-all text-left group ${
                              skill.currentCooldown > 0 
                                ? 'border-white/5 bg-white/5 opacity-50 cursor-not-allowed' 
                                : skill.isUltimate 
                                  ? 'border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/20 hover:border-amber-400 shadow-lg shadow-amber-500/5' 
                                  : 'border-white/10 bg-white/5 hover:border-emerald-500/50 hover:bg-white/10'
                            }`}
                          >
                            <div className="relative shrink-0">
                              <img src={skill.image} alt={skill.name} className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                              {skill.currentCooldown > 0 && (
                                <div className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-white">
                                  {skill.currentCooldown}
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <h4 className={`text-[10px] font-black uppercase italic truncate ${skill.isUltimate ? 'text-amber-400' : 'text-white'}`}>{skill.name}</h4>
                              <p className="text-[8px] uppercase font-bold text-white/40">{skill.currentCooldown > 0 ? `CD: ${skill.currentCooldown}` : 'Sẵn sàng'}</p>
                            </div>
                          </button>
                        ))}
                        {player1.items.filter(i => i.activeSkill).map((item) => {
                          const skill = item.activeSkill!;
                          const currentCooldown = player1.activeItemCooldowns[skill.id] || 0;
                          return (
                            <button
                              key={item.id}
                              disabled={currentCooldown > 0}
                              onClick={() => executeAction(skill)}
                              className={`p-3 rounded-2xl border-2 flex items-center gap-3 transition-all text-left group ${
                                currentCooldown > 0 
                                  ? 'border-white/5 bg-white/5 opacity-50 cursor-not-allowed' 
                                  : 'border-blue-500/50 bg-blue-500/10 hover:bg-blue-500/20 hover:border-blue-400 shadow-lg shadow-blue-500/5'
                              }`}
                            >
                              <div className="relative shrink-0">
                                <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                                {currentCooldown > 0 && (
                                  <div className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-white">
                                    {currentCooldown}
                                  </div>
                                )}
                              </div>
                              <div className="min-w-0">
                                <h4 className="text-[10px] font-black uppercase italic truncate text-blue-400">{item.name}</h4>
                                <p className="text-[8px] uppercase font-bold text-white/40">{currentCooldown > 0 ? `CD: ${currentCooldown}` : 'Kích hoạt'}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="h-[160px] flex flex-col items-center justify-center space-y-4">
                        <div className="flex gap-2">
                          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity }} className="w-2 h-2 bg-emerald-500 rounded-full" />
                          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, delay: 0.2 }} className="w-2 h-2 bg-emerald-500 rounded-full" />
                          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, delay: 0.4 }} className="w-2 h-2 bg-emerald-500 rounded-full" />
                        </div>
                        <p className="text-xs font-black uppercase italic text-white/40 tracking-widest">
                          {isAnimating ? 'Đang thực hiện hành động...' : 'Đang chờ đối thủ...'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Mini Logs */}
                <div className="lg:col-span-3">
                  <div className="h-full max-h-[200px] lg:max-h-none flex flex-col bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
                    <div className="p-3 border-b border-white/5 bg-black/20">
                      <span className="text-[8px] font-black uppercase italic text-white/40">Nhật ký</span>
                    </div>
                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-hide">
                      {battleLogs.slice(-5).map((log) => (
                        <div key={log.id} className={`text-[10px] font-bold leading-tight ${
                          log.type === 'damage' ? 'text-rose-400' : 
                          log.type === 'heal' ? 'text-emerald-400' : 
                          log.type === 'crit' ? 'text-rose-600 font-black scale-105' :
                          'text-white/40'
                        }`}>
                          {log.message}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {gameState === 'game_over' && winner && (
            <motion.div 
              key="game_over"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto text-center space-y-8 py-12"
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-emerald-500 blur-3xl opacity-20 animate-pulse" />
                <Trophy size={120} className="text-amber-500 relative" />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-5xl font-bold tracking-tighter uppercase italic">Chiến thắng!</h2>
                <p className="text-white/60 text-xl font-medium">{winner.name} đã làm chủ đấu trường.</p>
              </div>

              <div className="p-8 rounded-3xl border border-white/10 bg-white/5 space-y-6">
                <img src={winner.image} alt={winner.name} className="w-48 h-48 mx-auto rounded-2xl object-cover border-2 border-emerald-500/50" referrerPolicy="no-referrer" />
                <div className="space-y-1">
                  <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">{winner.title}</p>
                  <h3 className="text-3xl font-bold uppercase italic">{winner.name}</h3>
                </div>
              </div>

              <button 
                onClick={resetGame}
                className="w-full p-6 rounded-2xl bg-emerald-500 text-black font-bold uppercase italic hover:bg-emerald-400 transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)]"
              >
                Chơi lại trận mới
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="p-8 text-center text-white/20 text-[10px] uppercase font-bold tracking-[0.2em]">
        &copy; 2024 Mythic Duel Arena &bull; Crafted for Legends
      </footer>
    </div>
  );
}
