import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  FileCode,
  FileType,
  Atom,
  Terminal,
  Coffee,
  Code2,
  Wind,
  GitBranch,
  Server,
  Database,
  Braces,
  Globe,
  Component,
  Smartphone,
} from 'lucide-react';

const skills = [
  { name: 'HTML5', icon: FileCode, color: 'from-orange-500 to-amber-500', description: 'Semantic markup, accessibility & Web Vitals' },
  { name: 'CSS3', icon: FileType, color: 'from-blue-500 to-cyan-500', description: 'Flexbox, Grid, Animations & Custom Variables' },
  { name: 'JavaScript', icon: Code2, color: 'from-amber-400 to-yellow-500', description: 'ES6+, Async/Await, DOM & Modular Architecture' },
  { name: 'React', icon: Atom, color: 'from-cyan-400 to-blue-600', description: 'Vite, Hooks, Context API & Framer Motion' },
  { name: 'Node.js', icon: Server, color: 'from-green-500 to-emerald-600', description: 'REST APIs, Authentication & Server-side Logic' },
  { name: 'Express.js', icon: Globe, color: 'from-slate-400 to-slate-600', description: 'Routing, Middleware & Backend Architecture' },
  { name: 'MongoDB', icon: Database, color: 'from-green-400 to-lime-500', description: 'Schema Design, Aggregation & Data Modeling' },
  { name: 'PHP', icon: Braces, color: 'from-indigo-500 to-violet-600', description: 'Server Scripting, MySQL & Web Applications' },
  { name: 'Bootstrap', icon: Component, color: 'from-purple-500 to-fuchsia-600', description: 'Responsive Grids, Components & Layouts' },
  { name: 'Tailwind CSS', icon: Wind, color: 'from-sky-400 to-cyan-400', description: 'Custom Design Tokens, Responsive Grids & Utility-First' },
  { name: 'Capacitor (Android)', icon: Smartphone, color: 'from-teal-400 to-emerald-500', description: 'Hybrid Android App Development & Native Plugins' },
  { name: 'Python', icon: Terminal, color: 'from-yellow-400 to-blue-500', description: 'Data Structures, Scripting & Backend APIs' },
  { name: 'Java', icon: Coffee, color: 'from-red-500 to-orange-600', description: 'Object Oriented Programming & Core Algorithms' },
  { name: 'Git & GitHub', icon: GitBranch, color: 'from-rose-500 to-orange-500', description: 'Version Control, CI/CD Workflows & Collaboration' },
];

// Split skills into two rows: row 1 moves left, row 2 moves right
const half = Math.ceil(skills.length / 2);
const rowOne = skills.slice(0, half);
const rowTwo = skills.slice(half);

/* ---------- One 3D tilt skill card ---------- */
function SkillCard({ skill }) {
  const Icon = skill.icon;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 160, damping: 16 });
  const sy = useSpring(my, { stiffness: 160, damping: 16 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [14, -14]);
  const glareBg = useTransform(
    [sx, sy],
    ([x, y]) =>
      `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(0,238,255,.25), transparent 60%)`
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
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="sk3d-card group h-full"
      >
        <motion.div className="sk3d-glare" style={{ background: glareBg }} />
        <div className={`sk3d-accent bg-gradient-to-r ${skill.color}`} />

        <div style={{ transformStyle: 'preserve-3d' }}>
          <div
            className="flex items-center mb-4"
            style={{ transform: 'translateZ(45px)' }}
          >
            <div className="sk3d-icon p-3 rounded-xl bg-[#323946] text-[#0ef] border border-[#0ef]/30 group-hover:bg-[#0ef] group-hover:text-[#1f242d] transition-colors duration-300 shadow-[0_0_10px_rgba(0,238,255,0.3)]">
              <Icon className="w-7 h-7" />
            </div>
          </div>

          <h3
            className="text-xl font-bold text-white mb-2 group-hover:text-[#0ef] transition-colors whitespace-nowrap"
            style={{ transform: 'translateZ(30px)' }}
          >
            {skill.name}
          </h3>

          <p
            className="text-xs text-slate-300 leading-relaxed"
            style={{ transform: 'translateZ(18px)' }}
          >
            {skill.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- One moving row ---------- */
function SkillRow({ items, direction, rowId }) {
  // Duplicate the items so the loop is seamless
  const loop = [...items, ...items];
  return (
    <div className="sk-row-wrapper relative overflow-hidden py-4">
      <div
        className={`sk-row-track ${direction === 'left' ? 'sk-move-left' : 'sk-move-right'} ${rowId}`}
      >
        {loop.map((skill, idx) => (
          <div
            key={`${skill.name}-${idx}`}
            className="sk-item flex-shrink-0 w-[260px] sm:w-[280px] px-3"
          >
            <SkillCard skill={skill} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-[#323946] text-white relative overflow-hidden"
    >
      <style>{SKILLS_CSS}</style>

      <div className="sk3d-orb o1" />
      <div className="sk3d-orb o2" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            My <span className="text-[#0ef] drop-shadow-[0_0_10px_#0ef]">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-[#0ef] shadow-[0_0_10px_#0ef] mx-auto mt-4 rounded-full" />
        </motion.div>
      </div>

      {/* Two moving rows (full width, edge to edge) */}
      <div className="sk-rows relative z-10 space-y-2">
        <SkillRow items={rowOne} direction="left" rowId="sk-row-1" />
        <SkillRow items={rowTwo} direction="right" rowId="sk-row-2" />
      </div>
    </section>
  );
}

/* ---------- Scoped CSS ---------- */
const SKILLS_CSS = `
/* row movement */
@keyframes skMoveLeft {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@keyframes skMoveRight {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}
.sk-row-track {
  display: flex;
  width: max-content;
}
.sk-move-left {
  animation: skMoveLeft 40s linear infinite;
}
.sk-move-right {
  animation: skMoveRight 40s linear infinite;
}
.sk-row-wrapper:hover .sk-row-track {
  animation-play-state: paused;
}

/* card */
.sk3d-card{
  position:relative; display:flex; flex-direction:column; justify-content:space-between;
  padding:1.5rem; border-radius:1rem; background:#1f242d;
  border:1px solid rgba(0,238,255,.2); overflow:visible;
  box-shadow:0 10px 25px rgba(0,0,0,.35);
  transition: border-color .3s, box-shadow .3s;
  will-change: transform;
}
.sk3d-card:hover{ border-color:#0ef; box-shadow:0 0 1.1rem #0ef, 0 18px 36px rgba(0,0,0,.5); }
.sk3d-glare{ position:absolute; inset:0; border-radius:inherit; pointer-events:none; opacity:0; transition:opacity .3s; }
.sk3d-card:hover .sk3d-glare{ opacity:1; }
.sk3d-accent{
  position:absolute; top:0; left:12%; right:12%; height:3px; border-radius:0 0 6px 6px;
  opacity:.85; filter: drop-shadow(0 0 6px rgba(0,238,255,.6));
}

/* background orbs */
.sk3d-orb{ position:absolute; border-radius:50%; filter:blur(70px); pointer-events:none; }
.sk3d-orb.o1{ width:20rem; height:20rem; top:-6rem; right:-5rem; background:rgba(0,238,255,.1); animation: sk3drift 14s ease-in-out infinite; }
.sk3d-orb.o2{ width:24rem; height:24rem; bottom:-8rem; left:-6rem; background:rgba(0,238,255,.07); animation: sk3drift 18s ease-in-out infinite reverse; }
@keyframes sk3drift{ 0%,100%{ transform:translate(0,0); } 50%{ transform:translate(36px,28px); } }

@media (hover:none){ .sk3d-glare{ display:none; } }
@media (prefers-reduced-motion: reduce){
  .sk3d-orb, .sk-move-left, .sk-move-right { animation: none; }
}
`;