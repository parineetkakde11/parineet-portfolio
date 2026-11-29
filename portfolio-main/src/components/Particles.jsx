import { useEffect, useRef } from 'react';

const PETAL_COLORS = ['#f6b8d1', '#f19cbf', '#fcd3e3', '#e98ab4'];

/** Pixel cherry petals drifting down and fireflies blinking near the ground. */
export default function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = performance.now();

    const rand = (a, b) => a + Math.random() * (b - a);
    const newPetal = (anywhere) => ({
      x: rand(-0.1, 1.1) * width,
      y: anywhere ? rand(0, height) : rand(-40, -10),
      size: Math.round(rand(3, 6)),
      vy: rand(18, 42),
      vx: rand(-14, 10),
      sway: rand(0.6, 1.6),
      phase: rand(0, Math.PI * 2),
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    });
    const newFly = () => ({
      x: rand(0, width),
      y: rand(height * 0.45, height * 0.95),
      vx: rand(-8, 8),
      vy: rand(-6, 6),
      phase: rand(0, Math.PI * 2),
      speed: rand(1, 2.4),
    });

    let petals = [];
    let flies = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(60, width / 22));
      petals = Array.from({ length: count }, () => newPetal(true));
      flies = Array.from({ length: Math.round(count / 3) }, newFly);
    };
    resize();

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);

      for (const p of petals) {
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(t * p.sway + p.phase) * 22) * dt;
        if (p.y > height + 10) Object.assign(p, newPetal(false));
        // Flutter: the petal flattens as it "turns".
        const turn = Math.abs(Math.sin(t * p.sway * 2 + p.phase));
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, Math.max(1, Math.round(p.size * turn)));
      }

      for (const f of flies) {
        f.x += (f.vx + Math.sin(t * 0.7 + f.phase) * 10) * dt;
        f.y += (f.vy + Math.cos(t * 0.5 + f.phase) * 8) * dt;
        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;
        if (f.y < height * 0.35 || f.y > height) f.vy *= -1;
        const glow = (Math.sin(t * f.speed + f.phase) + 1) / 2;
        ctx.globalAlpha = glow * 0.35;
        ctx.fillStyle = '#ffd86b';
        ctx.fillRect(Math.round(f.x) - 3, Math.round(f.y) - 3, 8, 8);
        ctx.globalAlpha = glow;
        ctx.fillStyle = '#fff3b0';
        ctx.fillRect(Math.round(f.x), Math.round(f.y), 2, 2);
      }
      ctx.globalAlpha = 1;
    };
    frame = requestAnimationFrame(tick);

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />;
}
