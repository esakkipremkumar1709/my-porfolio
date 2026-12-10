import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ChevronDown, ChevronUp, Sparkles, Code2, Palette, Rocket } from 'lucide-react';

/* ---------- 3D tilt image card with floating badges ---------- */
const BADGES = [
  { icon: Code2, label: 'MERN Stack', cls: 'ab3d-b1', z: 90 },
  { icon: Palette, label: 'App Development', cls: 'ab3d-b2', z: 120 },
  { icon: Rocket, label: 'Maintenance', cls: 'ab3d-b3', z: 100 },
];

function AboutImage3D() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 130, damping: 15 });
  const sy = useSpring(my, { stiffness: 130, damping: 15 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [14, -14]);
  // moving light that follows the pointer
  const glareX = useTransform(sx, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(sy, [-0.5, 0.5], ['0%', '100%']);
  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,.28), transparent 55%)`
  );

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
      className="ab3d-scene"
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onTouchMove={(e) => {
        const t = e.touches[0];
        handleMove({ currentTarget: e.currentTarget, clientX: t.clientX, clientY: t.clientY });
      }}
      onTouchEnd={reset}
    >
      <div className="ab3d-sway">
      <motion.div className="ab3d-stage" style={{ rotateX, rotateY }}>
        {/* glow behind card */}
        <div className="ab3d-glow" />

        {/* image card — fixed aspect ratio so the size is always consistent */}
        <div className="ab3d-card">
          <img
            src="/images/about.jpg"
            alt="Esakki PremKumar M About"
            className="w-full h-full object-cover object-top"
            loading="lazy"
            draggable={false}
          />
          <motion.div
            className="ab3d-glare"
            style={{ background: glareBg }}
          />
          <div className="ab3d-scan" />
        </div>

        {/* corner brackets (floating frame) */}
        <span className="ab3d-corner tl" />
        <span className="ab3d-corner tr" />
        <span className="ab3d-corner bl" />
        <span className="ab3d-corner br" />

        {/* floating 3D badges */}
        {BADGES.map(({ icon: Icon, label, cls, z }) => (
          <div key={label} className={`ab3d-badge ${cls}`} style={{ '--z': `${z}px` }}>
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </div>
        ))}
      </motion.div>
      </div>
    </div>
  );
}

export default function About() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section
      id="about"
      className="py-24 bg-[#323946] text-white relative overflow-hidden"
    >
      <style>{ABOUT_3D_CSS}</style>

      {/* Live background orbs */}
      <div className="ab3d-orb o1" />
      <div className="ab3d-orb o2" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side Image (3D) */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <AboutImage3D />
          </motion.div>

          {/* Right Side Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-6"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white flex items-center gap-3">
                About <span className="text-[#0ef] drop-shadow-[0_0_10px_#0ef]">Me</span>
              </h2>
              <h3 className="text-xl md:text-2xl font-semibold text-slate-300 mt-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#0ef] animate-pulse" />
                Full Stack Developer
              </h3>
            </div>

            <p className="text-slate-300 text-base md:text-lg leading-relaxed">
              I am a dedicated Software Developer with hands-on experience in MERN Stack development,
              web and application development, and ongoing application maintenance. I enjoy building
              responsive, user-friendly applications and turning business requirements into reliable
              digital solutions using modern technologies.
            </p>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4 text-slate-300 text-base md:text-lg leading-relaxed border-l-2 border-[#0ef] pl-4 bg-[#1f242d]/40 p-4 rounded-r-xl overflow-hidden"
                >
                  <p>
                    My technical skill set includes MongoDB, Express.js, React.js, Node.js, JavaScript,
                    HTML, CSS, and responsive UI development. I have experience working on application
                    features, integrating frontend and backend functionality, and improving existing interfaces.
                  </p>
                  <p>
                    Along with development, I work on application updates, website content management,
                    bug fixing, debugging, and feature improvements. I value clean code, problem-solving,
                    teamwork, continuous learning, and delivering quality work within project requirements.
                    I am eager to contribute to a development team, take ownership of assigned tasks,
                    and grow by working on real-world software projects.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="neon-btn gap-2 cursor-pointer select-none"
              >
                <span>{isExpanded ? 'See Less' : 'Read More'}</span>
                {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Scoped CSS for the 3D image scene ---------- */
const ABOUT_3D_CSS = `
.ab3d-scene{
  /* IMAGE SIZE — change --w to resize (height follows the 4:5 ratio) */
  --w: 270px;
  width: calc(var(--w) * 1.3);
  height: calc(var(--w) * 1.25 * 1.2);
  perspective: 1100px;
  display:flex; align-items:center; justify-content:center;
  touch-action: pan-y;
}
@media (min-width:640px){ .ab3d-scene{ --w: 320px; } }
@media (min-width:1024px){ .ab3d-scene{ --w: 360px; } }

.ab3d-stage{
  position:relative; width:var(--w); aspect-ratio:4/5;
  transform-style:preserve-3d;
}
.ab3d-sway{ transform-style:preserve-3d; animation: ab3sway 7s ease-in-out infinite; }
.ab3d-glow{
  position:absolute; inset:-6%; border-radius:28px;
  background: linear-gradient(135deg,#0ef,#06b6d4);
  filter: blur(30px); opacity:.45; transform: translateZ(-50px);
  animation: ab3pulse 3.5s ease-in-out infinite;
}
.ab3d-card{
  position:absolute; inset:0; border-radius:20px; overflow:hidden;
  border:2px solid #0ef; background:#1f242d;
  box-shadow:0 0 24px rgba(0,238,255,.5);
  transform: translateZ(30px);
}
.ab3d-glare{ position:absolute; inset:0; pointer-events:none; }
.ab3d-scan{
  position:absolute; left:0; right:0; height:70px; pointer-events:none;
  background: linear-gradient(to bottom, transparent, rgba(0,238,255,.22), transparent);
  animation: ab3scan 4.5s linear infinite;
}

/* floating corner frame */
.ab3d-corner{
  position:absolute; width:34px; height:34px; border:3px solid #0ef;
  filter: drop-shadow(0 0 6px #0ef); transform: translateZ(70px);
}
.ab3d-corner.tl{ top:-14px; left:-14px; border-right:0; border-bottom:0; border-radius:10px 0 0 0; }
.ab3d-corner.tr{ top:-14px; right:-14px; border-left:0; border-bottom:0; border-radius:0 10px 0 0; }
.ab3d-corner.bl{ bottom:-14px; left:-14px; border-right:0; border-top:0; border-radius:0 0 0 10px; }
.ab3d-corner.br{ bottom:-14px; right:-14px; border-left:0; border-top:0; border-radius:0 0 10px 0; }

/* badges */
.ab3d-badge{
  position:absolute; display:flex; align-items:center; gap:.4rem;
  padding:.4rem .8rem; font-size:.75rem; font-weight:700; white-space:nowrap;
  color:#0ef; background:rgba(31,36,45,.92); border:1px solid #0ef; border-radius:999px;
  box-shadow:0 0 14px rgba(0,238,255,.65);
  transform: translateZ(var(--z));
  animation: ab3bob 4s ease-in-out infinite;
}
.ab3d-b1{ top:8%; left:-14%; }
.ab3d-b2{ top:46%; right:-16%; animation-delay:-1.3s; }
.ab3d-b3{ bottom:8%; left:-8%; animation-delay:-2.6s; }
@media (max-width:480px){
  .ab3d-b1{ left:-6%; } .ab3d-b2{ right:-6%; } .ab3d-b3{ left:-4%; }
}

/* background orbs */
.ab3d-orb{ position:absolute; border-radius:50%; filter:blur(60px); pointer-events:none; }
.ab3d-orb.o1{ width:18rem; height:18rem; top:-4rem; right:-4rem; background:rgba(0,238,255,.12); animation: ab3drift 12s ease-in-out infinite; }
.ab3d-orb.o2{ width:22rem; height:22rem; bottom:-6rem; left:-6rem; background:rgba(0,238,255,.08); animation: ab3drift 15s ease-in-out infinite reverse; }

@keyframes ab3sway{ 0%,100%{ transform: rotateY(-6deg) rotateX(2deg); } 50%{ transform: rotateY(6deg) rotateX(-2deg); } }
@keyframes ab3pulse{ 0%,100%{ opacity:.3; } 50%{ opacity:.6; } }
@keyframes ab3scan{ from{ top:-80px; } to{ top:100%; } }
@keyframes ab3bob{ 0%,100%{ translate:0 0; } 50%{ translate:0 -12px; } }
@keyframes ab3drift{ 0%,100%{ transform: translate(0,0); } 50%{ transform: translate(30px,25px); } }

@media (prefers-reduced-motion: reduce){
  .ab3d-sway,.ab3d-glow,.ab3d-scan,.ab3d-badge,.ab3d-orb{ animation:none; }
}
`;