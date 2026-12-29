"use client";

import React, { useEffect, useRef } from "react";

interface Bar {
  x: number;
  y: number;
  w: number;
  speed: number;
  inColor: string;
  triggered: boolean;
}

interface PulseRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
}

export default function AnchorStreamCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const palette = ["#2fc91e", "#2fc91e", "#e73c3c", "#ff7114", "#f3b23a"];
    const sparkPalette = ["#ff7114", "#e73c3c", "#f3b23a", "#2fc91e"];
    const bars: Bar[] = [];
    const rings: PulseRing[] = [];
    const sparks: Spark[] = [];
    const COUNT = 600;

    const spawnBar = (randomX = true): Bar => ({
      x: randomX ? Math.random() * width : -60 - Math.random() * 140,
      y: Math.floor(Math.random() * Math.max(1, height / 9)) * 9 + 4,
      w: 22 + Math.random() * 58,
      speed: 0.22 + Math.random() * 0.42,
      inColor: palette[Math.floor(Math.random() * palette.length)],
      triggered: false,
    });

    for (let i = 0; i < COUNT; i++) {
      bars.push(spawnBar(true));
    }

    const emitImpact = (x: number, y: number, color: string) => {
      rings.push({
        x,
        y,
        r: 4,
        maxR: 26 + Math.random() * 14,
        alpha: 0.72,
      });

      const n = 7 + Math.floor(Math.random() * 7);
      for (let i = 0; i < n; i++) {
        sparks.push({
          x: x + Math.random() * 6,
          y: y + (Math.random() - 0.5) * 4,
          vx: 0.45 + Math.random() * 1.85,
          vy: (Math.random() - 0.5) * 1.5,
          size: Math.random() > 0.45 ? 3 : 2,
          color:
            Math.random() > 0.35
              ? sparkPalette[Math.floor(Math.random() * sparkPalette.length)]
              : color,
          alpha: 0.9,
          decay: 0.014 + Math.random() * 0.016,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const scanX = width * 0.62;

      // Subtle architectural grid lines behind stream (exact match to Image 2)
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.035)";
      ctx.lineWidth = 1;
      const step = 48;
      ctx.beginPath();
      for (let gx = scanX % step; gx < width; gx += step) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = 0; gy < height; gy += step) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // Vertical ambient amber scanner glow
      const glow = ctx.createLinearGradient(scanX - 70, 0, scanX + 70, 0);
      glow.addColorStop(0, "rgba(243, 178, 58, 0)");
      glow.addColorStop(0.5, "rgba(243, 178, 58, 0.16)");
      glow.addColorStop(1, "rgba(243, 178, 58, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(scanX - 70, 0, 140, height);

      // Update & draw streaming bars (progressive color-wipe across scanX)
      for (let i = 0; i < bars.length; i++) {
        const b = bars[i];
        b.x += b.speed;
        if (b.x > width + 80) {
          bars[i] = spawnBar(false);
          continue;
        }

        const leftFade = Math.min(1, Math.max(0, (b.x - width * 0.22) / (width * 0.14)));
        const rightFade = Math.min(1, Math.max(0, (width - b.x) / (width * 0.08)));
        const baseAlpha = leftFade * rightFade;
        if (baseAlpha <= 0.02) continue;

        const barEnd = b.x + b.w;

        if (barEnd <= scanX) {
          ctx.globalAlpha = 0.78 * baseAlpha;
          ctx.fillStyle = b.inColor;
          ctx.beginPath();
          ctx.roundRect(b.x, b.y, b.w, 3, 1.5);
          ctx.fill();
        } else if (b.x >= scanX) {
          ctx.globalAlpha = 0.92 * baseAlpha;
          ctx.fillStyle = "#2fc91e";
          ctx.beginPath();
          ctx.roundRect(b.x, b.y, b.w, 3, 1.5);
          ctx.fill();
        } else {
          // Straddling beam: emit expanding ring + square spark burst once per non-green bar
          if (!b.triggered && b.inColor !== "#2fc91e") {
            b.triggered = true;
            emitImpact(scanX, b.y + 1.5, b.inColor);
          }

          const leftW = scanX - b.x;
          const rightW = barEnd - scanX;

          ctx.globalAlpha = 0.85 * baseAlpha;
          ctx.fillStyle = b.inColor;
          ctx.beginPath();
          ctx.roundRect(b.x, b.y, leftW, 3, [1.5, 0, 0, 1.5]);
          ctx.fill();

          ctx.globalAlpha = 0.96 * baseAlpha;
          ctx.fillStyle = "#2fc91e";
          ctx.beginPath();
          ctx.roundRect(scanX, b.y, rightW, 3, [0, 1.5, 1.5, 0]);
          ctx.fill();
        }
      }

      // Crisp vertical amber beam line
      ctx.globalAlpha = 1;
      const lineGrad = ctx.createLinearGradient(0, 0, 0, height);
      lineGrad.addColorStop(0, "rgba(243, 178, 58, 0.2)");
      lineGrad.addColorStop(0.2, "rgba(255, 224, 150, 0.95)");
      lineGrad.addColorStop(0.8, "rgba(243, 178, 58, 0.92)");
      lineGrad.addColorStop(1, "rgba(243, 178, 58, 0.2)");
      ctx.fillStyle = lineGrad;
      ctx.fillRect(scanX - 0.75, 0, 1.5, height);

      // Draw expanding circular pulse rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.r += 0.55;
        ring.alpha *= 0.94;
        if (ring.r >= ring.maxR || ring.alpha < 0.03) {
          rings.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = ring.alpha;
        ctx.strokeStyle = "#f3b23a";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw bursting square pixel sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.97;
        sp.vy *= 0.97;
        sp.alpha -= sp.decay;
        if (sp.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = sp.alpha;
        ctx.fillStyle = sp.color;
        ctx.fillRect(sp.x, sp.y, sp.size, sp.size);
      }

      // Frameless "■ ANCHOR 3.0" label centered directly across the beam (exact match to Image 2)
      if (width >= 768) {
        const label = "SENTINEL 3.0";
        ctx.globalAlpha = 1;
        ctx.font = "500 11px 'Martian Mono', monospace";
        const textW = ctx.measureText(label).width;
        const totalW = textW + 16;
        const startX = scanX - totalW / 2;
        const y = 152;

        // Tiny amber square dot
        ctx.fillStyle = "#f3b23a";
        ctx.beginPath();
        ctx.roundRect(startX, y - 4.5, 8, 8, 2);
        ctx.fill();

        ctx.textBaseline = "middle";
        ctx.fillStyle = "#f3b23a";
        ctx.fillText(label, startX + 14, y);
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Left dark fade so hero text is razor sharp while stream fills wider */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #181818 0%, #181818 26%, rgba(24,24,24,0.75) 40%, rgba(24,24,24,0.08) 54%, transparent 100%)",
        }}
      />
    </div>
  );
}
