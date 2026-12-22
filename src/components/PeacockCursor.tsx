import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, label, summary, [data-cursor="interactive"]';

/**
 * Lightweight, minimal peacock feather custom cursor inspired by the uploaded
 * Sridevi Classy & Stylish Boutique logo.
 * - Uses compositor-only transform: translate3d inside rAF for lag-free motion.
 * - Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 * - Keeps the native system cursor as fallback everywhere unsupported.
 */
export function PeacockCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLSpanElement>(null);
  const featherRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    evaluate();

    finePointer.addEventListener?.('change', evaluate);
    reducedMotion.addEventListener?.('change', evaluate);
    return () => {
      finePointer.removeEventListener?.('change', evaluate);
      reducedMotion.removeEventListener?.('change', evaluate);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove('has-peacock-cursor');
      return;
    }

    root.classList.add('has-peacock-cursor');

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let isHovering = false;
    let isPressed = false;
    let isFirstMove = true;

    const applyTransform = () => {
      const el = cursorRef.current;
      const feather = featherRef.current;
      const glow = glowRef.current;
      if (!el) return;

      el.style.opacity = visible ? '1' : '0';
      el.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (feather) {
        const scale = isPressed ? 0.92 : isHovering ? 1.18 : 1;
        const rot = isPressed ? -6 : isHovering ? 8 : 0;
        feather.style.transform = `rotate(${rot}deg) scale(${scale})`;
      }
      if (glow) {
        glow.style.opacity = isHovering ? '0.85' : '0';
        glow.style.transform = `scale(${isPressed ? 0.85 : isHovering ? 1.15 : 0.6})`;
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.48;
      currentY += (targetY - currentY) * 0.48;
      applyTransform();
      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        applyTransform();
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;

      if (isFirstMove) {
        currentX = targetX;
        currentY = targetY;
        isFirstMove = false;
      }

      const target = e.target as Element | null;
      isHovering = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      scheduleTick();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      isPressed = true;
      scheduleTick();
    };

    const onPointerUp = () => {
      isPressed = false;
      scheduleTick();
    };

    const onPointerLeave = () => {
      visible = false;
      applyTransform();
    };

    const onTouchStart = () => {
      setEnabled(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true, once: true });

    return () => {
      cancelAnimationFrame(rafId);
      root.classList.remove('has-peacock-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] opacity-0 will-change-transform"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    >
      {/* Subtle pink-gold aura shown gently only when hovering interactive elements */}
      <span
        ref={glowRef}
        className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full pointer-events-none transition-[opacity,transform] duration-150"
        style={{
          background:
            'radial-gradient(circle, rgba(232,160,181,0.42) 0%, rgba(216,180,119,0.22) 55%, transparent 78%)',
          opacity: 0,
        }}
      />
      {/* Delicate 26px peacock feather pointer with exact hotspot at tip (2,2) */}
      <svg
        ref={featherRef}
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block -ml-[2px] -mt-[2px] origin-[2px_2px] transition-transform duration-150 drop-shadow-[0_2px_4px_rgba(74,35,52,0.22)]"
      >
        <defs>
          <linearGradient id="pf-barb-pink" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D8B477" />
            <stop offset="52%" stopColor="#E8A0B5" />
            <stop offset="100%" stopColor="#C94F7C" />
          </linearGradient>
          <radialGradient id="pf-eye" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#1B3E60" />
            <stop offset="48%" stopColor="#2A8C8D" />
            <stop offset="76%" stopColor="#D8B477" />
            <stop offset="100%" stopColor="#E8A0B5" stopOpacity="0.15" />
          </radialGradient>
        </defs>

        {/* Soft pastel outer plume silhouette */}
        <path
          d="M2.2 2.2C6.8 3.6 15.2 6.8 21.8 13.4C26.4 18 28.4 23.6 26.8 26.8C23.6 28.4 18 26.4 13.4 21.8C6.8 15.2 3.6 6.8 2.2 2.2Z"
          fill="#FCE8EF"
          fillOpacity="0.88"
          stroke="url(#pf-barb-pink)"
          strokeWidth="0.95"
        />

        {/* Delicate feather barbs */}
        <path
          d="M9.5 6.8C12 8.2 14.5 10.2 16.5 12.6M6.8 9.5C8.2 12 10.2 14.5 12.6 16.5M14.2 9.4C17.2 11 19.8 13.2 21.8 16.2M9.4 14.2C11 17.2 13.2 19.8 16.2 21.8M18.8 23.4C17.2 22.8 15.5 22 14.2 20.8M23.4 18.8C22.8 17.2 22 15.5 20.8 14.2"
          stroke="#D8B477"
          strokeWidth="0.65"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />

        {/* Subtle teal & gold peacock eye */}
        <ellipse
          cx="18.6"
          cy="18.6"
          rx="5.4"
          ry="4.3"
          transform="rotate(45 18.6 18.6)"
          fill="url(#pf-eye)"
        />
        <circle cx="19.3" cy="19.3" r="1.75" fill="#174454" />
        <circle cx="18.5" cy="18.4" r="0.6" fill="#FFF5F8" fillOpacity="0.9" />

        {/* Central muted-gold quill shaft pointing crisply to hotspot (2,2) */}
        <path
          d="M1.8 1.8C7.6 7.4 13.4 13.4 19.4 19.4"
          stroke="#B58944"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="1.9" cy="1.9" r="1.2" fill="#C94F7C" stroke="#FFF5F8" strokeWidth="0.45" />
      </svg>
    </div>
  );
}
