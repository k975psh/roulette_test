import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BibleCharacter } from '../data/characters';

interface CharacterMascotProps {
  character: BibleCharacter;
  isSpinning: boolean;
  winnerName?: string | null;
}

export const CharacterMascot: React.FC<CharacterMascotProps> = ({
  character,
  isSpinning,
  winnerName
}) => {
  const [bubbleText, setBubbleText] = useState<string>('');

  useEffect(() => {
    if (winnerName) {
      setBubbleText(character.winBubble.replace('[Name]', winnerName));
    } else if (isSpinning) {
      // Pick a random cheer bubble
      const idx = Math.floor(Math.random() * character.cheerBubble.length);
      setBubbleText(character.cheerBubble[idx]);
    } else {
      setBubbleText(`안녕! 나는 ${character.name}야. 오늘 발표할 멋진 친구는 누구일까? 함께 정해보자! ✨`);
    }
  }, [character, isSpinning, winnerName]);

  // Render character special background effects
  const renderSpecialEffect = () => {
    switch (character.specialEffect) {
      case 'sling':
        return (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
            {/* Sling circling stone */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: isSpinning ? 0.4 : 1.5, ease: 'linear' }}
              className="absolute w-24 h-24 border border-dashed border-amber-300 rounded-full flex items-start justify-center"
            >
              <div className="w-4 h-4 bg-amber-400 rounded-full shadow-md -mt-2 animate-bounce" />
            </motion.div>
            <div className="absolute text-2xs font-bold text-amber-500 bottom-2 bg-amber-100 px-2 py-0.5 rounded-full">돌멩이 회전 중!</div>
          </div>
        );
      case 'ark':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Little Dove flying */}
            <motion.div
              animate={{ 
                x: [-20, 120, -20],
                y: [10, 30, 10],
                scaleX: [1, 1, -1]
              }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="absolute text-xl z-20"
            >
              🕊️
            </motion.div>
            {/* Water Waves at the bottom */}
            <div className="absolute bottom-0 inset-x-0 h-8 flex items-end">
              <motion.div
                animate={{ x: [-20, 0, -20] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="w-[120%] text-blue-300 opacity-60 text-lg whitespace-nowrap overflow-hidden"
              >
                🌊🌊🌊🌊🌊🌊🌊🌊🌊🌊
              </motion.div>
            </div>
          </div>
        );
      case 'sea':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Split Sea Left and Right */}
            <motion.div
              animate={{ x: isSpinning ? -40 : -10 }}
              transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1 }}
              className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-blue-500 to-cyan-300 rounded-r-xl flex flex-col justify-around text-white font-black text-xs items-center py-4"
            >
              <span>🌊</span><span>바</span><span>다</span><span>🌊</span>
            </motion.div>
            <motion.div
              animate={{ x: isSpinning ? 40 : 10 }}
              transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1 }}
              className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-blue-500 to-cyan-300 rounded-l-xl flex flex-col justify-around text-white font-black text-xs items-center py-4"
            >
              <span>🌊</span><span>갈</span><span>라</span><span>🌊</span>
            </motion.div>
          </div>
        );
      case 'lion':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-end justify-between px-2">
            {/* Two cute sleeping or smiling lions */}
            <motion.span 
              animate={{ scale: [1, 1.05, 1], rotate: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-2xl filter drop-shadow z-10"
            >
              🦁💤
            </motion.span>
            <motion.span 
              animate={{ scale: [1, 1.08, 1], y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}
              className="text-2xl filter drop-shadow z-10"
            >
              🦁❤️
            </motion.span>
          </div>
        );
      case 'whale':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Whale effect for Jonah */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [120, -10],
                  x: [0, (i % 2 === 0 ? 15 : -15), 0],
                  opacity: [0, 1, 0],
                  scale: [0.5, 1, 0.5]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 2.5 + Math.random(), 
                  delay: i * 0.5,
                  ease: 'easeOut'
                }}
                className="absolute text-cyan-400 text-lg"
                style={{
                  left: `${20 + i * 20}%`,
                }}
              >
                🫧
              </motion.div>
            ))}
            <div className="absolute bottom-1 inset-x-0 h-4 bg-cyan-100/60 flex justify-center text-3xs font-extrabold text-cyan-700">
              🐳 고래 배 속 모험 🐳
            </div>
          </div>
        );
      case 'crown':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Twinkling stars */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 1.5 + Math.random(), 
                  delay: i * 0.3 
                }}
                className="absolute text-yellow-400 font-bold"
                style={{
                  top: `${15 + (i * 12) % 60}%`,
                  left: `${10 + (i * 15) % 80}%`,
                  fontSize: `14px`
                }}
              >
                ✨
              </motion.div>
            ))}
          </div>
        );
      case 'coat':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
            {/* Joseph's Rainbow coat */}
            <motion.div
              animate={{ 
                borderColor: ['#FF6B6B', '#FFD43B', '#51CF66', '#4DABF7', '#DA77F2', '#FF6B6B'],
                borderWidth: [2, 4, 2]
              }}
              transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
              className="absolute inset-1 rounded-3xl border border-double opacity-80"
            />
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [-10, 130],
                  rotate: [0, 360],
                  opacity: [0, 0.8, 0]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 3 + Math.random(), 
                  delay: i * 0.7,
                  ease: 'linear'
                }}
                className="absolute text-xs"
                style={{
                  left: `${20 + i * 20}%`,
                  top: -10,
                }}
              >
                {['🌈', '⭐', '✨', '🧥'][i % 4]}
              </motion.div>
            ))}
            <div className="absolute bottom-2 inset-x-0 text-center text-3xs font-bold text-purple-700">
              🌈 알록달록 멋진 채색옷 🌈
            </div>
          </div>
        );
      case 'muscle':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-between px-4">
            {/* Samson's power stars */}
            <motion.span 
              animate={{ scale: isSpinning ? [1, 1.4, 1] : [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="text-2xl filter drop-shadow"
            >
              💥⭐
            </motion.span>
            <motion.span 
              animate={{ scale: isSpinning ? [1, 1.4, 1] : [1, 1.1, 1], rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, delay: 0.1 }}
              className="text-2xl filter drop-shadow"
            >
              ⭐💥
            </motion.span>
          </div>
        );
      case 'palm':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Palm trees for Deborah */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [120, -20],
                  rotate: [0, 45, -45, 0],
                  opacity: [0, 0.9, 0]
                }}
                transition={{ repeat: Infinity, duration: 4, delay: i * 1.2, ease: 'easeOut' }}
                className="absolute text-lg"
                style={{ left: `${20 + i * 25}%` }}
              >
                🌴
              </motion.div>
            ))}
            <div className="absolute bottom-1 inset-x-0 h-4 bg-emerald-100/60 flex justify-center text-3xs font-extrabold text-emerald-800">
              🌴 대추야자나무 아래 사사 🌴
            </div>
          </div>
        );
      case 'harvest':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
            {/* Golden harvest glowing background border */}
            <motion.div
              animate={{ 
                borderColor: ['#FCD34D', '#F59E0B', '#D97706', '#FCD34D'],
                borderWidth: [2, 4, 2]
              }}
              transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
              className="absolute inset-1 rounded-3xl border border-double opacity-80"
            />
            {/* Floating grains or leaves */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [-10, 130],
                  rotate: [0, 360],
                  opacity: [0, 0.8, 0]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 3 + Math.random(), 
                  delay: i * 0.7,
                  ease: 'linear'
                }}
                className="absolute text-amber-500 text-sm"
                style={{
                  left: `${20 + i * 20}%`,
                  top: -10,
                }}
              >
                🌾
              </motion.div>
            ))}
            <div className="absolute bottom-2 inset-x-0 text-center text-3xs font-bold text-amber-700">
              🌾 성실하게 이삭을 줍는 룻 🌾
            </div>
          </div>
        );
      case 'heart':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Hearts and stars for Mary */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [120, -20],
                  opacity: [0, 1, 0],
                  scale: [0.5, 1, 0.5]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 2 + Math.random(), 
                  delay: i * 0.4,
                  ease: 'easeOut'
                }}
                className="absolute text-pink-400 text-lg"
                style={{
                  left: `${15 + i * 18}%`,
                }}
              >
                {i % 2 === 0 ? '❤️' : '✨'}
              </motion.div>
            ))}
            <div className="absolute bottom-1 inset-x-0 h-4 bg-pink-100/60 flex justify-center text-3xs font-extrabold text-pink-500">
              👼 아기 예수님을 향한 따뜻한 사랑 👼
            </div>
          </div>
        );
      case 'water':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Rebecca's water water-drops & camels */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [-10, 130],
                  opacity: [0, 0.9, 0],
                  scale: [0.6, 1.1, 0.6]
                }}
                transition={{ repeat: Infinity, duration: 3, delay: i * 0.8, ease: 'linear' }}
                className="absolute text-base text-sky-400"
                style={{ left: `${15 + i * 22}%` }}
              >
                💧
              </motion.div>
            ))}
            <motion.div
              animate={{ x: [-10, 110, -10] }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              className="absolute text-lg bottom-4"
            >
              🐫
            </motion.div>
            <div className="absolute bottom-1 inset-x-0 h-4 bg-sky-50 flex justify-center text-3xs font-extrabold text-sky-600">
              🍯 목마른 낙타에게 전한 물 대접 🍯
            </div>
          </div>
        );
      case 'prayer':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Hanna's soft praying hands and glowing stars */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  scale: [0.7, 1.2, 0.7],
                  opacity: [0.2, 0.9, 0.2]
                }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.4 }}
                className="absolute text-indigo-400 text-sm"
                style={{
                  top: `${20 + (i * 15) % 60}%`,
                  left: `${15 + (i * 18) % 70}%`
                }}
              >
                {i % 2 === 0 ? '🙏' : '🌟'}
              </motion.div>
            ))}
            <div className="absolute bottom-1 inset-x-0 h-4 bg-indigo-50 flex justify-center text-3xs font-extrabold text-indigo-600">
              🙏 마음을 다한 소중한 기도 🙏
            </div>
          </div>
        );
      case 'flower':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Sarah's laughing flower petals */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [-10, 130],
                  rotate: [0, 360],
                  opacity: [0, 1, 0]
                }}
                transition={{ repeat: Infinity, duration: 3.5, delay: i * 0.7, ease: 'linear' }}
                className="absolute text-base"
                style={{ left: `${10 + i * 20}%` }}
              >
                {i % 2 === 0 ? '🌸' : '😄'}
              </motion.div>
            ))}
            <div className="absolute bottom-1 inset-x-0 h-4 bg-rose-50 flex justify-center text-3xs font-extrabold text-rose-500">
              🌸 웃음꽃 가득한 사라의 기쁨 🌸
            </div>
          </div>
        );
      case 'tambourine':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Miriam's tambourines/music notes */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [120, -10],
                  x: [0, Math.sin(i) * 20, 0],
                  opacity: [0, 1, 0]
                }}
                transition={{ repeat: Infinity, duration: 3, delay: i * 0.6, ease: 'easeOut' }}
                className="absolute text-fuchsia-400 font-bold"
                style={{ left: `${15 + i * 18}%` }}
              >
                {['🎵', '🎶', '🥁', '✨', '🎵'][i % 5]}
              </motion.div>
            ))}
            <div className="absolute bottom-1 inset-x-0 h-4 bg-fuchsia-50/70 flex justify-center text-3xs font-extrabold text-fuchsia-600">
              🥁 소고 치며 기쁘게 드리는 찬양 🥁
            </div>
          </div>
        );
      case 'rope':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Rahab's hanging red ropes/bows */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [-15, 10],
                  rotate: [-10, 10, -10]
                }}
                transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1.5 + i * 0.2, ease: 'easeInOut' }}
                className="absolute text-xl"
                style={{ left: `${15 + i * 23}%`, top: 0 }}
              >
                🎗️
              </motion.div>
            ))}
            <div className="absolute bottom-1 inset-x-0 h-4 bg-red-100/60 flex justify-center text-3xs font-extrabold text-red-600">
              🎗️ 믿음의 붉은 매듭 🎗️
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto mb-4">
      {/* Cartoon Speech Bubble */}
      <div className="relative w-full mb-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={bubbleText}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: 'spring', damping: 15 }}
            className={`relative bg-white border-3 ${character.borderColors} rounded-2xl p-4 shadow-md text-center`}
          >
            {/* Bubble arrow pointing down */}
            <div className={`absolute bottom-[-11px] left-1/2 -translate-x-1/2 w-5 h-5 bg-white border-r-3 border-b-3 ${character.borderColors} rotate-45 z-10`} />
            <p className="font-sans text-sm md:text-base font-bold text-gray-800 leading-relaxed">
              {bubbleText}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mascot Avatar Frame */}
      <motion.div
        animate={isSpinning ? {
          scale: [1, 1.1, 0.95, 1.05, 1],
          y: [0, -10, 5, -5, 0],
          rotate: [-3, 3, -3, 3, 0]
        } : winnerName ? {
          scale: [1, 1.15, 1, 1.15, 1],
          y: [0, -15, 0, -15, 0],
        } : {
          y: [0, -4, 0],
          scale: [1, 1.01, 1]
        }}
        transition={isSpinning ? {
          repeat: Infinity,
          duration: 0.6,
        } : winnerName ? {
          repeat: Infinity,
          duration: 1.2,
        } : {
          repeat: Infinity,
          duration: 3,
          ease: 'easeInOut'
        }}
        className={`relative w-44 h-44 rounded-3xl bg-gradient-to-br ${character.bgColor} p-1 ${character.glowColor} shadow-xl flex items-center justify-center`}
        id="character-avatar-frame"
      >
        {/* Soft background light */}
        <div className="absolute inset-1.5 bg-white rounded-2.5xl flex items-center justify-center overflow-hidden">
          {/* Light radial gradient */}
          <div className="absolute inset-0 bg-radial from-white to-neutral-50/50 opacity-100" />
          
          {/* Specialized Character BG Animations */}
          {renderSpecialEffect()}

          {/* Main Character Big Emoji */}
          <span 
            className="text-7xl select-none filter drop-shadow-md z-10"
            role="img"
            aria-label={character.name}
          >
            {character.emoji}
          </span>
        </div>

        {/* Floating badge for character name */}
        <div className="absolute bottom-2 bg-slate-800/90 text-white px-3 py-1 rounded-full text-xs font-black tracking-wide border border-white/20 shadow z-20">
          {character.title} <span className="text-amber-300 font-extrabold">{character.name}</span>
        </div>
      </motion.div>
    </div>
  );
};
