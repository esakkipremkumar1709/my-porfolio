import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Github, Twitter, Download, Eye, X } from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter';
import resumePdf from '../resume/Esakki_prem_Kumar.pdf';

/* ---------- Live particle network background (canvas, no extra deps) ---------- */
function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, raf;
    const mouse = { x: -9999, y: -9999 };
    let particles = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.floor((w * h) / 16000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.8 + 0.6,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
        }
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // gentle mouse repel
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 110 && d > 0) {
          p.x += (dx / d) * 1.6;
          p.y += (dy / d) * 1.6;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,238,255,0.85)';
        ctx.shadowColor = '#0ef';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(0,238,255,${0.18 * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseout', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-70"
      aria-hidden="true"
    />
  );
}

/* ---------- 3D tilting avatar scene with orbiting tech chips ---------- */
const ORBIT_CHIPS = ['React', 'JS', 'CSS', 'Tailwind', 'UI/UX', 'HTML'];

function Avatar3D() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 14 });
  const sy = useSpring(my, { stiffness: 120, damping: 14 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-22, 22]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [18, -18]);

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      className="hero3d-scene"
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onTouchMove={(e) => {
        const t = e.touches[0];
        handleMove({ currentTarget: e.currentTarget, clientX: t.clientX, clientY: t.clientY });
      }}
      onTouchEnd={reset}
    >
      <motion.div className="hero3d-stage" style={{ rotateX, rotateY }}>
        {/* back glow disc */}
        <div className="hero3d-glow" />

        {/* orbit ring with chips (flat plane tilted in 3D) */}
        <div className="hero3d-orbit">
          <div className="hero3d-ring" />
          <div className="hero3d-spin">
            {ORBIT_CHIPS.map((label, i) => (
              <div
                key={label}
                className="hero3d-chip-pos"
                style={{ '--a': `${(360 / ORBIT_CHIPS.length) * i}deg` }}
              >
                <span className="hero3d-chip">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* avatar — fixed, responsive square so the image size is always consistent */}
        <div className="hero3d-avatar">
          <img
            src="/images/home.jpg"
            alt="Esakki PremKumar M Avatar"
            className="w-full h-full object-cover object-top"
            loading="eager"
            draggable={false}
          />
          <div className="hero3d-shine" />
        </div>

        {/* floating 3D cubes */}
        <div className="hero3d-cube c1"><i /><i /><i /><i /><i /><i /></div>
        <div className="hero3d-cube c2"><i /><i /><i /><i /><i /><i /></div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const [showResumeModal, setShowResumeModal] = useState(false);

  useEffect(() => {
    if (!showResumeModal) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setShowResumeModal(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showResumeModal]);

  const typewriterText = useTypewriter([
    'MERN Stack Developer',
    'Full Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'PHP Developer',
    'Web Developer',
    'Android App Developer',
    'Desktop App Developer',
  ]);

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/esakki.premkumar/', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/s_t_a_r_k_p_r_e_m', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/esakki-prem-kumar-m-74b10024b', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/esakkipremkumar1709', label: 'GitHub' },     // replace # with your GitHub URL
    { icon: Twitter, href: 'https://x.com/STARKPREM1709', label: 'Twitter' },   // replace # with your Twitter/X URL
  ];

  return (
    <section
      id="home"
      className="min-h-screen pt-28 pb-16 flex items-center justify-center relative overflow-hidden bg-[#1f242d]"
    >
      <style>{HERO_3D_CSS}</style>

      <ParticleBackground />

      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#0ef]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0ef]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Side Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-start space-y-5 z-10"
        >
          <h3 className="text-lg md:text-xl font-semibold text-slate-200 tracking-wider">
            Hello, it's me
          </h3>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Esakki PremKumar M
          </h1>

          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-200 flex flex-wrap items-center gap-2 min-h-[48px]">
            <span>And I'm a </span>
            <span className="text-[#0ef] drop-shadow-[0_0_12px_rgba(0,238,255,0.8)] border-r-2 border-[#0ef] pr-1 animate-pulse">
              {typewriterText}
            </span>
          </div>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-xl">
            Welcome to my portfolio! I’m Esakki PremKumar M, a passionate Full Stack Developer
            skilled in MERN Stack, frontend, backend, web development, and Android and desktop app
            development, dedicated to crafting visually stunning and highly functional applications.
          </p>

          <div className="flex items-center gap-4 pt-2">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="neon-icon-btn group"
                >
                  <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                </a>
              );
            })}
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href={resumePdf}
              download="Esakki_prem_Kumar.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="neon-btn gap-2 shadow-[0_0_1.5rem_#0ef] hover:shadow-[0_0_2.5rem_#0ef]"
            >
              <Download className="w-5 h-5" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={() => setShowResumeModal(true)}
              className="inline-flex items-center justify-center gap-2 px-[26px] py-[10px] rounded-full border-2 border-[#0ef] text-[#0ef] text-base font-semibold tracking-wider transition-all duration-300 hover:bg-[#0ef] hover:text-[#1f242d] hover:shadow-[0_0_1.5rem_#0ef] hover:-translate-y-0.5 cursor-pointer"
            >
              <Eye className="w-5 h-5" />
              <span>Preview CV</span>
            </button>
          </div>
        </motion.div>

        {/* Right Side — 3D live avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="flex justify-center items-center z-10"
        >
          <Avatar3D />
        </motion.div>
      </div>

      {/* Resume PDF Popup Preview Modal */}
      <AnimatePresence>
        {showResumeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowResumeModal(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1f242d] border-2 border-[#0ef] shadow-[0_0_30px_#0ef] rounded-2xl max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden relative"
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#323946] border-b border-[#0ef]/30">
                <div className="flex items-center gap-2 text-[#0ef] font-semibold">
                  <Eye className="w-5 h-5" />
                  <span>Resume Preview</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowResumeModal(false)}
                  aria-label="Close Resume Preview"
                  className="text-slate-300 hover:text-[#0ef] p-1.5 rounded-full bg-[#1f242d]/80 hover:bg-[#1f242d] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <iframe
                src={resumePdf}
                title="Esakki PremKumar M Resume Preview"
                className="w-full flex-1 bg-white border-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------- Scoped CSS for the 3D scene ---------- */
const HERO_3D_CSS = `
.hero3d-scene{
  /* IMAGE / SCENE SIZE — change these to resize everything */
  --size: 260px;
  width: calc(var(--size) * 1.45);
  height: calc(var(--size) * 1.45);
  perspective: 1000px;
  display:flex; align-items:center; justify-content:center;
  touch-action: pan-y;
}
@media (min-width:640px){ .hero3d-scene{ --size: 290px; } }
@media (min-width:1024px){ .hero3d-scene{ --size: 340px; } }

.hero3d-stage{
  position:relative; width:var(--size); height:var(--size);
  transform-style:preserve-3d;
}
.hero3d-glow{
  position:absolute; inset:-8%; border-radius:50%;
  background: radial-gradient(circle, rgba(0,238,255,.55), rgba(0,238,255,0) 70%);
  filter: blur(26px); transform: translateZ(-60px);
  animation: h3pulse 3.5s ease-in-out infinite;
}
.hero3d-avatar{
  position:absolute; inset:0; border-radius:50%; overflow:hidden;
  border:4px solid #0ef; background:#323946;
  box-shadow:0 0 28px #0ef, inset 0 0 20px rgba(0,238,255,.35);
  transform: translateZ(50px);
  animation: h3float 4s ease-in-out infinite;
}
.hero3d-avatar img{ user-select:none; }
.hero3d-shine{
  position:absolute; inset:0;
  background: linear-gradient(115deg, transparent 35%, rgba(255,255,255,.22) 50%, transparent 65%);
  background-size:250% 100%; animation: h3shine 4.5s linear infinite; pointer-events:none;
}

/* orbit */
.hero3d-orbit{
  position:absolute; inset:-22%;
  transform-style:preserve-3d; transform: rotateX(72deg) translateZ(20px);
}
.hero3d-ring{
  position:absolute; inset:0; border-radius:50%;
  border:2px dashed rgba(0,238,255,.7); box-shadow:0 0 18px rgba(0,238,255,.5);
}
.hero3d-spin{
  position:absolute; inset:0; transform-style:preserve-3d;
  animation: h3spin 16s linear infinite;
}
.hero3d-chip-pos{
  position:absolute; top:50%; left:50%; width:0; height:0;
  transform-style:preserve-3d;
  transform: rotateZ(var(--a)) translateX(calc(var(--size) * .78));
}
.hero3d-chip{
  position:absolute; transform: rotateZ(calc(var(--a) * -1)) rotateX(-72deg) translate(-50%,-50%);
  white-space:nowrap; padding:.3rem .75rem; font-size:.75rem; font-weight:700; letter-spacing:.04em;
  color:#0ef; background:rgba(31,36,45,.9); border:1px solid #0ef; border-radius:999px;
  box-shadow:0 0 12px rgba(0,238,255,.7);
  animation: h3counter 16s linear infinite;
}

/* cubes */
.hero3d-cube{
  position:absolute; width:34px; height:34px; transform-style:preserve-3d;
  animation: h3cube 9s linear infinite;
}
.hero3d-cube i{
  position:absolute; inset:0; border:1.5px solid #0ef; background:rgba(0,238,255,.12);
  box-shadow:0 0 10px rgba(0,238,255,.6);
}
.hero3d-cube i:nth-child(1){ transform: translateZ(17px); }
.hero3d-cube i:nth-child(2){ transform: rotateY(180deg) translateZ(17px); }
.hero3d-cube i:nth-child(3){ transform: rotateY(90deg) translateZ(17px); }
.hero3d-cube i:nth-child(4){ transform: rotateY(-90deg) translateZ(17px); }
.hero3d-cube i:nth-child(5){ transform: rotateX(90deg) translateZ(17px); }
.hero3d-cube i:nth-child(6){ transform: rotateX(-90deg) translateZ(17px); }
.hero3d-cube.c1{ top:2%; left:-6%; translate:0 0 90px; }
.hero3d-cube.c2{ bottom:4%; right:-8%; width:24px; height:24px; animation-duration:12s; animation-direction:reverse; translate:0 0 110px; }

@keyframes h3spin{ to{ transform: rotateZ(360deg); } }
@keyframes h3counter{ to{ rotate: -360deg; } }
@keyframes h3float{ 0%,100%{ transform: translateZ(50px) translateY(0); } 50%{ transform: translateZ(50px) translateY(-16px); } }
@keyframes h3pulse{ 0%,100%{ opacity:.6; } 50%{ opacity:1; } }
@keyframes h3shine{ from{ background-position:200% 0; } to{ background-position:-200% 0; } }
@keyframes h3cube{ from{ transform: rotateX(0) rotateY(0); } to{ transform: rotateX(360deg) rotateY(360deg); } }

@media (prefers-reduced-motion: reduce){
  .hero3d-spin,.hero3d-chip,.hero3d-cube,.hero3d-avatar,.hero3d-glow,.hero3d-shine{ animation:none; }
}
`;