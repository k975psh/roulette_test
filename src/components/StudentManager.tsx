import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, FilterType } from '../types';
import { Users, UserPlus, Trash2, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

interface StudentManagerProps {
  students: Student[];
  toggleStudentActive: (id: string) => void;
  addStudent: (name: string, gender: 'boy' | 'girl') => void;
  deleteStudent: (id: string) => void;
  resetCompleted: () => void;
  toggleAllActive: (active: boolean) => void;
}

export const StudentManager: React.FC<StudentManagerProps> = ({
  students,
  toggleStudentActive,
  addStudent,
  deleteStudent,
  resetCompleted,
  toggleAllActive
}) => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [newName, setNewName] = useState('');
  const [newGender, setNewGender] = useState<'boy' | 'girl'>('boy');
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addStudent(newName.trim(), newGender);
    setNewName('');
  };

  const filteredStudents = students.filter((s) => {
    if (filter === 'boy') return s.gender === 'boy';
    if (filter === 'girl') return s.gender === 'girl';
    return true;
  });

  const activeCount = students.filter((s) => s.active).length;
  const boyCount = students.filter((s) => s.gender === 'boy').length;
  const girlCount = students.filter((s) => s.gender === 'girl').length;
  const completedCount = students.filter((s) => s.isCompleted).length;

  return (
    <div className="bg-white border-4 border-green-200 rounded-3xl p-5 shadow-md w-full" id="student-manager">
      {/* Summary Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-100 pb-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-sans font-bold text-slate-800 text-base md:text-lg">우리 반 친구들 ({students.length}명)</h2>
            <p className="text-2xs md:text-xs text-slate-500 font-mono">
              참석 {activeCount}명 | 남 {boyCount} | 여 {girlCount} | 발표 완료 {completedCount}명
            </p>
          </div>
        </div>

        {/* Quick controls */}
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => toggleAllActive(true)}
            className="flex items-center gap-1 text-2xs font-bold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1.5 rounded-xl transition"
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> 모두 참석
          </button>
          <button
            onClick={() => toggleAllActive(false)}
            className="flex items-center gap-1 text-2xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 px-2.5 py-1.5 rounded-xl transition"
          >
            <XCircle className="w-3.5 h-3.5" /> 모두 결석
          </button>
          <button
            onClick={resetCompleted}
            className="flex items-center gap-1 text-2xs font-bold text-amber-600 bg-amber-50 hover:bg-amber-100 px-2.5 py-1.5 rounded-xl transition"
            title="발표 순서 및 완료 기록을 초기화합니다."
          >
            <RotateCcw className="w-3.5 h-3.5" /> 발표 리셋
          </button>
        </div>
      </div>

      {/* Tabs / Filters */}
      <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-1.5 mb-4">
        {(['all', 'boy', 'girl'] as FilterType[]).map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`flex-1 text-xs md:text-sm font-bold py-2 px-3 rounded-xl transition-all duration-200 ${
              filter === type
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {type === 'all' && `전체 (${students.length})`}
            {type === 'boy' && `👦 남학생 (${boyCount})`}
            {type === 'girl' && `👧 여학생 (${girlCount})`}
          </button>
        ))}
      </div>

      {/* Helper text */}
      <p className="text-2xs text-indigo-500 font-medium mb-3">
        * 결석한 친구 카드는 제외(결석)되며, 이미 발표 완료된 친구 카드를 누르면 대기 명단으로 되돌릴 수 있어요!
      </p>

      {/* Students grid */}
      <div className="max-h-64 overflow-y-auto pr-1 mb-4 grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-4 gap-2 border border-dashed border-slate-200 p-2 rounded-2xl bg-slate-50/50">
        <AnimatePresence>
          {filteredStudents.map((student) => {
            const isBoy = student.gender === 'boy';
            return (
              <motion.button
                key={student.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => toggleStudentActive(student.id)}
                className={`relative flex items-center justify-between p-2 rounded-xl text-left border-2 transition-all min-h-12 cursor-pointer ${
                  !student.active
                    ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-60 line-through'
                    : student.isCompleted
                    ? 'bg-slate-200 border-dashed border-slate-300 text-slate-500'
                    : isBoy
                    ? 'bg-sky-50 border-sky-100 hover:border-sky-300 hover:bg-sky-100 text-sky-800'
                    : 'bg-rose-50 border-rose-100 hover:border-rose-300 hover:bg-rose-100 text-rose-800'
                }`}
                style={{ contentVisibility: 'auto' }}
              >
                <div className="flex flex-col truncate pr-1">
                  <span className="font-sans font-black text-xs md:text-sm truncate">
                    {student.name}
                  </span>
                  <span className="text-3xs font-mono opacity-80 leading-none">
                    {isBoy ? '⭐ 남학생' : '💖 여학생'}
                  </span>
                </div>
                
                {/* Status indicator badge */}
                <div className="flex items-center">
                  {!student.active ? (
                    <span className="text-3xs font-bold text-slate-400 bg-slate-200 px-1 py-0.5 rounded leading-none">결석</span>
                  ) : student.isCompleted ? (
                    <span className="text-3xs font-bold text-indigo-500 bg-indigo-50 border border-indigo-100 px-1 py-0.5 rounded leading-none">완료</span>
                  ) : (
                    <span className={`text-xs ${isBoy ? 'text-sky-400' : 'text-rose-400'}`}>
                      {isBoy ? '⭐' : '💖'}
                    </span>
                  )}
                </div>

                {/* Optional delete button inside editor mode */}
                {isEditorOpen && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteStudent(student.id);
                    }}
                    className="absolute -top-1.5 -right-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-full p-0.5 shadow-sm transition z-10"
                    title="학생 삭제"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Editor drawer / toggler */}
      <div className="border-t-2 border-slate-100 pt-3">
        <button
          onClick={() => setIsEditorOpen(!isEditorOpen)}
          className="w-full text-center text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 py-2 rounded-xl transition"
        >
          {isEditorOpen ? '⚙️ 학생 관리 닫기' : '➕ 학생 추가 / 목록 편집'}
        </button>

        {isEditorOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="overflow-hidden mt-3"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <h3 className="text-xs font-black text-slate-700 flex items-center gap-1">
                <UserPlus className="w-4 h-4 text-indigo-500" /> 새 친구 추가하기
              </h3>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="친구 이름 입력 (예: 홍길동)"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="flex-1 text-xs md:text-sm border-2 border-slate-200 bg-white rounded-xl px-3 py-2 outline-none focus:border-indigo-500 font-sans font-bold"
                />
                
                <div className="flex bg-slate-200 p-0.5 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setNewGender('boy')}
                    className={`text-xs font-black px-3 py-1.5 rounded-lg transition ${
                      newGender === 'boy' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    👦 남
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewGender('girl')}
                    className={`text-xs font-black px-3 py-1.5 rounded-lg transition ${
                      newGender === 'girl' ? 'bg-rose-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    👧 여
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs md:text-sm font-black py-2 rounded-xl transition shadow-md"
              >
                우리 반 친구로 등록하기
              </button>
            </form>
          </motion.div>
        )}
      </div>
    </div>
  );
};
