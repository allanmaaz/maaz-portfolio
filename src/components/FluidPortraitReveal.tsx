import { useEffect, useRef } from "react";

interface FluidPortraitRevealProps {
  baseSrc: string;
  revealSrc: string;
  alt: string;
  locked: boolean;
}

interface TrailBlob {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  wobbleSeed: number;
}

export function FluidPortraitReveal({
  baseSrc,
  revealSrc,
  alt,
  locked,
}: FluidPortraitRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blobsRef = useRef<TrailBlob[]>([]);
  const lockedRef = useRef(locked);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const lastHoverTimeRef = useRef<number>(0);

  useEffect(() => {
    lockedRef.current = locked;
  }, [locked]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    const revealImg = new Image();
    revealImg.src = revealSrc;

    let rafId = 0;
    let time = 0;
    let autoPhase = 0;
    const mountTime = performance.now();
    // Wait ~1.25s after the 1.25s IntroLoader clears before starting ambient reveal
    const AUTO_START_DELAY_MS = 2600;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      maskCanvas.width = canvas.width;
      maskCanvas.height = canvas.height;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const drawContainBottom = (
      targetCtx: CanvasRenderingContext2D,
      img: HTMLImageElement,
      cw: number,
      ch: number,
    ) => {
      if (!img.complete || img.naturalWidth === 0) return;
      const scale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = (cw - dw) / 2;
      const dy = ch - dh;
      targetCtx.drawImage(img, dx, dy, dw, dh);
    };

    const render = () => {
      time += 0.04;
      autoPhase += 0.022;
      const cw = canvas.width;
      const ch = canvas.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Autonomous multi-point wandering reveal when user is not actively hovering
      const now = performance.now();
      const elapsedAfterDelay = now - mountTime - AUTO_START_DELAY_MS;
      const autoRamp = Math.min(1, Math.max(0, elapsedAfterDelay / 900));
      if (
        !lockedRef.current &&
        elapsedAfterDelay > 0 &&
        now - lastHoverTimeRef.current > 900
      ) {
        const rect = container.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const emitters = [
            {
              x: rect.width * (0.48 + 0.16 * Math.sin(autoPhase * 1.15) * Math.cos(autoPhase * 0.43)),
              y: rect.height * (0.34 + 0.14 * Math.sin(autoPhase * 0.87 + 1.1)),
              r: 40,
            },
            {
              x: rect.width * (0.52 + 0.18 * Math.cos(autoPhase * 0.92 + 2.3)),
              y: rect.height * (0.48 + 0.15 * Math.sin(autoPhase * 1.24 + 3.4)),
              r: 46,
            },
            {
              x: rect.width * (0.5 + 0.2 * Math.sin(autoPhase * 0.78 + 4.7)),
              y: rect.height * (0.66 + 0.14 * Math.cos(autoPhase * 1.05 + 0.8)),
              r: 50,
            },
          ];

          for (const em of emitters) {
            if (Math.random() < 0.38) {
              blobsRef.current.push({
                x: em.x + (Math.random() - 0.5) * 14,
                y: em.y + (Math.random() - 0.5) * 14,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: em.r + Math.random() * 20,
                life: 1.0,
                wobbleSeed: Math.random() * Math.PI * 2,
              });
            }
          }

          if (blobsRef.current.length > 140) {
            blobsRef.current.splice(0, blobsRef.current.length - 140);
          }
        }
      }

      ctx.clearRect(0, 0, cw, ch);

      if (revealImg.complete && revealImg.naturalWidth > 0) {
        if (lockedRef.current) {
          drawContainBottom(ctx, revealImg, cw, ch);
        } else {
          const blobs = blobsRef.current;
          for (let i = blobs.length - 1; i >= 0; i--) {
            const b = blobs[i];
            b.x += b.vx;
            b.y += b.vy;
            b.vx *= 0.94;
            b.vy *= 0.94;
            b.life -= 0.013;
            if (b.life <= 0) {
              blobs.splice(i, 1);
            }
          }

          if (blobs.length > 0) {
            maskCtx.clearRect(0, 0, cw, ch);
            maskCtx.fillStyle = "#000000";

            for (const b of blobs) {
              // Smooth bell-curve bloom in and melt out (zero sudden pop)
              const bell = Math.sin(Math.min(1, Math.max(0, b.life)) * Math.PI);
              const r = b.radius * dpr * (0.25 + 0.75 * bell);
              const px = b.x * dpr;
              const py = b.y * dpr;

              maskCtx.globalAlpha = Math.min(1, bell * 1.25) * (autoRamp > 0 ? autoRamp : 1);
              maskCtx.beginPath();
              const steps = 16;
              for (let s = 0; s <= steps; s++) {
                const angle = (s / steps) * Math.PI * 2;
                const wobble =
                  1 +
                  0.18 * Math.sin(angle * 3 + time + b.wobbleSeed) +
                  0.1 * Math.cos(angle * 5 - time * 1.3 + b.wobbleSeed);
                const rx = px + Math.cos(angle) * r * wobble;
                const ry = py + Math.sin(angle) * r * wobble;
                if (s === 0) maskCtx.moveTo(rx, ry);
                else maskCtx.lineTo(rx, ry);
              }
              maskCtx.closePath();
              maskCtx.fill();
            }

            ctx.save();
            drawContainBottom(ctx, revealImg, cw, ch);
            ctx.globalCompositeOperation = "destination-in";
            ctx.drawImage(maskCanvas, 0, 0);
            ctx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [revealSrc]);

  const spawnBlobsAt = (clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container || lockedRef.current) return;
    lastHoverTimeRef.current = performance.now();

    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const last = lastPosRef.current;
    const dx = last ? x - last.x : 0;
    const dy = last ? y - last.y : 0;
    lastPosRef.current = { x, y };

    const dist = Math.hypot(dx, dy);
    const steps = Math.min(6, Math.max(1, Math.floor(dist / 14)));

    for (let i = 0; i < steps; i++) {
      const t = (i + 1) / steps;
      blobsRef.current.push({
        x: (last ? last.x : x) + dx * t + (Math.random() - 0.5) * 10,
        y: (last ? last.y : y) + dy * t + (Math.random() - 0.5) * 10,
        vx: dx * 0.04 + (Math.random() - 0.5) * 0.6,
        vy: dy * 0.04 + (Math.random() - 0.5) * 0.6,
        radius: 56 + Math.random() * 28,
        life: 1.0,
        wobbleSeed: Math.random() * Math.PI * 2,
      });
    }

    if (blobsRef.current.length > 90) {
      blobsRef.current.splice(0, blobsRef.current.length - 90);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => spawnBlobsAt(e.clientX, e.clientY)}
      onPointerLeave={() => {
        lastPosRef.current = null;
      }}
      className="relative w-full h-full select-none touch-pan-y"
    >
      <img
        src={baseSrc}
        alt={alt}
        className="w-full h-full object-contain object-bottom drop-shadow-[0_24px_40px_rgba(74,16,29,0.2)] pointer-events-none"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}
