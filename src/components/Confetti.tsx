import React, { useEffect, useRef } from 'react';

interface ConfettiProps {
  active: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  shape: 'circle' | 'square' | 'triangle' | 'heart';
  rotation: number;
  rotationSpeed: number;
  opacity: number;
}

export const Confetti: React.FC<ConfettiProps> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  const colors = [
    '#FF6B6B', '#4DABF7', '#FFD43B', '#51CF66', '#FCC419', 
    '#FF8787', '#74C0FC', '#63E6BE', '#DA77F2', '#B197FC'
  ];

  const createParticle = (width: number, height: number, isInitial: boolean): Particle => {
    const x = isInitial ? width / 2 : Math.random() * width;
    const y = isInitial ? height * 0.8 : -10;
    
    // Shoot upwards from the bottom-center on trigger, otherwise drop from top
    const angle = isInitial ? Math.random() * Math.PI - Math.PI : Math.random() * Math.PI;
    const speed = isInitial ? Math.random() * 15 + 10 : Math.random() * 3 + 1;

    const shapes: ('circle' | 'square' | 'triangle' | 'heart')[] = ['circle', 'square', 'triangle', 'heart'];

    return {
      x,
      y,
      vx: isInitial ? Math.cos(angle) * speed : Math.random() * 4 - 2,
      vy: isInitial ? Math.sin(angle) * speed : speed,
      size: Math.random() * 8 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 6 - 3,
      opacity: 1,
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (active) {
      // Spawn burst of particles
      const newParticles: Particle[] = [];
      const burstCount = 150;
      for (let i = 0; i < burstCount; i++) {
        newParticles.push(createParticle(canvas.width, canvas.height, true));
      }
      particlesRef.current = newParticles;
    } else {
      particlesRef.current = [];
    }

    const drawHeart = (c: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      c.beginPath();
      c.moveTo(x, y + size / 4);
      c.quadraticCurveTo(x, y, x + size / 2, y);
      c.quadraticCurveTo(x + size, y, x + size, y + size / 3);
      c.quadraticCurveTo(x + size, y + (size * 2) / 3, x + size / 2, y + size);
      c.quadraticCurveTo(x, y + (size * 2) / 3, x, y + size / 3);
      c.quadraticCurveTo(x, y, x, y + size / 4);
      c.closePath();
      c.fill();
    };

    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // Apply physics
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2; // Gravity
        p.vx *= 0.98; // Friction
        p.rotation += p.rotationSpeed;

        if (p.vy > 0) {
          // Fade out as they fall down
          p.opacity -= 0.008;
        }

        // Draw particle
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'square') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else if (p.shape === 'triangle') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size / 2);
          ctx.lineTo(p.size / 2, p.size / 2);
          ctx.lineTo(-p.size / 2, p.size / 2);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'heart') {
          drawHeart(ctx, -p.size / 2, -p.size / 2, p.size);
        }

        ctx.restore();

        // Remove dead particles
        if (p.y > canvas.height || p.opacity <= 0) {
          particles.splice(i, 1);
        }
      }

      // If active, occasionally trickle in a few extra falling particles
      if (active && particles.length < 50) {
        for (let k = 0; k < 3; k++) {
          particles.push(createParticle(canvas.width, canvas.height, false));
        }
      }

      if (particles.length > 0) {
        animationFrameRef.current = requestAnimationFrame(update);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    if (active) {
      animationFrameRef.current = requestAnimationFrame(update);
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      id="confetti-canvas"
      className="absolute inset-0 w-full h-full pointer-events-none z-50"
    />
  );
};
