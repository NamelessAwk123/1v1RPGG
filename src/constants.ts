import { Hero, Item, DamageType, Stage, WorldMap, ItemTier } from './types';

export const STAGES: Stage[] = [
  // Lục Địa Bình Minh (1-20) - Difficulty 1.0 to 1.6
  ...Array.from({ length: 20 }, (_, i) => {
    const id = i + 1;
    const difficulty = 1.0 + (i * 0.03);
    const reward = 100 + (i * 8);
    const heroes = ['tigreal', 'akai', 'franco', 'khufra', 'johnson'];
    const heroId = heroes[i % heroes.length];
    return {
      id,
      name: `Bình Minh - Cửa ${id}`,
      description: `Thử thách tại Lục Địa Bình Minh.`,
      difficulty,
      aiHeroId: heroId,
      aiStars: Math.floor(1 + i / 2),
      reward,
      image: `https://picsum.photos/seed/dawn${id}/800/400`
    };
  }),
  // Vùng Đất Huyền Thoại (21-40) - Difficulty 1.7 to 3.8
  ...Array.from({ length: 20 }, (_, i) => {
    const id = i + 21;
    const difficulty = 1.7 + (i * 0.11);
    const reward = 300 + (i * 35);
    const heroes = ['alucard', 'zilong', 'chou', 'balmond', 'martis', 'yu_zhong', 'paquito'];
    const heroId = heroes[i % heroes.length];
    return {
      id,
      name: `Huyền Thoại - Cửa ${i + 1}`,
      description: `Thử thách tại Vùng Đất Huyền Thoại.`,
      difficulty,
      aiHeroId: heroId,
      aiStars: Math.floor(10 + i * 2),
      reward,
      image: `https://picsum.photos/seed/legend${id}/800/400`
    };
  }),
  // Đảo Thiên Đường (41-60) - Difficulty 4.0 to 8.2
  ...Array.from({ length: 20 }, (_, i) => {
    const id = i + 41;
    const difficulty = 4.0 + (i * 0.22);
    const reward = 1200 + (i * 200);
    const heroes = ['franco', 'eudora', 'tigreal', 'nana', 'martis'];
    const heroId = heroes[i % heroes.length];
    return {
      id,
      name: `Thiên Đường - Cửa ${i + 1}`,
      description: `Thử thách tại Đảo Thiên Đường.`,
      difficulty,
      aiHeroId: heroId,
      aiStars: Math.floor(60 + i * 10),
      reward,
      image: `https://picsum.photos/seed/paradise${id}/800/400`
    };
  }),
  // Thung Lũng Sát Thủ (61-80) - Difficulty 8.5 to 11.2
  ...Array.from({ length: 20 }, (_, i) => {
    const id = i + 61;
    const difficulty = 8.5 + (i * 0.14);
    const reward = 6000 + (i * 210);
    const heroes = ['saber', 'lancelot', 'gusion', 'hayabusa', 'ling'];
    const heroId = heroes[i % heroes.length];
    return {
      id,
      name: `Sát Thủ - Cửa ${i + 1}`,
      description: `Thử thách tại Thung Lũng Sát Thủ.`,
      difficulty,
      aiHeroId: heroId,
      aiStars: Math.floor(260 + i * 2),
      reward,
      image: `https://picsum.photos/seed/assassin${id}/800/400`
    };
  }),
  // Thánh Địa Pháp Sư (81-100) - Difficulty 12.0 to 17.5
  ...Array.from({ length: 20 }, (_, i) => {
    const id = i + 81;
    const difficulty = 12.0 + (i * 0.29);
    const reward = 12000 + (i * 680);
    const heroes = ['vale', 'kagura', 'lunox', 'cecilion', 'harley'];
    const heroId = heroes[i % heroes.length];
    return {
      id,
      name: `Pháp Sư - Cửa ${i + 1}`,
      description: `Thử thách tại Thánh Địa Pháp Sư.`,
      difficulty,
      aiHeroId: heroId,
      aiStars: Math.floor(320 + i * 4),
      reward,
      image: `https://picsum.photos/seed/mage${id}/800/400`
    };
  }),
  // Đấu Trường Vô Tận (101-120) - Difficulty 19.0 to 31.0
  ...Array.from({ length: 20 }, (_, i) => {
    const id = i + 101;
    const difficulty = 19.0 + (i * 0.63);
    const reward = 30000 + (i * 1050);
    const heroes = ['paquito', 'granger', 'wanwan', 'beatrix', 'gatotkaca'];
    const heroId = heroes[i % heroes.length];
    return {
      id,
      name: `Vô Tận - Cửa ${i + 1}`,
      description: `Thử thách tại Đấu Trường Vô Tận.`,
      difficulty,
      aiHeroId: heroId,
      aiStars: Math.floor(420 + i * 4),
      reward,
      image: `https://picsum.photos/seed/arena${id}/800/400`
    };
  }),
];

export const WORLD_MAPS: WorldMap[] = [
  {
    id: 1,
    name: "Lục Địa Bình Minh",
    description: "Nơi bắt đầu của những huyền thoại.",
    image: 'https://picsum.photos/seed/dawn/800/400',
    stageIds: Array.from({ length: 20 }, (_, i) => i + 1)
  },
  {
    id: 2,
    name: "Vùng Đất Huyền Thoại",
    description: "Thử thách thực sự bắt đầu từ đây.",
    image: 'https://picsum.photos/seed/legend/800/400',
    stageIds: Array.from({ length: 20 }, (_, i) => i + 21),
    requiredClearedStageId: 20
  },
  {
    id: 3,
    name: "Đảo Thiên Đường",
    description: "Vùng đất bí ẩn với những kho báu vô tận.",
    image: 'https://picsum.photos/seed/paradise/800/400',
    stageIds: Array.from({ length: 20 }, (_, i) => i + 41),
    requiredClearedStageId: 40
  },
  {
    id: 4,
    name: "Thung Lũng Sát Thủ",
    description: "Nơi cư ngụ của những kẻ ám sát bóng đêm.",
    image: 'https://picsum.photos/seed/assassin_map/800/400',
    stageIds: Array.from({ length: 20 }, (_, i) => i + 61),
    requiredClearedStageId: 60
  },
  {
    id: 5,
    name: "Thánh Địa Pháp Sư",
    description: "Vùng đất của những ma thuật cổ xưa.",
    image: 'https://picsum.photos/seed/mage_map/800/400',
    stageIds: Array.from({ length: 20 }, (_, i) => i + 81),
    requiredClearedStageId: 80
  },
  {
    id: 6,
    name: "Đấu Trường Vô Tận",
    description: "Nơi chỉ dành cho những chiến binh mạnh nhất.",
    image: 'https://picsum.photos/seed/arena_map/800/400',
    stageIds: Array.from({ length: 20 }, (_, i) => i + 101),
    requiredClearedStageId: 100
  }
];

export const ITEMS: Item[] = [
  // BASIC (50%)
  { id: 'iron_sword', name: 'Kiếm Sắt', description: '+15 Sát thương vật lý', category: 'damage', tier: ItemTier.BASIC, stats: { attack: 15 }, image: 'https://picsum.photos/seed/iron_sword/200/200' },
  { id: 'magic_wand', name: 'Gậy Phép', description: '+15 Sức mạnh phép thuật', category: 'magic', tier: ItemTier.BASIC, stats: { magic: 15 }, image: 'https://picsum.photos/seed/magic_wand/200/200' },
  { id: 'leather_vest', name: 'Áo Da', description: '+10 Giáp', category: 'tank', tier: ItemTier.BASIC, stats: { armor: 10 }, image: 'https://picsum.photos/seed/leather_vest/200/200' },
  { id: 'magic_cloak', name: 'Áo Choàng Phép', description: '+10 Kháng phép', category: 'tank', tier: ItemTier.BASIC, stats: { magicResist: 10 }, image: 'https://picsum.photos/seed/magic_cloak/200/200' },
  { id: 'vitality_crystal', name: 'Tinh Thể Máu', description: '+100 Máu', category: 'tank', tier: ItemTier.BASIC, stats: { hp: 100 }, image: 'https://picsum.photos/seed/vitality_crystal/200/200' },

  // SUPERIOR (30%)
  { id: 'legion_sword', name: 'Kiếm Quân Đoàn', description: '+35 Sát thương vật lý', category: 'damage', tier: ItemTier.SUPERIOR, stats: { attack: 35 }, image: 'https://picsum.photos/seed/legion_sword/200/200' },
  { id: 'enchanted_talisman_basic', name: 'Sách Phép', description: '+35 Sức mạnh phép thuật', category: 'magic', tier: ItemTier.SUPERIOR, stats: { magic: 35 }, image: 'https://picsum.photos/seed/enchanted_talisman/200/200' },
  { id: 'steel_armor', name: 'Giáp Thép', description: '+25 Giáp', category: 'tank', tier: ItemTier.SUPERIOR, stats: { armor: 25 }, image: 'https://picsum.photos/seed/steel_armor/200/200' },
  { id: 'spirit_cloak', name: 'Áo Choàng Linh Hồn', description: '+25 Kháng phép', category: 'tank', tier: ItemTier.SUPERIOR, stats: { magicResist: 25 }, image: 'https://picsum.photos/seed/spirit_cloak/200/200' },
  { id: 'giant_belt', name: 'Đai Khổng Lồ', description: '+300 Máu', category: 'tank', tier: ItemTier.SUPERIOR, stats: { hp: 300 }, image: 'https://picsum.photos/seed/giant_belt/200/200' },

  // RARE (14%)
  { id: 'demon_hunter_sword', name: 'Kiếm Diệt Quỷ', description: '+60 Sát thương vật lý, +10% Hút máu', category: 'damage', tier: ItemTier.RARE, stats: { attack: 60, lifesteal: 10 }, image: 'https://picsum.photos/seed/dhs/200/200' },
  { id: 'lightning_truncheon', name: 'Trượng Sét', description: '+60 Sức mạnh phép thuật, +10% Giảm hồi chiêu', category: 'magic', tier: ItemTier.RARE, stats: { magic: 60, cooldownReduction: 10 }, image: 'https://picsum.photos/seed/lt/200/200' },
  { id: 'brute_force_breastplate', name: 'Giáp Tàn Bạo', description: '+45 Giáp, +400 Máu. Nội tại: 30% tỉ lệ miễn khống chế khi bị khống chế.', category: 'tank', tier: ItemTier.RARE, stats: { armor: 45, hp: 400 }, image: 'https://picsum.photos/seed/bfb/200/200' },
  { id: 'blade_armor', name: 'Giáp Gai', description: '+90 Giáp. Nội tại: Phản lại 25% sát thương vật lý nhận vào cho kẻ địch.', category: 'tank', tier: ItemTier.RARE, stats: { armor: 90 }, image: 'https://picsum.photos/seed/blade_armor/200/200' },
  { id: 'windtalker', name: 'Gươm Gió', description: '+40 Sát thương vật lý, +10% Chí mạng, +10% Sát thương chí mạng', category: 'damage', tier: ItemTier.RARE, stats: { attack: 40, critRate: 10, critDamage: 10 }, image: 'https://picsum.photos/seed/windtalker/200/200' },

  // EPIC (4%)
  { id: 'blade_despair', name: 'Gươm Tuyệt Vọng', description: '+160 Sát thương vật lý. Nội tại: Tăng 25% sát thương khi mục tiêu có HP dưới 50%.', category: 'damage', tier: ItemTier.EPIC, stats: { attack: 160 }, image: 'https://picsum.photos/seed/bod/200/200' },
  { id: 'holy_crystal', name: 'Pha Lê Thánh', description: '+120 Sức mạnh phép thuật', category: 'magic', tier: ItemTier.EPIC, stats: { magic: 120 }, image: 'https://picsum.photos/seed/hc/200/200' },
  { id: 'immortality', name: 'Khiên Bất Tử', description: '+800 Máu, +40 Giáp. Nội tại: Hồi sinh với 10% HP tối đa (1 lần mỗi trận).', category: 'tank', tier: ItemTier.EPIC, stats: { hp: 800, armor: 40 }, image: 'https://picsum.photos/seed/immortality/200/200' },
  { id: 'athena_shield', name: 'Khiên Thần Athena', description: '+62 Kháng phép, +900 Máu. Nội tại: Tạo lá chắn ma pháp khi nhận sát thương phép.', category: 'tank', tier: ItemTier.EPIC, stats: { magicResist: 62, hp: 900 }, image: 'https://picsum.photos/seed/athena/200/200' },
  { id: 'fleeting_time', name: 'Quyền Trượng Thời Gian', description: '+70 Sức mạnh phép thuật, +15% Giảm hồi chiêu. Nội tại: Giảm 30% thời gian hồi chiêu cuối.', category: 'magic', tier: ItemTier.EPIC, stats: { magic: 70, cooldownReduction: 15 }, image: 'https://picsum.photos/seed/fleeting/200/200' },
  { id: 'divine_glaive', name: 'Thiên Phạt Kiếm', description: '+65 Sức mạnh phép thuật, +35% Xuyên kháng phép. Nội tại: Hạ gục ngay đối thủ có HP dưới 7%.', category: 'magic', tier: ItemTier.EPIC, stats: { magic: 65 }, image: 'https://picsum.photos/seed/divine/200/200' },
  { id: 'endless_battle', name: 'Vô Tận Chiến Thương', description: '+65 Sát thương vật lý, +10% Hút máu. Nội tại: Sau khi dùng chiêu, đòn đánh thường kế tiếp x1.5 sát thương và hồi 2% HP.', category: 'damage', tier: ItemTier.EPIC, stats: { attack: 65, lifesteal: 10 }, image: 'https://picsum.photos/seed/endless/200/200' },
  { id: 'blood_wings', name: 'Cánh Máu', description: '+150 Sức mạnh phép thuật, +1000 Máu', category: 'magic', tier: ItemTier.EPIC, stats: { magic: 150, hp: 1000 }, image: 'https://picsum.photos/seed/bw/200/200' },
  { id: 'berserker_fury', name: 'Chiến Rìu Berserker', description: '+80 Sát thương vật lý, +25% Chí mạng, +40% Sát thương chí mạng', category: 'damage', tier: ItemTier.EPIC, stats: { attack: 80, critRate: 25, critDamage: 40 }, image: 'https://picsum.photos/seed/bf/200/200' },

  // LEGEND (1.5%)
  { id: 'dragon_slayer_blade', name: 'Đồ Long Đao', description: '+250 Sát thương vật lý, +20% Chí mạng, +30% Sát thương chí mạng', category: 'damage', tier: ItemTier.LEGEND, stats: { attack: 250, critRate: 20, critDamage: 30 }, image: 'https://picsum.photos/seed/dragon_blade/200/200' },
  { id: 'ancient_relic', name: 'Cổ Vật Thần Bí', description: '+250 Sức mạnh phép thuật, +20% Giảm hồi chiêu', category: 'magic', tier: ItemTier.LEGEND, stats: { magic: 250, cooldownReduction: 20 }, image: 'https://picsum.photos/seed/relic/200/200' },
  { id: 'aegis_of_kings', name: 'Khiên Của Vua', description: '+2000 Máu, +100 Giáp', category: 'tank', tier: ItemTier.LEGEND, stats: { hp: 2000, armor: 100 }, image: 'https://picsum.photos/seed/aegis/200/200' },
  { id: 'void_staff', name: 'Trượng Hư Không', description: '+200 Sức mạnh phép thuật, +30% Xuyên kháng phép', category: 'magic', tier: ItemTier.LEGEND, stats: { magic: 200 }, image: 'https://picsum.photos/seed/void/200/200' },

  // MYTHIC (0.4%)
  { id: 'excalibur', name: 'Thanh Kiếm Excalibur', description: '+500 Sát thương vật lý, +30% Chí mạng, +50% Sát thương chí mạng', category: 'damage', tier: ItemTier.MYTHIC, stats: { attack: 500, critRate: 30, critDamage: 50 }, image: 'https://picsum.photos/seed/excalibur/200/200' },
  { id: 'bloodlust_axe', name: 'Rìu Huyết Chiến', description: '+70 Sát thương vật lý, +10% Giảm hồi chiêu. Nội tại: Kỹ năng hồi máu bằng 20% sát thương gây ra.', category: 'damage', tier: ItemTier.EPIC, stats: { attack: 70, cooldownReduction: 10 }, image: 'https://picsum.photos/seed/bloodlust/200/200' },
  { id: 'ice_queen_wand', name: 'Trượng Băng Giá', description: '+75 Sức mạnh phép thuật, +10% Hút máu phép. Nội tại: Kỹ năng làm chậm kẻ địch, giảm 15% sát thương của chúng trong 1 lượt.', category: 'magic', tier: ItemTier.EPIC, stats: { magic: 75, lifesteal: 10 }, image: 'https://picsum.photos/seed/icequeen/200/200' },
  { id: 'oracle', name: 'Giáp Tâm Linh', description: '+850 Máu, +42 Kháng phép, +10% Giảm hồi chiêu. Nội tại: Tăng 30% hiệu quả hồi máu và lá chắn.', category: 'tank', tier: ItemTier.EPIC, stats: { hp: 850, magicResist: 42, cooldownReduction: 10 }, image: 'https://picsum.photos/seed/oracle/200/200' },
  { id: 'staff_of_eternity', name: 'Trượng Vĩnh Hằng', description: '+500 Sức mạnh phép thuật, +40% Giảm hồi chiêu', category: 'magic', tier: ItemTier.MYTHIC, stats: { magic: 500, cooldownReduction: 40 }, image: 'https://picsum.photos/seed/eternity/200/200' },
  { id: 'wind_of_nature', name: 'Phong Linh', description: '+30 Sát thương vật lý, +10% Hút máu. Kỹ năng chủ động: Miễn nhiễm sát thương vật lý trong 1 lượt. CD: 15 lượt.', category: 'damage', tier: ItemTier.EPIC, stats: { attack: 30, lifesteal: 10 }, image: 'https://picsum.photos/seed/won/200/200',
    activeSkill: { id: 'won_active', name: 'Phong Linh', description: 'Miễn nhiễm sát thương vật lý trong 1 lượt.', image: 'https://picsum.photos/seed/won_active/200/200', cooldown: 15, currentCooldown: 0, damage: 0, type: DamageType.TRUE,
      effect: (attacker, defender) => ({
        attacker: { ...attacker, activeBuffs: [...attacker.activeBuffs, { id: 'won_immune', name: 'Miễn vật lý', duration: 1, stats: {} }] },
        defender,
        message: `${attacker.name} kích hoạt Phong Linh, miễn nhiễm sát thương vật lý!`
      })
    }
  },
  { id: 'winter_truncheon', name: 'Băng Nhẫn', description: '+60 Sức mạnh phép thuật, +25 Giáp. Kỹ năng chủ động: Đóng băng bản thân (miễn nhiễm mọi sát thương nhưng không thể hành động) trong 1 lượt. CD: 15 lượt.', category: 'magic', tier: ItemTier.EPIC, stats: { magic: 60, armor: 25 }, image: 'https://picsum.photos/seed/winter/200/200',
    activeSkill: { id: 'winter_active', name: 'Băng Nhẫn', description: 'Đóng băng bản thân trong 1 lượt.', image: 'https://picsum.photos/seed/winter_active/200/200', cooldown: 15, currentCooldown: 0, damage: 0, type: DamageType.TRUE,
      effect: (attacker, defender) => ({
        attacker: { ...attacker, isStunned: true, stunDuration: 1, activeBuffs: [...attacker.activeBuffs, { id: 'winter_immune', name: 'Đóng băng', duration: 1, stats: {} }] },
        defender,
        message: `${attacker.name} đã đóng băng bản thân để miễn nhiễm sát thương!`
      })
    }
  },
  { id: 'god_armor', name: 'Giáp Thần Thánh', description: '+5000 Máu, +200 Giáp, +200 Kháng phép', category: 'tank', tier: ItemTier.MYTHIC, stats: { hp: 5000, armor: 200, magicResist: 200 }, image: 'https://picsum.photos/seed/god_armor/200/200' },

  // GODLY (0.1%)
  { id: 'infinity_gauntlet', name: 'Găng Tay Vô Cực', description: '+1000 Sát thương vật lý, +1000 Sức mạnh phép thuật', category: 'utility', tier: ItemTier.GODLY, stats: { attack: 1000, magic: 1000 }, image: 'https://picsum.photos/seed/infinity/200/200' },
  { id: 'crown_of_gods', name: 'Vương Miện Thần Linh', description: '+10000 Máu, +500 Giáp, +500 Kháng phép', category: 'tank', tier: ItemTier.GODLY, stats: { hp: 10000, armor: 500, magicResist: 500 }, image: 'https://picsum.photos/seed/crown/200/200' },
  { id: 'soul_reaper', name: 'Lưỡi Hái Linh Hồn', description: '+800 Sát thương vật lý, +50% Hút máu', category: 'damage', tier: ItemTier.GODLY, stats: { attack: 800, lifesteal: 50 }, image: 'https://picsum.photos/seed/reaper/200/200' },
];

export const HEROES: Hero[] = [
  // TANKS
  {
    id: 'tigreal',
    name: 'Tigreal',
    title: 'Người Bảo Vệ Bình Minh',
    description: 'Đỡ đòn với khả năng khống chế diện rộng mạnh mẽ.',
    baseHp: 1550, baseAttack: 52, baseMagic: 0, baseArmor: 65, baseMagicResist: 50,
    image: 'https://picsum.photos/seed/tigreal/400/600',
    skills: [
      { id: 't1', name: 'Sóng Tấn Công', description: 'Gây 90 (+80% SMVL) sát thương vật lý.', image: 'https://picsum.photos/seed/tigreal_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL, scaling: 0.8 },
      { id: 't2', name: 'Búa Thánh', description: 'Gây 70 (+80% SMVL) sát thương vật lý.', image: 'https://picsum.photos/seed/tigreal_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 70, type: DamageType.PHYSICAL, scaling: 0.8 },
      { id: 't3', name: 'Nổ Tung', description: 'Chiêu cuối: Gây 250 (+150% SMVL) sát thương vật lý, làm choáng 1 lượt.', image: 'https://picsum.photos/seed/tigreal_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 250, type: DamageType.PHYSICAL, isUltimate: true, scaling: 1.5,
        effect: (attacker, defender) => ({
          attacker,
          defender: { ...defender, isStunned: true, stunDuration: 1 },
          message: `${defender.name} đã bị hút vào và làm choáng!`
        })
      }
    ]
  },
  {
    id: 'akai',
    name: 'Akai',
    title: 'Gấu Trúc Võ Sĩ',
    description: 'Đỡ đòn với khả năng quấy rối đội hình địch.',
    baseHp: 1480, baseAttack: 55, baseMagic: 0, baseArmor: 55, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/akai/400/600',
    skills: [
      { id: 'a1', name: 'Ngàn Cân Treo Sợi Tóc', description: 'Nhảy tới gây sát thương, 30% cơ hội làm choáng 1 lượt.', image: 'https://picsum.photos/seed/akai_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 85, type: DamageType.PHYSICAL,
        effect: (attacker, defender) => {
          const isStunned = Math.random() < 0.3;
          return {
            attacker,
            defender: isStunned ? { ...defender, isStunned: true, stunDuration: 1 } : defender,
            message: isStunned ? `${defender.name} đã bị đè bẹp và làm choáng!` : `${defender.name} đã né được cú nhảy!`
          };
        }
      },
      { id: 'a2', name: 'Cú Đấm Gấu Trúc', description: 'Gây sát thương vật lý.', image: 'https://picsum.photos/seed/akai_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'a3', name: 'Vũ Điệu Gậy Tre', description: 'Chiêu cuối: Xoay tròn đẩy lùi kẻ địch.', image: 'https://picsum.photos/seed/akai_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 300, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'franco',
    name: 'Franco',
    title: 'Chiến Binh Băng Giá',
    description: 'Bậc thầy kéo và khống chế mục tiêu đơn lẻ.',
    baseHp: 1450, baseAttack: 60, baseMagic: 0, baseArmor: 50, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/franco/400/600',
    skills: [
      { id: 'f1', name: 'Cú Kéo Sắt', description: 'Kéo kẻ địch về phía mình, 40% cơ hội làm choáng 1 lượt.', image: 'https://picsum.photos/seed/franco_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL,
        effect: (attacker, defender) => {
          const isStunned = Math.random() < 0.4;
          return {
            attacker,
            defender: isStunned ? { ...defender, isStunned: true, stunDuration: 1 } : defender,
            message: isStunned ? `${defender.name} đã bị kéo và làm choáng!` : `${defender.name} đã thoát khỏi cú kéo!`
          };
        }
      },
      { id: 'f2', name: 'Cú Đấm Tàn Bạo', description: 'Gây sát thương xung quanh.', image: 'https://picsum.photos/seed/franco_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'f3', name: 'Áp Chế', description: 'Chiêu cuối: Khống chế cứng kẻ địch trong 2 lượt.', image: 'https://picsum.photos/seed/franco_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 350, type: DamageType.PHYSICAL, isUltimate: true,
        effect: (attacker, defender) => ({
          attacker,
          defender: { ...defender, isStunned: true, stunDuration: 2 },
          message: `${defender.name} đã bị áp chế hoàn toàn!`
        })
      }
    ]
  },
  {
    id: 'khufra',
    name: 'Khufra',
    title: 'Bạo Chúa Sa Mạc',
    description: 'Chống lại các tướng cơ động bằng cơ thể cao su.',
    baseHp: 1520, baseAttack: 50, baseMagic: 0, baseArmor: 62, baseMagicResist: 48,
    image: 'https://picsum.photos/seed/khufra/400/600',
    skills: [
      { id: 'k1', name: 'Cú Nhảy Bạo Chúa', description: 'Lướt tới gây sát thương, 35% cơ hội làm choáng 1 lượt.', image: 'https://picsum.photos/seed/khufra_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 95, type: DamageType.PHYSICAL,
        effect: (attacker, defender) => {
          const isStunned = Math.random() < 0.35;
          return {
            attacker,
            defender: isStunned ? { ...defender, isStunned: true, stunDuration: 1 } : defender,
            message: isStunned ? `${defender.name} đã bị Khufra hất tung!` : `${defender.name} đã kịp lùi lại!`
          };
        }
      },
      { id: 'k2', name: 'Quả Cầu Nảy', description: 'Biến thành cầu nảy gây sát thương.', image: 'https://picsum.photos/seed/khufra_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 80, type: DamageType.PHYSICAL },
      { id: 'k3', name: 'Cơn Thịnh Nộ Sa Mạc', description: 'Chiêu cuối: Đẩy kẻ địch vào tường.', image: 'https://picsum.photos/seed/khufra_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 280, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'johnson',
    name: 'Johnson',
    title: 'Chiến Binh Cơ Khí',
    description: 'Đỡ đòn có khả năng di chuyển toàn bản đồ.',
    baseHp: 1600, baseAttack: 48, baseMagic: 20, baseArmor: 70, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/johnson/400/600',
    skills: [
      { id: 'j1', name: 'Cú Ném Cờ Lê', description: 'Gây sát thương và làm choáng 1 lượt.', image: 'https://picsum.photos/seed/johnson_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 85, type: DamageType.MAGICAL,
        effect: (attacker, defender) => ({
          attacker,
          defender: { ...defender, isStunned: true, stunDuration: 1 },
          message: `${defender.name} đã bị choáng bởi Cờ Lê!`
        })
      },
      { id: 'j2', name: 'Lá Chắn Điện Từ', description: 'Gây sát thương phép liên tục.', image: 'https://picsum.photos/seed/johnson_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 70, type: DamageType.MAGICAL },
      { id: 'j3', name: 'Tốc Độ Tối Thượng', description: 'Chiêu cuối: Biến thành xe tông kẻ địch.', image: 'https://picsum.photos/seed/johnson_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 400, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },

  // FIGHTERS
  {
    id: 'alucard',
    name: 'Alucard',
    title: 'Thợ Săn Ác Quỷ',
    description: 'Đấu sĩ với khả năng hút máu cực mạnh.',
    baseHp: 1150, baseAttack: 80, baseMagic: 0, baseArmor: 38, baseMagicResist: 32,
    baseCritRate: 10, baseCritDamage: 160,
    image: 'https://picsum.photos/seed/alucard/400/600',
    skills: [
      { id: 'al1', name: 'Chấn Động', description: 'Gây 100 (+100% SMVL) sát thương vật lý.', image: 'https://picsum.photos/seed/alucard_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL, scaling: 1.0 },
      { id: 'al2', name: 'Xoáy Kiếm', description: 'Gây 120 (+100% SMVL) sát thương vật lý.', image: 'https://picsum.photos/seed/alucard_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL, scaling: 1.0 },
      { id: 'al3', name: 'Sóng Xung Kích', description: 'Chiêu cuối: Gây 350 (+200% SMVL) sát thương vật lý và tăng 50 SMVL trong 3 lượt.', image: 'https://picsum.photos/seed/alucard_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 350, type: DamageType.PHYSICAL, isUltimate: true, scaling: 2.0,
        effect: (attacker, defender) => ({
          attacker: { 
            ...attacker, 
            activeBuffs: [...attacker.activeBuffs, { id: 'alu_ult', name: 'Thợ Săn Quỷ', duration: 3, stats: { attack: 50 } }] 
          },
          defender,
          message: `${attacker.name} đã kích hoạt trạng thái Thợ Săn Quỷ!`
        })
      }
    ]
  },
  {
    id: 'zilong',
    name: 'Zilong',
    title: 'Chiến Binh Rồng',
    description: 'Đấu sĩ tốc độ cao, chuyên bắt lẻ.',
    baseHp: 1080, baseAttack: 82, baseMagic: 0, baseArmor: 32, baseMagicResist: 30,
    baseCritRate: 15, baseCritDamage: 150,
    image: 'https://picsum.photos/seed/zilong/400/600',
    skills: [
      { id: 'z1', name: 'Hất Giáo', description: 'Hất kẻ địch ra sau và làm choáng 1 lượt.', image: 'https://picsum.photos/seed/zilong_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 95, type: DamageType.PHYSICAL,
        effect: (attacker, defender) => ({
          attacker,
          defender: { ...defender, isStunned: true, stunDuration: 1 },
          message: `${defender.name} đã bị hất tung và làm choáng!`
        })
      },
      { id: 'z2', name: 'Đâm Giáo', description: 'Lướt tới đâm giáo.', image: 'https://picsum.photos/seed/zilong_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 125, type: DamageType.PHYSICAL },
      { id: 'z3', name: 'Chiến Binh Tối Thượng', description: 'Chiêu cuối: Tăng tốc cực đại.', image: 'https://picsum.photos/seed/zilong_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 340, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'chou',
    name: 'Chou',
    title: 'Bậc Thầy Kung Fu',
    description: 'Đấu sĩ cơ động với khả năng khống chế tuyệt vời.',
    baseHp: 1180, baseAttack: 75, baseMagic: 0, baseArmor: 42, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/chou/400/600',
    skills: [
      { id: 'c1', name: 'Triệt Quyền Đạo', description: 'Tấn công 3 lần.', image: 'https://picsum.photos/seed/chou_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 105, type: DamageType.PHYSICAL },
      { id: 'c2', name: 'Thuấn Bộ', description: 'Lướt tới nhận khiên.', image: 'https://picsum.photos/seed/chou_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 60, type: DamageType.PHYSICAL },
      { id: 'c3', name: 'Long Quyền', description: 'Chiêu cuối: Đá bay kẻ địch và làm choáng 1 lượt.', image: 'https://picsum.photos/seed/chou_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 380, type: DamageType.PHYSICAL, isUltimate: true,
        effect: (attacker, defender) => ({
          attacker,
          defender: { ...defender, isStunned: true, stunDuration: 1 },
          message: `${defender.name} đã bị đá văng bởi Long Quyền!`
        })
      }
    ]
  },
  {
    id: 'balmond',
    name: 'Balmond',
    title: 'Cuồng Chiến Binh',
    description: 'Đấu sĩ có khả năng kết liễu bằng chiêu cuối.',
    baseHp: 1350, baseAttack: 70, baseMagic: 0, baseArmor: 45, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/balmond/400/600',
    skills: [
      { id: 'b1', name: 'Càn Quét', description: 'Gây 90 (+80% SMVL) sát thương vật lý.', image: 'https://picsum.photos/seed/balmond_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL, scaling: 0.8 },
      { id: 'b2', name: 'Lốc Xoáy', description: 'Gây 130 (+100% SMVL) sát thương vật lý.', image: 'https://picsum.photos/seed/balmond_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL, scaling: 1.0 },
      { id: 'b3', name: 'Phán Quyết Tử Thần', description: 'Chiêu cuối: Gây 450 (+250% SMVL) sát thương chuẩn.', image: 'https://picsum.photos/seed/balmond_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 450, type: DamageType.TRUE, isUltimate: true, scaling: 2.5 }
    ]
  },
  {
    id: 'martis',
    name: 'Martis',
    title: 'Vua Atula',
    description: 'Đấu sĩ càn quét với khả năng reset chiêu cuối.',
    baseHp: 1200, baseAttack: 78, baseMagic: 0, baseArmor: 38, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/martis/400/600',
    skills: [
      { id: 'm1', name: 'Atula Phẫn Nộ', description: 'Gây 100 (+80% SMVL) sát thương vật lý.', image: 'https://picsum.photos/seed/martis_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL, scaling: 0.8 },
      { id: 'm2', name: 'Xung Kích Atula', description: 'Gây 115 (+100% SMVL) sát thương vật lý.', image: 'https://picsum.photos/seed/martis_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 115, type: DamageType.PHYSICAL, scaling: 1.0 },
      { id: 'm3', name: 'Hủy Diệt', description: 'Chiêu cuối: Gây 400 (+250% SMVL) sát thương chuẩn.', image: 'https://picsum.photos/seed/martis_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 400, type: DamageType.TRUE, isUltimate: true, scaling: 2.5 }
    ]
  },
  {
    id: 'yu_zhong',
    name: 'Yu Zhong',
    title: 'Hắc Long',
    description: 'Đấu sĩ mạnh mẽ với khả năng hóa rồng.',
    baseHp: 1280, baseAttack: 76, baseMagic: 0, baseArmor: 44, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/yuzhong/400/600',
    skills: [
      { id: 'yz1', name: 'Rồng Quấn', description: 'Xoay áo choàng gây sát thương.', image: 'https://picsum.photos/seed/yuzhong_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'yz2', name: 'Long Ấn', description: 'Đâm tới gây sát thương.', image: 'https://picsum.photos/seed/yuzhong_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 95, type: DamageType.PHYSICAL },
      { id: 'yz3', name: 'Hắc Long Chuyển Thế', description: 'Chiêu cuối: Hóa rồng khổng lồ.', image: 'https://picsum.photos/seed/yuzhong_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 380, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'paquito',
    name: 'Paquito',
    title: 'Thiên Tài Quyền Anh',
    description: 'Đấu sĩ dồn combo cực nhanh.',
    baseHp: 1120, baseAttack: 85, baseMagic: 0, baseArmor: 35, baseMagicResist: 32,
    image: 'https://picsum.photos/seed/paquito/400/600',
    skills: [
      { id: 'p1', name: 'Cú Đấm Trực Diện', description: 'Đấm mạnh nhận khiên.', image: 'https://picsum.photos/seed/paquito_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'p2', name: 'Cú Đấm Móc', description: 'Lướt tới đấm móc.', image: 'https://picsum.photos/seed/paquito_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'p3', name: 'Cú Đấm Knockout', description: 'Chiêu cuối: Đấm văng kẻ địch.', image: 'https://picsum.photos/seed/paquito_s3/200/200', cooldown: 9, currentCooldown: 0, damage: 360, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },

  // ASSASSINS
  {
    id: 'saber',
    name: 'Saber',
    title: 'Kiếm Sĩ Lang Thang',
    description: 'Sát thủ dồn sát thương đơn mục tiêu cực mạnh.',
    baseHp: 980, baseAttack: 82, baseMagic: 0, baseArmor: 28, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/saber/400/600',
    skills: [
      { id: 's1', name: 'Kiếm Bay', description: 'Phóng kiếm xoay quanh.', image: 'https://picsum.photos/seed/saber_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 85, type: DamageType.PHYSICAL },
      { id: 's2', name: 'Lướt', description: 'Lướt tới gây sát thương.', image: 'https://picsum.photos/seed/saber_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 's3', name: 'Tam Trảm', description: 'Chiêu cuối: Hất tung và làm choáng 1 lượt.', image: 'https://picsum.photos/seed/saber_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 450, type: DamageType.PHYSICAL, isUltimate: true,
        effect: (attacker, defender) => ({
          attacker,
          defender: { ...defender, isStunned: true, stunDuration: 1 },
          message: `${defender.name} đã bị hất tung lên không trung!`
        })
      }
    ]
  },
  {
    id: 'gusion',
    name: 'Gusion',
    title: 'Thánh Kiếm',
    description: 'Sát thủ phép thuật với combo biến ảo.',
    baseHp: 920, baseAttack: 40, baseMagic: 85, baseArmor: 22, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/gusion/400/600',
    skills: [
      { id: 'g1', name: 'Phi Dao', description: 'Gây 90 (+80% SMPT) sát thương phép.', image: 'https://picsum.photos/seed/gusion_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 90, type: DamageType.MAGICAL, scaling: 0.8 },
      { id: 'g2', name: 'Ám Sát', description: 'Gây 150 (+120% SMPT) sát thương phép.', image: 'https://picsum.photos/seed/gusion_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 150, type: DamageType.MAGICAL, scaling: 1.2 },
      { id: 'g3', name: 'Sợi Dây Định Mệnh', description: 'Chiêu cuối: Gây 320 (+200% SMPT) sát thương phép.', image: 'https://picsum.photos/seed/gusion_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 320, type: DamageType.MAGICAL, isUltimate: true, scaling: 2.0 }
    ]
  },
  {
    id: 'lancelot',
    name: 'Lancelot',
    title: 'Kiếm Sĩ Hoa Hồng',
    description: 'Sát thủ vô cùng cơ động và khó bắt.',
    baseHp: 950, baseAttack: 84, baseMagic: 0, baseArmor: 25, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/lancelot/400/600',
    skills: [
      { id: 'l1', name: 'Đâm Kiếm', description: 'Lướt tới đâm kiếm.', image: 'https://picsum.photos/seed/lancelot_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 95, type: DamageType.PHYSICAL },
      { id: 'l2', name: 'Kiếm Ảnh', description: 'Tạo hình tam giác gây sát thương.', image: 'https://picsum.photos/seed/lancelot_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'l3', name: 'Ảo Ảnh Kiếm', description: 'Chiêu cuối: Đâm mạnh về phía trước.', image: 'https://picsum.photos/seed/lancelot_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 400, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'hayabusa',
    name: 'Hayabusa',
    title: 'Bóng Ma Ninja',
    description: 'Sát thủ bóng đêm với khả năng phân thân.',
    baseHp: 930, baseAttack: 86, baseMagic: 0, baseArmor: 24, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/hayabusa/400/600',
    skills: [
      { id: 'h1', name: 'Phi Tiêu', description: 'Phóng 3 phi tiêu.', image: 'https://picsum.photos/seed/hayabusa_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 80, type: DamageType.PHYSICAL },
      { id: 'h2', name: 'Phân Thân', description: 'Tạo 4 bóng ma.', image: 'https://picsum.photos/seed/hayabusa_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 60, type: DamageType.PHYSICAL },
      { id: 'h3', name: 'Ougi: Sát Ảnh', description: 'Chiêu cuối: Chém liên hoàn trong bóng tối.', image: 'https://picsum.photos/seed/hayabusa_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 430, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'ling',
    name: 'Ling',
    title: 'Kiếm Sĩ Thanh Long',
    description: 'Sát thủ bay lượn trên tường.',
    baseHp: 900, baseAttack: 88, baseMagic: 0, baseArmor: 20, baseMagicResist: 22,
    image: 'https://picsum.photos/seed/ling/400/600',
    skills: [
      { id: 'li1', name: 'Khinh Công', description: 'Nhảy lên tường.', image: 'https://picsum.photos/seed/ling_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'li2', name: 'Kiếm Quyết', description: 'Đâm tới gây sát thương.', image: 'https://picsum.photos/seed/ling_s2/200/200', cooldown: 2, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'li3', name: 'Bão Kiếm', description: 'Chiêu cuối: Tạo vùng kiếm trận.', image: 'https://picsum.photos/seed/ling_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 390, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'karina',
    name: 'Karina',
    title: 'Sát Thủ Bóng Đêm',
    description: 'Sát thủ phép thuật chuyên dọn dẹp chiến trường.',
    baseHp: 940, baseAttack: 30, baseMagic: 88, baseArmor: 25, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/karina/400/600',
    skills: [
      { id: 'ka1', name: 'Múa Kiếm', description: 'Tăng tốc và chặn đòn.', image: 'https://picsum.photos/seed/karina_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 85, type: DamageType.MAGICAL },
      { id: 'ka2', name: 'Vũ Điệu Tử Thần', description: 'Xoay kiếm gây sát thương phép.', image: 'https://picsum.photos/seed/karina_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'ka3', name: 'Ám Sát', description: 'Chiêu cuối: Lướt tới kết liễu.', image: 'https://picsum.photos/seed/karina_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 440, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },

  // MAGES
  {
    id: 'eudora',
    name: 'Eudora',
    title: 'Nữ Thần Sấm Sét',
    description: 'Pháp sư dồn sát thương sấm sét cực mạnh.',
    baseHp: 880, baseAttack: 25, baseMagic: 95, baseArmor: 18, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/eudora/400/600',
    skills: [
      { id: 'e1', name: 'Tia Sét Phân Nhánh', description: 'Gây 105 (+100% SMPT) sát thương phép.', image: 'https://picsum.photos/seed/eudora_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 105, type: DamageType.MAGICAL, scaling: 1.0 },
      { id: 'e2', name: 'Mũi Tên Điện', description: 'Gây 130 (+80% SMPT) sát thương phép và làm choáng 1 lượt.', image: 'https://picsum.photos/seed/eudora_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL, scaling: 0.8,
        effect: (attacker, defender) => ({
          attacker,
          defender: { ...defender, isStunned: true, stunDuration: 1 },
          message: `${defender.name} đã bị tê liệt bởi dòng điện!`
        })
      },
      { id: 'e3', name: 'Lôi Phạt', description: 'Chiêu cuối: Gây 480 (+300% SMPT) sát thương phép.', image: 'https://picsum.photos/seed/eudora_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 480, type: DamageType.MAGICAL, isUltimate: true, scaling: 3.0 }
    ]
  },
  {
    id: 'nana',
    name: 'Nana',
    title: 'Phù Thủy Mèo',
    description: 'Pháp sư khống chế khó chịu.',
    baseHp: 850, baseAttack: 38, baseMagic: 86, baseArmor: 20, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/nana/400/600',
    skills: [
      { id: 'na1', name: 'Boomerang Ma Thuật', description: 'Phóng Boomerang.', image: 'https://picsum.photos/seed/nana_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 90, type: DamageType.MAGICAL },
      { id: 'na2', name: 'Nụ Hôn Molina', description: 'Biến địch thành thỏ và làm choáng 1 lượt.', image: 'https://picsum.photos/seed/nana_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL,
        effect: (attacker, defender) => ({
          attacker,
          defender: { ...defender, isStunned: true, stunDuration: 1 },
          message: `${defender.name} đã biến thành thỏ!`
        })
      },
      { id: 'na3', name: 'Molina Tấn Công', description: 'Chiêu cuối: Dẫm đạp diện rộng.', image: 'https://picsum.photos/seed/nana_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 410, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'kagura',
    name: 'Kagura',
    title: 'Bậc Thầy Ô',
    description: 'Pháp sư biến ảo với chiếc ô ma thuật.',
    baseHp: 900, baseAttack: 30, baseMagic: 92, baseArmor: 22, baseMagicResist: 42,
    image: 'https://picsum.photos/seed/kagura/400/600',
    skills: [
      { id: 'kg1', name: 'Phóng Ô', description: 'Phóng ô gây sát thương.', image: 'https://picsum.photos/seed/kagura_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'kg2', name: 'Thu Ô', description: 'Di chuyển tới ô.', image: 'https://picsum.photos/seed/kagura_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 80, type: DamageType.MAGICAL },
      { id: 'kg3', name: 'Âm Dương Điên Đảo', description: 'Chiêu cuối: Gây sát thương và đẩy lùi.', image: 'https://picsum.photos/seed/kagura_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 420, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'harley',
    name: 'Harley',
    title: 'Ảo Thuật Gia',
    description: 'Pháp sư sát thủ dồn sát thương đơn mục tiêu.',
    baseHp: 910, baseAttack: 45, baseMagic: 88, baseArmor: 20, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/harley/400/600',
    skills: [
      { id: 'ha1', name: 'Bài Ma Thuật', description: 'Phóng bài liên tục.', image: 'https://picsum.photos/seed/harley_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'ha2', name: 'Tẩu Thoát', description: 'Dịch chuyển tức thời.', image: 'https://picsum.photos/seed/harley_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL },
      { id: 'ha3', name: 'Vòng Trình Diễn', description: 'Chiêu cuối: Đánh dấu nổ sát thương.', image: 'https://picsum.photos/seed/harley_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 400, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'lunox',
    name: 'Lunox',
    title: 'Nữ Thần Chạng Vạng',
    description: 'Pháp sư đa năng với hai trạng thái Sáng và Tối.',
    baseHp: 920, baseAttack: 32, baseMagic: 94, baseArmor: 22, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/lunox/400/600',
    skills: [
      { id: 'lu1', name: 'Ánh Sáng Ngôi Sao', description: 'Hồi máu và gây sát thương.', image: 'https://picsum.photos/seed/lunox_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 95, type: DamageType.MAGICAL },
      { id: 'lu2', name: 'Hỗn Loạn', description: 'Bắn tia năng lượng tối.', image: 'https://picsum.photos/seed/lunox_s2/200/200', cooldown: 2, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'lu3', name: 'Trật Tự & Hỗn Loạn', description: 'Chiêu cuối: Biến hình cực mạnh.', image: 'https://picsum.photos/seed/lunox_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 430, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'cecilion',
    name: 'Cecilion',
    title: 'Chúa Tể Dơi',
    description: 'Pháp sư tăng tiến sức mạnh vô hạn về cuối trận.',
    baseHp: 890, baseAttack: 28, baseMagic: 96, baseArmor: 18, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/cecilion/400/600',
    skills: [
      { id: 'ce1', name: 'Dơi Tấn Công', description: 'Gây sát thương phép tầm xa.', image: 'https://picsum.photos/seed/cecilion_s1/200/200', cooldown: 2, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL },
      { id: 'ce2', name: 'Móng Vuốt Dơi', description: 'Gom kẻ địch lại.', image: 'https://picsum.photos/seed/cecilion_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'ce3', name: 'Dơi Đêm', description: 'Chiêu cuối: Xả dơi liên tục.', image: 'https://picsum.photos/seed/cecilion_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 450, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'vale',
    name: 'Vale',
    title: 'Cơn Gió Sa Mạc',
    description: 'Pháp sư khống chế và dồn sát thương diện rộng.',
    baseHp: 870, baseAttack: 26, baseMagic: 98, baseArmor: 16, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/vale/400/600',
    skills: [
      { id: 'va1', name: 'Lưỡi Gió', description: 'Gây sát thương phép.', image: 'https://picsum.photos/seed/vale_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 115, type: DamageType.MAGICAL },
      { id: 'va2', name: 'Cơn Gió Lốc', description: 'Hất tung kẻ địch.', image: 'https://picsum.photos/seed/vale_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'va3', name: 'Bão Tố Hủy Diệt', description: 'Chiêu cuối: Tạo vùng nổ khổng lồ.', image: 'https://picsum.photos/seed/vale_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 500, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },

  // MARKSMEN
  {
    id: 'miya',
    name: 'Miya',
    title: 'Cung Thủ Ánh Trăng',
    description: 'Xạ thủ tốc độ đánh cực cao.',
    baseHp: 920, baseAttack: 88, baseMagic: 0, baseArmor: 22, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/miya/400/600',
    skills: [
      { id: 'mi1', name: 'Nguyệt Tiễn', description: 'Gây 110 (+100% SMVL) sát thương vật lý.', image: 'https://picsum.photos/seed/miya_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL, scaling: 1.0 },
      { id: 'mi2', name: 'Mưa Tên', description: 'Gây 95 (+80% SMVL) sát thương vật lý.', image: 'https://picsum.photos/seed/miya_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 95, type: DamageType.PHYSICAL, scaling: 0.8 },
      { id: 'mi3', name: 'Ánh Trăng Ẩn Mình', description: 'Chiêu cuối: Gây 320 (+150% SMVL) sát thương vật lý và tăng 40 SMVL trong 2 lượt.', image: 'https://picsum.photos/seed/miya_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 320, type: DamageType.PHYSICAL, isUltimate: true, scaling: 1.5,
        effect: (attacker, defender) => ({
          attacker: {
            ...attacker,
            activeBuffs: [...attacker.activeBuffs, { id: 'miya_ult', name: 'Ánh Trăng', duration: 2, stats: { attack: 40 } }]
          },
          defender,
          message: `${attacker.name} đã ẩn mình trong ánh trăng!`
        })
      }
    ]
  },
  {
    id: 'layla',
    name: 'Layla',
    title: 'Xạ Thủ Năng Lượng',
    description: 'Xạ thủ tầm bắn xa nhất game.',
    baseHp: 900, baseAttack: 86, baseMagic: 0, baseArmor: 20, baseMagicResist: 22,
    image: 'https://picsum.photos/seed/layla/400/600',
    skills: [
      { id: 'la1', name: 'Đạn Ma Lực', description: 'Bắn đạn năng lượng.', image: 'https://picsum.photos/seed/layla_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 115, type: DamageType.PHYSICAL },
      { id: 'la2', name: 'Đạn Hư Không', description: 'Gây sát thương diện rộng, 20% cơ hội làm choáng 1 lượt.', image: 'https://picsum.photos/seed/layla_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL,
        effect: (attacker, defender) => {
          const isStunned = Math.random() < 0.2;
          return {
            attacker,
            defender: isStunned ? { ...defender, isStunned: true, stunDuration: 1 } : defender,
            message: isStunned ? `${defender.name} đã bị chấn động bởi đạn hư không!` : `${defender.name} chỉ bị trầy xước!`
          };
        }
      },
      { id: 'la3', name: 'Hủy Diệt Tối Thượng', description: 'Chiêu cuối: Bắn tia laser.', image: 'https://picsum.photos/seed/layla_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 400, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'bruno',
    name: 'Bruno',
    title: 'Cầu Thủ Siêu Cấp',
    description: 'Xạ thủ với những cú sút chí mạng.',
    baseHp: 940, baseAttack: 90, baseMagic: 0, baseArmor: 24, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/bruno/400/600',
    skills: [
      { id: 'br1', name: 'Cú Sút Năng Lượng', description: 'Cường hóa đòn đánh, 25% cơ hội làm choáng 1 lượt.', image: 'https://picsum.photos/seed/bruno_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL,
        effect: (attacker, defender) => {
          const isStunned = Math.random() < 0.25;
          return {
            attacker,
            defender: isStunned ? { ...defender, isStunned: true, stunDuration: 1 } : defender,
            message: isStunned ? `${defender.name} đã bị bóng đập trúng đầu và làm choáng!` : `${defender.name} đã đỡ được quả bóng!`
          };
        }
      },
      { id: 'br2', name: 'Xoạc Bóng', description: 'Lướt tới làm choáng.', image: 'https://picsum.photos/seed/bruno_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 80, type: DamageType.PHYSICAL },
      { id: 'br3', name: 'Sút Bóng Thế Kỷ', description: 'Chiêu cuối: Quả cầu nảy liên tục.', image: 'https://picsum.photos/seed/bruno_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 380, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'clint',
    name: 'Clint',
    title: 'Tay Súng Công Lý',
    description: 'Xạ thủ dồn sát thương kỹ năng mạnh.',
    baseHp: 950, baseAttack: 92, baseMagic: 0, baseArmor: 25, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/clint/400/600',
    skills: [
      { id: 'cl1', name: 'Xả Đạn', description: 'Bắn 5 viên đạn nhanh.', image: 'https://picsum.photos/seed/clint_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'cl2', name: 'Lưới Bủa Vây', description: 'Lùi lại và trói chân.', image: 'https://picsum.photos/seed/clint_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'cl3', name: 'Lựu Đạn Khói', description: 'Chiêu cuối: Bắn lựu đạn tầm xa.', image: 'https://picsum.photos/seed/clint_s3/200/200', cooldown: 2, currentCooldown: 0, damage: 180, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'granger',
    name: 'Granger',
    title: 'Nhạc Sĩ Tử Thần',
    description: 'Xạ thủ sát thủ không dùng năng lượng.',
    baseHp: 960, baseAttack: 94, baseMagic: 0, baseArmor: 26, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/granger/400/600',
    skills: [
      { id: 'gr1', name: 'Rhapsody', description: 'Bắn 6 viên đạn nhanh.', image: 'https://picsum.photos/seed/granger_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 150, type: DamageType.PHYSICAL },
      { id: 'gr2', name: 'Rondo', description: 'Lướt tới cường hóa đòn đánh.', image: 'https://picsum.photos/seed/granger_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 70, type: DamageType.PHYSICAL },
      { id: 'gr3', name: 'Sonata Tử Thần', description: 'Chiêu cuối: Bắn 3 phát đại bác.', image: 'https://picsum.photos/seed/granger_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 460, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'wanwan',
    name: 'Wanwan',
    title: 'Nữ Hổ Vệ',
    description: 'Xạ thủ vô cùng cơ động với chiêu cuối bất tử.',
    baseHp: 880, baseAttack: 85, baseMagic: 0, baseArmor: 18, baseMagicResist: 20,
    image: 'https://picsum.photos/seed/wanwan/400/600',
    skills: [
      { id: 'w1', name: 'Phi Tiêu Nuốt Chửng', description: 'Phóng phi tiêu đánh dấu.', image: 'https://picsum.photos/seed/wanwan_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'w2', name: 'Hoa Kim Châm', description: 'Giải khống chế.', image: 'https://picsum.photos/seed/wanwan_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 70, type: DamageType.PHYSICAL },
      { id: 'w3', name: 'Đường Của Hổ', description: 'Chiêu cuối: Bay lên không trung xả tiễn.', image: 'https://picsum.photos/seed/wanwan_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 420, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'beatrix',
    name: 'Beatrix',
    title: 'Thiên Tài Vũ Khí',
    description: 'Xạ thủ đa năng với 4 loại vũ khí.',
    baseHp: 930, baseAttack: 90, baseMagic: 0, baseArmor: 22, baseMagicResist: 22,
    image: 'https://picsum.photos/seed/beatrix/400/600',
    skills: [
      { id: 'be1', name: 'Đổi Vũ Khí', description: 'Thay đổi phong cách chiến đấu.', image: 'https://picsum.photos/seed/beatrix_s1/200/200', cooldown: 1, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'be2', name: 'Lướt Tác Chiến', description: 'Lướt tới nạp đạn.', image: 'https://picsum.photos/seed/beatrix_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'be3', name: 'Hỏa Lực Tối Thượng', description: 'Chiêu cuối: Xả đạn cực mạnh.', image: 'https://picsum.photos/seed/beatrix_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 480, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'karrie',
    name: 'Karrie',
    title: 'Bánh Xe Định Mệnh',
    description: 'Xạ thủ diệt Tank với sát thương chuẩn.',
    baseHp: 910, baseAttack: 87, baseMagic: 0, baseArmor: 20, baseMagicResist: 22,
    image: 'https://picsum.photos/seed/karrie/400/600',
    skills: [
      { id: 'kr1', name: 'Vòng Quay Chết Chóc', description: 'Phóng vòng quay phép.', image: 'https://picsum.photos/seed/karrie_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'kr2', name: 'Bước Chân Ma Thuật', description: 'Lướt tới phóng đĩa.', image: 'https://picsum.photos/seed/karrie_s2/200/200', cooldown: 3, currentCooldown: 0, damage: 70, type: DamageType.PHYSICAL },
      { id: 'kr3', name: 'Trạng Thái Tốc Độ', description: 'Chiêu cuối: Tăng tốc đánh cực đại.', image: 'https://picsum.photos/seed/karrie_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 350, type: DamageType.TRUE, isUltimate: true }
    ]
  },
  {
    id: 'lesley',
    name: 'Lesley',
    title: 'Xạ Thủ Bắn Tỉa',
    description: 'Xạ thủ sát thủ với những phát bắn chí mạng.',
    baseHp: 940, baseAttack: 95, baseMagic: 0, baseArmor: 24, baseMagicResist: 24,
    image: 'https://picsum.photos/seed/lesley/400/600',
    skills: [
      { id: 'le1', name: 'Ngụy Trang', description: 'Tàng hình và tăng sát thương.', image: 'https://picsum.photos/seed/lesley_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'le2', name: 'Lựu Đạn Tác Chiến', description: 'Đẩy lùi kẻ địch, 50% cơ hội làm choáng 1 lượt.', image: 'https://picsum.photos/seed/lesley_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 80, type: DamageType.PHYSICAL,
        effect: (attacker, defender) => {
          const isStunned = Math.random() < 0.5;
          return {
            attacker,
            defender: isStunned ? { ...defender, isStunned: true, stunDuration: 1 } : defender,
            message: isStunned ? `${defender.name} đã bị choáng bởi vụ nổ lựu đạn!` : `${defender.name} đã kịp che mặt!`
          };
        }
      },
      { id: 'le3', name: 'Siêu Xạ Kích', description: 'Chiêu cuối: Khóa và bắn 4 viên đạn.', image: 'https://picsum.photos/seed/lesley_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 460, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },

  // SUPPORTS
  {
    id: 'estes',
    name: 'Estes',
    title: 'Vua Tinh Linh',
    description: 'Hỗ trợ hồi máu mạnh nhất game.',
    baseHp: 1100, baseAttack: 40, baseMagic: 60, baseArmor: 35, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/estes/400/600',
    skills: [
      { id: 'es1', name: 'Dòng Chảy Ánh Trăng', description: 'Hồi 200 (+150% SMPT) Máu.', image: 'https://picsum.photos/seed/estes_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, scaling: 1.5,
        effect: (attacker, defender) => {
          const heal = 200 + (attacker.baseMagic + attacker.activeBuffs.reduce((acc, b) => acc + (b.stats?.magic || 0), 0)) * 1.5;
          return {
            attacker: { ...attacker, currentHp: Math.min(attacker.maxHp, attacker.currentHp + heal) },
            defender,
            message: `${attacker.name} đã hồi phục ${Math.floor(heal)} Máu!`
          };
        }
      },
      { id: 'es2', name: 'Nguyệt Vực', description: 'Gây 100 (+100% SMPT) sát thương phép.', image: 'https://picsum.photos/seed/estes_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL, scaling: 1.0 },
      { id: 'es3', name: 'Phước Lành Ánh Trăng', description: 'Chiêu cuối: Hồi 500 (+300% SMPT) Máu.', image: 'https://picsum.photos/seed/estes_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true, scaling: 3.0,
        effect: (attacker, defender) => {
          const heal = 500 + (attacker.baseMagic + attacker.activeBuffs.reduce((acc, b) => acc + (b.stats?.magic || 0), 0)) * 3.0;
          return {
            attacker: { ...attacker, currentHp: Math.min(attacker.maxHp, attacker.currentHp + heal) },
            defender,
            message: `${attacker.name} đã hồi phục ${Math.floor(heal)} Máu bằng phước lành!`
          };
        }
      }
    ]
  },
  {
    id: 'angela',
    name: 'Angela',
    title: 'Búp Bê Tình Yêu',
    description: 'Hỗ trợ có khả năng nhập xác đồng đội.',
    baseHp: 1050, baseAttack: 42, baseMagic: 65, baseArmor: 30, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/angela/400/600',
    skills: [
      { id: 'an1', name: 'Sóng Tình Yêu', description: 'Hồi máu và gây sát thương.', image: 'https://picsum.photos/seed/angela_s1/200/200', cooldown: 2, currentCooldown: 0, damage: 80, type: DamageType.MAGICAL },
      { id: 'an2', name: 'Sợi Dây Rối', description: 'Trói chân kẻ địch.', image: 'https://picsum.photos/seed/angela_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'an3', name: 'Trái Tim Bảo Vệ', description: 'Chiêu cuối: Nhập vào đồng đội.', image: 'https://picsum.photos/seed/angela_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'diggie',
    name: 'Diggie',
    title: 'Người Du Hành Thời Gian',
    description: 'Hỗ trợ giải khống chế cực mạnh.',
    baseHp: 1000, baseAttack: 35, baseMagic: 70, baseArmor: 25, baseMagicResist: 50,
    image: 'https://picsum.photos/seed/diggie/400/600',
    skills: [
      { id: 'di1', name: 'Báo Động Cú', description: 'Đặt bẫy nổ.', image: 'https://picsum.photos/seed/diggie_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'di2', name: 'Vòng Xoáy Thời Gian', description: 'Kéo kẻ địch về vị trí cũ.', image: 'https://picsum.photos/seed/diggie_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 90, type: DamageType.MAGICAL },
      { id: 'di3', name: 'Hành Trình Thời Gian', description: 'Chiêu cuối: Giải khống chế diện rộng.', image: 'https://picsum.photos/seed/diggie_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'rafaela',
    name: 'Rafaela',
    title: 'Thiên Sứ Ánh Sáng',
    description: 'Hỗ trợ hồi máu và tăng tốc chạy.',
    baseHp: 1080, baseAttack: 38, baseMagic: 62, baseArmor: 28, baseMagicResist: 48,
    image: 'https://picsum.photos/seed/rafaela/400/600',
    skills: [
      { id: 'ra1', name: 'Ánh Sáng Trừng Phạt', description: 'Gây sát thương và 20% cơ hội làm choáng 1 lượt.', image: 'https://picsum.photos/seed/rafaela_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 85, type: DamageType.MAGICAL,
        effect: (attacker, defender) => {
          const isStunned = Math.random() < 0.2;
          return {
            attacker,
            defender: isStunned ? { ...defender, isStunned: true, stunDuration: 1 } : defender,
            message: isStunned ? `${defender.name} đã bị lóa mắt and làm choáng!` : `${defender.name} đã chịu đựng được ánh sáng!`
          };
        }
      },
      { id: 'ra2', name: 'Ánh Sáng Thánh', description: 'Hồi máu và tăng tốc.', image: 'https://picsum.photos/seed/rafaela_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL },
      { id: 'ra3', name: 'Báp Tem Thánh', description: 'Chiêu cuối: Làm choáng diện rộng.', image: 'https://picsum.photos/seed/rafaela_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 300, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  // NEW TANKS
  {
    id: 'hylos',
    name: 'Hylos',
    title: 'Người Bảo Vệ Rừng Già',
    description: 'Đỡ đòn với lượng máu khổng lồ.',
    baseHp: 1800, baseAttack: 45, baseMagic: 25, baseArmor: 55, baseMagicResist: 55,
    image: 'https://picsum.photos/seed/hylos/400/600',
    skills: [
      { id: 'hy1', name: 'Phạt Tội', description: 'Làm choáng 1 lượt.', image: 'https://picsum.photos/seed/hylos_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 80, type: DamageType.MAGICAL,
        effect: (attacker, defender) => ({
          attacker,
          defender: { ...defender, isStunned: true, stunDuration: 1 },
          message: `${defender.name} đã bị Hylos trừng phạt!`
        })
      },
      { id: 'hy2', name: 'Vòng Tròn Hủy Diệt', description: 'Gây sát thương phép liên tục.', image: 'https://picsum.photos/seed/hylos_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 75, type: DamageType.MAGICAL },
      { id: 'hy3', name: 'Đường Mòn Vinh Quang', description: 'Chiêu cuối: Hồi máu cực mạnh.', image: 'https://picsum.photos/seed/hylos_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'grock',
    name: 'Grock',
    title: 'Pháo Đài Di Động',
    description: 'Đỡ đòn với khả năng tạo tường chắn.',
    baseHp: 1650, baseAttack: 65, baseMagic: 0, baseArmor: 68, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/grock/400/600',
    skills: [
      { id: 'grk1', name: 'Sức Mạnh Thiên Nhiên', description: 'Vung vũ khí gây sát thương lớn.', image: 'https://picsum.photos/seed/grock_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'grk2', name: 'Tường Đá', description: 'Tạo tường ngăn cản.', image: 'https://picsum.photos/seed/grock_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 60, type: DamageType.PHYSICAL },
      { id: 'grk3', name: 'Tông Xe', description: 'Chiêu cuối: Húc mạnh vào tường gây choáng.', image: 'https://picsum.photos/seed/grock_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 350, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'minotaur',
    name: 'Minotaur',
    title: 'Thánh Ngưu',
    description: 'Đỡ đòn có khả năng hồi máu và khống chế diện rộng.',
    baseHp: 1580, baseAttack: 58, baseMagic: 0, baseArmor: 60, baseMagicResist: 50,
    image: 'https://picsum.photos/seed/minotaur/400/600',
    skills: [
      { id: 'min1', name: 'Chấn Động', description: 'Nện đất gây sát thương.', image: 'https://picsum.photos/seed/minotaur_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'min2', name: 'Tiếng Gầm Hồi Phục', description: 'Hồi 150 Máu.', image: 'https://picsum.photos/seed/minotaur_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL,
        effect: (attacker, defender) => ({
          attacker: { ...attacker, currentHp: Math.min(attacker.maxHp, attacker.currentHp + 150) },
          defender,
          message: `${attacker.name} đã hồi phục sức mạnh!`
        })
      },
      { id: 'min3', name: 'Cơn Thịnh Nộ Thần Thánh', description: 'Chiêu cuối: Hất tung diện rộng.', image: 'https://picsum.photos/seed/minotaur_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 320, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'gatotkaca',
    name: 'Gatotkaca',
    title: 'Xương Sắt Da Đồng',
    description: 'Đỡ đòn phản sát thương vật lý.',
    baseHp: 1620, baseAttack: 54, baseMagic: 30, baseArmor: 75, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/gatotkaca/400/600',
    skills: [
      { id: 'gat1', name: 'Cú Đấm Thiên Lôi', description: 'Gây sát thương phép.', image: 'https://picsum.photos/seed/gatotkaca_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'gat2', name: 'Khiêu Khích', description: 'Buộc địch tấn công mình.', image: 'https://picsum.photos/seed/gatotkaca_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 60, type: DamageType.MAGICAL },
      { id: 'gat3', name: 'Vệ Thần Giáng Thế', description: 'Chiêu cuối: Nhảy từ xa xuống làm choáng.', image: 'https://picsum.photos/seed/gatotkaca_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 380, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'belerick',
    name: 'Belerick',
    title: 'Vệ Thần Thiên Nhiên',
    description: 'Đỡ đòn chuyên phản sát thương.',
    baseHp: 1700, baseAttack: 48, baseMagic: 35, baseArmor: 65, baseMagicResist: 55,
    image: 'https://picsum.photos/seed/belerick/400/600',
    skills: [
      { id: 'bel1', name: 'Hạt Giống Cổ Xưa', description: 'Gây sát thương phép.', image: 'https://picsum.photos/seed/belerick_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 95, type: DamageType.MAGICAL },
      { id: 'bel2', name: 'Cú Đấm Tự Nhiên', description: 'Hồi máu khi tấn công.', image: 'https://picsum.photos/seed/belerick_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'bel3', name: 'Cơn Thịnh Nộ Của Rừng', description: 'Chiêu cuối: Trói chân diện rộng.', image: 'https://picsum.photos/seed/belerick_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 280, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },

  // NEW FIGHTERS
  {
    id: 'jawhead',
    name: 'Jawhead',
    title: 'Cỗ Máy Hủy Diệt',
    description: 'Đấu sĩ có khả năng ném kẻ địch.',
    baseHp: 1250, baseAttack: 85, baseMagic: 0, baseArmor: 40, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/jawhead/400/600',
    skills: [
      { id: 'jaw1', name: 'Tên Lửa Thông Minh', description: 'Xả tên lửa liên tục.', image: 'https://picsum.photos/seed/jawhead_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'jaw2', name: 'Ném', description: 'Ném kẻ địch và làm choáng.', image: 'https://picsum.photos/seed/jawhead_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'jaw3', name: 'Cú Đấm Không Thể Cản Phá', description: 'Chiêu cuối: Tông mạnh vào địch.', image: 'https://picsum.photos/seed/jawhead_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 420, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'roger',
    name: 'Roger',
    title: 'Thợ Săn Sói',
    description: 'Đấu sĩ có thể biến hình thành sói.',
    baseHp: 1150, baseAttack: 88, baseMagic: 0, baseArmor: 35, baseMagicResist: 30,
    image: 'https://picsum.photos/seed/roger/400/600',
    skills: [
      { id: 'rog1', name: 'Tiếng Gầm Của Sói', description: 'Làm chậm kẻ địch.', image: 'https://picsum.photos/seed/roger_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'rog2', name: 'Bước Chân Thợ Săn', description: 'Tăng tốc độ đánh.', image: 'https://picsum.photos/seed/roger_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'rog3', name: 'Biến Hình Sói', description: 'Chiêu cuối: Nhảy tới và cào xé.', image: 'https://picsum.photos/seed/roger_s3/200/200', cooldown: 5, currentCooldown: 0, damage: 350, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'lapu_lapu',
    name: 'Lapu-Lapu',
    title: 'Dũng Sĩ Đại Dương',
    description: 'Đấu sĩ với hai phong cách chiến đấu.',
    baseHp: 1300, baseAttack: 82, baseMagic: 0, baseArmor: 42, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/lapulapu/400/600',
    skills: [
      { id: 'lap1', name: 'Song Đao', description: 'Phóng đao gây sát thương.', image: 'https://picsum.photos/seed/lapulapu_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'lap2', name: 'Dũng Cảm', description: 'Lướt tới gây sát thương.', image: 'https://picsum.photos/seed/lapulapu_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'lap3', name: 'Chiến Binh Vĩ Đại', description: 'Chiêu cuối: Nện trọng kiếm cực mạnh.', image: 'https://picsum.photos/seed/lapulapu_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 480, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'badang',
    name: 'Badang',
    title: 'Nắm Đấm Thép',
    description: 'Đấu sĩ dồn sát thương vào tường.',
    baseHp: 1180, baseAttack: 84, baseMagic: 0, baseArmor: 38, baseMagicResist: 32,
    image: 'https://picsum.photos/seed/badang/400/600',
    skills: [
      { id: 'bad1', name: 'Quyền Cước', description: 'Đấm đẩy lùi kẻ địch.', image: 'https://picsum.photos/seed/badang_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 115, type: DamageType.PHYSICAL },
      { id: 'bad2', name: 'Bức Tường Đá', description: 'Tạo tường và húc địch.', image: 'https://picsum.photos/seed/badang_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 80, type: DamageType.PHYSICAL },
      { id: 'bad3', name: 'Cú Đấm Ngàn Cân', description: 'Chiêu cuối: Đấm liên hoàn cực nhanh.', image: 'https://picsum.photos/seed/badang_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 450, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'thamuz',
    name: 'Thamuz',
    title: 'Chúa Tể Lửa',
    description: 'Đấu sĩ với khả năng hồi phục khi tấn công.',
    baseHp: 1350, baseAttack: 80, baseMagic: 0, baseArmor: 45, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/thamuz/400/600',
    skills: [
      { id: 'tha1', name: 'Lưỡi Liềm Lửa', description: 'Ném liềm gây sát thương.', image: 'https://picsum.photos/seed/thamuz_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 105, type: DamageType.PHYSICAL },
      { id: 'tha2', name: 'Nhảy Lửa', description: 'Nhảy tới gây sát thương.', image: 'https://picsum.photos/seed/thamuz_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 95, type: DamageType.PHYSICAL },
      { id: 'tha3', name: 'Hỏa Ngục', description: 'Chiêu cuối: Tỏa nhiệt gây sát thương liên tục.', image: 'https://picsum.photos/seed/thamuz_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 400, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },

  // NEW ASSASSINS
  {
    id: 'helcurt',
    name: 'Helcurt',
    title: 'Bóng Ma Sa Mạc',
    description: 'Sát thủ có khả năng làm câm lặng.',
    baseHp: 950, baseAttack: 92, baseMagic: 0, baseArmor: 25, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/helcurt/400/600',
    skills: [
      { id: 'hel1', name: 'Dịch Chuyển Bóng Đêm', description: 'Lướt tới làm câm lặng.', image: 'https://picsum.photos/seed/helcurt_s1/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'hel2', name: 'Lưỡi Dao Chết Chóc', description: 'Phóng nhiều lưỡi dao.', image: 'https://picsum.photos/seed/helcurt_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 180, type: DamageType.PHYSICAL },
      { id: 'hel3', name: 'Đêm Đen Bao Phủ', description: 'Chiêu cuối: Làm mù toàn bộ kẻ địch.', image: 'https://picsum.photos/seed/helcurt_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'natalia',
    name: 'Natalia',
    title: 'Sát Thủ Vô Hình',
    description: 'Sát thủ chuyên tàng hình bắt lẻ.',
    baseHp: 920, baseAttack: 95, baseMagic: 0, baseArmor: 22, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/natalia/400/600',
    skills: [
      { id: 'nat1', name: 'Đòn Đánh Lén', description: 'Lướt tới gây sát thương.', image: 'https://picsum.photos/seed/natalia_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'nat2', name: 'Bom Khói', description: 'Tạo vùng né tránh đòn đánh.', image: 'https://picsum.photos/seed/natalia_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'nat3', name: 'Sát Thủ Vô Hình', description: 'Chiêu cuối: Tàng hình tức thì.', image: 'https://picsum.photos/seed/natalia_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 380, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'selena',
    name: 'Selena',
    title: 'Phù Thủy Vực Thẳm',
    description: 'Sát thủ phép thuật với khả năng choáng cực lâu.',
    baseHp: 900, baseAttack: 35, baseMagic: 95, baseArmor: 20, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/selena/400/600',
    skills: [
      { id: 'sel1', name: 'Mũi Tên Vực Thẳm', description: 'Bắn mũi tên làm choáng cực lâu.', image: 'https://picsum.photos/seed/selena_s1/200/200', cooldown: 6, currentCooldown: 0, damage: 150, type: DamageType.MAGICAL,
        effect: (attacker, defender) => ({
          attacker,
          defender: { ...defender, isStunned: true, stunDuration: 2 },
          message: `${defender.name} đã bị choáng bởi Mũi Tên Vực Thẳm!`
        })
      },
      { id: 'sel2', name: 'Cạm Bẫy', description: 'Đặt bẫy gây sát thương.', image: 'https://picsum.photos/seed/selena_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'sel3', name: 'Biến Hình', description: 'Chiêu cuối: Chuyển sang dạng cận chiến.', image: 'https://picsum.photos/seed/selena_s3/200/200', cooldown: 2, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'fanny',
    name: 'Fanny',
    title: 'Kiếm Sĩ Tự Do',
    description: 'Sát thủ cơ động nhất game với dây cáp.',
    baseHp: 980, baseAttack: 90, baseMagic: 0, baseArmor: 28, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/fanny/400/600',
    skills: [
      { id: 'fan1', name: 'Cáp Thép', description: 'Bay lượn gây sát thương.', image: 'https://picsum.photos/seed/fanny_s1/200/200', cooldown: 1, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'fan2', name: 'Xoáy Kiếm', description: 'Gây sát thương xung quanh khi bay.', image: 'https://picsum.photos/seed/fanny_s2/200/200', cooldown: 3, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'fan3', name: 'Chém Kết Liễu', description: 'Chiêu cuối: Chém mạnh vào mục tiêu.', image: 'https://picsum.photos/seed/fanny_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 450, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'hanzo',
    name: 'Hanzo',
    title: 'Ninja Hắc Ám',
    description: 'Sát thủ có khả năng xuất hồn.',
    baseHp: 940, baseAttack: 94, baseMagic: 0, baseArmor: 24, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/hanzo/400/600',
    skills: [
      { id: 'han1', name: 'Nuốt Chửng', description: 'Ăn quái rừng hoặc gây sát thương.', image: 'https://picsum.photos/seed/hanzo_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'han2', name: 'Vùng Đất Chết', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/hanzo_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'han3', name: 'Kinjutsu: Ẩn Thân', description: 'Chiêu cuối: Xuất hồn tấn công từ xa.', image: 'https://picsum.photos/seed/hanzo_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 400, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },

  // NEW MAGES
  {
    id: 'valir',
    name: 'Valir',
    title: 'Pháp Sư Lửa',
    description: 'Pháp sư chuyên đẩy lùi và gây bỏng.',
    baseHp: 880, baseAttack: 25, baseMagic: 98, baseArmor: 18, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/valir/400/600',
    skills: [
      { id: 'val1', name: 'Quả Cầu Lửa', description: 'Gây sát thương và làm chậm.', image: 'https://picsum.photos/seed/valir_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'val2', name: 'Lửa Đẩy', description: 'Đẩy lùi kẻ địch.', image: 'https://picsum.photos/seed/valir_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'val3', name: 'Hỏa Ngục', description: 'Chiêu cuối: Cường hóa toàn bộ kỹ năng.', image: 'https://picsum.photos/seed/valir_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 450, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'aurora',
    name: 'Aurora',
    title: 'Nữ Hoàng Băng Giá',
    description: 'Pháp sư khống chế đóng băng diện rộng.',
    baseHp: 900, baseAttack: 28, baseMagic: 96, baseArmor: 20, baseMagicResist: 42,
    image: 'https://picsum.photos/seed/aurora/400/600',
    skills: [
      { id: 'aur1', name: 'Sương Giá', description: 'Gây sát thương phép.', image: 'https://picsum.photos/seed/aurora_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'aur2', name: 'Gió Tuyết', description: 'Gây sát thương và làm chậm.', image: 'https://picsum.photos/seed/aurora_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL },
      { id: 'aur3', name: 'Băng Giá Vĩnh Cửu', description: 'Chiêu cuối: Đóng băng toàn bộ kẻ địch.', image: 'https://picsum.photos/seed/aurora_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 480, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'gord',
    name: 'Gord',
    title: 'Bậc Thầy Ma Thuật',
    description: 'Pháp sư xả sát thương chuẩn liên tục.',
    baseHp: 860, baseAttack: 24, baseMagic: 100, baseArmor: 16, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/gord/400/600',
    skills: [
      { id: 'gor1', name: 'Quả Cầu Ma Thuật', description: 'Gây choáng và sát thương.', image: 'https://picsum.photos/seed/gord_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 115, type: DamageType.MAGICAL },
      { id: 'gor2', name: 'Vùng Đất Ma Thuật', description: 'Gây sát thương liên tục.', image: 'https://picsum.photos/seed/gord_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 90, type: DamageType.MAGICAL },
      { id: 'gor3', name: 'Tia Sáng Thần Thánh', description: 'Chiêu cuối: Bắn tia laser cực mạnh.', image: 'https://picsum.photos/seed/gord_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 520, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'odette',
    name: 'Odette',
    title: 'Công Chúa Thiên Nga',
    description: 'Pháp sư dồn sát thương diện rộng cực lớn.',
    baseHp: 910, baseAttack: 30, baseMagic: 94, baseArmor: 22, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/odette/400/600',
    skills: [
      { id: 'ode1', name: 'Cánh Thiên Nga', description: 'Phóng năng lượng thiên nga.', image: 'https://picsum.photos/seed/odette_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'ode2', name: 'Khúc Nhạc Lam', description: 'Làm choáng kẻ địch.', image: 'https://picsum.photos/seed/odette_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'ode3', name: 'Khúc Nhạc Thiên Nga', description: 'Chiêu cuối: Xoay tròn gây sát thương khổng lồ.', image: 'https://picsum.photos/seed/odette_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 550, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'change',
    name: 'Chang\'e',
    title: 'Nguyệt Thần',
    description: 'Pháp sư xả đạn liên tục từ xa.',
    baseHp: 890, baseAttack: 26, baseMagic: 97, baseArmor: 18, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/change/400/600',
    skills: [
      { id: 'cha1', name: 'Ánh Trăng', description: 'Gây sát thương phép.', image: 'https://picsum.photos/seed/change_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 105, type: DamageType.MAGICAL },
      { id: 'cha2', name: 'Khiên Nguyệt', description: 'Tăng sức mạnh phép thuật.', image: 'https://picsum.photos/seed/change_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL },
      { id: 'cha3', name: 'Mưa Sao Băng', description: 'Chiêu cuối: Xả hàng ngàn ngôi sao.', image: 'https://picsum.photos/seed/change_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 500, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },

  // NEW MARKSMEN
  {
    id: 'moskov',
    name: 'Moskov',
    title: 'Chúa Tể Lao',
    description: 'Xạ thủ có khả năng xuyên thấu.',
    baseHp: 920, baseAttack: 92, baseMagic: 0, baseArmor: 22, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/moskov/400/600',
    skills: [
      { id: 'mos1', name: 'Lướt Bóng Đêm', description: 'Tăng tốc độ đánh.', image: 'https://picsum.photos/seed/moskov_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'mos2', name: 'Lao Công Lý', description: 'Đẩy lùi và làm choáng vào tường.', image: 'https://picsum.photos/seed/moskov_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'mos3', name: 'Lao Hủy Diệt', description: 'Chiêu cuối: Phóng lao toàn bản đồ.', image: 'https://picsum.photos/seed/moskov_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 420, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'yi_sun_shin',
    name: 'Yi Sun-shin',
    title: 'Đô Đốc Hải Quân',
    description: 'Xạ thủ đa năng với kiếm và cung.',
    baseHp: 950, baseAttack: 90, baseMagic: 0, baseArmor: 25, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/yisunshin/400/600',
    skills: [
      { id: 'yss1', name: 'Trảm', description: 'Lướt tới chém kiếm.', image: 'https://picsum.photos/seed/yss_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'yss2', name: 'Bắn Cung', description: 'Gây sát thương tầm xa.', image: 'https://picsum.photos/seed/yss_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'yss3', name: 'Hỏa Lực Thần Tốc', description: 'Chiêu cuối: Gọi mưa tên toàn bản đồ.', image: 'https://picsum.photos/seed/yss_s3/200/200', cooldown: 16, currentCooldown: 0, damage: 380, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'irithel',
    name: 'Irithel',
    title: 'Nữ Vương Rừng Xanh',
    description: 'Xạ thủ có thể vừa chạy vừa bắn.',
    baseHp: 940, baseAttack: 94, baseMagic: 0, baseArmor: 24, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/irithel/400/600',
    skills: [
      { id: 'iri1', name: 'Tiếng Gầm Của Leo', description: 'Giảm giáp kẻ địch.', image: 'https://picsum.photos/seed/irithel_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'iri2', name: 'Mưa Tên', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/irithel_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'iri3', name: 'Cơn Thịnh Nộ Của Rừng', description: 'Chiêu cuối: Cường hóa đòn đánh nổ diện rộng.', image: 'https://picsum.photos/seed/irithel_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 450, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'hanabi',
    name: 'Hanabi',
    title: 'Nữ Ninja Hoa Đào',
    description: 'Xạ thủ với đòn đánh nảy liên tục.',
    baseHp: 910, baseAttack: 88, baseMagic: 0, baseArmor: 20, baseMagicResist: 22,
    image: 'https://picsum.photos/seed/hanabi/400/600',
    skills: [
      { id: 'hanb1', name: 'Cánh Hoa', description: 'Đòn đánh nảy sang mục tiêu khác.', image: 'https://picsum.photos/seed/hanabi_s1/200/200', cooldown: 1, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'hanb2', name: 'Phi Tiêu Linh Hồn', description: 'Hồi năng lượng.', image: 'https://picsum.photos/seed/hanabi_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'hanb3', name: 'Hoa Bỉ Ngạn', description: 'Chiêu cuối: Trói chân diện rộng.', image: 'https://picsum.photos/seed/hanabi_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 350, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'claude',
    name: 'Claude',
    title: 'Siêu Trộm',
    description: 'Xạ thủ vô cùng cơ động với chú khỉ Dexter.',
    baseHp: 930, baseAttack: 86, baseMagic: 0, baseArmor: 22, baseMagicResist: 22,
    image: 'https://picsum.photos/seed/claude/400/600',
    skills: [
      { id: 'cla1', name: 'Trộm Chỉ Số', description: 'Tăng tốc độ đánh.', image: 'https://picsum.photos/seed/claude_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 80, type: DamageType.PHYSICAL },
      { id: 'cla2', name: 'Dịch Chuyển', description: 'Hoán đổi vị trí với Dexter.', image: 'https://picsum.photos/seed/claude_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'cla3', name: 'Bão Đạn', description: 'Chiêu cuối: Xả đạn diện rộng cực nhanh.', image: 'https://picsum.photos/seed/claude_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 480, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },

  // NEW SUPPORTS
  {
    id: 'lolita',
    name: 'Lolita',
    title: 'Người Bảo Vệ Nhỏ Bé',
    description: 'Hỗ trợ đỡ đòn với lá chắn cực mạnh.',
    baseHp: 1450, baseAttack: 50, baseMagic: 0, baseArmor: 65, baseMagicResist: 55,
    image: 'https://picsum.photos/seed/lolita/400/600',
    skills: [
      { id: 'lol1', name: 'Cú Đập Khiên', description: 'Làm choáng kẻ địch.', image: 'https://picsum.photos/seed/lolita_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'lol2', name: 'Lá Chắn Năng Lượng', description: 'Chặn toàn bộ đạn đạo.', image: 'https://picsum.photos/seed/lolita_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'lol3', name: 'Nổ Tung Năng Lượng', description: 'Chiêu cuối: Làm choáng diện rộng khổng lồ.', image: 'https://picsum.photos/seed/lolita_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 350, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'kaja',
    name: 'Kaja',
    title: 'Thần Sấm',
    description: 'Hỗ trợ bắt lẻ với dây xích điện.',
    baseHp: 1200, baseAttack: 55, baseMagic: 60, baseArmor: 40, baseMagicResist: 50,
    image: 'https://picsum.photos/seed/kaja/400/600',
    skills: [
      { id: 'kaj1', name: 'Vòng Tròn Điện', description: 'Gây sát thương phép.', image: 'https://picsum.photos/seed/kaja_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'kaj2', name: 'Lướt Điện', description: 'Lướt tới tạo khiên.', image: 'https://picsum.photos/seed/kaja_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 80, type: DamageType.MAGICAL },
      { id: 'kaj3', name: 'Phán Quyết Thần Thánh', description: 'Chiêu cuối: Kéo kẻ địch đi.', image: 'https://picsum.photos/seed/kaja_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 320, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'faramis',
    name: 'Faramis',
    title: 'Kẻ Đánh Cắp Linh Hồn',
    description: 'Hỗ trợ có khả năng hồi sinh đồng đội tạm thời.',
    baseHp: 1150, baseAttack: 45, baseMagic: 75, baseArmor: 35, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/faramis/400/600',
    skills: [
      { id: 'far1', name: 'Kéo Linh Hồn', description: 'Kéo kẻ địch lại gần.', image: 'https://picsum.photos/seed/faramis_s1/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'far2', name: 'Vụ Nổ Linh Hồn', description: 'Gây sát thương phép nảy.', image: 'https://picsum.photos/seed/faramis_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL },
      { id: 'far3', name: 'Bàn Thờ Phục Sinh', description: 'Chiêu cuối: Tạo vùng hồi sinh.', image: 'https://picsum.photos/seed/faramis_s3/200/200', cooldown: 16, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'carmilla',
    name: 'Carmilla',
    title: 'Nữ Bá Tước Huyết Tộc',
    description: 'Hỗ trợ có khả năng liên kết sát thương.',
    baseHp: 1250, baseAttack: 48, baseMagic: 70, baseArmor: 45, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/carmilla/400/600',
    skills: [
      { id: 'car1', name: 'Hoa Huyết', description: 'Gây sát thương và hồi máu.', image: 'https://picsum.photos/seed/carmilla_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 95, type: DamageType.MAGICAL },
      { id: 'car2', name: 'Huyết Sắc', description: 'Làm choáng kẻ địch.', image: 'https://picsum.photos/seed/carmilla_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'car3', name: 'Liên Kết Huyết Thống', description: 'Chiêu cuối: Liên kết kẻ địch.', image: 'https://picsum.photos/seed/carmilla_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 280, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'mathilda',
    name: 'Mathilda',
    title: 'Nữ Thần Gió',
    description: 'Hỗ trợ cơ động với khả năng bay cùng đồng đội.',
    baseHp: 1100, baseAttack: 52, baseMagic: 72, baseArmor: 32, baseMagicResist: 42,
    image: 'https://picsum.photos/seed/mathilda/400/600',
    skills: [
      { id: 'mat1', name: 'Sức Mạnh Tổ Tiên', description: 'Xả đạn năng lượng.', image: 'https://picsum.photos/seed/mathilda_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.MAGICAL },
      { id: 'mat2', name: 'Gió Dẫn Đường', description: 'Tạo khiên và kéo đồng đội.', image: 'https://picsum.photos/seed/mathilda_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL },
      { id: 'mat3', name: 'Vòng Quay Gió', description: 'Chiêu cuối: Bay quanh và tông vào địch.', image: 'https://picsum.photos/seed/mathilda_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 400, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  // BATCH 1: 25 NEW HEROES (TANKS & FIGHTERS)
  {
    id: 'uranus',
    name: 'Uranus',
    title: 'Vệ Thần Thiên Giới',
    description: 'Đỡ đòn với khả năng hồi phục vô hạn.',
    baseHp: 1750, baseAttack: 42, baseMagic: 30, baseArmor: 60, baseMagicResist: 60,
    image: 'https://picsum.photos/seed/uranus/400/600',
    skills: [
      { id: 'ur1', name: 'Lưỡi Đao Ion', description: 'Gây sát thương phép xung quanh.', image: 'https://picsum.photos/seed/uranus_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 90, type: DamageType.MAGICAL },
      { id: 'ur2', name: 'Lá Chắn Siêu Phàm', description: 'Tạo khiên và gây sát thương.', image: 'https://picsum.photos/seed/uranus_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'ur3', name: 'Thanh Tẩy Chạng Vạng', description: 'Chiêu cuối: Hồi máu cực mạnh và tăng tốc.', image: 'https://picsum.photos/seed/uranus_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'baxia',
    name: 'Baxia',
    title: 'Huyền Vũ',
    description: 'Đỡ đòn khắc chế hồi máu.',
    baseHp: 1680, baseAttack: 52, baseMagic: 20, baseArmor: 65, baseMagicResist: 50,
    image: 'https://picsum.photos/seed/baxia/400/600',
    skills: [
      { id: 'bax1', name: 'Khiên Luân Hồi', description: 'Lăn bánh tông vào địch.', image: 'https://picsum.photos/seed/baxia_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'bax2', name: 'Khiên Phục Kích', description: 'Ném khiên gây sát thương.', image: 'https://picsum.photos/seed/baxia_s2/200/200', cooldown: 3, currentCooldown: 0, damage: 95, type: DamageType.MAGICAL },
      { id: 'bax3', name: 'Sức Mạnh Huyền Vũ', description: 'Chiêu cuối: Tạo đường lửa gây sát thương.', image: 'https://picsum.photos/seed/baxia_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 300, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'atlas',
    name: 'Atlas',
    title: 'Đấu Sĩ Biển Sâu',
    description: 'Đỡ đòn khống chế diện rộng cực mạnh.',
    baseHp: 1620, baseAttack: 50, baseMagic: 25, baseArmor: 62, baseMagicResist: 58,
    image: 'https://picsum.photos/seed/atlas/400/600',
    skills: [
      { id: 'atl1', name: 'Hơi Thở Biển Sâu', description: 'Gây sát thương phép xung quanh.', image: 'https://picsum.photos/seed/atlas_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 85, type: DamageType.MAGICAL },
      { id: 'atl2', name: 'Trục Xuất', description: 'Tách cơ thể tăng tốc.', image: 'https://picsum.photos/seed/atlas_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 70, type: DamageType.MAGICAL },
      { id: 'atl3', name: 'Liên Kết Linh Hồn', description: 'Chiêu cuối: Quăng quật toàn bộ kẻ địch.', image: 'https://picsum.photos/seed/atlas_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 380, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'gloo',
    name: 'Gloo',
    title: 'Quái Vật Chất Lỏng',
    description: 'Đỡ đòn khó chịu có thể nhập vào địch.',
    baseHp: 1550, baseAttack: 48, baseMagic: 35, baseArmor: 58, baseMagicResist: 52,
    image: 'https://picsum.photos/seed/gloo/400/600',
    skills: [
      { id: 'glo1', name: 'Dậm Chân', description: 'Gây sát thương và làm chậm.', image: 'https://picsum.photos/seed/gloo_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 90, type: DamageType.MAGICAL },
      { id: 'glo2', name: 'Vươn Vòi', description: 'Trói chân kẻ địch.', image: 'https://picsum.photos/seed/gloo_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 80, type: DamageType.MAGICAL },
      { id: 'glo3', name: 'Phân Thân', description: 'Chiêu cuối: Nhập vào kẻ địch.', image: 'https://picsum.photos/seed/gloo_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 250, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'edith',
    name: 'Edith',
    title: 'Vệ Thần Cổ Đại',
    description: 'Đỡ đòn có thể chuyển dạng Xạ thủ.',
    baseHp: 1500, baseAttack: 55, baseMagic: 40, baseArmor: 70, baseMagicResist: 65,
    image: 'https://picsum.photos/seed/edith/400/600',
    skills: [
      { id: 'edi1', name: 'Sấm Sét Phạt Tội', description: 'Hất tung kẻ địch.', image: 'https://picsum.photos/seed/edith_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'edi2', name: 'Cú Đấm Sấm Sét', description: 'Lướt tới gây sát thương.', image: 'https://picsum.photos/seed/edith_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'edi3', name: 'Cơn Thịnh Nộ Nguyên Thủy', description: 'Chiêu cuối: Chuyển sang dạng Xạ thủ.', image: 'https://picsum.photos/seed/edith_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 500, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'fredrinn',
    name: 'Fredrinn',
    title: 'Thợ Săn Kho Báu',
    description: 'Đỡ đòn đấu sĩ tích trữ sát thương.',
    baseHp: 1700, baseAttack: 65, baseMagic: 0, baseArmor: 60, baseMagicResist: 50,
    image: 'https://picsum.photos/seed/fredrinn/400/600',
    skills: [
      { id: 'fre1', name: 'Đâm Kiếm', description: 'Gây sát thương vật lý.', image: 'https://picsum.photos/seed/fredrinn_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'fre2', name: 'Cú Đấm Khiêu Khích', description: 'Làm choáng kẻ địch.', image: 'https://picsum.photos/seed/fredrinn_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'fre3', name: 'Phán Quyết Cuối Cùng', description: 'Chiêu cuối: Nện kiếm theo lượng máu đã mất.', image: 'https://picsum.photos/seed/fredrinn_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 600, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'terizla',
    name: 'Terizla',
    title: 'Đao Phủ Thủ',
    description: 'Đao Phủ Thủ với những cú nện búa cực nặng.',
    baseHp: 1400, baseAttack: 95, baseMagic: 0, baseArmor: 50, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/terizla/400/600',
    skills: [
      { id: 'ter1', name: 'Búa Phạt Tội', description: 'Nện búa 3 lần.', image: 'https://picsum.photos/seed/terizla_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 150, type: DamageType.PHYSICAL },
      { id: 'ter2', name: 'Cú Nhảy Bạo Chúa', description: 'Nhảy tới gây sát thương.', image: 'https://picsum.photos/seed/terizla_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'ter3', name: 'Xiềng Xích Khổ Đau', description: 'Chiêu cuối: Kéo kẻ địch vào tâm.', image: 'https://picsum.photos/seed/terizla_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 400, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'leomord',
    name: 'Leomord',
    title: 'Kỵ Sĩ Địa Ngục',
    description: 'Đấu sĩ có khả năng triệu hồi ngựa chiến.',
    baseHp: 1250, baseAttack: 88, baseMagic: 0, baseArmor: 40, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/leomord/400/600',
    skills: [
      { id: 'leo1', name: 'Đâm Kiếm', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/leomord_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 115, type: DamageType.PHYSICAL },
      { id: 'leo2', name: 'Lướt Kiếm', description: 'Lướt tới gây sát thương.', image: 'https://picsum.photos/seed/leomord_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'leo3', name: 'Triệu Hồi Barbiel', description: 'Chiêu cuối: Cưỡi ngựa chiến.', image: 'https://picsum.photos/seed/leomord_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 450, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'aldous',
    name: 'Aldous',
    title: 'Người Bảo Vệ Mê Cung',
    description: 'Đấu sĩ tăng tiến sức mạnh vô hạn.',
    baseHp: 1200, baseAttack: 70, baseMagic: 0, baseArmor: 45, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/aldous/400/600',
    skills: [
      { id: 'ald1', name: 'Cú Đấm Linh Hồn', description: 'Đấm cực mạnh (tăng theo stack).', image: 'https://picsum.photos/seed/aldous_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 200, type: DamageType.PHYSICAL },
      { id: 'ald2', name: 'Lá Chắn Năng Lượng', description: 'Giảm sát thương nhận vào.', image: 'https://picsum.photos/seed/aldous_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'ald3', name: 'Truy Đuổi Định Mệnh', description: 'Chiêu cuối: Bay tới kẻ địch toàn bản đồ.', image: 'https://picsum.photos/seed/aldous_s3/200/200', cooldown: 18, currentCooldown: 0, damage: 500, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'minsitthar',
    name: 'Minsitthar',
    title: 'Vua Dũng Cảm',
    description: 'Đấu sĩ khắc chế các tướng cơ động.',
    baseHp: 1300, baseAttack: 82, baseMagic: 0, baseArmor: 48, baseMagicResist: 42,
    image: 'https://picsum.photos/seed/minsitthar/400/600',
    skills: [
      { id: 'min1', name: 'Giáo Thần Thánh', description: 'Kéo kẻ địch lại gần.', image: 'https://picsum.photos/seed/minsitthar_s1/200/200', cooldown: 6, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'min2', name: 'Khiên Khiêu Khích', description: 'Đẩy lùi và làm choáng.', image: 'https://picsum.photos/seed/minsitthar_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 95, type: DamageType.PHYSICAL },
      { id: 'min3', name: 'Vệ Binh Hoàng Gia', description: 'Chiêu cuối: Tạo vùng cấm lướt.', image: 'https://picsum.photos/seed/minsitthar_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 350, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'guinevere',
    name: 'Guinevere',
    title: 'Tiểu Thư Violet',
    description: 'Đấu sĩ phép thuật với khả năng hất tung.',
    baseHp: 1180, baseAttack: 40, baseMagic: 85, baseArmor: 35, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/guinevere/400/600',
    skills: [
      { id: 'gui1', name: 'Quả Cầu Năng Lượng', description: 'Gây sát thương phép.', image: 'https://picsum.photos/seed/guinevere_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'gui2', name: 'Nhảy Không Gian', description: 'Hất tung kẻ địch.', image: 'https://picsum.photos/seed/guinevere_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 140, type: DamageType.MAGICAL },
      { id: 'gui3', name: 'Khúc Nhạc Tím', description: 'Chiêu cuối: Hất tung liên tục.', image: 'https://picsum.photos/seed/guinevere_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 480, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'x_borg',
    name: 'X.Borg',
    title: 'Kẻ Cuồng Lửa',
    description: 'Đấu sĩ sử dụng giáp lửa sát thương chuẩn.',
    baseHp: 1100, baseAttack: 78, baseMagic: 0, baseArmor: 30, baseMagicResist: 30,
    image: 'https://picsum.photos/seed/xborg/400/600',
    skills: [
      { id: 'xb1', name: 'Phun Lửa', description: 'Gây sát thương chuẩn liên tục.', image: 'https://picsum.photos/seed/xborg_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 130, type: DamageType.TRUE },
      { id: 'xb2', name: 'Dây Xích Lửa', description: 'Kéo kẻ địch lại gần.', image: 'https://picsum.photos/seed/xborg_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'xb3', name: 'Hủy Diệt Cuối Cùng', description: 'Chiêu cuối: Tự nổ gây sát thương khổng lồ.', image: 'https://picsum.photos/seed/xborg_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 550, type: DamageType.TRUE, isUltimate: true }
    ]
  },
  {
    id: 'dyrroth',
    name: 'Dyrroth',
    title: 'Hoàng Tử Vực Thẳm',
    description: 'Đấu sĩ phá giáp cực mạnh.',
    baseHp: 1220, baseAttack: 86, baseMagic: 0, baseArmor: 38, baseMagicResist: 32,
    image: 'https://picsum.photos/seed/dyrroth/400/600',
    skills: [
      { id: 'dyr1', name: 'Cú Đấm Vực Thẳm', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/dyrroth_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 125, type: DamageType.PHYSICAL },
      { id: 'dyr2', name: 'Lướt Bóng Đêm', description: 'Lướt tới phá giáp địch.', image: 'https://picsum.photos/seed/dyrroth_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'dyr3', name: 'Phán Quyết Vực Thẳm', description: 'Chiêu cuối: Đòn đánh kết liễu.', image: 'https://picsum.photos/seed/dyrroth_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 520, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'silvanna',
    name: 'Silvanna',
    title: 'Nữ Hiệp Sĩ Ánh Sáng',
    description: 'Đấu sĩ phép thuật chuyên bắt giữ mục tiêu.',
    baseHp: 1200, baseAttack: 45, baseMagic: 82, baseArmor: 40, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/silvanna/400/600',
    skills: [
      { id: 'sil1', name: 'Giáo Ánh Sáng', description: 'Đâm giáo làm choáng.', image: 'https://picsum.photos/seed/silvanna_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 115, type: DamageType.MAGICAL },
      { id: 'sil2', name: 'Vòng Xoáy Công Lý', description: 'Xoay giáo gây sát thương phép.', image: 'https://picsum.photos/seed/silvanna_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 140, type: DamageType.MAGICAL },
      { id: 'sil3', name: 'Vùng Đất Thánh', description: 'Chiêu cuối: Nhốt kẻ địch trong vòng tròn.', image: 'https://picsum.photos/seed/silvanna_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 400, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'khaleed',
    name: 'Khaleed',
    title: 'Chiến Binh Sa Mạc',
    description: 'Đấu sĩ với sức mạnh của cát.',
    baseHp: 1280, baseAttack: 84, baseMagic: 0, baseArmor: 42, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/khaleed/400/600',
    skills: [
      { id: 'kha1', name: 'Lốc Xoáy Cát', description: 'Xoay kiếm 3 lần.', image: 'https://picsum.photos/seed/khaleed_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 145, type: DamageType.PHYSICAL },
      { id: 'kha2', name: 'Dòng Cát Hồi Phục', description: 'Hồi máu cực nhanh.', image: 'https://picsum.photos/seed/khaleed_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'kha3', name: 'Bão Cát Nổi Dậy', description: 'Chiêu cuối: Lướt bão cát làm choáng.', image: 'https://picsum.photos/seed/khaleed_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 380, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'barats',
    name: 'Barats',
    title: 'Kỵ Sĩ Khủng Long',
    description: 'Đỡ đòn đấu sĩ có thể nuốt kẻ địch.',
    baseHp: 1600, baseAttack: 68, baseMagic: 0, baseArmor: 55, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/barats/400/600',
    skills: [
      { id: 'bar1', name: 'Cú Khạc Độc', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/barats_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'bar2', name: 'Tên Lửa Đẩy', description: 'Đẩy kẻ địch lại gần.', image: 'https://picsum.photos/seed/barats_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'bar3', name: 'Sức Mạnh Khủng Long', description: 'Chiêu cuối: Nuốt và nhổ kẻ địch.', image: 'https://picsum.photos/seed/barats_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 420, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'phoveus',
    name: 'Phoveus',
    title: 'Kẻ Truy Lùng',
    description: 'Đấu sĩ khắc chế các tướng lướt.',
    baseHp: 1350, baseAttack: 50, baseMagic: 80, baseArmor: 45, baseMagicResist: 50,
    image: 'https://picsum.photos/seed/phoveus/400/600',
    skills: [
      { id: 'pho1', name: 'Cú Đập Kinh Hoàng', description: 'Gây sát thương phép diện rộng.', image: 'https://picsum.photos/seed/phoveus_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'pho2', name: 'Mắt Thần', description: 'Kéo kẻ địch lại gần.', image: 'https://picsum.photos/seed/phoveus_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 90, type: DamageType.MAGICAL },
      { id: 'pho3', name: 'Phán Quyết Thần Thánh', description: 'Chiêu cuối: Nhảy tới kẻ địch vừa lướt.', image: 'https://picsum.photos/seed/phoveus_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 450, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'aulus',
    name: 'Aulus',
    title: 'Chiến Binh Rìu Chiến',
    description: 'Đấu sĩ tăng tiến sức mạnh theo level.',
    baseHp: 1250, baseAttack: 75, baseMagic: 0, baseArmor: 40, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/aulus/400/600',
    skills: [
      { id: 'aul1', name: 'Sức Mạnh Rìu Chiến', description: 'Tăng tốc chạy và sát thương.', image: 'https://picsum.photos/seed/aulus_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'aul2', name: 'Cú Nện Uy Lực', description: 'Nện rìu gây sát thương diện rộng.', image: 'https://picsum.photos/seed/aulus_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'aul3', name: 'Sức Mạnh Nguyên Thủy', description: 'Chiêu cuối: Tạo đường lửa cực mạnh.', image: 'https://picsum.photos/seed/aulus_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 480, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'yin',
    name: 'Yin',
    title: 'Thiên Tài Võ Thuật',
    description: 'Đấu sĩ có khả năng bắt nhốt địch vào đấu trường.',
    baseHp: 1200, baseAttack: 88, baseMagic: 0, baseArmor: 35, baseMagicResist: 32,
    image: 'https://picsum.photos/seed/yin/400/600',
    skills: [
      { id: 'yin1', name: 'Cú Đấm Sấm Sét', description: 'Đấm liên hoàn.', image: 'https://picsum.photos/seed/yin_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 135, type: DamageType.PHYSICAL },
      { id: 'yin2', name: 'Lướt Gió', description: 'Lướt tới làm choáng.', image: 'https://picsum.photos/seed/yin_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'yin3', name: 'Đấu Trường Sinh Tử', description: 'Chiêu cuối: Kéo địch vào không gian riêng.', image: 'https://picsum.photos/seed/yin_s3/200/200', cooldown: 16, currentCooldown: 0, damage: 400, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'julian',
    name: 'Julian',
    title: 'Đứa Con Của Vực Thẳm',
    description: 'Đấu sĩ đa năng không có chiêu cuối truyền thống.',
    baseHp: 1150, baseAttack: 55, baseMagic: 85, baseArmor: 32, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/julian/400/600',
    skills: [
      { id: 'jul1', name: 'Lưỡi Hái', description: 'Phóng lưỡi hái gây sát thương.', image: 'https://picsum.photos/seed/julian_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.MAGICAL },
      { id: 'jul2', name: 'Kiếm Ảnh', description: 'Lướt tới gây sát thương phép.', image: 'https://picsum.photos/seed/julian_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL },
      { id: 'jul3', name: 'Xiềng Xích', description: 'Hất tung kẻ địch.', image: 'https://picsum.photos/seed/julian_s3/200/200', cooldown: 6, currentCooldown: 0, damage: 150, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'arlott',
    name: 'Arlott',
    title: 'Kỵ Sĩ Cô Độc',
    description: 'Đấu sĩ sát thủ với những cú đâm liên hoàn.',
    baseHp: 1220, baseAttack: 92, baseMagic: 0, baseArmor: 38, baseMagicResist: 32,
    image: 'https://picsum.photos/seed/arlott/400/600',
    skills: [
      { id: 'arl1', name: 'Cú Đâm Phạt Tội', description: 'Làm choáng kẻ địch.', image: 'https://picsum.photos/seed/arlott_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'arl2', name: 'Đâm Kiếm', description: 'Lướt tới đâm mục tiêu bị đánh dấu.', image: 'https://picsum.photos/seed/arlott_s2/200/200', cooldown: 2, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'arl3', name: 'Phán Quyết Cuối Cùng', description: 'Chiêu cuối: Quét giáo đẩy lùi địch.', image: 'https://picsum.photos/seed/arlott_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 420, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'cici',
    name: 'Cici',
    title: 'Nghệ Sĩ Yoyo',
    description: 'Đấu sĩ cơ động tấn công bằng Yoyo.',
    baseHp: 1180, baseAttack: 85, baseMagic: 0, baseArmor: 35, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/cici/400/600',
    skills: [
      { id: 'cic1', name: 'Yoyo Tấn Công', description: 'Tấn công liên tục khi di chuyển.', image: 'https://picsum.photos/seed/cici_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'cic2', name: 'Nhảy Yoyo', description: 'Nhảy tới gây sát thương.', image: 'https://picsum.photos/seed/cici_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'cic3', name: 'Màn Trình Diễn Đỉnh Cao', description: 'Chiêu cuối: Liên kết hai kẻ địch.', image: 'https://picsum.photos/seed/cici_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 380, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'ruby',
    name: 'Ruby',
    title: 'Cô Bé Quàng Khăn Đỏ',
    description: 'Đấu sĩ đỡ đòn với khả năng hút máu cực mạnh.',
    baseHp: 1350, baseAttack: 72, baseMagic: 0, baseArmor: 45, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/ruby/400/600',
    skills: [
      { id: 'rub1', name: 'Lưỡi Liềm Công Lý', description: 'Chém liềm gây sát thương.', image: 'https://picsum.photos/seed/ruby_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'rub2', name: 'Xoay Liềm', description: 'Làm choáng kẻ địch xung quanh.', image: 'https://picsum.photos/seed/ruby_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 95, type: DamageType.PHYSICAL },
      { id: 'rub3', name: 'Kéo Liềm', description: 'Chiêu cuối: Kéo toàn bộ kẻ địch lại gần.', image: 'https://picsum.photos/seed/ruby_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 350, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'hilda',
    name: 'Hilda',
    title: 'Nữ Chiến Binh Hoang Dã',
    description: 'Đấu sĩ đỡ đòn mạnh mẽ trong bụi cỏ.',
    baseHp: 1450, baseAttack: 80, baseMagic: 0, baseArmor: 50, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/hilda/400/600',
    skills: [
      { id: 'hil1', name: 'Sức Mạnh Hoang Dã', description: 'Tăng tốc chạy và cường hóa đòn đánh.', image: 'https://picsum.photos/seed/hilda_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 125, type: DamageType.PHYSICAL },
      { id: 'hil2', name: 'Cú Chém Uy Lực', description: 'Chém mạnh 3 lần.', image: 'https://picsum.photos/seed/hilda_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'hil3', name: 'Phán Quyết Hoang Dã', description: 'Chiêu cuối: Nện rìu cực mạnh làm choáng.', image: 'https://picsum.photos/seed/hilda_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 500, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'masha',
    name: 'Masha',
    title: 'Nữ Vương Gấu',
    description: 'Đấu sĩ với 3 thanh máu độc đáo.',
    baseHp: 1100, baseAttack: 90, baseMagic: 0, baseArmor: 35, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/masha/400/600',
    skills: [
      { id: 'mas1', name: 'Sức Mạnh Gấu Hoang', description: 'Tăng tốc đánh cực đại.', image: 'https://picsum.photos/seed/masha_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'mas2', name: 'Cú Đấm Gấu', description: 'Tước vũ khí kẻ địch.', image: 'https://picsum.photos/seed/masha_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'mas3', name: 'Cơn Thịnh Nộ Của Gấu', description: 'Chiêu cuối: Lao tới gây sát thương khổng lồ.', image: 'https://picsum.photos/seed/masha_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 550, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  // BATCH 2: 25 NEW HEROES (MAGES & ASSASSINS)
  {
    id: 'benedetta',
    name: 'Benedetta',
    title: 'Kỵ Sĩ Sắc Lẻm',
    description: 'Sát thủ vô cùng cơ động với khả năng phản đòn.',
    baseHp: 950, baseAttack: 88, baseMagic: 0, baseArmor: 25, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/benedetta/400/600',
    skills: [
      { id: 'ben1', name: 'Chém Ảnh', description: 'Lướt tới gây sát thương.', image: 'https://picsum.photos/seed/benedetta_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'ben2', name: 'Phản Đòn', description: 'Chặn sát thương và làm choáng.', image: 'https://picsum.photos/seed/benedetta_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'ben3', name: 'Alecto: Đòn Kết Liễu', description: 'Chiêu cuối: Tạo vùng chém liên hoàn.', image: 'https://picsum.photos/seed/benedetta_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 450, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'aamon',
    name: 'Aamon',
    title: 'Công Tước Mảnh Vỡ',
    description: 'Sát thủ phép thuật với khả năng tàng hình.',
    baseHp: 920, baseAttack: 40, baseMagic: 92, baseArmor: 22, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/aamon/400/600',
    skills: [
      { id: 'aam1', name: 'Mảnh Vỡ Linh Hồn', description: 'Phóng mảnh vỡ gây sát thương.', image: 'https://picsum.photos/seed/aamon_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'aam2', name: 'Mảnh Vỡ Truy Kích', description: 'Tàng hình và tấn công.', image: 'https://picsum.photos/seed/aamon_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'aam3', name: 'Mảnh Vỡ Vô Tận', description: 'Chiêu cuối: Xả toàn bộ mảnh vỡ.', image: 'https://picsum.photos/seed/aamon_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 500, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'joy',
    name: 'Joy',
    title: 'Nhạc Sĩ Tia Chớp',
    description: 'Sát thủ cơ động theo nhịp điệu.',
    baseHp: 900, baseAttack: 35, baseMagic: 90, baseArmor: 20, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/joy/400/600',
    skills: [
      { id: 'joy1', name: 'Nhịp Điệu Vui Vẻ', description: 'Lướt tới theo nhịp nhạc.', image: 'https://picsum.photos/seed/joy_s1/200/200', cooldown: 2, currentCooldown: 0, damage: 95, type: DamageType.MAGICAL },
      { id: 'joy2', name: 'Sức Mạnh Âm Nhạc', description: 'Tạo khiên năng lượng.', image: 'https://picsum.photos/seed/joy_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL },
      { id: 'joy3', name: 'Bản Giao Hưởng Chớp Nhoáng', description: 'Chiêu cuối: Xả năng lượng sấm sét.', image: 'https://picsum.photos/seed/joy_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 480, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'nolan',
    name: 'Nolan',
    title: 'Kẻ Du Hành Không Gian',
    description: 'Sát thủ dồn sát thương bằng các vết nứt không gian.',
    baseHp: 940, baseAttack: 94, baseMagic: 0, baseArmor: 24, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/nolan/400/600',
    skills: [
      { id: 'nol1', name: 'Vết Cắt Không Gian', description: 'Tạo vết nứt gây sát thương.', image: 'https://picsum.photos/seed/nolan_s1/200/200', cooldown: 2, currentCooldown: 0, damage: 115, type: DamageType.PHYSICAL },
      { id: 'nol2', name: 'Lướt Không Gian', description: 'Lướt tới tạo vết nứt.', image: 'https://picsum.photos/seed/nolan_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'nol3', name: 'Vết Nứt Vô Tận', description: 'Chiêu cuối: Kích nổ toàn bộ vết nứt.', image: 'https://picsum.photos/seed/nolan_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 520, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'kadita',
    name: 'Kadita',
    title: 'Nữ Thần Biển Cả',
    description: 'Pháp sư sát thủ với khả năng dồn sát thương nước.',
    baseHp: 910, baseAttack: 30, baseMagic: 96, baseArmor: 22, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/kadita/400/600',
    skills: [
      { id: 'kad1', name: 'Sóng Thần', description: 'Lướt sóng gây sát thương.', image: 'https://picsum.photos/seed/kadita_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'kad2', name: 'Hơi Thở Biển Sâu', description: 'Hất tung kẻ địch.', image: 'https://picsum.photos/seed/kadita_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL },
      { id: 'kad3', name: 'Cơn Thịnh Nộ Biển Cả', description: 'Chiêu cuối: Lặn và trồi lên gây sát thương cực lớn.', image: 'https://picsum.photos/seed/kadita_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 580, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'cyclops',
    name: 'Cyclops',
    title: 'Pháp Sư Một Mắt',
    description: 'Pháp sư xả kỹ năng liên tục.',
    baseHp: 880, baseAttack: 28, baseMagic: 94, baseArmor: 18, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/cyclops/400/600',
    skills: [
      { id: 'cyc1', name: 'Sức Mạnh Tinh Tú', description: 'Phóng 2 luồng năng lượng.', image: 'https://picsum.photos/seed/cyclops_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 105, type: DamageType.MAGICAL },
      { id: 'cyc2', name: 'Hành Tinh Bao Quanh', description: 'Tăng tốc và xả cầu năng lượng.', image: 'https://picsum.photos/seed/cyclops_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 140, type: DamageType.MAGICAL },
      { id: 'cyc3', name: 'Khóa Tinh Tú', description: 'Chiêu cuối: Khóa mục tiêu và làm choáng.', image: 'https://picsum.photos/seed/cyclops_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 350, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'alice',
    name: 'Alice',
    title: 'Nữ Vương Máu',
    description: 'Pháp sư đỡ đòn với khả năng hút máu diện rộng.',
    baseHp: 1100, baseAttack: 32, baseMagic: 88, baseArmor: 35, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/alice/400/600',
    skills: [
      { id: 'ali1', name: 'Dòng Chảy Máu', description: 'Phóng cầu máu và dịch chuyển.', image: 'https://picsum.photos/seed/alice_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'ali2', name: 'Tiếng Gầm Máu', description: 'Trói chân kẻ địch xung quanh.', image: 'https://picsum.photos/seed/alice_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 95, type: DamageType.MAGICAL },
      { id: 'ali3', name: 'Huyết Tộc Trỗi Dậy', description: 'Chiêu cuối: Hút máu liên tục diện rộng.', image: 'https://picsum.photos/seed/alice_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 380, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'vexana',
    name: 'Vexana',
    title: 'Nữ Vương Hồn Ma',
    description: 'Pháp sư triệu hồi quái vật.',
    baseHp: 890, baseAttack: 26, baseMagic: 95, baseArmor: 20, baseMagicResist: 42,
    image: 'https://picsum.photos/seed/vexana/400/600',
    skills: [
      { id: 'vex1', name: 'Tiếng Hét Hồn Ma', description: 'Gây hoảng sợ kẻ địch.', image: 'https://picsum.photos/seed/vexana_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 115, type: DamageType.MAGICAL },
      { id: 'vex2', name: 'Vụ Nổ Hồn Ma', description: 'Gây sát thương phép diện rộng.', image: 'https://picsum.photos/seed/vexana_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL },
      { id: 'vex3', name: 'Vệ Thần Hồn Ma', description: 'Chiêu cuối: Triệu hồi vệ thần khổng lồ.', image: 'https://picsum.photos/seed/vexana_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 450, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'harith',
    name: 'Harith',
    title: 'Pháp Sư Thời Gian',
    description: 'Pháp sư vô cùng cơ động với khả năng lướt liên tục.',
    baseHp: 920, baseAttack: 35, baseMagic: 92, baseArmor: 25, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/harith/400/600',
    skills: [
      { id: 'hari1', name: 'Phân Thân Thời Gian', description: 'Gây sát thương phép nổ.', image: 'https://picsum.photos/seed/harith_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'hari2', name: 'Dịch Chuyển Thời Gian', description: 'Lướt tới nhận khiên và cường hóa đòn đánh.', image: 'https://picsum.photos/seed/harith_s2/200/200', cooldown: 3, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'hari3', name: 'Thánh Địa Thời Gian', description: 'Chiêu cuối: Tạo vùng giảm hồi chiêu cực mạnh.', image: 'https://picsum.photos/seed/harith_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 320, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'esmeralda',
    name: 'Esmeralda',
    title: 'Chiêm Tinh Gia',
    description: 'Pháp sư đỡ đòn với khả năng hút khiên.',
    baseHp: 1250, baseAttack: 55, baseMagic: 80, baseArmor: 40, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/esmeralda/400/600',
    skills: [
      { id: 'esm1', name: 'Khiên Sương Giá', description: 'Tạo khiên và tăng tốc.', image: 'https://picsum.photos/seed/esmeralda_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL },
      { id: 'esm2', name: 'Vũ Điệu Tinh Tú', description: 'Xoay người gây sát thương kép.', image: 'https://picsum.photos/seed/esmeralda_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 150, type: DamageType.MAGICAL },
      { id: 'esm3', name: 'Trăng Rơi', description: 'Chiêu cuối: Nhảy tới gây sát thương và trói chân.', image: 'https://picsum.photos/seed/esmeralda_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 400, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'lylia',
    name: 'Lylia',
    title: 'Phù Thủy Hắc Ám',
    description: 'Pháp sư dồn sát thương nổ liên hoàn.',
    baseHp: 870, baseAttack: 24, baseMagic: 98, baseArmor: 18, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/lylia/400/600',
    skills: [
      { id: 'lyl1', name: 'Quả Cầu Hắc Ám', description: 'Phóng cầu năng lượng.', image: 'https://picsum.photos/seed/lylia_s1/200/200', cooldown: 2, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'lyl2', name: 'Hỗn Loạn', description: 'Kích nổ các quả cầu.', image: 'https://picsum.photos/seed/lylia_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.MAGICAL },
      { id: 'lyl3', name: 'Giày Đen', description: 'Chiêu cuối: Quay ngược thời gian hồi máu.', image: 'https://picsum.photos/seed/lylia_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'luoyi',
    name: 'Luo Yi',
    title: 'Bậc Thầy Âm Dương',
    description: 'Pháp sư khống chế bằng phản ứng Âm Dương.',
    baseHp: 900, baseAttack: 28, baseMagic: 96, baseArmor: 20, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/luoyi/400/600',
    skills: [
      { id: 'luo1', name: 'Phân Tán', description: 'Bắn tia năng lượng Âm/Dương.', image: 'https://picsum.photos/seed/luoyi_s1/200/200', cooldown: 2, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'luo2', name: 'Xoay Chuyển', description: 'Tạo vùng năng lượng Âm/Dương.', image: 'https://picsum.photos/seed/luoyi_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL },
      { id: 'luo3', name: 'Dịch Chuyển Tức Thời', description: 'Chiêu cuối: Dịch chuyển cả đội.', image: 'https://picsum.photos/seed/luoyi_s3/200/200', cooldown: 18, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'yve',
    name: 'Yve',
    title: 'Kẻ Thống Trị Thiên Hà',
    description: 'Pháp sư với vùng chiêu cuối bàn cờ độc đáo.',
    baseHp: 880, baseAttack: 25, baseMagic: 97, baseArmor: 18, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/yve/400/600',
    skills: [
      { id: 'yve1', name: 'Vụ Nổ Thiên Hà', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/yve_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'yve2', name: 'Pha Tinh Tú', description: 'Gây sát thương và làm chậm.', image: 'https://picsum.photos/seed/yve_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'yve3', name: 'Thế Giới Thực Tại', description: 'Chiêu cuối: Tạo bàn cờ năng lượng.', image: 'https://picsum.photos/seed/yve_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 500, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'valentina',
    name: 'Valentina',
    title: 'Nữ Tiên Tri',
    description: 'Pháp sư có khả năng sao chép chiêu cuối.',
    baseHp: 930, baseAttack: 30, baseMagic: 94, baseArmor: 22, baseMagicResist: 42,
    image: 'https://picsum.photos/seed/valentina/400/600',
    skills: [
      { id: 'valn1', name: 'Bóng Ma Hắc Ám', description: 'Gây hoảng sợ kẻ địch.', image: 'https://picsum.photos/seed/valentina_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 125, type: DamageType.MAGICAL },
      { id: 'valn2', name: 'Lướt Bóng Đêm', description: 'Lướt tới gây sát thương.', image: 'https://picsum.photos/seed/valentina_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'valn3', name: 'Chính Là Tôi', description: 'Chiêu cuối: Sao chép chiêu cuối đối thủ.', image: 'https://picsum.photos/seed/valentina_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 400, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'xavier',
    name: 'Xavier',
    title: 'Sứ Giả Ánh Sáng',
    description: 'Pháp sư tầm xa với khả năng bắn xuyên bản đồ.',
    baseHp: 890, baseAttack: 26, baseMagic: 99, baseArmor: 16, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/xavier/400/600',
    skills: [
      { id: 'xav1', name: 'Tia Sáng Vô Tận', description: 'Bắn tia năng lượng xuyên thấu.', image: 'https://picsum.photos/seed/xavier_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL },
      { id: 'xav2', name: 'Vòng Tròn Ánh Sáng', description: 'Tạo vùng làm chậm và trói chân.', image: 'https://picsum.photos/seed/xavier_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'xav3', name: 'Bình Minh Rực Rỡ', description: 'Chiêu cuối: Bắn tia laser toàn bản đồ.', image: 'https://picsum.photos/seed/xavier_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 550, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'novaria',
    name: 'Novaria',
    title: 'Nữ Thần Tinh Tú',
    description: 'Pháp sư bắn tỉa tầm cực xa.',
    baseHp: 860, baseAttack: 22, baseMagic: 100, baseArmor: 15, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/novaria/400/600',
    skills: [
      { id: 'nov1', name: 'Cầu Tinh Tú', description: 'Phóng cầu năng lượng làm chậm.', image: 'https://picsum.photos/seed/novaria_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 115, type: DamageType.MAGICAL },
      { id: 'nov2', name: 'Xuyên Không', description: 'Bắn tia năng lượng tầm cực xa.', image: 'https://picsum.photos/seed/novaria_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 160, type: DamageType.MAGICAL },
      { id: 'nov3', name: 'Ánh Sáng Tinh Tú', description: 'Chiêu cuối: Tiết lộ vị trí kẻ địch.', image: 'https://picsum.photos/seed/novaria_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 300, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'pharsa',
    name: 'Pharsa',
    title: 'Nữ Vương Cánh Trắng',
    description: 'Pháp sư dội bom tầm xa.',
    baseHp: 850, baseAttack: 24, baseMagic: 98, baseArmor: 16, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/pharsa/400/600',
    skills: [
      { id: 'pha1', name: 'Lời Nguyền Của Chim', description: 'Đánh dấu kẻ địch.', image: 'https://picsum.photos/seed/pharsa_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'pha2', name: 'Năng Lượng Tinh Tú', description: 'Bắn tia năng lượng.', image: 'https://picsum.photos/seed/pharsa_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.MAGICAL },
      { id: 'pha3', name: 'Mưa Bom Nguyên Tử', description: 'Chiêu cuối: Dội bom diện rộng.', image: 'https://picsum.photos/seed/pharsa_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 520, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'zhask',
    name: 'Zhask',
    title: 'Vua Côn Trùng',
    description: 'Pháp sư triệu hồi tháp canh.',
    baseHp: 940, baseAttack: 38, baseMagic: 90, baseArmor: 25, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/zhask/400/600',
    skills: [
      { id: 'zha1', name: 'Triệu Hồi Nightmaric', description: 'Đặt tháp canh côn trùng.', image: 'https://picsum.photos/seed/zhask_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 90, type: DamageType.MAGICAL },
      { id: 'zha2', name: 'Tia Sáng Tâm Linh', description: 'Bắn tia năng lượng cùng tháp canh.', image: 'https://picsum.photos/seed/zhask_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'zha3', name: 'Sức Mạnh Vô Tận', description: 'Chiêu cuối: Cường hóa tháp canh khổng lồ.', image: 'https://picsum.photos/seed/zhask_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 480, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'kimmy',
    name: 'Kimmy',
    title: 'Thiên Tài Phản Lực',
    description: 'Xạ thủ pháp sư bắn liên tục khi di chuyển.',
    baseHp: 910, baseAttack: 65, baseMagic: 65, baseArmor: 22, baseMagicResist: 22,
    image: 'https://picsum.photos/seed/kimmy/400/600',
    skills: [
      { id: 'kim1', name: 'Bắn Năng Lượng', description: 'Bắn đạn năng lượng liên tục.', image: 'https://picsum.photos/seed/kimmy_s1/200/200', cooldown: 1, currentCooldown: 0, damage: 85, type: DamageType.MAGICAL },
      { id: 'kim2', name: 'Phun Hóa Chất', description: 'Lùi lại and phun hóa chất.', image: 'https://picsum.photos/seed/kimmy_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 70, type: DamageType.MAGICAL },
      { id: 'kim3', name: 'Tên Lửa Năng Lượng', description: 'Chiêu cuối: Bắn tên lửa tầm xa.', image: 'https://picsum.photos/seed/kimmy_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 450, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'natan',
    name: 'Natan',
    title: 'Người Du Hành Thời Gian',
    description: 'Xạ thủ pháp sư với khả năng phân thân thời gian.',
    baseHp: 920, baseAttack: 70, baseMagic: 70, baseArmor: 24, baseMagicResist: 24,
    image: 'https://picsum.photos/seed/natan/400/600',
    skills: [
      { id: 'natn1', name: 'Chồng Chất Thời Gian', description: 'Bắn tia năng lượng xuyên thấu.', image: 'https://picsum.photos/seed/natan_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'natn2', name: 'Giao Thoa', description: 'Hút kẻ địch vào tâm.', image: 'https://picsum.photos/seed/natan_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'natn3', name: 'Thánh Địa Thời Gian', description: 'Chiêu cuối: Tạo phân thân chiến đấu cùng.', image: 'https://picsum.photos/seed/natan_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 400, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'helcurt_v2',
    name: 'Helcurt (Cổ Đại)',
    title: 'Bóng Ma Nguyên Thủy',
    description: 'Sát thủ bóng đêm với khả năng làm mù diện rộng.',
    baseHp: 960, baseAttack: 96, baseMagic: 0, baseArmor: 26, baseMagicResist: 26,
    image: 'https://picsum.photos/seed/helcurt2/400/600',
    skills: [
      { id: 'helv1', name: 'Lướt Bóng Đêm', description: 'Lướt tới làm câm lặng.', image: 'https://picsum.photos/seed/helcurt2_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'helv2', name: 'Lưỡi Dao Chết Chóc', description: 'Phóng nhiều lưỡi dao.', image: 'https://picsum.photos/seed/helcurt2_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 190, type: DamageType.PHYSICAL },
      { id: 'helv3', name: 'Đêm Đen Bao Phủ', description: 'Chiêu cuối: Làm mù toàn bộ kẻ địch.', image: 'https://picsum.photos/seed/helcurt2_s3/200/200', cooldown: 16, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'natalia_v2',
    name: 'Natalia (Bóng Đêm)',
    title: 'Sát Thủ Vô Hình',
    description: 'Sát thủ chuyên tàng hình bắt lẻ.',
    baseHp: 930, baseAttack: 98, baseMagic: 0, baseArmor: 24, baseMagicResist: 24,
    image: 'https://picsum.photos/seed/natalia2/400/600',
    skills: [
      { id: 'natv1', name: 'Đòn Đánh Lén', description: 'Lướt tới gây sát thương.', image: 'https://picsum.photos/seed/natalia2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'natv2', name: 'Bom Khói', description: 'Tạo vùng né tránh đòn đánh.', image: 'https://picsum.photos/seed/natalia2_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'natv3', name: 'Sát Thủ Vô Hình', description: 'Chiêu cuối: Tàng hình tức thì.', image: 'https://picsum.photos/seed/natalia2_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 400, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'fanny_v2',
    name: 'Fanny (Kiếm Sĩ)',
    title: 'Kiếm Sĩ Tự Do',
    description: 'Sát thủ cơ động nhất game với dây cáp.',
    baseHp: 1000, baseAttack: 92, baseMagic: 0, baseArmor: 30, baseMagicResist: 28,
    image: 'https://picsum.photos/seed/fanny2/400/600',
    skills: [
      { id: 'fanv1', name: 'Cáp Thép', description: 'Bay lượn gây sát thương.', image: 'https://picsum.photos/seed/fanny2_s1/200/200', cooldown: 1, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'fanv2', name: 'Xoáy Kiếm', description: 'Gây sát thương xung quanh khi bay.', image: 'https://picsum.photos/seed/fanny2_s2/200/200', cooldown: 2, currentCooldown: 0, damage: 150, type: DamageType.PHYSICAL },
      { id: 'fanv3', name: 'Chém Kết Liễu', description: 'Chiêu cuối: Chém mạnh vào mục tiêu.', image: 'https://picsum.photos/seed/fanny2_s3/200/200', cooldown: 9, currentCooldown: 0, damage: 480, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'hanzo_v2',
    name: 'Hanzo (Ám Sát)',
    title: 'Ninja Hắc Ám',
    description: 'Sát thủ có khả năng xuất hồn.',
    baseHp: 950, baseAttack: 96, baseMagic: 0, baseArmor: 26, baseMagicResist: 26,
    image: 'https://picsum.photos/seed/hanzo2/400/600',
    skills: [
      { id: 'hanv1', name: 'Nuốt Chửng', description: 'Ăn quái rừng hoặc gây sát thương.', image: 'https://picsum.photos/seed/hanzo2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'hanv2', name: 'Vùng Đất Chết', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/hanzo2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'hanv3', name: 'Kinjutsu: Ẩn Thân', description: 'Chiêu cuối: Xuất hồn tấn công từ xa.', image: 'https://picsum.photos/seed/hanzo2_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 420, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'selena_v2',
    name: 'Selena (Vực Thẳm)',
    title: 'Phù Thủy Vực Thẳm',
    description: 'Sát thủ phép thuật với khả năng choáng cực lâu.',
    baseHp: 920, baseAttack: 38, baseMagic: 98, baseArmor: 22, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/selena2/400/600',
    skills: [
      { id: 'selv1', name: 'Mũi Tên Vực Thẳm', description: 'Bắn mũi tên làm choáng cực lâu.', image: 'https://picsum.photos/seed/selena2_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 160, type: DamageType.MAGICAL },
      { id: 'selv2', name: 'Cạm Bẫy', description: 'Đặt bẫy gây sát thương.', image: 'https://picsum.photos/seed/selena2_s2/200/200', cooldown: 3, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'selv3', name: 'Biến Hình', description: 'Chiêu cuối: Chuyển sang dạng cận chiến.', image: 'https://picsum.photos/seed/selena2_s3/200/200', cooldown: 1, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  // BATCH 3: 25 NEW HEROES (MARKSMEN & SUPPORTS)
  {
    id: 'ixia',
    name: 'Ixia',
    title: 'Nữ Thần Cát',
    description: 'Xạ thủ với khả năng bắn diện rộng hình quạt.',
    baseHp: 920, baseAttack: 92, baseMagic: 0, baseArmor: 22, baseMagicResist: 22,
    image: 'https://picsum.photos/seed/ixia/400/600',
    skills: [
      { id: 'ixi1', name: 'Tia Sáng Cát', description: 'Bắn tia năng lượng kép.', image: 'https://picsum.photos/seed/ixia_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'ixi2', name: 'Lốc Xoáy Cát', description: 'Kéo kẻ địch vào tâm.', image: 'https://picsum.photos/seed/ixia_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'ixi3', name: 'Bão Cát Hủy Diệt', description: 'Chiêu cuối: Xả đạn diện rộng hình quạt.', image: 'https://picsum.photos/seed/ixia_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 500, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'melissa',
    name: 'Melissa',
    title: 'Nữ Vương Búp Bê',
    description: 'Xạ thủ với khả năng bảo vệ bản thân bằng búp bê.',
    baseHp: 900, baseAttack: 94, baseMagic: 0, baseArmor: 20, baseMagicResist: 22,
    image: 'https://picsum.photos/seed/melissa/400/600',
    skills: [
      { id: 'mel1', name: 'Lướt Kim Châm', description: 'Lướt tới tăng tốc đánh.', image: 'https://picsum.photos/seed/melissa_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'mel2', name: 'Búp Bê Nguyền Rủa', description: 'Liên kết sát thương kẻ địch.', image: 'https://picsum.photos/seed/melissa_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'mel3', name: 'Vùng Đất Bảo Vệ', description: 'Chiêu cuối: Tạo vòng bảo vệ đẩy lùi địch.', image: 'https://picsum.photos/seed/melissa_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 300, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'popol',
    name: 'Popol and Kupa',
    title: 'Cặp Đôi Hoang Dã',
    description: 'Xạ thủ chiến đấu cùng chú sói Kupa.',
    baseHp: 950, baseAttack: 88, baseMagic: 0, baseArmor: 24, baseMagicResist: 24,
    image: 'https://picsum.photos/seed/popol/400/600',
    skills: [
      { id: 'pop1', name: 'Kupa Tấn Công', description: 'Sói Kupa lao tới cắn địch.', image: 'https://picsum.photos/seed/popol_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'pop2', name: 'Kupa Bảo Vệ', description: 'Triệu hồi Kupa về bảo vệ.', image: 'https://picsum.photos/seed/popol_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'pop3', name: 'Cơn Thịnh Nộ Hoang Dã', description: 'Chiêu cuối: Cả hai cùng hóa điên.', image: 'https://picsum.photos/seed/popol_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 420, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'brody',
    name: 'Brody',
    title: 'Kẻ Cô Độc',
    description: 'Xạ thủ dồn sát thương bằng các dấu ấn năng lượng.',
    baseHp: 980, baseAttack: 105, baseMagic: 0, baseArmor: 28, baseMagicResist: 25,
    image: 'https://picsum.photos/seed/brody/400/600',
    skills: [
      { id: 'bro1', name: 'Vết Cắt Năng Lượng', description: 'Bắn tia năng lượng xuyên thấu.', image: 'https://picsum.photos/seed/brody_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'bro2', name: 'Tác Động Ăn Mòn', description: 'Lướt tới làm choáng kẻ địch.', image: 'https://picsum.photos/seed/brody_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'bro3', name: 'Phán Quyết Kỷ Nguyên', description: 'Chiêu cuối: Xả đạn theo số dấu ấn.', image: 'https://picsum.photos/seed/brody_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 550, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'floryn',
    name: 'Floryn',
    title: 'Nữ Thần Mầm Xanh',
    description: 'Hỗ trợ hồi máu toàn bản đồ.',
    baseHp: 1050, baseAttack: 45, baseMagic: 70, baseArmor: 30, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/floryn/400/600',
    skills: [
      { id: 'flo1', name: 'Mầm Sống', description: 'Gây sát thương và hồi máu đồng đội.', image: 'https://picsum.photos/seed/floryn_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'flo2', name: 'Mầm Nở', description: 'Làm choáng kẻ địch.', image: 'https://picsum.photos/seed/floryn_s2/200/200', cooldown: 8, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'flo3', name: 'Sức Sống Mãnh Liệt', description: 'Chiêu cuối: Hồi máu toàn bộ đồng đội.', image: 'https://picsum.photos/seed/floryn_s3/200/200', cooldown: 16, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'chip',
    name: 'Chip',
    title: 'Kẻ Du Hành Cổng Không Gian',
    description: 'Hỗ trợ đỡ đòn với khả năng tạo cổng dịch chuyển.',
    baseHp: 1500, baseAttack: 52, baseMagic: 30, baseArmor: 60, baseMagicResist: 50,
    image: 'https://picsum.photos/seed/chip/400/600',
    skills: [
      { id: 'chi1', name: 'Cú Đập Cổng Không Gian', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/chip_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'chi2', name: 'Lướt Không Gian', description: 'Lướt tới gây sát thương.', image: 'https://picsum.photos/seed/chip_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 90, type: DamageType.MAGICAL },
      { id: 'chi3', name: 'Cổng Không Gian Vô Tận', description: 'Chiêu cuối: Tạo cổng cho đồng đội hội quân.', image: 'https://picsum.photos/seed/chip_s3/200/200', cooldown: 18, currentCooldown: 0, damage: 300, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'bruno_v2',
    name: 'Bruno (Siêu Cấp)',
    title: 'Cầu Thủ Siêu Cấp',
    description: 'Xạ thủ với những cú sút chí mạng.',
    baseHp: 960, baseAttack: 95, baseMagic: 0, baseArmor: 26, baseMagicResist: 26,
    image: 'https://picsum.photos/seed/bruno2/400/600',
    skills: [
      { id: 'bruv1', name: 'Cú Sút Năng Lượng', description: 'Cường hóa đòn đánh.', image: 'https://picsum.photos/seed/bruno2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'bruv2', name: 'Xoạc Bóng', description: 'Lướt tới làm choáng.', image: 'https://picsum.photos/seed/bruno2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'bruv3', name: 'Sút Bóng Thế Kỷ', description: 'Chiêu cuối: Quả cầu nảy liên tục.', image: 'https://picsum.photos/seed/bruno2_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 420, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'clint_v2',
    name: 'Clint (Công Lý)',
    title: 'Tay Súng Công Lý',
    description: 'Xạ thủ dồn sát thương kỹ năng mạnh.',
    baseHp: 970, baseAttack: 98, baseMagic: 0, baseArmor: 28, baseMagicResist: 28,
    image: 'https://picsum.photos/seed/clint2/400/600',
    skills: [
      { id: 'cliv1', name: 'Xả Đạn', description: 'Bắn 5 viên đạn nhanh.', image: 'https://picsum.photos/seed/clint2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 150, type: DamageType.PHYSICAL },
      { id: 'cliv2', name: 'Lưới Bủa Vây', description: 'Lùi lại và trói chân.', image: 'https://picsum.photos/seed/clint2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'cliv3', name: 'Lựu Đạn Khói', description: 'Chiêu cuối: Bắn lựu đạn tầm xa.', image: 'https://picsum.photos/seed/clint2_s3/200/200', cooldown: 2, currentCooldown: 0, damage: 200, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'granger_v2',
    name: 'Granger (Tử Thần)',
    title: 'Nhạc Sĩ Tử Thần',
    description: 'Xạ thủ sát thủ không dùng năng lượng.',
    baseHp: 980, baseAttack: 100, baseMagic: 0, baseArmor: 30, baseMagicResist: 28,
    image: 'https://picsum.photos/seed/granger2/400/600',
    skills: [
      { id: 'grav1', name: 'Rhapsody', description: 'Bắn 6 viên đạn nhanh.', image: 'https://picsum.photos/seed/granger2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 160, type: DamageType.PHYSICAL },
      { id: 'grav2', name: 'Rondo', description: 'Lướt tới cường hóa đòn đánh.', image: 'https://picsum.photos/seed/granger2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 80, type: DamageType.PHYSICAL },
      { id: 'grav3', name: 'Sonata Tử Thần', description: 'Chiêu cuối: Bắn 3 phát đại bác.', image: 'https://picsum.photos/seed/granger2_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 500, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'karrie_v2',
    name: 'Karrie (Định Mệnh)',
    title: 'Bánh Xe Định Mệnh',
    description: 'Xạ thủ diệt Tank với sát thương chuẩn.',
    baseHp: 930, baseAttack: 92, baseMagic: 0, baseArmor: 24, baseMagicResist: 24,
    image: 'https://picsum.photos/seed/karrie2/400/600',
    skills: [
      { id: 'krv1', name: 'Vòng Quay Chết Chóc', description: 'Phóng vòng quay phép.', image: 'https://picsum.photos/seed/karrie2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'krv2', name: 'Bước Chân Ma Thuật', description: 'Lướt tới phóng đĩa.', image: 'https://picsum.photos/seed/karrie2_s2/200/200', cooldown: 2, currentCooldown: 0, damage: 80, type: DamageType.PHYSICAL },
      { id: 'krv3', name: 'Trạng Thái Tốc Độ', description: 'Chiêu cuối: Tăng tốc đánh cực đại.', image: 'https://picsum.photos/seed/karrie2_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 380, type: DamageType.TRUE, isUltimate: true }
    ]
  },
  {
    id: 'hanabi_v2',
    name: 'Hanabi (Hoa Đào)',
    title: 'Nữ Ninja Hoa Đào',
    description: 'Xạ thủ với đòn đánh nảy liên tục.',
    baseHp: 940, baseAttack: 90, baseMagic: 0, baseArmor: 22, baseMagicResist: 24,
    image: 'https://picsum.photos/seed/hanabi2/400/600',
    skills: [
      { id: 'hanv1', name: 'Cánh Hoa', description: 'Đòn đánh nảy sang mục tiêu khác.', image: 'https://picsum.photos/seed/hanabi2_s1/200/200', cooldown: 1, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'hanv2', name: 'Phi Tiêu Linh Hồn', description: 'Hồi năng lượng.', image: 'https://picsum.photos/seed/hanabi2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'hanv3', name: 'Hoa Bỉ Ngạn', description: 'Chiêu cuối: Trói chân diện rộng.', image: 'https://picsum.photos/seed/hanabi2_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 380, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'claude_v2',
    name: 'Claude (Siêu Trộm)',
    title: 'Siêu Trộm',
    description: 'Xạ thủ vô cùng cơ động với chú khỉ Dexter.',
    baseHp: 950, baseAttack: 88, baseMagic: 0, baseArmor: 24, baseMagicResist: 24,
    image: 'https://picsum.photos/seed/claude2/400/600',
    skills: [
      { id: 'clv1', name: 'Trộm Chỉ Số', description: 'Tăng tốc độ đánh.', image: 'https://picsum.photos/seed/claude2_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'clv2', name: 'Dịch Chuyển', description: 'Hoán đổi vị trí với Dexter.', image: 'https://picsum.photos/seed/claude2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'clv3', name: 'Bão Đạn', description: 'Chiêu cuối: Xả đạn diện rộng cực nhanh.', image: 'https://picsum.photos/seed/claude2_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 520, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'moskov_v2',
    name: 'Moskov (Chúa Tể)',
    title: 'Chúa Tể Lao',
    description: 'Xạ thủ có khả năng xuyên thấu.',
    baseHp: 940, baseAttack: 96, baseMagic: 0, baseArmor: 24, baseMagicResist: 26,
    image: 'https://picsum.photos/seed/moskov2/400/600',
    skills: [
      { id: 'mov1', name: 'Lướt Bóng Đêm', description: 'Tăng tốc độ đánh.', image: 'https://picsum.photos/seed/moskov2_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'mov2', name: 'Lao Công Lý', description: 'Đẩy lùi và làm choáng vào tường.', image: 'https://picsum.photos/seed/moskov2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'mov3', name: 'Lao Hủy Diệt', description: 'Chiêu cuối: Phóng lao toàn bản đồ.', image: 'https://picsum.photos/seed/moskov2_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 450, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'irithel_v2',
    name: 'Irithel (Nữ Vương)',
    title: 'Nữ Vương Rừng Xanh',
    description: 'Xạ thủ có thể vừa chạy vừa bắn.',
    baseHp: 960, baseAttack: 98, baseMagic: 0, baseArmor: 26, baseMagicResist: 26,
    image: 'https://picsum.photos/seed/irithel2/400/600',
    skills: [
      { id: 'irv1', name: 'Tiếng Gầm Của Leo', description: 'Giảm giáp kẻ địch.', image: 'https://picsum.photos/seed/irithel2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'irv2', name: 'Mưa Tên', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/irithel2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'irv3', name: 'Cơn Thịnh Nộ Của Rừng', description: 'Chiêu cuối: Cường hóa đòn đánh nổ diện rộng.', image: 'https://picsum.photos/seed/irithel2_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 480, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'yisunshin_v2',
    name: 'Yi Sun-shin (Đô Đốc)',
    title: 'Đô Đốc Hải Quân',
    description: 'Xạ thủ đa năng với kiếm và cung.',
    baseHp: 970, baseAttack: 94, baseMagic: 0, baseArmor: 28, baseMagicResist: 28,
    image: 'https://picsum.photos/seed/yisunshin2/400/600',
    skills: [
      { id: 'ysv1', name: 'Trảm', description: 'Lướt tới chém kiếm.', image: 'https://picsum.photos/seed/yisunshin2_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'ysv2', name: 'Bắn Cung', description: 'Gây sát thương tầm xa.', image: 'https://picsum.photos/seed/yisunshin2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 150, type: DamageType.PHYSICAL },
      { id: 'ysv3', name: 'Hỏa Lực Thần Tốc', description: 'Chiêu cuối: Gọi mưa tên toàn bản đồ.', image: 'https://picsum.photos/seed/yisunshin2_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 410, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'miya_v2',
    name: 'Miya (Ánh Trăng)',
    title: 'Cung Thủ Ánh Trăng',
    description: 'Xạ thủ tốc độ đánh cực cao.',
    baseHp: 940, baseAttack: 92, baseMagic: 0, baseArmor: 24, baseMagicResist: 26,
    image: 'https://picsum.photos/seed/miya2/400/600',
    skills: [
      { id: 'miv1', name: 'Nguyệt Tiễn', description: 'Bắn nhiều mũi tên.', image: 'https://picsum.photos/seed/miya2_s1/200/200', cooldown: 2, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'miv2', name: 'Mưa Tên', description: 'Gây sát thương và làm chậm.', image: 'https://picsum.photos/seed/miya2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 105, type: DamageType.PHYSICAL },
      { id: 'miv3', name: 'Ánh Trăng Ẩn Mình', description: 'Chiêu cuối: Tàng hình và tăng sát thương.', image: 'https://picsum.photos/seed/miya2_s3/200/200', cooldown: 9, currentCooldown: 0, damage: 350, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'layla_v2',
    name: 'Layla (Năng Lượng)',
    title: 'Xạ Thủ Năng Lượng',
    description: 'Xạ thủ tầm bắn xa nhất game.',
    baseHp: 920, baseAttack: 90, baseMagic: 0, baseArmor: 22, baseMagicResist: 24,
    image: 'https://picsum.photos/seed/layla2/400/600',
    skills: [
      { id: 'lav1', name: 'Đạn Ma Lực', description: 'Bắn đạn năng lượng.', image: 'https://picsum.photos/seed/layla2_s1/200/200', cooldown: 2, currentCooldown: 0, damage: 125, type: DamageType.PHYSICAL },
      { id: 'lav2', name: 'Đạn Hư Không', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/layla2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'lav3', name: 'Hủy Diệt Tối Thượng', description: 'Chiêu cuối: Bắn tia laser.', image: 'https://picsum.photos/seed/layla2_s3/200/200', cooldown: 10, currentCooldown: 0, damage: 430, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'lesley_v2',
    name: 'Lesley (Bắn Tỉa)',
    title: 'Xạ Thủ Bắn Tỉa',
    description: 'Xạ thủ sát thủ với những phát bắn chí mạng.',
    baseHp: 960, baseAttack: 100, baseMagic: 0, baseArmor: 26, baseMagicResist: 26,
    image: 'https://picsum.photos/seed/lesley2/400/600',
    skills: [
      { id: 'lev1', name: 'Ngụy Trang', description: 'Tàng hình và tăng sát thương.', image: 'https://picsum.photos/seed/lesley2_s1/200/200', cooldown: 2, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'lev2', name: 'Lựu Đạn Tác Chiến', description: 'Đẩy lùi kẻ địch.', image: 'https://picsum.photos/seed/lesley2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 90, type: DamageType.PHYSICAL },
      { id: 'lev3', name: 'Siêu Xạ Kích', description: 'Chiêu cuối: Khóa và bắn 4 viên đạn.', image: 'https://picsum.photos/seed/lesley2_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 500, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'beatrix_v2',
    name: 'Beatrix (Thiên Tài)',
    title: 'Thiên Tài Vũ Khí',
    description: 'Xạ thủ đa năng với 4 loại vũ khí.',
    baseHp: 950, baseAttack: 94, baseMagic: 0, baseArmor: 24, baseMagicResist: 24,
    image: 'https://picsum.photos/seed/beatrix2/400/600',
    skills: [
      { id: 'bev1', name: 'Đổi Vũ Khí', description: 'Thay đổi phong cách chiến đấu.', image: 'https://picsum.photos/seed/beatrix2_s1/200/200', cooldown: 1, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'bev2', name: 'Lướt Tác Chiến', description: 'Lướt tới nạp đạn.', image: 'https://picsum.photos/seed/beatrix2_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'bev3', name: 'Hỏa Lực Tối Thượng', description: 'Chiêu cuối: Xả đạn cực mạnh.', image: 'https://picsum.photos/seed/beatrix2_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 510, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'wanwan_v2',
    name: 'Wanwan (Hổ Vệ)',
    title: 'Nữ Hổ Vệ',
    description: 'Xạ thủ vô cùng cơ động với chiêu cuối bất tử.',
    baseHp: 900, baseAttack: 88, baseMagic: 0, baseArmor: 20, baseMagicResist: 22,
    image: 'https://picsum.photos/seed/wanwan2/400/600',
    skills: [
      { id: 'wav1', name: 'Phi Tiêu Nuốt Chửng', description: 'Phóng phi tiêu đánh dấu.', image: 'https://picsum.photos/seed/wanwan2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'wav2', name: 'Hoa Kim Châm', description: 'Giải khống chế.', image: 'https://picsum.photos/seed/wanwan2_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 80, type: DamageType.PHYSICAL },
      { id: 'wav3', name: 'Đường Của Hổ', description: 'Chiêu cuối: Bay lên không trung xả tiễn.', image: 'https://picsum.photos/seed/wanwan2_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 450, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'estes_v2',
    name: 'Estes (Tinh Linh)',
    title: 'Vua Tinh Linh',
    description: 'Hỗ trợ hồi máu mạnh nhất game.',
    baseHp: 1150, baseAttack: 42, baseMagic: 65, baseArmor: 38, baseMagicResist: 48,
    image: 'https://picsum.photos/seed/estes2/400/600',
    skills: [
      { id: 'esv1', name: 'Dòng Chảy Ánh Trăng', description: 'Hồi máu đồng đội.', image: 'https://picsum.photos/seed/estes2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL },
      { id: 'esv2', name: 'Nguyệt Vực', description: 'Gây sát thương và làm chậm.', image: 'https://picsum.photos/seed/estes2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'esv3', name: 'Phước Lành Ánh Trăng', description: 'Chiêu cuối: Hồi máu cực mạnh diện rộng.', image: 'https://picsum.photos/seed/estes2_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'angela_v2',
    name: 'Angela (Tình Yêu)',
    title: 'Búp Bê Tình Yêu',
    description: 'Hỗ trợ có khả năng nhập xác đồng đội.',
    baseHp: 1100, baseAttack: 45, baseMagic: 70, baseArmor: 32, baseMagicResist: 42,
    image: 'https://picsum.photos/seed/angela2/400/600',
    skills: [
      { id: 'anv1', name: 'Sóng Tình Yêu', description: 'Hồi máu và gây sát thương.', image: 'https://picsum.photos/seed/angela2_s1/200/200', cooldown: 2, currentCooldown: 0, damage: 90, type: DamageType.MAGICAL },
      { id: 'anv2', name: 'Sợi Dây Rối', description: 'Trói chân kẻ địch.', image: 'https://picsum.photos/seed/angela2_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'anv3', name: 'Trái Tim Bảo Vệ', description: 'Chiêu cuối: Nhập vào đồng đội.', image: 'https://picsum.photos/seed/angela2_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'diggie_v2',
    name: 'Diggie (Thời Gian)',
    title: 'Người Du Hành Thời Gian',
    description: 'Hỗ trợ giải khống chế cực mạnh.',
    baseHp: 1050, baseAttack: 38, baseMagic: 75, baseArmor: 28, baseMagicResist: 52,
    image: 'https://picsum.photos/seed/diggie2/400/600',
    skills: [
      { id: 'div1', name: 'Báo Động Cú', description: 'Đặt bẫy nổ.', image: 'https://picsum.photos/seed/diggie2_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL },
      { id: 'div2', name: 'Vòng Xoáy Thời Gian', description: 'Kéo kẻ địch về vị trí cũ.', image: 'https://picsum.photos/seed/diggie2_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'div3', name: 'Hành Trình Thời Gian', description: 'Chiêu cuối: Giải khống chế diện rộng.', image: 'https://picsum.photos/seed/diggie2_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'rafaela_v2',
    name: 'Rafaela (Thiên Sứ)',
    title: 'Thiên Sứ Ánh Sáng',
    description: 'Hỗ trợ hồi máu và tăng tốc chạy.',
    baseHp: 1120, baseAttack: 40, baseMagic: 68, baseArmor: 30, baseMagicResist: 50,
    image: 'https://picsum.photos/seed/rafaela2/400/600',
    skills: [
      { id: 'rav1', name: 'Ánh Sáng Trừng Phạt', description: 'Gây sát thương và làm chậm.', image: 'https://picsum.photos/seed/rafaela2_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 95, type: DamageType.MAGICAL },
      { id: 'rav2', name: 'Ánh Sáng Thánh', description: 'Hồi máu và tăng tốc.', image: 'https://picsum.photos/seed/rafaela2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL },
      { id: 'rav3', name: 'Báp Tem Thánh', description: 'Chiêu cuối: Làm choáng diện rộng.', image: 'https://picsum.photos/seed/rafaela2_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 320, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'floryn_v2',
    name: 'Floryn (Mầm Xanh)',
    title: 'Nữ Thần Mầm Xanh',
    description: 'Hỗ trợ hồi máu toàn bản đồ.',
    baseHp: 1080, baseAttack: 48, baseMagic: 72, baseArmor: 32, baseMagicResist: 42,
    image: 'https://picsum.photos/seed/floryn2/400/600',
    skills: [
      { id: 'flv1', name: 'Mầm Sống', description: 'Gây sát thương và hồi máu.', image: 'https://picsum.photos/seed/floryn2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'flv2', name: 'Mầm Nở', description: 'Làm choáng kẻ địch.', image: 'https://picsum.photos/seed/floryn2_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 120, type: DamageType.MAGICAL },
      { id: 'flv3', name: 'Sức Sống Mãnh Liệt', description: 'Chiêu cuối: Hồi máu toàn bộ đồng đội.', image: 'https://picsum.photos/seed/floryn2_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 0, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  // BATCH 4: 24 NEW HEROES (MIXED ROLES)
  {
    id: 'argus',
    name: 'Argus',
    title: 'Kẻ Phản Bội Ánh Sáng',
    description: 'Đấu sĩ với khả năng bất tử tạm thời.',
    baseHp: 1200, baseAttack: 95, baseMagic: 0, baseArmor: 35, baseMagicResist: 30,
    image: 'https://picsum.photos/seed/argus/400/600',
    skills: [
      { id: 'arg1', name: 'Bàn Tay Ám Sát', description: 'Kéo kẻ địch lại gần.', image: 'https://picsum.photos/seed/argus_s1/200/200', cooldown: 6, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'arg2', name: 'Kiếm Phạt Tội', description: 'Đâm giáo gây sát thương.', image: 'https://picsum.photos/seed/argus_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'arg3', name: 'Bất Tử Tối Thượng', description: 'Chiêu cuối: Không thể chết trong 3 lượt.', image: 'https://picsum.photos/seed/argus_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'sun',
    name: 'Sun',
    title: 'Hầu Vương',
    description: 'Đấu sĩ có khả năng phân thân liên tục.',
    baseHp: 1150, baseAttack: 88, baseMagic: 0, baseArmor: 38, baseMagicResist: 32,
    image: 'https://picsum.photos/seed/sun/400/600',
    skills: [
      { id: 'sun1', name: 'Gậy Như Ý', description: 'Phóng gậy gây sát thương.', image: 'https://picsum.photos/seed/sun_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'sun2', name: 'Phân Thân', description: 'Tạo phân thân chiến đấu.', image: 'https://picsum.photos/seed/sun_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'sun3', name: 'Hợp Thể', description: 'Chiêu cuối: Triệu hồi phân thân cực mạnh.', image: 'https://picsum.photos/seed/sun_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 350, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'alpha',
    name: 'Alpha',
    title: 'Vũ Khí Tối Thượng',
    description: 'Đấu sĩ chiến đấu cùng máy bay không người lái Beta.',
    baseHp: 1220, baseAttack: 90, baseMagic: 0, baseArmor: 40, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/alpha/400/600',
    skills: [
      { id: 'alp1', name: 'Xung Kích', description: 'Phóng năng lượng gây sát thương.', image: 'https://picsum.photos/seed/alpha_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'alp2', name: 'Quét Sạch', description: 'Quét giáo hồi máu.', image: 'https://picsum.photos/seed/alpha_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'alp3', name: 'Mũi Tên Alpha', description: 'Chiêu cuối: Lao tới làm choáng diện rộng.', image: 'https://picsum.photos/seed/alpha_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 400, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'freya',
    name: 'Freya',
    title: 'Nữ Thần Chiến Tranh',
    description: 'Đấu sĩ với khả năng dồn combo cực nhanh.',
    baseHp: 1250, baseAttack: 92, baseMagic: 0, baseArmor: 42, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/freya/400/600',
    skills: [
      { id: 'fre1', name: 'Nhảy Thần Thánh', description: 'Nhảy tới hất tung kẻ địch.', image: 'https://picsum.photos/seed/freya_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'fre2', name: 'Cú Đấm Thần Thánh', description: 'Đấm liên hoàn nhận khiên.', image: 'https://picsum.photos/seed/freya_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'fre3', name: 'Nữ Thần Giáng Thế', description: 'Chiêu cuối: Biến hình tăng sát thương.', image: 'https://picsum.photos/seed/freya_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 450, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'bane',
    name: 'Bane',
    title: 'Chúa Tể Biển Cả',
    description: 'Đấu sĩ pháp sư với khả năng hồi phục và dồn sát thương.',
    baseHp: 1180, baseAttack: 85, baseMagic: 85, baseArmor: 35, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/bane/400/600',
    skills: [
      { id: 'ban1', name: 'Pháo Năng Lượng', description: 'Bắn pháo gây sát thương.', image: 'https://picsum.photos/seed/bane_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'ban2', name: 'Rượu Đại Dương', description: 'Hồi máu và phun rượu.', image: 'https://picsum.photos/seed/bane_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'ban3', name: 'Cơn Thịnh Nộ Biển Cả', description: 'Chiêu cuối: Gọi cá mập tấn công.', image: 'https://picsum.photos/seed/bane_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 480, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'atlas_v2',
    name: 'Atlas (Cổ Đại)',
    title: 'Đấu Sĩ Biển Sâu',
    description: 'Đỡ đòn khống chế diện rộng cực mạnh.',
    baseHp: 1650, baseAttack: 55, baseMagic: 30, baseArmor: 65, baseMagicResist: 60,
    image: 'https://picsum.photos/seed/atlas2/400/600',
    skills: [
      { id: 'atlv1', name: 'Hơi Thở Biển Sâu', description: 'Gây sát thương phép.', image: 'https://picsum.photos/seed/atlas2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'atlv2', name: 'Trục Xuất', description: 'Tách cơ thể tăng tốc.', image: 'https://picsum.photos/seed/atlas2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 80, type: DamageType.MAGICAL },
      { id: 'atlv3', name: 'Liên Kết Linh Hồn', description: 'Chiêu cuối: Quăng quật kẻ địch.', image: 'https://picsum.photos/seed/atlas2_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 400, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'gloo_v2',
    name: 'Gloo (Chất Lỏng)',
    title: 'Quái Vật Chất Lỏng',
    description: 'Đỡ đòn khó chịu có thể nhập vào địch.',
    baseHp: 1600, baseAttack: 50, baseMagic: 40, baseArmor: 60, baseMagicResist: 55,
    image: 'https://picsum.photos/seed/gloo2/400/600',
    skills: [
      { id: 'glov1', name: 'Dậm Chân', description: 'Gây sát thương phép.', image: 'https://picsum.photos/seed/gloo2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'glov2', name: 'Vươn Vòi', description: 'Trói chân kẻ địch.', image: 'https://picsum.photos/seed/gloo2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 90, type: DamageType.MAGICAL },
      { id: 'glov3', name: 'Phân Thân', description: 'Chiêu cuối: Nhập vào kẻ địch.', image: 'https://picsum.photos/seed/gloo2_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 300, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'edith_v2',
    name: 'Edith (Vệ Thần)',
    title: 'Vệ Thần Cổ Đại',
    description: 'Đỡ đòn có thể chuyển dạng Xạ thủ.',
    baseHp: 1550, baseAttack: 60, baseMagic: 45, baseArmor: 75, baseMagicResist: 70,
    image: 'https://picsum.photos/seed/edith2/400/600',
    skills: [
      { id: 'ediv1', name: 'Sấm Sét Phạt Tội', description: 'Hất tung kẻ địch.', image: 'https://picsum.photos/seed/edith2_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.MAGICAL },
      { id: 'ediv2', name: 'Cú Đấm Sấm Sét', description: 'Lướt tới gây sát thương.', image: 'https://picsum.photos/seed/edith2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'ediv3', name: 'Cơn Thịnh Nộ Nguyên Thủy', description: 'Chiêu cuối: Chuyển sang dạng Xạ thủ.', image: 'https://picsum.photos/seed/edith2_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 520, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'fredrinn_v2',
    name: 'Fredrinn (Thợ Săn)',
    title: 'Thợ Săn Kho Báu',
    description: 'Đỡ đòn đấu sĩ tích trữ sát thương.',
    baseHp: 1750, baseAttack: 70, baseMagic: 0, baseArmor: 65, baseMagicResist: 55,
    image: 'https://picsum.photos/seed/fredrinn2/400/600',
    skills: [
      { id: 'frev1', name: 'Đâm Kiếm', description: 'Gây sát thương vật lý.', image: 'https://picsum.photos/seed/fredrinn2_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'frev2', name: 'Cú Đấm Khiêu Khích', description: 'Làm choáng kẻ địch.', image: 'https://picsum.photos/seed/fredrinn2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'frev3', name: 'Phán Quyết Cuối Cùng', description: 'Chiêu cuối: Nện kiếm cực mạnh.', image: 'https://picsum.photos/seed/fredrinn2_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 650, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'barats_v2',
    name: 'Barats (Khủng Long)',
    title: 'Kỵ Sĩ Khủng Long',
    description: 'Đỡ đòn đấu sĩ có thể nuốt kẻ địch.',
    baseHp: 1650, baseAttack: 72, baseMagic: 0, baseArmor: 60, baseMagicResist: 50,
    image: 'https://picsum.photos/seed/barats2/400/600',
    skills: [
      { id: 'barv1', name: 'Cú Khạc Độc', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/barats2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'barv2', name: 'Tên Lửa Đẩy', description: 'Đẩy kẻ địch lại gần.', image: 'https://picsum.photos/seed/barats2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'barv3', name: 'Sức Mạnh Khủng Long', description: 'Chiêu cuối: Nuốt và nhổ kẻ địch.', image: 'https://picsum.photos/seed/barats2_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 450, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'phoveus_v2',
    name: 'Phoveus (Truy Lùng)',
    title: 'Kẻ Truy Lùng',
    description: 'Đấu sĩ khắc chế các tướng lướt.',
    baseHp: 1400, baseAttack: 55, baseMagic: 85, baseArmor: 50, baseMagicResist: 55,
    image: 'https://picsum.photos/seed/phoveus2/400/600',
    skills: [
      { id: 'phov1', name: 'Cú Đập Kinh Hoàng', description: 'Gây sát thương phép.', image: 'https://picsum.photos/seed/phoveus2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL },
      { id: 'phov2', name: 'Mắt Thần', description: 'Kéo kẻ địch lại gần.', image: 'https://picsum.photos/seed/phoveus2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.MAGICAL },
      { id: 'phov3', name: 'Phán Quyết Thần Thánh', description: 'Chiêu cuối: Nhảy tới kẻ địch.', image: 'https://picsum.photos/seed/phoveus2_s3/200/200', cooldown: 9, currentCooldown: 0, damage: 480, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'aulus_v2',
    name: 'Aulus (Rìu Chiến)',
    title: 'Chiến Binh Rìu Chiến',
    description: 'Đấu sĩ tăng tiến sức mạnh theo level.',
    baseHp: 1300, baseAttack: 80, baseMagic: 0, baseArmor: 45, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/aulus2/400/600',
    skills: [
      { id: 'auv1', name: 'Sức Mạnh Rìu Chiến', description: 'Tăng tốc chạy.', image: 'https://picsum.photos/seed/aulus2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'auv2', name: 'Cú Nện Uy Lực', description: 'Nện rìu diện rộng.', image: 'https://picsum.photos/seed/aulus2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'auv3', name: 'Sức Mạnh Nguyên Thủy', description: 'Chiêu cuối: Tạo đường lửa.', image: 'https://picsum.photos/seed/aulus2_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 500, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'yin_v2',
    name: 'Yin (Thiên Tài)',
    title: 'Thiên Tài Võ Thuật',
    description: 'Đấu sĩ có khả năng bắt nhốt địch.',
    baseHp: 1250, baseAttack: 92, baseMagic: 0, baseArmor: 38, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/yin2/400/600',
    skills: [
      { id: 'yinv1', name: 'Cú Đấm Sấm Sét', description: 'Đấm liên hoàn.', image: 'https://picsum.photos/seed/yin2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'yinv2', name: 'Lướt Gió', description: 'Lướt tới làm choáng.', image: 'https://picsum.photos/seed/yin2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 100, type: DamageType.PHYSICAL },
      { id: 'yinv3', name: 'Đấu Trường Sinh Tử', description: 'Chiêu cuối: Kéo địch vào không gian riêng.', image: 'https://picsum.photos/seed/yin2_s3/200/200', cooldown: 15, currentCooldown: 0, damage: 422, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'julian_v2',
    name: 'Julian (Vực Thẳm)',
    title: 'Đứa Con Của Vực Thẳm',
    description: 'Đấu sĩ đa năng.',
    baseHp: 1200, baseAttack: 60, baseMagic: 90, baseArmor: 35, baseMagicResist: 40,
    image: 'https://picsum.photos/seed/julian2/400/600',
    skills: [
      { id: 'juv1', name: 'Lưỡi Hái', description: 'Phóng lưỡi hái.', image: 'https://picsum.photos/seed/julian2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 150, type: DamageType.MAGICAL },
      { id: 'juv2', name: 'Kiếm Ảnh', description: 'Lướt tới gây sát thương.', image: 'https://picsum.photos/seed/julian2_s2/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.MAGICAL },
      { id: 'juv3', name: 'Xiềng Xích', description: 'Hất tung kẻ địch.', image: 'https://picsum.photos/seed/julian2_s3/200/200', cooldown: 5, currentCooldown: 0, damage: 160, type: DamageType.MAGICAL, isUltimate: true }
    ]
  },
  {
    id: 'arlott_v2',
    name: 'Arlott (Kỵ Sĩ)',
    title: 'Kỵ Sĩ Cô Độc',
    description: 'Đấu sĩ sát thủ.',
    baseHp: 1250, baseAttack: 95, baseMagic: 0, baseArmor: 40, baseMagicResist: 35,
    image: 'https://picsum.photos/seed/arlott2/400/600',
    skills: [
      { id: 'arv1', name: 'Cú Đâm Phạt Tội', description: 'Làm choáng kẻ địch.', image: 'https://picsum.photos/seed/arlott2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'arv2', name: 'Đâm Kiếm', description: 'Lướt tới đâm mục tiêu.', image: 'https://picsum.photos/seed/arlott2_s2/200/200', cooldown: 2, currentCooldown: 0, damage: 150, type: DamageType.PHYSICAL },
      { id: 'arv3', name: 'Phán Quyết Cuối Cùng', description: 'Chiêu cuối: Quét giáo đẩy lùi.', image: 'https://picsum.photos/seed/arlott2_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 450, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'cici_v2',
    name: 'Cici (Yoyo)',
    title: 'Nghệ Sĩ Yoyo',
    description: 'Đấu sĩ cơ động.',
    baseHp: 1220, baseAttack: 88, baseMagic: 0, baseArmor: 38, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/cici2/400/600',
    skills: [
      { id: 'civ1', name: 'Yoyo Tấn Công', description: 'Tấn công liên tục.', image: 'https://picsum.photos/seed/cici2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 140, type: DamageType.PHYSICAL },
      { id: 'civ2', name: 'Nhảy Yoyo', description: 'Nhảy tới gây sát thương.', image: 'https://picsum.photos/seed/cici2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'civ3', name: 'Màn Trình Diễn Đỉnh Cao', description: 'Chiêu cuối: Liên kết kẻ địch.', image: 'https://picsum.photos/seed/cici2_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 400, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'ruby_v2',
    name: 'Ruby (Khăn Đỏ)',
    title: 'Cô Bé Quàng Khăn Đỏ',
    description: 'Đấu sĩ đỡ đòn.',
    baseHp: 1400, baseAttack: 75, baseMagic: 0, baseArmor: 50, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/ruby2/400/600',
    skills: [
      { id: 'ruv1', name: 'Lưỡi Liềm Công Lý', description: 'Chém liềm.', image: 'https://picsum.photos/seed/ruby2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'ruv2', name: 'Xoay Liềm', description: 'Làm choáng diện rộng.', image: 'https://picsum.photos/seed/ruby2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 105, type: DamageType.PHYSICAL },
      { id: 'ruv3', name: 'Kéo Liềm', description: 'Chiêu cuối: Kéo kẻ địch.', image: 'https://picsum.photos/seed/ruby2_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 380, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'hilda_v2',
    name: 'Hilda (Hoang Dã)',
    title: 'Nữ Chiến Binh Hoang Dã',
    description: 'Đấu sĩ đỡ đòn.',
    baseHp: 1500, baseAttack: 85, baseMagic: 0, baseArmor: 55, baseMagicResist: 50,
    image: 'https://picsum.photos/seed/hilda2/400/600',
    skills: [
      { id: 'hiv1', name: 'Sức Mạnh Hoang Dã', description: 'Tăng tốc chạy.', image: 'https://picsum.photos/seed/hilda2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 135, type: DamageType.PHYSICAL },
      { id: 'hiv2', name: 'Cú Chém Uy Lực', description: 'Chém mạnh 3 lần.', image: 'https://picsum.photos/seed/hilda2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 150, type: DamageType.PHYSICAL },
      { id: 'hiv3', name: 'Phán Quyết Hoang Dã', description: 'Chiêu cuối: Nện rìu cực mạnh.', image: 'https://picsum.photos/seed/hilda2_s3/200/200', cooldown: 12, currentCooldown: 0, damage: 550, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'masha_v2',
    name: 'Masha (Nữ Vương)',
    title: 'Nữ Vương Gấu',
    description: 'Đấu sĩ với 3 thanh máu.',
    baseHp: 1150, baseAttack: 95, baseMagic: 0, baseArmor: 38, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/masha2/400/600',
    skills: [
      { id: 'mav1', name: 'Sức Mạnh Gấu Hoang', description: 'Tăng tốc đánh.', image: 'https://picsum.photos/seed/masha2_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'mav2', name: 'Cú Đấm Gấu', description: 'Tước vũ khí.', image: 'https://picsum.photos/seed/masha2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'mav3', name: 'Cơn Thịnh Nộ Của Gấu', description: 'Chiêu cuối: Lao tới gây sát thương.', image: 'https://picsum.photos/seed/masha2_s3/200/200', cooldown: 11, currentCooldown: 0, damage: 600, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'martis_v2',
    name: 'Martis (Atula)',
    title: 'Vua Atula',
    description: 'Đấu sĩ càn quét.',
    baseHp: 1250, baseAttack: 85, baseMagic: 0, baseArmor: 42, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/martis2/400/600',
    skills: [
      { id: 'mavv1', name: 'Atula Phẫn Nộ', description: 'Kéo kẻ địch.', image: 'https://picsum.photos/seed/martis2_s1/200/200', cooldown: 4, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'mavv2', name: 'Xung Kích Atula', description: 'Múa kiếm.', image: 'https://picsum.photos/seed/martis2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 130, type: DamageType.PHYSICAL },
      { id: 'mavv3', name: 'Hủy Diệt', description: 'Chiêu cuối: Chém kết liễu.', image: 'https://picsum.photos/seed/martis2_s3/200/200', cooldown: 9, currentCooldown: 0, damage: 450, type: DamageType.TRUE, isUltimate: true }
    ]
  },
  {
    id: 'leomord_v2',
    name: 'Leomord (Kỵ Sĩ)',
    title: 'Kỵ Sĩ Địa Ngục',
    description: 'Đấu sĩ triệu hồi ngựa.',
    baseHp: 1300, baseAttack: 92, baseMagic: 0, baseArmor: 44, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/leomord2/400/600',
    skills: [
      { id: 'levv1', name: 'Đâm Kiếm', description: 'Gây sát thương diện rộng.', image: 'https://picsum.photos/seed/leomord2_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 125, type: DamageType.PHYSICAL },
      { id: 'levv2', name: 'Lướt Kiếm', description: 'Lướt tới.', image: 'https://picsum.photos/seed/leomord2_s2/200/200', cooldown: 5, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'levv3', name: 'Triệu Hồi Barbiel', description: 'Chiêu cuối: Cưỡi ngựa chiến.', image: 'https://picsum.photos/seed/leomord2_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 500, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'aldous_v2',
    name: 'Aldous (Mê Cung)',
    title: 'Người Bảo Vệ Mê Cung',
    description: 'Đấu sĩ tăng tiến sức mạnh.',
    baseHp: 1250, baseAttack: 75, baseMagic: 0, baseArmor: 48, baseMagicResist: 38,
    image: 'https://picsum.photos/seed/aldous2/400/600',
    skills: [
      { id: 'alvv1', name: 'Cú Đấm Linh Hồn', description: 'Đấm cực mạnh.', image: 'https://picsum.photos/seed/aldous2_s1/200/200', cooldown: 2, currentCooldown: 0, damage: 220, type: DamageType.PHYSICAL },
      { id: 'alvv2', name: 'Lá Chắn Năng Lượng', description: 'Giảm sát thương.', image: 'https://picsum.photos/seed/aldous2_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 0, type: DamageType.PHYSICAL },
      { id: 'alvv3', name: 'Truy Đuổi Định Mệnh', description: 'Chiêu cuối: Bay tới kẻ địch.', image: 'https://picsum.photos/seed/aldous2_s3/200/200', cooldown: 16, currentCooldown: 0, damage: 550, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'minsitthar_v2',
    name: 'Minsitthar (Dũng Cảm)',
    title: 'Vua Dũng Cảm',
    description: 'Đấu sĩ khắc chế cơ động.',
    baseHp: 1350, baseAttack: 86, baseMagic: 0, baseArmor: 52, baseMagicResist: 45,
    image: 'https://picsum.photos/seed/minsitthar2/400/600',
    skills: [
      { id: 'mivv1', name: 'Giáo Thần Thánh', description: 'Kéo kẻ địch.', image: 'https://picsum.photos/seed/minsitthar2_s1/200/200', cooldown: 5, currentCooldown: 0, damage: 120, type: DamageType.PHYSICAL },
      { id: 'mivv2', name: 'Khiên Khiêu Khích', description: 'Đẩy lùi.', image: 'https://picsum.photos/seed/minsitthar2_s2/200/200', cooldown: 6, currentCooldown: 0, damage: 110, type: DamageType.PHYSICAL },
      { id: 'mivv3', name: 'Vệ Binh Hoàng Gia', description: 'Chiêu cuối: Vùng cấm lướt.', image: 'https://picsum.photos/seed/minsitthar2_s3/200/200', cooldown: 14, currentCooldown: 0, damage: 400, type: DamageType.PHYSICAL, isUltimate: true }
    ]
  },
  {
    id: 'guinevere_v2',
    name: 'Guinevere (Violet)',
    title: 'Tiểu Thư Violet',
    description: 'Đấu sĩ phép thuật.',
    baseHp: 1220, baseAttack: 45, baseMagic: 90, baseArmor: 38, baseMagicResist: 42,
    image: 'https://picsum.photos/seed/guinevere2/400/600',
    skills: [
      { id: 'guvv1', name: 'Quả Cầu Năng Lượng', description: 'Gây sát thương phép.', image: 'https://picsum.photos/seed/guinevere2_s1/200/200', cooldown: 3, currentCooldown: 0, damage: 130, type: DamageType.MAGICAL },
      { id: 'guvv2', name: 'Nhảy Không Gian', description: 'Hất tung.', image: 'https://picsum.photos/seed/guinevere2_s2/200/200', cooldown: 7, currentCooldown: 0, damage: 150, type: DamageType.MAGICAL },
      { id: 'guvv3', name: 'Khúc Nhạc Tím', description: 'Chiêu cuối: Hất tung liên tục.', image: 'https://picsum.photos/seed/guinevere2_s3/200/200', cooldown: 13, currentCooldown: 0, damage: 520, type: DamageType.MAGICAL, isUltimate: true }
    ]
  }
];
