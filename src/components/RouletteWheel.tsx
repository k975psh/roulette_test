import React, { useEffect, useRef, useState } from 'react';
import { Student } from '../types';
import { playTick, playSpinStart } from '../utils/audio';
import { HelpCircle, RefreshCw } from 'lucide-react';

interface RouletteWheelProps {
  students: Student[];
  isSpinning: boolean;
  setIsSpinning: (spinning: boolean) => void;
  onSpinEnd: (winner: Student) => void;
  mascotGender: 'boy' | 'girl';
}

export const RouletteWheel: React.FC<RouletteWheelProps> = ({
  students,
  isSpinning,
  setIsSpinning,
  onSpinEnd,
  mascotGender
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Filter students who are active, not completed, and match the selected mascot's gender!
  const activeStudents = students.filter(
    (s) => s.active && !s.isCompleted && s.gender === mascotGender
  );

  // Wheel students (ALL students of the selected gender, so the wheel never feels empty!)
  const wheelStudents = students.filter((s) => s.gender === mascotGender);

  // Wheel state
  const rotationRef = useRef<number>(0);
  const lastTickIndexRef = useRef<number>(-1);
  const needleWobbleRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);

  // Animation refs for deterministic eased spin
  const isSpinningRef = useRef<boolean>(false);
  const spinStartTimeRef = useRef<number>(0);
  const spinDurationRef = useRef<number>(4500); // 4.5 seconds for dramatic tension
  const startRotationRef = useRef<number>(0);
  const targetRotationRef = useRef<number>(0);
  const targetStudentRef = useRef<Student | null>(null);

  // Width & height trackers
  const [dimensions, setDimensions] = useState({ width: 340, height: 340 });

  // Kids love bright, clear, yummy colors!
  const sliceColors = [
    '#FF6B6B', // Coral
    '#4DABF7', // Sky Blue
    '#FFD43B', // Pastel Yellow
    '#51CF66', // Lime Green
    '#DA77F2', // Lavender
    '#FF922B', // Orange
    '#339AF0', // Ocean Blue
    '#A9E34B', // Light Green
    '#F783AC', // Pastel Pink
    '#94D82D', // Pear Green
    '#FCC419', // Amber
    '#74C0FC'  // Light Blue
  ];

  // Adjust canvas dimensions responsively
  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width } = entry.contentRect;
        // Keep it square and responsive
        const size = Math.min(width, 380);
        setDimensions({ width: size, height: size });
      }
    });

    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  // Main draw loop & animation simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const { width, height } = dimensions;

    // Scale canvas for sharp retina rendering
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const radius = Math.min(width, height) / 2 - 15;
    const centerX = width / 2;
    const centerY = height / 2;

    const getStudentIndexAtRotation = (rot: number): number => {
      const count = wheelStudents.length;
      if (count === 0) return -1;
      const sliceAngle = (2 * Math.PI) / count;
      
      let targetAngle = (1.5 * Math.PI - rot) % (2 * Math.PI);
      if (targetAngle < 0) targetAngle += 2 * Math.PI;

      return Math.floor(targetAngle / sliceAngle) % count;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const count = wheelStudents.length;
      if (count === 0) {
        // Draw empty helper circle
        ctx.save();
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.fillStyle = '#F8FAFC';
        ctx.fill();

        ctx.fillStyle = '#64748B';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('등록된 친구가 없습니다.', centerX, centerY - 10);
        ctx.fillText('먼저 친구들을 추가해 주세요!', centerX, centerY + 12);
        ctx.restore();
        return;
      }

      const sliceAngle = (2 * Math.PI) / count;

      // Draw wheel background outer shadow
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius + 5, 0, Math.PI * 2);
      ctx.fillStyle = '#1E293B';
      ctx.shadowColor = 'rgba(15, 23, 42, 0.15)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 4;
      ctx.fill();
      ctx.restore();

      // Draw slices
      wheelStudents.forEach((student, i) => {
        const startAngle = i * sliceAngle + rotationRef.current;
        const endAngle = (i + 1) * sliceAngle + rotationRef.current;
        
        ctx.save();
        
        // Draw slice path
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();

        // Beautiful visual styling: gray out / dim completed or inactive students
        let fillStyle = sliceColors[i % sliceColors.length];
        let opacity = 1.0;
        
        if (!student.active) {
          // Absent/inactive (darker gray / muted)
          fillStyle = '#94A3B8';
          opacity = 0.45;
        } else if (student.isCompleted) {
          // Already completed presenting
          opacity = 0.55;
        }

        ctx.fillStyle = fillStyle;
        ctx.globalAlpha = opacity;
        ctx.fill();

        // Draw nice soft white borders
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.5;
        ctx.globalAlpha = 1.0;
        ctx.stroke();

        // Draw text
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + sliceAngle / 2);
        
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;

        // Adaptive text sizing based on count
        const fontSize = count > 12 ? '11px' : count > 8 ? '13px' : '15px';
        ctx.font = `black ${fontSize} sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';

        // Custom friendly status icons for kids
        let statusIcon = '';
        if (!student.active) {
          statusIcon = ' 💤(결석)';
        } else if (student.isCompleted) {
          statusIcon = ' ✅(완료)';
        } else {
          statusIcon = student.gender === 'boy' ? ' ⭐' : ' 💖';
        }

        const textToDraw = student.name + statusIcon;
        ctx.fillText(textToDraw, radius - 15, 0);

        ctx.restore();
      });

      // Draw outer gold ring rim for classiness!
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = '#FBBF24'; // Gold border
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();

      // Draw Needle Pointer (at top)
      ctx.save();
      ctx.translate(centerX, centerY - radius + 10);
      // Needle wobble rotation
      ctx.rotate(needleWobbleRef.current);

      ctx.beginPath();
      ctx.moveTo(-12, -22);
      ctx.lineTo(12, -22);
      ctx.lineTo(0, 16);
      ctx.closePath();
      
      // Needle gradients (rich cherry red)
      const needleGrad = ctx.createLinearGradient(-10, -20, 10, 10);
      needleGrad.addColorStop(0, '#EF4444');
      needleGrad.addColorStop(1, '#B91C1C');
      ctx.fillStyle = needleGrad;
      ctx.shadowColor = 'rgba(0,0,0,0.25)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 2;
      ctx.fill();

      // Small needle pin
      ctx.beginPath();
      ctx.arc(0, -14, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#FCD34D';
      ctx.fill();
      ctx.restore();

      // Draw pretty glowing inner center circle button
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, 32, 0, Math.PI * 2);
      ctx.fillStyle = '#F8FAFC';
      ctx.shadowColor = 'rgba(0,0,0,0.15)';
      ctx.shadowBlur = 6;
      ctx.fill();

      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Draw decorative small golden center star
      ctx.fillStyle = '#F59E0B';
      ctx.font = 'bold 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🎯', centerX, centerY);
      ctx.restore();
    };

    // Physics & Interpolation Simulation ticking in requestAnimationFrame
    const updatePhysics = (timestamp: number) => {
      if (isSpinningRef.current) {
        const elapsed = timestamp - spinStartTimeRef.current;
        const duration = spinDurationRef.current;
        
        if (elapsed < duration) {
          const progress = elapsed / duration;
          // Quartic ease-out for extremely satisfying, heavy-wheel spin deceleration
          const easedProgress = 1 - Math.pow(1 - progress, 4);
          
          const nextRotation = startRotationRef.current + easedProgress * (targetRotationRef.current - startRotationRef.current);
          const velocity = nextRotation - rotationRef.current;
          rotationRef.current = nextRotation;

          // Needle wobble math based on speed of rotation
          const currentSliceIdx = getStudentIndexAtRotation(rotationRef.current);
          if (currentSliceIdx !== lastTickIndexRef.current) {
            lastTickIndexRef.current = currentSliceIdx;
            
            // Speed of rotation determines pitch/tick sound
            const freq = Math.min(1000, 400 + velocity * 1500);
            playTick(freq);
            
            // Needle wobble kick
            needleWobbleRef.current = -0.35 * Math.min(1.5, velocity * 12);
          }
          
          needleWobbleRef.current *= 0.82;
        } else {
          // Finished spinning perfectly on the target!
          rotationRef.current = targetRotationRef.current;
          isSpinningRef.current = false;
          setIsSpinning(false);
          needleWobbleRef.current = 0;
          
          if (targetStudentRef.current) {
            onSpinEnd(targetStudentRef.current);
          }
        }
      } else {
        // Return needle to 0 slowly
        needleWobbleRef.current *= 0.8;
      }

      draw();
      animationFrameRef.current = requestAnimationFrame(updatePhysics);
    };

    draw(); // Initial drawing

    animationFrameRef.current = requestAnimationFrame(updatePhysics);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [dimensions, wheelStudents, isSpinning, mascotGender]);

  const handleSpinClick = () => {
    if (isSpinning || activeStudents.length === 0) return;

    // 1. Pick a random eligible student (active & !isCompleted of this gender)
    const eligibleStudents = students.filter(
      (s) => s.active && !s.isCompleted && s.gender === mascotGender
    );
    if (eligibleStudents.length === 0) return;

    const randomWinner = eligibleStudents[Math.floor(Math.random() * eligibleStudents.length)];
    targetStudentRef.current = randomWinner;

    // 2. Find target index in wheelStudents list
    const targetIndex = wheelStudents.findIndex((s) => s.id === randomWinner.id);
    if (targetIndex === -1) return;

    // 3. Calculate target ending rotation to center the winning slice under the pointer (at top, 1.5 * PI)
    const count = wheelStudents.length;
    const sliceAngle = (2 * Math.PI) / count;
    
    const fullRotations = 6 + Math.floor(Math.random() * 3); // 6 to 8 full spins for excitement
    const currentRotationNormalized = rotationRef.current % (2 * Math.PI);
    let targetRot = 1.5 * Math.PI - (targetIndex + 0.5) * sliceAngle;
    
    // Normalize target rotation to be positive
    while (targetRot < 0) targetRot += 2 * Math.PI;
    
    const baseRotation = rotationRef.current - currentRotationNormalized;
    targetRotationRef.current = baseRotation + (fullRotations * 2 * Math.PI) + targetRot;
    startRotationRef.current = rotationRef.current;
    spinStartTimeRef.current = performance.now();
    isSpinningRef.current = true;
    lastTickIndexRef.current = -1;

    // Start sound and spin!
    playSpinStart();
    setIsSpinning(true);
  };

  return (
    <div className="flex flex-col items-center justify-center p-2">
      {/* Dynamic Sizing Container */}
      <div 
        ref={containerRef} 
        className="relative w-full flex justify-center items-center select-none aspect-square max-w-[380px]"
      >
        <canvas 
          ref={canvasRef} 
          className="max-w-full h-auto cursor-pointer"
          onClick={handleSpinClick}
        />

        {/* Outer Circular Touch Overlay to SPIN */}
        {activeStudents.length > 0 && !isSpinning && (
          <button
            onClick={handleSpinClick}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-22 h-22 rounded-full flex flex-col justify-center items-center text-white bg-red-500 border-4 border-yellow-300 hover:bg-red-600 shadow-[0_5px_0_#b91c1c] hover:translate-y-[calc(-50%+2px)] active:translate-y-[calc(-50%+5px)] active:shadow-none font-sans font-extrabold text-sm md:text-base transition-all duration-75 cursor-pointer z-20"
          >
            <span className="text-lg">돌리기</span>
            <span className="text-4xs font-mono font-bold text-yellow-200 uppercase tracking-widest">TAP!</span>
          </button>
        )}
      </div>

      {/* Counter text */}
      <div className="mt-4 text-center space-y-2">
        {activeStudents.length > 0 ? (
          <div className="flex flex-col items-center gap-1">
            <div className="inline-flex items-center gap-1.5 bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full text-xs font-black">
              <span>발표 대기 명단 ({mascotGender === 'boy' ? '남학생 👦' : '여학생 👧'}):</span>
              <span className="bg-indigo-600 text-white font-mono px-2 py-0.5 rounded-full text-2xs font-extrabold">
                {activeStudents.length}명
              </span>
            </div>
            <p className="text-3xs text-indigo-500 font-bold">
              * {mascotGender === 'boy' ? '남자' : '여자'} 성경 캐릭터를 골라서 {mascotGender === 'boy' ? '남학생들만' : '여학생들만'} 룰렛에 나왔어요!
            </p>
          </div>
        ) : students.filter((s) => s.active).length > 0 ? (
          <div className="flex flex-col items-center gap-1">
            <div className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full text-xs font-black">
              <span>👏 선택된 성별({mascotGender === 'boy' ? '남학생 👦' : '여학생 👧'}) 친구들이 모두 발표를 끝마쳤어요!</span>
            </div>
            <p className="text-3xs text-slate-500 font-bold">
              * {mascotGender === 'boy' ? '여학생' : '남학생'} 친구들을 뽑으려면 {mascotGender === 'boy' ? '여자' : '남자'} 성경 캐릭터를 터치해 선택해주세요!
            </p>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1 text-rose-600 bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-full text-xs font-black animate-bounce">
            <HelpCircle className="w-4 h-4" />
            <span>친구들을 등록하고 참석 상태로 변경해주세요!</span>
          </div>
        )}
      </div>
    </div>
  );
};
