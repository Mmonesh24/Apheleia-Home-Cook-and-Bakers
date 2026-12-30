import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

const COLORS = [
  "#fff6e8",
  "#f5ddb0",
  "#e9b269",
  "#ffe8c6",
  "#d99a5b",
];

// Refined top-to-bottom golden starlight sprinkle for all inner pages:
// - Three depth layers drifting gracefully downward with soft hairline trails
// - Gentle twinkling glints and crisp occasional 4-point sparkles
// - Smooth scroll-velocity boost + delicate cursor breeze deflection
// - Deep matte espresso backdrop with warm tungsten keylight matching Apheleia's theme
export default function AtelierBackdrop() {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });

    let w = 0;
    let h = 0;
    let raf = 0;
    let lastMs = 0;
    let running = true;

    let targetMx = 0.5;
    let targetMy = 0.5;
    let mx = 0.5;
    let my = 0.5;
    let pointerActive = 0;
    let targetPointerActive = 0;

    let lastScroll = window.scrollY;
    let scrollBoost = 0;
    let targetScrollBoost = 0;
    let smoothScroll = window.scrollY;

    const COUNT = 118;
    const particles = Array.from({ length: COUNT }, (_, i) => {
      const layer = i % 3; // 0 = far, 1 = mid, 2 = near
      const depth = layer === 0 ? 0.35 : layer === 1 ? 0.65 : 1.0;
      const seed = (i + 1) * 7919 + 104729;
      const rx = ((seed * 19) % 1000) / 1000;
      const ry = ((seed * 37) % 1000) / 1000;
      return {
        x: rx,
        y: ry,
        layer,
        depth,
        // Downward sprinkle speed in px/sec scaled by depth.
        vy: 14 + depth * 32 + ((i * 17) % 14),
        swayAmp: 6 + depth * 12,
        swayFreq: 0.45 + ((i * 29) % 100) / 110,
        phase: ((i * 71) % 628) / 100,
        twinkleFreq: 1.1 + ((i * 43) % 100) / 48,
        size:
          layer === 0
            ? 0.65 + ((i * 7) % 10) * 0.05
            : layer === 1
              ? 1.05 + ((i * 11) % 10) * 0.08
              : 1.45 + ((i * 13) % 10) * 0.11,
        trail: layer === 0 ? 4 : layer === 1 ? 10 : 18,
        alpha: 0.25 + depth * 0.52,
        color: COLORS[i % COLORS.length],
        sparkle: layer === 2 && i % 6 === 0,
        ox: 0,
        oy: 0,
      };
    });

    function drawBase(t) {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#120d0b");
      bg.addColorStop(0.55, "#16100d");
      bg.addColorStop(1, "#0e0907");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle warm top-center source glow where the sprinkle originates.
      const srcX = w * (0.34 + mx * 0.32) + Math.sin(t * 0.18) * w * 0.03;
      const topGlow = ctx.createRadialGradient(
        srcX,
        -h * 0.08,
        0,
        srcX,
        h * 0.08,
        Math.max(w, h) * 0.56,
      );
      topGlow.addColorStop(0, "rgba(222, 152, 76, 0.13)");
      topGlow.addColorStop(0.45, "rgba(128, 68, 30, 0.05)");
      topGlow.addColorStop(1, "transparent");
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, w, h);

      // Gentle grounding ember wash at bottom.
      const lowGlow = ctx.createRadialGradient(
        w * 0.72,
        h * 0.96,
        0,
        w * 0.72,
        h * 0.96,
        Math.max(w, h) * 0.44,
      );
      lowGlow.addColorStop(0, "rgba(182, 88, 38, 0.07)");
      lowGlow.addColorStop(1, "transparent");
      ctx.fillStyle = lowGlow;
      ctx.fillRect(0, 0, w, h);
    }

    function drawSparkle(x, y, arm, alpha, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha * 0.78;
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-arm, 0);
      ctx.lineTo(arm, 0);
      ctx.moveTo(0, -arm);
      ctx.lineTo(0, arm);
      ctx.stroke();
      ctx.restore();
    }

    function drawVignette() {
      const vig = ctx.createRadialGradient(
        w * 0.5,
        h * 0.48,
        Math.min(w, h) * 0.24,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.8,
      );
      vig.addColorStop(0, "transparent");
      vig.addColorStop(1, "rgba(9, 6, 4, 0.48)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    }

    function render(ms) {
      raf = 0;
      if (!running || document.hidden || !w || !h) return;

      const dt = lastMs ? Math.min(0.05, (ms - lastMs) / 1000) : 0.016;
      lastMs = ms;
      const t = reduced ? 0 : ms / 1000;

      if (!reduced) {
        mx += (targetMx - mx) * 0.055;
        my += (targetMy - my) * 0.055;
        pointerActive += (targetPointerActive - pointerActive) * 0.06;
        smoothScroll += (window.scrollY - smoothScroll) * 0.08;
        scrollBoost += (targetScrollBoost - scrollBoost) * 0.09;
        targetScrollBoost *= 0.88;
      }

      drawBase(t);

      const px = mx * w;
      const py = my * h;
      const radius = Math.max(150, Math.min(w, h) * 0.22);
      const radiusSq = radius * radius;
      const parallaxOffsetX = -(mx - 0.5) * 26;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reduced) {
          // Advance downward continuously with subtle scroll velocity boost.
          const stepY = (p.vy + Math.abs(scrollBoost) * 2.4) * p.depth;
          p.y += (stepY * dt) / h;
          if (p.y > 1.06) {
            p.y = -0.04 - ((i * 13) % 10) * 0.012;
            p.x = ((p.x + 0.37 + ((i * 19) % 100) / 1000) % 1);
            p.ox *= 0.2;
            p.oy *= 0.2;
          }
        }

        const baseX =
          (((p.x * w +
            Math.sin(t * p.swayFreq + p.phase) * p.swayAmp +
            parallaxOffsetX * p.depth) %
            w) +
            w) %
          w;
        const baseY = p.y * h;

        // Smooth breeze deflection around the cursor.
        let targetOx = 0;
        let targetOy = 0;
        if (!reduced && pointerActive > 0.01) {
          const dx = baseX - px;
          const dy = baseY - py;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 34 * p.depth * pointerActive;
            targetOx = (dx / dist) * force;
            targetOy = (dy / dist) * force * 0.45;
          }
        }
        p.ox += (targetOx - p.ox) * 0.08;
        p.oy += (targetOy - p.oy) * 0.08;

        const x = baseX + p.ox;
        const y = baseY + p.oy;

        const twinkle = reduced
          ? 0.8
          : 0.42 + 0.58 * Math.sin(t * p.twinkleFreq + p.phase);
        // Gentle fade in at very top and fade out at very bottom.
        const edgeFade =
          Math.min(1, Math.max(0, (p.y + 0.04) / 0.14)) *
          Math.min(1, Math.max(0, (1.06 - p.y) / 0.16));
        const alpha = p.alpha * twinkle * edgeFade;
        if (alpha <= 0.01) continue;

        // Soft vertical sprinkle trail that elongates slightly when scrolling.
        const trailLen =
          p.trail *
          (0.65 + twinkle * 0.5) *
          (1 + Math.min(2.2, Math.abs(scrollBoost) * 0.04));
        const tg = ctx.createLinearGradient(x, y - trailLen, x, y);
        tg.addColorStop(0, "transparent");
        tg.addColorStop(1, p.color);
        ctx.globalAlpha = alpha * 0.48;
        ctx.strokeStyle = tg;
        ctx.lineWidth = Math.max(0.55, p.size * 0.72);
        ctx.beginPath();
        ctx.moveTo(x, y - trailLen);
        ctx.lineTo(x, y);
        ctx.stroke();

        // Delicate glow halo on mid & near stars.
        if (p.layer >= 1) {
          ctx.globalAlpha = alpha * 0.2;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(x, y, p.size * 2.9, 0, Math.PI * 2);
          ctx.fill();
        }

        // Core star point.
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, p.size * (0.85 + twinkle * 0.28), 0, Math.PI * 2);
        ctx.fill();

        // Crisp 4-point sparkle glint on select bright foreground stars.
        if (p.sparkle && twinkle > 0.68) {
          drawSparkle(x, y, p.size * 3.8, alpha, p.color);
        }
      }
      ctx.globalAlpha = 1;

      drawVignette();

      if (!reduced) {
        raf = requestAnimationFrame(render);
      }
    }

    function schedule() {
      if (!raf && running && !document.hidden) {
        lastMs = 0;
        raf = requestAnimationFrame(render);
      }
    }

    function resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    }

    function onMove(e) {
      if (e.pointerType !== "mouse" || !w || !h) return;
      targetMx = e.clientX / w;
      targetMy = e.clientY / h;
      targetPointerActive = 1;
    }

    function onLeave() {
      targetPointerActive = 0;
    }

    function onScroll() {
      const next = window.scrollY;
      const delta = next - lastScroll;
      lastScroll = next;
      targetScrollBoost = Math.max(-40, Math.min(80, delta));
      if (reduced) schedule();
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    resize();

    return () => {
      running = false;
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", schedule);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <motion.div
      className="atelier-backdrop"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <canvas ref={canvasRef} className="atelier-canvas" />
      <div className="grain" />
    </motion.div>
  );
}
