import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

export interface CelebrationOverlayHandle {
  burstConfetti: (originXRatio?: number, originYRatio?: number) => void;
  launchFireworks: () => void;
  petalShower: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  alpha: number;
  life: number;
  maxLife: number;
  gravity: number;
  drag: number;
  shape: 'ribbon' | 'circle' | 'petal' | 'spark' | 'star';
}

const VIBRANT_COLORS = [
  '#F43F5E', // Coral Rose
  '#F59E0B', // Sunflower Marigold
  '#1D4ED8', // FIT Royal Cobalt
  '#10B981', // Fresh Mint
  '#0EA5E9', // Electric Sky
  '#EC4899', // Berry Pink
  '#FBBF24', // Golden Yellow
];

const PETAL_COLORS = ['#FBBF24', '#FB7185', '#F43F5E', '#FDE047', '#FDA4AF', '#38BDF8'];

export const CelebrationOverlay = forwardRef<CelebrationOverlayHandle>(
  function CelebrationOverlay(_, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const rafRef = useRef<number | null>(null);
    const [burstCount, setBurstCount] = useState(0);

    const isReducedMotion = () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const startLoop = () => {
      if (rafRef.current !== null) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const step = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = window.innerWidth;
        const height = window.innerHeight;

        if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
          canvas.width = Math.floor(width * dpr);
          canvas.height = Math.floor(height * dpr);
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const alive: Particle[] = [];
        const particles = particlesRef.current;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.life += 1;
          if (p.life >= p.maxLife || p.y > height + 60) continue;

          p.vx *= p.drag;
          p.vy = p.vy * p.drag + p.gravity;
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.rotationSpeed;
          p.tilt += p.tiltSpeed;

          const progress = p.life / p.maxLife;
          p.alpha = progress > 0.72 ? Math.max(0, 1 - (progress - 0.72) / 0.28) : 1;

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === 'ribbon') {
            const scaleY = Math.cos(p.tilt);
            ctx.scale(1, Math.max(0.25, Math.abs(scaleY)));
            ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
          } else if (p.shape === 'petal') {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.7, p.size * 0.36, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === 'spark') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(-p.vx * 2.2, -p.vy * 2.2);
            ctx.stroke();
          } else if (p.shape === 'star') {
            ctx.beginPath();
            for (let s = 0; s < 5; s++) {
              const angle = (s * 4 * Math.PI) / 5 - Math.PI / 2;
              const r = p.size * 0.6;
              const px = Math.cos(angle) * r;
              const py = Math.sin(angle) * r;
              if (s === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.4, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
          alive.push(p);
        }

        particlesRef.current = alive;
        if (alive.length > 0) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          ctx.clearRect(0, 0, width, height);
          rafRef.current = null;
        }
      };

      rafRef.current = window.requestAnimationFrame(step);
    };

    const spawnBurst = (originXRatio = 0.5, originYRatio = 0.55, count = 90) => {
      setBurstCount((c) => c + 1);
      if (isReducedMotion()) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const ox = width * originXRatio;
      const oy = height * originYRatio;

      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.95;
        const speed = 5.5 + Math.random() * 11;
        const shapes: Particle['shape'][] = ['ribbon', 'ribbon', 'petal', 'circle', 'star'];
        particlesRef.current.push({
          x: ox + (Math.random() - 0.5) * 32,
          y: oy + (Math.random() - 0.5) * 18,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          size: 7 + Math.random() * 7,
          color: VIBRANT_COLORS[Math.floor(Math.random() * VIBRANT_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.22,
          tilt: Math.random() * Math.PI,
          tiltSpeed: 0.08 + Math.random() * 0.14,
          alpha: 1,
          life: 0,
          maxLife: 110 + Math.random() * 60,
          gravity: 0.22,
          drag: 0.985,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
        });
      }
      startLoop();
    };

    const spawnFireworkCluster = (cx: number, cy: number) => {
      const palette = [
        VIBRANT_COLORS[Math.floor(Math.random() * VIBRANT_COLORS.length)],
        '#FBBF24',
        '#FFFFFF',
      ];
      const count = 48;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
        const speed = 2.8 + Math.random() * 6.8;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 4 + Math.random() * 4.5,
          color: palette[i % palette.length],
          rotation: 0,
          rotationSpeed: 0.08,
          tilt: 0,
          tiltSpeed: 0.1,
          alpha: 1,
          life: 0,
          maxLife: 70 + Math.random() * 35,
          gravity: 0.09,
          drag: 0.96,
          shape: i % 4 === 0 ? 'star' : 'spark',
        });
      }
      startLoop();
    };

    useImperativeHandle(ref, () => ({
      burstConfetti(originXRatio = 0.5, originYRatio = 0.55) {
        spawnBurst(originXRatio, originYRatio, 95);
      },
      launchFireworks() {
        setBurstCount((c) => c + 1);
        if (isReducedMotion()) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const targets = [
          { x: width * 0.24, y: height * 0.28, delay: 0 },
          { x: width * 0.76, y: height * 0.26, delay: 170 },
          { x: width * 0.5, y: height * 0.22, delay: 340 },
        ];
        targets.forEach((t) => {
          window.setTimeout(() => {
            spawnFireworkCluster(t.x, t.y);
          }, t.delay);
        });
        spawnBurst(0.15, 0.88, 42);
        spawnBurst(0.85, 0.88, 42);
      },
      petalShower() {
        setBurstCount((c) => c + 1);
        if (isReducedMotion()) return;
        const width = window.innerWidth;
        for (let i = 0; i < 65; i++) {
          particlesRef.current.push({
            x: Math.random() * width,
            y: -20 - Math.random() * 140,
            vx: (Math.random() - 0.5) * 2.4,
            vy: 1.8 + Math.random() * 2.5,
            size: 9 + Math.random() * 8,
            color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.1,
            tilt: Math.random() * Math.PI,
            tiltSpeed: 0.06,
            alpha: 1,
            life: 0,
            maxLife: 190 + Math.random() * 70,
            gravity: 0.03,
            drag: 0.995,
            shape: 'petal',
          });
        }
        startLoop();
      },
    }));

    useEffect(() => {
      return () => {
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
        }
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        data-testid="celebration-canvas"
        data-burst-count={burstCount}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      />
    );
  }
);
