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
  ambient: boolean;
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

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let time = 0;
    let autoPhase = 0;
    let inView = true;
    let pageVisible = !document.hidden;
    const mountTime = performance.now();
    const AUTO_START_DELAY_MS = 2600;

    const getDpr = () => {
      const cap = window.innerWidth < 640 ? 1.5 : 2;
      return Math.min(window.devicePixelRatio || 1, cap);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = getDpr();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      maskCanvas.width = canvas.width;
      maskCanvas.height = canvas.height;
    };

    resize();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(resize);
      ro.observe(container);
    } else {
      window.addEventListener("resize", resize);
    }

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
      rafId = 0;
      if (!inView || !pageVisible) return;

      time += 0.045;
      autoPhase += 0.022;
      const cw = canvas.width;
      const ch = canvas.height;
      const dpr = getDpr();
      const maxAmbientBlobs = window.innerWidth < 640 ? 70 : 140;

      // Autonomous multi-point wandering reveal when user is not actively hovering
      const now = performance.now();
      const elapsedAfterDelay = now - mountTime - AUTO_START_DELAY_MS;
      const autoRamp = Math.min(1, Math.max(0, elapsedAfterDelay / 900));
      if (
        !prefersReducedMotion &&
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
              r: 44,
            },
            {
              x: rect.width * (0.52 + 0.18 * Math.cos(autoPhase * 0.92 + 2.3)),
              y: rect.height * (0.48 + 0.15 * Math.sin(autoPhase * 1.24 + 3.4)),
              r: 48,
            },
            {
              x: rect.width * (0.5 + 0.2 * Math.sin(autoPhase * 0.78 + 4.7)),
              y: rect.height * (0.66 + 0.14 * Math.cos(autoPhase * 1.05 + 0.8)),
              r: 52,
            },
          ];

          for (const em of emitters) {
            if (Math.random() < 0.36) {
              blobsRef.current.push({
                x: em.x + (Math.random() - 0.5) * 12,
                y: em.y + (Math.random() - 0.5) * 12,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                radius: em.r + Math.random() * 18,
                life: 1.0,
                wobbleSeed: Math.random() * Math.PI * 2,
                ambient: true,
              });
            }
          }

          if (blobsRef.current.length > maxAmbientBlobs) {
            blobsRef.current.splice(0, blobsRef.current.length - maxAmbientBlobs);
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
            b.vx *= 0.92;
            b.vy *= 0.92;
            b.life -= b.ambient ? 0.013 : 0.016;
            if (b.life <= 0) {
              blobs.splice(i, 1);
            }
          }

          if (blobs.length > 0) {
            maskCtx.clearRect(0, 0, cw, ch);

            for (const b of blobs) {
              const px = b.x * dpr;
              const py = b.y * dpr;

              let r: number;
              let alpha: number;

              if (b.ambient) {
                // Smooth bell-curve bloom in and melt out for ambient blobs
                const bell = Math.sin(Math.min(1, Math.max(0, b.life)) * Math.PI);
                r = b.radius * dpr * (0.3 + 0.7 * bell);
                alpha = Math.min(1, bell * 1.25) * autoRamp;
              } else {
                // Instant, responsive reveal right under the user's cursor, then smooth dissolve
                r = b.radius * dpr * (0.45 + 0.55 * b.life);
                alpha = Math.min(1, b.life * 1.6);
              }

              if (alpha <= 0.01 || r <= 1) continue;

              const grad = maskCtx.createRadialGradient(px, py, r * 0.35, px, py, r * 1.15);
              grad.addColorStop(0, `rgba(0, 0, 0, ${alpha})`);
              grad.addColorStop(0.7, `rgba(0, 0, 0, ${alpha * 0.85})`);
              grad.addColorStop(1, "rgba(0, 0, 0, 0)");

              maskCtx.fillStyle = grad;
              maskCtx.beginPath();
              const steps = 16;
              for (let s = 0; s <= steps; s++) {
                const angle = (s / steps) * Math.PI * 2;
                const wobble =
                  1 +
                  0.14 * Math.sin(angle * 3 + time + b.wobbleSeed) +
                  0.08 * Math.cos(angle * 5 - time * 1.2 + b.wobbleSeed);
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

    const ensureLoop = () => {
      if (!rafId && inView && pageVisible) {
        rafId = requestAnimationFrame(render);
      }
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
          if (inView) ensureLoop();
        },
        { threshold: 0 },
      );
      io.observe(container);
    }

    const handleVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) ensureLoop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    ensureLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", resize);
      if (io) io.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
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
    const steps = Math.min(10, Math.max(1, Math.floor(dist / 7)));

    for (let i = 0; i < steps; i++) {
      const t = (i + 1) / steps;
      blobsRef.current.push({
        x: (last ? last.x : x) + dx * t,
        y: (last ? last.y : y) + dy * t,
        vx: dx * 0.03,
        vy: dy * 0.03,
        radius: 64 + Math.random() * 16,
        life: 1.0,
        wobbleSeed: Math.random() * Math.PI * 2,
        ambient: false,
      });
    }

    if (blobsRef.current.length > 150) {
      blobsRef.current.splice(0, blobsRef.current.length - 150);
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
        width={900}
        height={900}
        fetchPriority="high"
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
