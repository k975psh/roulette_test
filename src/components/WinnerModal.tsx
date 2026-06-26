import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from '../types';
import { BibleCharacter } from '../data/characters';
import { Award, Volume2, X } from 'lucide-react';
import { playFanfare } from '../utils/audio';

interface WinnerModalProps {
  isOpen: boolean;
  winner: Student | null;
  character: BibleCharacter;
  onClose: () => void;
}

export const WinnerModal: React.FC<WinnerModalProps> = ({
  isOpen,
  winner,
  character,
  onClose
}) => {
  if (!winner) return null;

  const isBoy = winner.gender === 'boy';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4" id="winner-modal">
          {/* Backdrop blur effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/75 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.8, y: 50, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, y: 50, opacity: 0 }}
            transition={{ type: 'spring', damping: 15 }}
            className={`relative bg-gradient-to-b from-white to-slate-50 border-4 ${character.borderColors} w-full max-w-lg rounded-4xl p-6 md:p-8 text-center shadow-2xl z-10 flex flex-col items-center gap-5`}
          >
            {/* Top Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-700 p-2 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing Crown Icon */}
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 10, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              className="bg-amber-100 border-2 border-amber-300 p-3.5 rounded-full text-amber-600 shadow-md flex items-center justify-center"
            >
              <Award className="w-8 h-8" />
            </motion.div>

            {/* Congratulations Text */}
            <div className="space-y-1">
              <span className="text-xs font-black tracking-widest text-indigo-600 uppercase bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                축하합니다! 오늘의 발표 주인공 🎉
              </span>
              <h3 className="text-xl md:text-2xl font-sans font-black text-slate-800">
                멋지게 발표할 어린이를 소개해요!
              </h3>
            </div>

            {/* Massive Winner Name Plate */}
            <motion.div
              animate={{ 
                scale: [0.95, 1.05, 0.95],
                boxShadow: ['0 0 10px rgba(99,102,241,0.2)', '0 0 25px rgba(99,102,241,0.4)', '0 0 10px rgba(99,102,241,0.2)']
              }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className={`w-full py-5 px-6 rounded-3xl border-3 flex flex-col items-center justify-center ${
                isBoy
                  ? 'bg-sky-50 border-sky-300 text-sky-900 shadow-sky-100'
                  : 'bg-rose-50 border-rose-300 text-rose-900 shadow-rose-100'
              }`}
            >
              <span className="text-3xs md:text-2xs font-mono font-bold tracking-widest uppercase opacity-80 mb-1">
                {isBoy ? '👦 소중한 하나님의 아들' : '👧 사랑스러운 하나님의 딸'}
              </span>
              <h1 className="text-5xl md:text-6xl font-sans font-extrabold tracking-tight filter drop-shadow-sm flex items-center gap-2">
                <span>{isBoy ? '⭐' : '💖'}</span>
                <span className="underline decoration-wavy decoration-indigo-400 decoration-3 underline-offset-8 px-1">
                  {winner.name}
                </span>
                <span>{isBoy ? '⭐' : '💖'}</span>
              </h1>
            </motion.div>

            {/* Mascot cheering */}
            <div className="flex items-start gap-4 bg-slate-100/80 p-4 rounded-2xl w-full border border-slate-200">
              <motion.span
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
                className="text-4xl filter drop-shadow-md select-none"
              >
                {character.emoji}
              </motion.span>
              <div className="flex-1 text-left">
                <div className="text-2xs font-bold text-slate-500">
                  {character.title} <span className="text-slate-800">{character.name}</span>의 응원 메시지:
                </div>
                <p className="text-xs md:text-sm font-sans font-bold text-indigo-700 mt-1 leading-snug">
                  "{character.winBubble.replace('[Name]', winner.name)}"
                </p>
              </div>
            </div>

            {/* Replay Sound & Confirm Button */}
            <div className="flex gap-2 w-full mt-2">
              <button
                onClick={() => playFanfare()}
                className="flex items-center justify-center gap-1.5 px-4 py-3 bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-200 text-indigo-700 rounded-2xl text-sm font-black transition cursor-pointer"
                title="효과음 다시 재생"
              >
                <Volume2 className="w-5 h-5" /> 다시 듣기
              </button>
              
              <button
                onClick={onClose}
                className={`flex-1 font-sans font-black text-sm md:text-base text-white py-3 px-6 rounded-2xl shadow-md transition transform active:scale-95 cursor-pointer bg-gradient-to-r ${character.bgColor}`}
              >
                친구와 함께 출발! 🚀
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
