import { useEffect, useRef } from 'react';

const COLORS = ['#FACC15', '#EC4899', '#A855F7', '#FEF08A', '#C084FC'];
const CONNECT_DIST = 130;
const CURSOR_DIST = 120;
const REPEL_FORCE = 3.5;
const COUNT_DESKTOP = 90;
const COUNT_MOBILE = 0; // static fallback on mobile

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
}

function isMobile(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mobile = typeof window !== 'undefined' ? isMobile() : false;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // On mobile: just paint a static radial glow and bail
    if (mobile) {
      const resize = () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const grad = ctx.createRadialGradient(
          canvas.width / 2, canvas.height / 2, 0,
          canvas.width / 2, canvas.height / 2, Math.min(canvas.width, canvas.height) * 0.55,
        );
        grad.addColorStop(0, 'rgba(168,85,247,0.18)');
        grad.addColorStop(0.5, 'rgba(236,72,153,0.1)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      };
      resize();
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    let W = 0, H = 0;
    let particles: Particle[] = [];
    let mouseX = -9999, mouseY = -9999;
    let raf = 0;

    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
      init();
    };

    const init = () => {
      particles = Array.from({ length: COUNT_DESKTOP }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 0.8,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: Math.random() * 0.5 + 0.5,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Radial ambient glow
      const grad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.min(W, H) * 0.6);
      grad.addColorStop(0, 'rgba(168,85,247,0.13)');
      grad.addColorStop(0.5, 'rgba(236,72,153,0.07)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Move & bounce
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        // Cursor repulsion
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CURSOR_DIST && dist > 0) {
          const force = ((CURSOR_DIST - dist) / CURSOR_DIST) * REPEL_FORCE;
          p.x += (dx / dist) * force;
          p.y += (dy / dist) * force;
        }
      }

      // Particle → particle connections
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < CONNECT_DIST) {
            const opacity = (1 - d / CONNECT_DIST) * 0.45;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(168,85,247,${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // Cursor → nearest particle connections (yellow glow lines)
      if (mouseX > 0) {
        const sorted = [...particles]
          .map((p) => {
            const dx = p.x - mouseX;
            const dy = p.y - mouseY;
            return { p, d: Math.sqrt(dx * dx + dy * dy) };
          })
          .filter((e) => e.d < CURSOR_DIST * 1.3)
          .sort((a, b) => a.d - b.d)
          .slice(0, 8);

        for (const { p, d } of sorted) {
          const opacity = (1 - d / (CURSOR_DIST * 1.3)) * 0.9;
          const lineGrad = ctx.createLinearGradient(mouseX, mouseY, p.x, p.y);
          lineGrad.addColorStop(0, `rgba(250,204,21,${opacity})`);
          lineGrad.addColorStop(1, `rgba(236,72,153,${opacity * 0.4})`);
          ctx.beginPath();
          ctx.moveTo(mouseX, mouseY);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = lineGrad;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }

      // Draw particles with glow
      for (const p of particles) {
        // outer glow
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        glow.addColorStop(0, p.color + 'aa');
        glow.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      raf = requestAnimationFrame(draw);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [mobile]);

  if (mobile) {
    return (
      <div className="relative mx-auto aspect-square w-full max-w-[460px]">
        <canvas ref={canvasRef} className="h-full w-full rounded-3xl" />
      </div>
    );
  }

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      {/* Bottom glow for depth */}
      <div
        className="pointer-events-none absolute -bottom-12 left-1/2 h-32 w-3/4 -translate-x-1/2 rounded-full"
        style={{
          background: 'radial-gradient(ellipse, rgba(168,85,247,0.4), transparent 70%)',
          filter: 'blur(28px)',
        }}
      />
      <canvas
        ref={canvasRef}
        className="relative h-full w-full rounded-3xl"
        style={{ cursor: 'none' }}
      />
    </div>
  );
}
