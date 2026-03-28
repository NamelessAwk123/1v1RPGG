export enum DamageType {
  PHYSICAL = 'PHYSICAL',
  MAGICAL = 'MAGICAL',
  TRUE = 'TRUE'
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  image: string;
  cooldown: number;
  currentCooldown: number;
  damage: number;
  scaling?: number; // Scaling factor (e.g., 0.8 for 80% of Attack/Magic)
  type: DamageType;
  isUltimate?: boolean;
  effect?: (attacker: HeroState, defender: HeroState) => { attacker: HeroState; defender: HeroState; message: string };
}

export enum ItemTier {
  BASIC = 'BASIC',
  SUPERIOR = 'SUPERIOR',
  RARE = 'RARE',
  EPIC = 'EPIC',
  LEGEND = 'LEGEND',
  MYTHIC = 'MYTHIC',
  GODLY = 'GODLY'
}

export interface Item {
  id: string;
  name: string;
  description: string;
  category: 'damage' | 'tank' | 'magic' | 'utility';
  tier: ItemTier;
  stats: {
    hp?: number;
    attack?: number;
    magic?: number;
    armor?: number;
    magicResist?: number;
    lifesteal?: number;
    critRate?: number;
    critDamage?: number;
    cooldownReduction?: number;
  };
  image: string;
  activeSkill?: Skill;
}

export interface OwnedItem {
  id: string; // Unique instance ID
  itemId: string; // Reference to Item.id
  level: number;
  exp: number;
  equippedTo?: string; // Hero.id
}

export interface Hero {
  id: string;
  name: string;
  title: string;
  description: string;
  baseHp: number;
  baseAttack: number;
  baseMagic: number;
  baseArmor: number;
  baseMagicResist: number;
  baseCritRate?: number;
  baseCritDamage?: number;
  skills: Skill[];
  image: string;
}

export interface UnlockedHero {
  heroId: string;
  stars: number;
  copies: number;
}

export interface WorldMap {
  id: number;
  name: string;
  description: string;
  image: string;
  stageIds: number[];
  requiredClearedStageId?: number;
}

export interface GlobalUpgrades {
  hp: number;
  attack: number;
  magic: number;
  armor: number;
  magicResist: number;
  critRate: number;
  critDamage: number;
}

export interface UserData {
  gold: number;
  diamonds: number;
  unlockedHeroes: UnlockedHero[];
  ownedItems: OwnedItem[];
  clearedStages: number[]; // IDs of cleared stages
  clearedMaps: number[]; // IDs of cleared maps
  presetHeroId?: string;
  presetOwnedItemIds?: string[];
  globalUpgrades: GlobalUpgrades;
  lastDailyReward?: number; // timestamp
  pvpPoints: number;
  pvpMatchesToday: number;
  lastPvPMatch?: number; // timestamp
  pvpPresetHeroId?: string;
  pvpPresetOwnedItemIds?: string[];
}

export interface Stage {
  id: number;
  name: string;
  description: string;
  difficulty: number; // Multiplier for AI stats
  aiHeroId: string;
  aiStars: number;
  reward: number;
  image: string;
}

export interface Buff {
  id: string;
  name: string;
  duration: number;
  stats?: {
    attack?: number;
    magic?: number;
    armor?: number;
    magicResist?: number;
  };
  effect?: (hero: HeroState) => HeroState;
}

export interface HeroState extends Hero {
  currentHp: number;
  maxHp: number;
  items: Item[];
  activeBuffs: Buff[];
  isStunned: boolean;
  stunDuration: number;
  stars: number;
  critRate: number;
  critDamage: number;
  hasImmortalityUsed: boolean;
  hasEndlessBattleProc: boolean;
  hasAthenaShield: boolean;
  athenaShieldAmount: number;
  activeItemCooldowns: { [itemId: string]: number };
  ownedItemIds?: string[];
  energy?: number;
  isAi?: boolean;
  effects?: any[];
}

export interface BattleLog {
  id: string;
  message: string;
  type: 'damage' | 'heal' | 'buff' | 'info' | 'crit';
}

export interface BattleHistoryEntry {
  id: string;
  playerHero: string;
  aiHero: string;
  result: 'win' | 'loss';
  timestamp: number;
  date: string;
  goldEarned: number;
  playerHpRemaining: number;
  aiHpRemaining: number;
}
