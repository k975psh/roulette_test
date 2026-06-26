/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, PresentHistory } from './types';
import { BIBLE_CHARACTERS } from './data/characters';
import { playFanfare } from './utils/audio';
import { Confetti } from './components/Confetti';
import { CharacterMascot } from './components/CharacterMascot';
import { StudentManager } from './components/StudentManager';
import { RouletteWheel } from './components/RouletteWheel';
import { WinnerModal } from './components/WinnerModal';
import { 
  Sparkles, 
  BookOpen, 
  History, 
  RotateCcw, 
  Trash2, 
  Gift,
  Volume2,
  VolumeX,
  Smile
} from 'lucide-react';

const LOCAL_STORAGE_KEY_STUDENTS = 'bible_roulette_students_v1';
const LOCAL_STORAGE_KEY_MASCOT = 'bible_roulette_mascot_v1';
const LOCAL_STORAGE_KEY_HISTORY = 'bible_roulette_history_v1';
const LOCAL_STORAGE_KEY_MUTED = 'bible_roulette_muted_v1';

const DEFAULT_STUDENTS: Student[] = [
  { id: '1', name: '양준수', gender: 'boy', active: true, isCompleted: false },
  { id: '2', name: '문민혁', gender: 'boy', active: true, isCompleted: false },
  { id: '3', name: '윤성건', gender: 'boy', active: true, isCompleted: false },
  { id: '4', name: '전성현', gender: 'boy', active: true, isCompleted: false },
  { id: '5', name: '서은결', gender: 'boy', active: true, isCompleted: false },
  { id: '6', name: '김은유', gender: 'boy', active: true, isCompleted: false },
  { id: '7', name: '김한중', gender: 'boy', active: true, isCompleted: false },
  { id: '8', name: '정한나', gender: 'girl', active: true, isCompleted: false },
  { id: '9', name: '서예지', gender: 'girl', active: true, isCompleted: false },
  { id: '10', name: '조이진', gender: 'girl', active: true, isCompleted: false },
  { id: '11', name: '김세온', gender: 'girl', active: true, isCompleted: false },
  { id: '12', name: '박주하', gender: 'girl', active: true, isCompleted: false },
  { id: '13', name: '고은별', gender: 'girl', active: true, isCompleted: false },
  { id: '14', name: '김수아', gender: 'girl', active: true, isCompleted: false },
  { id: '15', name: '김초아', gender: 'girl', active: true, isCompleted: false },
  { id: '16', name: '정예빈', gender: 'girl', active: true, isCompleted: false },
];

export default function App() {
  // State initialization with localStorage fallback
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_STUDENTS);
    return saved ? JSON.parse(saved) : DEFAULT_STUDENTS;
  });

  const [selectedMascotId, setSelectedMascotId] = useState<string>(() => {
    return localStorage.getItem(LOCAL_STORAGE_KEY_MASCOT) || BIBLE_CHARACTERS[0].id;
  });

  const [history, setHistory] = useState<PresentHistory[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_HISTORY);
    return saved ? JSON.parse(saved) : [];
  });

  const [isMuted, setIsMuted] = useState<boolean>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_MUTED);
    return saved === 'true';
  });

  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [winner, setWinner] = useState<Student | null>(null);
  const [showWinnerModal, setShowWinnerModal] = useState<boolean>(false);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_STUDENTS, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_MASCOT, selectedMascotId);
  }, [selectedMascotId]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_HISTORY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_MUTED, String(isMuted));
  }, [isMuted]);

  // Find active mascot info
  const activeMascot = BIBLE_CHARACTERS.find((c) => c.id === selectedMascotId) || BIBLE_CHARACTERS[0];

  // Attendance Toggle
  const toggleStudentActive = useCallback((id: string) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          // If already completed, toggle completion state off and make sure they are active
          if (s.isCompleted) {
            return { ...s, isCompleted: false, active: true };
          }
          // Otherwise toggle active attendance
          return { ...s, active: !s.active };
        }
        return s;
      })
    );
  }, []);

  // Add new student
  const addStudent = useCallback((name: string, gender: 'boy' | 'girl') => {
    const newStudent: Student = {
      id: Date.now().toString(),
      name,
      gender,
      active: true,
      isCompleted: false,
    };
    setStudents((prev) => [...prev, newStudent]);
  }, []);

  // Delete student
  const deleteStudent = useCallback((id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }, []);

  // Reset presented history
  const resetCompleted = useCallback(() => {
    setShowResetConfirm(true);
  }, []);

  const confirmResetCompleted = useCallback(() => {
    setStudents((prev) => prev.map((s) => ({ ...s, isCompleted: false })));
    setHistory([]);
    setWinner(null);
    setShowConfetti(false);
    setShowResetConfirm(false);
  }, []);

  // Toggle all active state (attendance)
  const toggleAllActive = useCallback((active: boolean) => {
    setStudents((prev) => prev.map((s) => ({ ...s, active })));
  }, []);

  // Clear single history row
  const removeHistoryItem = useCallback((id: string) => {
    setHistory((prev) => prev.filter((h) => h.id !== id));
  }, []);

  // Roulette completed spinning callback
  const handleSpinEnd = (selectedWinner: Student) => {
    // 2. Play fanfare sound if not muted
    if (!isMuted) {
      playFanfare();
    }

    // 3. Save to history
    const log: PresentHistory = {
      id: Date.now().toString(),
      studentName: selectedWinner.name,
      gender: selectedWinner.gender,
      characterId: activeMascot.id,
      timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
    setHistory((prev) => [log, ...prev]);

    // 4. Trigger celebration modals
    setWinner(selectedWinner);
    setShowWinnerModal(true);
    setShowConfetti(true);

    // Turn off confetti after 8 seconds
    setTimeout(() => {
      setShowConfetti(false);
    }, 8000);
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-slate-800 flex flex-col relative overflow-x-hidden select-none">
      {/* Decorative colorful background circles */}
      <div className="absolute top-[-100px] left-[-100px] w-80 h-80 rounded-full bg-indigo-100/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 rounded-full bg-rose-100/20 blur-3xl pointer-events-none" />

      {/* Confetti canvas overlay */}
      <Confetti active={showConfetti} />

      {/* Top Playful Ribbon Header */}
      <header className="max-w-7xl mx-auto px-4 pt-6 pb-2 relative z-10 w-full">
        <div className="bg-white rounded-3xl p-4 md:p-5 shadow-sm border-b-4 border-yellow-200 flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-3xl select-none">🕊️</div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-blue-600 tracking-tight flex items-center gap-1.5">
                성경 캐릭터 발표 룰렛
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  ✨
                </motion.span>
              </h1>
              <p className="text-xs md:text-sm text-blue-400 font-bold">누가 오늘 멋지게 발표해 볼까요? (초등 1~3학년 맞춤형 🍭)</p>
            </div>
          </div>
          
          {/* Badges & controls */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <div className="bg-pink-100 px-3.5 py-1.5 rounded-2xl flex items-center gap-1.5 text-pink-600 font-extrabold text-sm shadow-2xs">
              <span>👧 여자 {students.filter(s => s.gender === 'girl').length}명</span>
            </div>
            <div className="bg-blue-100 px-3.5 py-1.5 rounded-2xl flex items-center gap-1.5 text-blue-600 font-extrabold text-sm shadow-2xs">
              <span>👦 남자 {students.filter(s => s.gender === 'boy').length}명</span>
            </div>

            <div className="h-5 w-[1px] bg-slate-200 hidden sm:block mx-1" />

            {/* Audio Toggle button */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`flex items-center gap-1 text-xs font-black px-3 py-2 rounded-2xl border transition cursor-pointer ${
                isMuted
                  ? 'bg-slate-100 border-slate-300 text-slate-500'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-600 hover:bg-indigo-100'
              }`}
              title={isMuted ? '음소거 해제' : '소리 끄기'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isMuted ? '소리 꺼짐' : '소리 켜짐'}</span>
            </button>

            {/* Quick Refresh All Completed Button */}
            <button
              onClick={resetCompleted}
              className="flex items-center gap-1 text-xs font-black px-3 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 border border-yellow-300 rounded-2xl shadow-sm transition cursor-pointer"
              title="발표 완료 초기화"
            >
              <RotateCcw className="w-4 h-4" />
              <span>발표 리셋</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 relative z-10">
        
        {/* Left Side: Mascot Selector and Roulette Wheel (7 cols) */}
        <div className="md:col-span-6 lg:col-span-7 flex flex-col gap-6">
          
          {/* 1. Playful Character Selector Box */}
          <div className="bg-white border-4 border-amber-300 rounded-3xl p-5 shadow-md flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-3.5 pb-2.5 border-b-2 border-slate-100">
              <h2 className="font-sans font-black text-slate-700 text-sm md:text-base flex items-center gap-1.5">
                <Smile className="w-5 h-5 text-indigo-500" />
                함께할 성경 히어로를 선택해봐요!
              </h2>
              <span className="text-3xs font-black bg-indigo-50 border border-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">
                {BIBLE_CHARACTERS.length}명의 영웅
              </span>
            </div>

            {/* Carousel / Circle Buttons of Bible Characters */}
            <div className="flex gap-2.5 overflow-x-auto w-full pb-3.5 px-1 scrollbar-thin scrollbar-thumb-indigo-100">
              {BIBLE_CHARACTERS.map((char) => {
                const isSelected = char.id === selectedMascotId;
                return (
                  <button
                    key={char.id}
                    onClick={() => {
                      if (isSpinning) return;
                      setSelectedMascotId(char.id);
                    }}
                    disabled={isSpinning}
                    className={`flex-shrink-0 flex flex-col items-center p-2 rounded-2xl border-2 transition-all cursor-pointer min-w-16 ${
                      isSelected
                        ? `bg-gradient-to-br ${char.bgColor} border-white text-white scale-105 shadow-md`
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-800'
                    } ${isSpinning ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <span className="text-3xl filter drop-shadow-sm select-none">{char.emoji}</span>
                    <span className={`text-2xs font-extrabold mt-1 font-sans ${isSelected ? 'text-white' : 'text-slate-700'}`}>
                      {char.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Render the Active Mascot Box */}
            <div className="w-full mt-1.5">
              <CharacterMascot 
                character={activeMascot} 
                isSpinning={isSpinning} 
                winnerName={winner ? winner.name : null}
              />
            </div>
          </div>

          {/* 2. Interactive Canvas Roulette Wheel */}
          <div className="bg-white border-4 border-blue-300 rounded-3xl p-5 shadow-md flex flex-col justify-center items-center">
            <h2 className="font-sans font-black text-slate-700 text-sm md:text-base mb-4 flex items-center gap-1">
              <Sparkles className="w-5 h-5 text-amber-500 animate-spin" style={{ animationDuration: '6s' }} />
              누가 걸릴까? 요리조리 신나는 룰렛! 🍭
            </h2>
            
            <RouletteWheel
              students={students}
              isSpinning={isSpinning}
              setIsSpinning={setIsSpinning}
              onSpinEnd={handleSpinEnd}
              mascotGender={activeMascot.gender}
            />
          </div>

        </div>

        {/* Right Side: Student Attendance checklist and history logging (5 cols) */}
        <div className="md:col-span-6 lg:col-span-5 flex flex-col gap-6">
          
          {/* 1. Student Checklist Panel */}
          <StudentManager
            students={students}
            toggleStudentActive={toggleStudentActive}
            addStudent={addStudent}
            deleteStudent={deleteStudent}
            resetCompleted={resetCompleted}
            toggleAllActive={toggleAllActive}
          />

          {/* 2. Presentation History Panel */}
          <div className="bg-white border-4 border-pink-300 rounded-3xl p-5 shadow-md flex-1 flex flex-col" id="history-panel">
            <div className="flex items-center justify-between border-b-2 border-slate-100 pb-3 mb-3">
              <h2 className="font-sans font-bold text-slate-700 text-sm md:text-base flex items-center gap-1.5">
                <History className="w-5 h-5 text-indigo-500" />
                오늘의 발표 순서 로그 ({history.length}회)
              </h2>
              {history.length > 0 && (
                <button
                  onClick={() => setHistory([])}
                  className="text-3xs font-bold text-rose-500 hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> 전체 삭제
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-10 px-4 text-center border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/50">
                <Gift className="w-10 h-10 text-slate-300 mb-2 animate-bounce" />
                <p className="text-xs font-bold text-slate-400">아직 발표 친구가 정해지지 않았어요!</p>
                <p className="text-3xs text-slate-400 mt-1">룰렛을 돌려서 첫 번째 주인공을 뽑아보세요!</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto max-h-72 space-y-2 pr-1">
                {history.map((log) => {
                  const isBoy = log.gender === 'boy';
                  const logMascot = BIBLE_CHARACTERS.find((c) => c.id === log.characterId) || BIBLE_CHARACTERS[0];
                  return (
                    <motion.div
                      key={log.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center justify-between p-3 rounded-2xl border-2 border-slate-100 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-200 transition"
                    >
                      <div className="flex items-center gap-2.5">
                        {/* Kid Gender Icon */}
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm shadow-sm ${
                          isBoy ? 'bg-sky-100 text-sky-600' : 'bg-rose-100 text-rose-600'
                        }`}>
                          {isBoy ? '👦' : '👧'}
                        </div>
                        
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-sans font-black text-sm text-slate-800">
                              {log.studentName}
                            </span>
                            <span className="text-3xs font-mono text-slate-400">
                              ({log.timestamp})
                            </span>
                          </div>
                          
                          {/* Selected Mascot badge */}
                          <div className="flex items-center gap-1 text-3xs font-bold text-slate-500 mt-0.5">
                            <span>Mascot:</span>
                            <span className="text-slate-700 bg-slate-200 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                              <span>{logMascot.emoji}</span>
                              <span>{logMascot.name}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Remove single log row */}
                      <button
                        onClick={() => removeHistoryItem(log.id)}
                        className="text-slate-300 hover:text-rose-500 p-1.5 hover:bg-rose-50 rounded-lg transition"
                        title="기록 지우기"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </main>

      {/* Full screen Winner modal */}
      <WinnerModal
        isOpen={showWinnerModal}
        winner={winner}
        character={activeMascot}
        onClose={() => {
          if (winner) {
            setStudents((prev) =>
              prev.map((s) => (s.id === winner.id ? { ...s, isCompleted: true } : s))
            );
          }
          setShowWinnerModal(false);
          setWinner(null);
        }}
      />

      {/* Custom Reset Confirmation Modal */}
      <AnimatePresence>
        {showResetConfirm && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4" id="reset-confirm-modal">
            {/* Backdrop blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResetConfirm(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white border-4 border-amber-300 w-full max-w-sm rounded-3xl p-6 text-center shadow-xl z-10 flex flex-col items-center gap-4"
            >
              <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-2xl select-none animate-bounce">
                ⚠️
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-800">발표 기록을 초기화할까요?</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  모든 친구들의 발표 완료 기록과 오늘의 순서 로그가 지워지고 처음부터 다시 시작합니다.
                </p>
              </div>

              <div className="flex gap-2 w-full mt-2">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition cursor-pointer"
                >
                  돌아가기
                </button>
                <button
                  onClick={confirmResetCompleted}
                  className="flex-1 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-black shadow-sm transition cursor-pointer"
                >
                  지우기
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer copyright with biblical themes */}
      <footer className="bg-slate-800 text-slate-400 py-6 border-t border-slate-700 mt-12 relative z-10 text-center">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <p className="text-xs font-black text-slate-300">성경 캐릭터와 함께하는 발표 룰렛 🌟</p>
          <p className="text-3xs text-slate-500">
            "너희 중에 지혜가 부족하거든 모든 사람에게 후히 주시고 꾸짖지 아니하시는 하나님께 구하라 그리하면 주시리라" — 야고보서 1:5
          </p>
          <p className="text-3xs text-slate-600 font-mono mt-2">
            Designed for elementary grades 1-3. Fully responsive on web & smartphones.
          </p>
        </div>
      </footer>
    </div>
  );
}
