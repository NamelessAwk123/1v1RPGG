import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeroState, Skill, DamageType } from '../types';

interface BattleArena3DProps {
  player1: HeroState;
  player2: HeroState;
  turn: number;
  isAnimating: boolean;
  activeSkill: Skill | 'attack' | null;
  playerTeam?: HeroState[]; // Optional team for Boss mode
}

const SkillVFX: React.FC<{ 
  skill: Skill | 'attack'; 
  turn: number; 
  isAnimating: boolean;
  heroId: string;
}> = ({ skill, turn, isAnimating, heroId }) => {
  if (!isAnimating) return null;

  const isPlayer1 = turn === 1;
  const isUltimate = skill !== 'attack' && skill.isUltimate;
  
  // Base color logic
  let color = skill === 'attack' 
    ? '#fbbf24' 
    : skill.type === DamageType.MAGICAL 
      ? '#8b5cf6' 
      : skill.type === DamageType.PHYSICAL 
        ? '#f43f5e' 
        : '#ffffff';

  // Hero-specific overrides
  if (heroId === 'eudora') color = '#60a5fa'; // Blue lightning
  if (heroId === 'nana') color = '#f472b6'; // Pink magic
  if (heroId === 'tigreal') color = '#d97706'; // Earth/Orange
  if (heroId === 'akai') color = '#10b981'; // Green/Nature
  if (heroId === 'miya') color = '#60a5fa'; // Light blue arrows

  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden rounded-[3rem]">
      <AnimatePresence>
        {/* Projectile Effect (for Mages/Marksmen) */}
        {(heroId === 'eudora' || heroId === 'miya' || heroId === 'nana' || heroId === 'vale' || heroId === 'kagura' || heroId === 'layla' || heroId === 'granger') && (
          <motion.div
            initial={{ 
              x: isPlayer1 ? -200 : 200, 
              y: 0, 
              opacity: 1,
              scale: isUltimate ? 2 : 1
            }}
            animate={{ 
              x: isPlayer1 ? 300 : -300,
              opacity: [1, 1, 0]
            }}
            transition={{ duration: 0.4, ease: "easeIn" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ 
              width: '40px', 
              height: '10px', 
              backgroundColor: color,
              borderRadius: 'full',
              boxShadow: `0 0 20px ${color}`,
              filter: 'blur(1px)'
            }}
          />
        )}

        {/* Slash/Hit Effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: isPlayer1 ? 45 : -45 }}
          animate={{ 
            opacity: [0, 1, 0], 
            scale: isUltimate ? [1, 2.5, 2] : [0.5, 1.5, 1.2],
            x: isPlayer1 ? [100, 250, 250] : [-100, -250, -250],
            y: [0, -20, -20]
          }}
          transition={{ duration: 0.5, times: [0, 0.2, 1] }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ 
            left: isPlayer1 ? '40%' : '60%',
            width: isUltimate ? '400px' : '200px',
            height: isUltimate ? '150px' : '60px',
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            boxShadow: `0 0 40px ${color}`,
            borderRadius: '100%',
            filter: 'blur(3px)'
          }}
        />

        {/* Impact Particles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ left: isPlayer1 ? '70%' : '30%' }}
        >
          {[...Array(isUltimate ? 20 : 10)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ x: 0, y: 0 }}
              animate={{ 
                x: (Math.random() - 0.5) * (isUltimate ? 300 : 150), 
                y: (Math.random() - 0.5) * (isUltimate ? 300 : 150),
                opacity: 0,
                scale: 0
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute w-2 h-2 rounded-full"
              style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}` }}
            />
          ))}
        </motion.div>

        {/* Screen Shake for Ultimate */}
        {isUltimate && (
          <motion.div
            animate={{ 
              x: [0, -10, 10, -10, 10, 0],
              y: [0, 10, -10, 10, -10, 0]
            }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 pointer-events-none"
          />
        )}

        {/* Screen Flash for Ultimate */}
        {isUltimate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0] }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-white"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const Pseudo3DArena: React.FC<BattleArena3DProps> = ({ player1, player2, turn, isAnimating, activeSkill, playerTeam }) => {
  const activeHeroId = turn === 1 ? player1.id : player2.id;
  const isBossMode = !!playerTeam && playerTeam.length > 0;

  return (
    <div className="relative h-[500px] w-full bg-emerald-950/20 rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl perspective-[1000px]">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-emerald-900/10 to-emerald-900/30" />
      
      {/* Skill VFX Overlay */}
      {activeSkill && (
        <SkillVFX 
          skill={activeSkill} 
          turn={turn} 
          isAnimating={isAnimating} 
          heroId={activeHeroId}
        />
      )}

      {/* Green Grass Floor with Perspective */}
      <div 
        className="absolute bottom-0 left-[-50%] right-[-50%] h-[60%] bg-emerald-500/30 border-t-4 border-emerald-400/50 shadow-[inset_0_20px_100px_rgba(0,0,0,0.8)]"
        style={{ 
          transform: 'rotateX(60deg)', 
          transformOrigin: 'bottom',
          backgroundImage: `
            radial-gradient(circle at 2px 2px, rgba(52, 211, 153, 0.4) 1px, transparent 0),
            linear-gradient(to bottom, #064e3b, #065f46)
          `,
          backgroundSize: '40px 40px, 100% 100%'
        }} 
      />

      {/* Arena Grid Lines (Fake 3D) */}
      <div 
        className="absolute bottom-0 left-[-50%] right-[-50%] h-[60%] opacity-10 pointer-events-none"
        style={{ 
          transform: 'rotateX(60deg)', 
          transformOrigin: 'bottom',
          background: `
            linear-gradient(90deg, #34d399 1px, transparent 1px),
            linear-gradient(0deg, #34d399 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}
      />

      {/* VS Text in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <span className="text-[12rem] font-black italic text-white/[0.03] uppercase tracking-tighter">BATTLE</span>
      </div>

      {/* Hero 1 (Left) or Team */}
      {!isBossMode ? (
        <motion.div 
          className="absolute left-[20%] bottom-[20%] z-20 flex flex-col items-center"
          animate={{ 
            x: isAnimating && turn === 1 ? 150 : 0,
            y: isAnimating && turn === 1 ? -20 : 0,
            scale: turn === 1 ? 1.1 : 1,
            filter: turn === 2 ? 'brightness(0.5) grayscale(0.5)' : 'brightness(1) grayscale(0)'
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          {/* Shadow */}
          <div className="absolute -bottom-4 w-32 h-8 bg-black/40 rounded-[100%] blur-md transform scale-x-150" />
          
          {/* Character Model (Pseudo 3D) */}
          <div className="relative group">
            {/* Active Glow */}
            {turn === 1 && (
              <div className="absolute inset-[-20px] bg-emerald-500/20 blur-2xl rounded-full animate-pulse" />
            )}
            
            <div 
              className="relative w-32 h-48 bg-zinc-800 rounded-2xl border-4 border-white/10 overflow-hidden shadow-2xl transform-gpu transition-transform duration-500 group-hover:rotate-y-0"
              style={{ transform: 'rotateY(15deg) rotateX(5deg)' }}
            >
               {/* Character Image */}
               <img 
                 src={player1.image} 
                 alt={player1.name} 
                 className="w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
               {/* Overlay Gradient */}
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Stunned Indicator */}
            {player1.isStunned && (
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-[10px] font-black px-3 py-1 rounded-full uppercase italic animate-bounce shadow-lg">STUNNED</div>
            )}
          </div>

          {/* HP Bar */}
          <div className="mt-6 w-48 space-y-2">
            <div className="flex justify-between text-[10px] font-black uppercase italic text-white/60">
              <span>{player1.name}</span>
              <span>{player1.currentHp}/{player1.maxHp}</span>
            </div>
            <div className="h-2 bg-black/40 rounded-full overflow-hidden border border-white/10 p-[1px]">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(player1.currentHp / player1.maxHp) * 100}%` }}
                className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-full shadow-[0_0_10px_rgba(225,29,72,0.5)]"
              />
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="absolute left-[5%] bottom-[15%] z-20 grid grid-cols-5 gap-2 items-end max-w-[45%]">
          {playerTeam.map((hero, idx) => {
            const isDead = hero.currentHp <= 0;
            const isActive = hero.id === player1.id;
            
            return (
              <motion.div 
                key={hero.id + idx}
                className="flex flex-col items-center"
                animate={{ 
                  x: isAnimating && turn === 1 ? 100 : 0,
                  y: isAnimating && turn === 1 ? -10 : 0,
                  scale: isActive ? 1 : 0.8,
                  filter: isDead ? 'grayscale(1) brightness(0.3)' : (turn === 2 ? 'brightness(0.7)' : 'brightness(1)'),
                  zIndex: isActive ? 30 : 20
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: idx * 0.02 }}
              >
                {/* Shadow */}
                {!isDead && <div className="absolute -bottom-2 w-16 h-4 bg-black/40 rounded-[100%] blur-md transform scale-x-150" />}
                
                {/* Character Model */}
                <div className="relative group">
                  {/* Active Glow for the "Active" hero */}
                  {turn === 1 && isActive && !isDead && (
                    <div className="absolute inset-[-10px] bg-emerald-500/30 blur-lg rounded-full animate-pulse" />
                  )}
                  
                  <div 
                    className={`relative w-16 h-24 bg-zinc-800 rounded-lg border ${isActive ? 'border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.5)]' : 'border-white/10'} overflow-hidden shadow-xl transform-gpu`}
                    style={{ transform: 'rotateY(10deg) rotateX(5deg)' }}
                  >
                     <img 
                       src={hero.image} 
                       alt={hero.name} 
                       className="w-full h-full object-cover"
                       referrerPolicy="no-referrer"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>

                  {hero.isStunned && !isDead && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-[6px] font-black px-1.5 py-0.5 rounded-full uppercase italic animate-bounce shadow-lg">STUNNED</div>
                  )}
                </div>

                {/* Mini HP Bar */}
                <div className="mt-2 w-16 space-y-1">
                  <div className="h-1 bg-black/40 rounded-full overflow-hidden border border-white/10">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(hero.currentHp / hero.maxHp) * 100}%` }}
                      className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Hero 2 (Right) */}
      <motion.div 
        className="absolute right-[20%] bottom-[20%] z-20 flex flex-col items-center"
        animate={{ 
          x: isAnimating && turn === 2 ? -150 : 0,
          y: isAnimating && turn === 2 ? -20 : 0,
          scale: turn === 2 ? 1.1 : 1,
          filter: turn === 1 ? 'brightness(0.5) grayscale(0.5)' : 'brightness(1) grayscale(0)'
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Shadow */}
        <div className="absolute -bottom-4 w-32 h-8 bg-black/40 rounded-[100%] blur-md transform scale-x-150" />

        {/* Character Model (Pseudo 3D) */}
        <div className="relative group">
          {/* Active Glow */}
          {turn === 2 && (
            <div className="absolute inset-[-20px] bg-emerald-500/20 blur-2xl rounded-full animate-pulse" />
          )}

          <div 
            className="relative w-32 h-48 bg-zinc-800 rounded-2xl border-4 border-white/10 overflow-hidden shadow-2xl transform-gpu transition-transform duration-500 group-hover:rotate-y-0"
            style={{ transform: 'rotateY(-15deg) rotateX(5deg)' }}
          >
             <img 
               src={player2.image} 
               alt={player2.name} 
               className="w-full h-full object-cover"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          {/* Stunned Indicator */}
          {player2.isStunned && (
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-[10px] font-black px-3 py-1 rounded-full uppercase italic animate-bounce shadow-lg">STUNNED</div>
          )}
        </div>

        {/* HP Bar */}
        <div className="mt-6 w-48 space-y-2">
          <div className="flex justify-between text-[10px] font-black uppercase italic text-white/60">
            <span>{player2.currentHp}/{player2.maxHp}</span>
            <span>{player2.name}</span>
          </div>
          <div className="h-2 bg-black/40 rounded-full overflow-hidden border border-white/10 p-[1px]">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(player2.currentHp / player2.maxHp) * 100}%` }}
              className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-full shadow-[0_0_10px_rgba(225,29,72,0.5)]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Pseudo3DArena;
