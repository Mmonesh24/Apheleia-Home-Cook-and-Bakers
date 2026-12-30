import React, { useEffect, useRef } from "react";
import { useReducedMotion, useTransform } from "framer-motion";

// One compositor draws the photographic plate and the four light/particle passes.
// Scroll changes the scene continuously. Keep React out of the paint loop.
export default function Frames({
  progress,
  persistent = false,
  dim = false,
}) {
  const canvas = useRef(null),
    flour = useRef(null);
  const reduced = useReducedMotion();
  const light = useTransform(
    progress,
    dim
      ? [0, 0.5, 1]
      : persistent
        ? [0, 0.14, 0.35, 0.65, 0.88, 1]
        : [0, 0.19, 0.29, 0.45, 0.55, 0.7, 0.82, 1],
    dim
      ? [0.34, 0.26, 0.36]
      : persistent
        ? [1, 0.56, 0.42, 0.38, 0.48, 0.58]
        : [1, 1, 0.19, 0.19, 0.08, 0.08, 0.04, 0.04],
  );
  useEffect(() => {
    const el = canvas.current,
      ctx = el.getContext("2d", { alpha: false });
    const img = new Image();
    const front = flour.current,
      fx = front.getContext("2d");
    let w,
      h,
      frame = 0,
      active = true,
      previous = -1;
    const particles = Array.from({ length: 76 }, (_, i) => ({
      x: ((i * 6373) % 101) / 101,
      y: ((i * 937) % 113) / 113,
      speed: 6 + (i % 9),
      r: 0.45 + (i % 7) * 0.23,
    }));
    function paint(ms) {
      frame = 0;
      if (!active || document.hidden || !w || !h) return;
      const t = reduced ? 0 : ms / 1000,
        p = progress.get(),
        a = light.get();
      const narrow = w < 760 && !(h <= 610 && w >= 600),
        clampedP = Math.min(1, Math.max(0, p)),
        easedZoom =
          clampedP < 0.5
            ? 2 * clampedP * clampedP
            : 1 - Math.pow(-2 * clampedP + 2, 2) / 2,
        scale =
          1 +
          (reduced
            ? 0
            : persistent
              ? easedZoom * (narrow ? 0.24 : 0.38)
              : Math.min(p, 0.86) * 0.14);
      const driftX =
        reduced || !persistent || narrow
          ? 0
          : Math.sin(clampedP * Math.PI * 1.15) * w * 0.032;
      const driftY =
        reduced || !persistent
          ? 0
          : (0.5 - easedZoom) * h * (narrow ? 0.045 : 0.055);
      // Only repaint the large image when scroll position or size changes meaningfully.
      if (Math.abs(previous - p) > 0.0002 || previous < 0) {
        previous = p;
        ctx.fillStyle = "#140f0d";
        ctx.fillRect(0, 0, w, h);
        if (img.naturalWidth) {
          let ratio = img.naturalWidth / img.naturalHeight;
          let iw =
            (narrow
              ? Math.max(w * 1.4, h * 0.54 * ratio)
              : Math.max(w * 1.02, h * ratio)) * scale;
          let ih = iw / ratio;
          const x =
            (narrow ? w * 0.51 - iw * 0.67 : w * 0.733 - iw * 0.67) + driftX;
          const y = (narrow ? h * 0.748 - ih * 0.535 : (h - ih) / 2) + driftY;
          ctx.globalAlpha = a;
          ctx.drawImage(img, x, y, iw, ih);
          ctx.globalAlpha = 1;
          if (narrow) {
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, "#140f0d");
            grad.addColorStop(0.46, "#140f0d");
            grad.addColorStop(0.63, "#140f0d00");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);
          }
        }
        const cx = w * (narrow ? 0.53 : 0.73) + driftX * 0.6,
          cy = h * (narrow ? 0.73 : 0.48) + driftY * 0.6;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.46);
        g.addColorStop(
          0,
          "rgba(205,112,48," + (persistent ? 0.24 : 0.32 * (1 - a)) + ")",
        );
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
      fx.clearRect(0, 0, w, h);
      fx.fillStyle = "#ffda98";
      particles.forEach((b, i) => {
        const x = w * (0.34 + b.x * 0.68) + Math.sin(i + t * 0.45) * 9;
        const y = (b.y * h - ((t * b.speed) % h) + h) % h;
        fx.globalAlpha =
          (0.24 + 0.18 * Math.sin(i + t)) * Math.min(1, a + 0.22);
        fx.beginPath();
        fx.arc(x, y, b.r, 0, 2 * Math.PI);
        fx.fill();
      });
      fx.globalAlpha = 1;
      if (!reduced) schedule();
    }
    function schedule() {
      if (!frame && active && !document.hidden)
        frame = requestAnimationFrame(paint);
    }
    function reset() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = front.width = Math.round(w * dpr);
      el.height = front.height = Math.round(h * dpr);
      for (const c of [ctx, fx]) c.setTransform(dpr, 0, 0, dpr, 0, 0);
      previous = -1;
      schedule();
    }
    const size = new ResizeObserver(reset);
    size.observe(el);
    const visible = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) schedule();
    });
    visible.observe(el);
    document.addEventListener("visibilitychange", schedule);
    const unsub = progress.on("change", schedule);
    img.onload = () => {
      const done = () => {
        previous = -1;
        schedule();
      };
      if (img.decode) img.decode().then(done, done);
      else done();
    };
    img.src = "./images/saffron.png";
    reset();
    return () => {
      active = false;
      img.onload = null;
      size.disconnect();
      visible.disconnect();
      unsub();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [progress, light, reduced, persistent, dim]);
  return (
    <>
      <canvas
        ref={canvas}
        className="plate"
        role="img"
        aria-label="A saffron pistachio cake with rose petals beside a brass tiffin"
      />
      <canvas ref={flour} className="plate" aria-hidden="true" />
    </>
  );
}
