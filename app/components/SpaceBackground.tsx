"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient space backdrop: a slow CSS nebula plus a canvas starfield.
 * - Three depth layers with gentle twinkle and scroll parallax.
 * - An occasional faint shooting star (every ~9–18 s).
 * - Reduced motion: one static frame, no loop.
 * - Pauses when the tab is hidden; devicePixelRatio capped at 2.
 */

type Star = { x: number; y: number; r: number; a: number; tw: number; ph: number; layer: number; tint: number };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number; max: number };

const LAYERS = [
  { parallax: 0.02, drift: 0.004, size: [0.35, 0.8], alpha: [0.25, 0.55] },
  { parallax: 0.05, drift: 0.008, size: [0.6, 1.1], alpha: [0.35, 0.75] },
  { parallax: 0.09, drift: 0.014, size: [0.9, 1.5], alpha: [0.55, 0.95] },
];

const TINTS = ["225,232,255", "255,255,255", "190,205,255", "255,236,214"];

export default function SpaceBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let meteor: Meteor | null = null;
    let nextMeteor = performance.now() + 6000 + Math.random() * 6000;
    let raf = 0;
    let running = !document.hidden;
    let last = performance.now();
    let t = 0;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas!.width = Math.round(W * dpr);
      canvas!.height = Math.round(H * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Density scales with area; fewer stars on small screens.
      const count = Math.min(320, Math.round((W * H) / 5200));
      stars = Array.from({ length: count }, () => {
        const layer = Math.random() < 0.55 ? 0 : Math.random() < 0.7 ? 1 : 2;
        const L = LAYERS[layer];
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          r: rand(L.size[0], L.size[1]),
          a: rand(L.alpha[0], L.alpha[1]),
          tw: rand(0.15, 0.6),
          ph: Math.random() * Math.PI * 2,
          layer,
          tint: Math.random() < 0.82 ? 0 : 1 + Math.floor(Math.random() * 3),
        };
      });
    }

    function spawnMeteor() {
      const angle = rand(0.28, 0.5); // shallow downward diagonal
      const speed = rand(0.9, 1.3); // px per ms
      const fromLeft = Math.random() < 0.5;
      meteor = {
        x: fromLeft ? rand(-40, W * 0.4) : rand(W * 0.6, W + 40),
        y: rand(-20, H * 0.35),
        vx: (fromLeft ? 1 : -1) * Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        max: rand(700, 1000),
      };
    }

    function draw(dt: number) {
      ctx!.clearRect(0, 0, W, H);
      const scroll = window.scrollY;

      for (const s of stars) {
        const L = LAYERS[s.layer];
        if (!reduce) {
          s.x -= L.drift * dt * 0.06;
          if (s.x < -2) s.x += W + 4;
        }
        let y = (s.y - scroll * L.parallax) % H;
        if (y < 0) y += H;
        const twinkle = reduce ? 1 : 0.7 + 0.3 * Math.sin(t * s.tw + s.ph);
        const alpha = s.a * twinkle;
        ctx!.fillStyle = `rgba(${TINTS[s.tint]},${alpha.toFixed(3)})`;
        ctx!.beginPath();
        ctx!.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx!.fill();
        if (s.layer === 2 && s.r > 1.3) {
          // soft halo on the brightest stars
          ctx!.fillStyle = `rgba(${TINTS[s.tint]},${(alpha * 0.12).toFixed(3)})`;
          ctx!.beginPath();
          ctx!.arc(s.x, y, s.r * 3.2, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      if (meteor) {
        meteor.life += dt;
        meteor.x += meteor.vx * dt;
        meteor.y += meteor.vy * dt;
        const p = meteor.life / meteor.max;
        const fade = p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85;
        const tail = 120;
        const len = Math.hypot(meteor.vx, meteor.vy);
        const tx = meteor.x - (meteor.vx / len) * tail;
        const ty = meteor.y - (meteor.vy / len) * tail;
        const g = ctx!.createLinearGradient(meteor.x, meteor.y, tx, ty);
        g.addColorStop(0, `rgba(230,236,255,${(0.7 * fade).toFixed(3)})`);
        g.addColorStop(1, "rgba(230,236,255,0)");
        ctx!.strokeStyle = g;
        ctx!.lineWidth = 1.2;
        ctx!.lineCap = "round";
        ctx!.beginPath();
        ctx!.moveTo(meteor.x, meteor.y);
        ctx!.lineTo(tx, ty);
        ctx!.stroke();
        if (meteor.life >= meteor.max) meteor = null;
      }
    }

    function loop(now: number) {
      const dt = Math.min(now - last, 50);
      last = now;
      if (running) {
        t += dt / 1000;
        if (!meteor && now > nextMeteor) {
          spawnMeteor();
          nextMeteor = now + 9000 + Math.random() * 9000;
        }
        draw(dt);
      }
      raf = requestAnimationFrame(loop);
    }

    build();
    if (reduce) {
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        if (reduce) draw(0);
      }, 150);
    };
    const onScroll = () => {
      if (reduce) draw(0);
    };
    const onVisibility = () => {
      running = !document.hidden;
      last = performance.now();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="space" aria-hidden="true">
      <div className="nebula" />
      <canvas ref={ref} className="stars" />
    </div>
  );
}
