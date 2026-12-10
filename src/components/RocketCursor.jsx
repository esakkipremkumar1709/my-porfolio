import React, { useEffect, useRef } from 'react';
/**
 * RocketCursor
 * - Mouse move pannum bodhu rocket follow pannum, bottom la fire varum
 * - Mouse nindra fire off, rocket last move pannina direction la rotate aagi nikkum
 * - Touch devices la auto hide
 */
export default function RocketCursor() {
  const rocketRef = useRef(null);
  const fireRef = useRef(null);

  useEffect(() => {
    // touch / no-mouse devices la skip
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const rocket = rocketRef.current;
    const fire = fireRef.current;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { x: mouse.x, y: mouse.y };
    const last = { x: mouse.x, y: mouse.y };
    let angle = 0;        // current rotation (deg)
    let targetAngle = 0;  // direction of mouse movement (deg)
    let shown = false;
    let raf;

    const onMove = (e) => {
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      // chinna jitter ignore
      if (Math.hypot(dx, dy) > 3) {
        // rocket image "up" paakkum, so +90
        targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        last.x = e.clientX;
        last.y = e.clientY;
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!shown) {
        shown = true;
        pos.x = mouse.x;
        pos.y = mouse.y;
        rocket.style.opacity = '1';
      }
    };

    const onLeave = () => { rocket.style.opacity = '0'; shown = false; };

    const shortest = (from, to) => ((((to - from) % 360) + 540) % 360) - 180;

    const tick = () => {
      const px = pos.x;
      const py = pos.y;
      pos.x += (mouse.x - pos.x) * 0.18;
      pos.y += (mouse.y - pos.y) * 0.18;

      const speed = Math.hypot(pos.x - px, pos.y - py);
      angle += shortest(angle, targetAngle) * 0.15;

      rocket.style.transform =
        `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) rotate(${angle}deg)`;

      // moving = fire on, stopped = fire off
      const moving = speed > 0.6;
      fire.style.opacity = moving ? '1' : '0';
      fire.style.transform = `scaleY(${moving ? Math.min(0.7 + speed / 12, 1.6) : 0.3})`;

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <style>{`
        @media (pointer: fine) {
          html, body, a, button, [role="button"], input, textarea, select, label { cursor: none !important; }
        }
        @media (pointer: coarse) { .rocket-cursor { display: none !important; } }
        @keyframes rocketFlicker {
          0%, 100% { transform: scale(1, 1); }
          50%      { transform: scale(0.85, 1.2); }
        }
        .rocket-fire-inner { transform-origin: 50% 0; animation: rocketFlicker 0.12s infinite; }
      `}</style>

      <div
        ref={rocketRef}
        className="rocket-cursor"
        style={{
          position: 'fixed', top: 0, left: 0, width: 36, height: 60,
          pointerEvents: 'none', zIndex: 99999, opacity: 0,
          transition: 'opacity 0.2s', willChange: 'transform',
        }}
      >
        <svg viewBox="0 0 36 60" width="36" height="60" style={{ overflow: 'visible' }}>
          {/* fire (bottom) */}
          <g
            ref={fireRef}
            style={{
              transformOrigin: '18px 40px', transformBox: 'view-box',
              opacity: 0, transition: 'opacity 0.12s',
            }}
          >
            <g className="rocket-fire-inner" style={{ transformOrigin: '18px 40px' }}>
              <path d="M11 40 Q18 70 25 40 Z" fill="#ff7a00" />
              <path d="M14 40 Q18 60 22 40 Z" fill="#ffd400" />
              <path d="M16 40 Q18 52 20 40 Z" fill="#fff" />
            </g>
          </g>
          {/* fins */}
          <path d="M9 30 L0 46 L10 40 Z" fill="#0ef" />
          <path d="M27 30 L36 46 L26 40 Z" fill="#0ef" />
          {/* body */}
          <path d="M18 0 C28 10 28 28 26 42 L10 42 C8 28 8 10 18 0 Z" fill="#f1f5f9" />
          {/* nose */}
          <path d="M18 0 C22 4 25 9 26 14 L10 14 C11 9 14 4 18 0 Z" fill="#ff3b5c" />
          {/* window */}
          <circle cx="18" cy="24" r="5" fill="#1f242d" stroke="#0ef" strokeWidth="2" />
          {/* nozzle */}
          <rect x="12" y="42" width="12" height="3" rx="1" fill="#475569" />
        </svg>
      </div>
    </>
  );
}
