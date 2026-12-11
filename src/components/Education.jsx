import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  BookOpen,
  Calendar,
  Award,
  MapPin,
  ShieldAlert,
  Landmark,
} from 'lucide-react';

const EDUCATION_DATA = [
  {
    id: 1,
    level: 'Bachelor of Engineering (B.E.)',
    degree: 'Computer Science and Engineering (CSE)',
    institution: 'St. Mother Theresa Engineering College',
    board: 'Anna University',
    location: 'Vagaikulam, Thoothukudi',
    period: '2021 – 2025',
    score: '8.04 CGPA',
    academicProject: 'Coastal Guard Real-Time Alert System',
    icon: GraduationCap,
  },
  {
    id: 2,
    level: 'Higher Secondary (XII) — HSC',
    degree: 'Vocational — General Mechanical Engineering',
    institution: 'Hindu Higher Secondary School',
    board: 'State Board of Tamil Nadu',
    location: 'Alwarthirunagari, Tamil Nadu',
    period: '2020 – 2021',
    score: '83%',
    academicProject: '',
    icon: BookOpen,
  },
  {
    id: 3,
    level: 'Secondary School (X)',
    degree: 'SSLC — Class X',
    institution: 'Hindu Higher Secondary School',
    board: 'State Board of Tamil Nadu',
    location: 'Alwarthirunagari, Tamil Nadu',
    period: '2018 – 2019',
    score: '66%',
    academicProject: '',
    icon: BookOpen,
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-24 bg-[#1f242d] border-b border-[#323946]/80 text-white relative overflow-hidden"
    >
      {/* Ambient Background Glow */}
      <div className="absolute top-16 right-10 w-72 h-72 bg-[#0ef]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-16 left-10 w-72 h-72 bg-[#0ef]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            My <span className="text-[#0ef] drop-shadow-[0_0_10px_#0ef]">Education</span>
          </h2>
          <div className="w-24 h-1 bg-[#0ef] shadow-[0_0_10px_#0ef] mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Horizontal Timeline Grid */}
        <div className="relative">
          {/* Horizontal Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-6 left-[16.66%] right-[16.66%] h-[2px] bg-gradient-to-r from-[#0ef] via-[#0ef]/60 to-[#0ef]/30 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {EDUCATION_DATA.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex flex-col items-center h-full"
                >
                  {/* Top Horizontal Timeline Node */}
                  <div className="relative z-10 mb-5 w-12 h-12 rounded-full bg-[#1f242d] border-2 border-[#0ef] shadow-[0_0_15px_rgba(0,238,255,0.6)] flex items-center justify-center text-[#0ef]">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Education Card */}
                  <div className="w-full flex-1 flex flex-col justify-between bg-[#323946] border border-[#0ef]/20 hover:border-[#0ef] rounded-2xl p-6 shadow-xl hover:shadow-[0_0_1.5rem_rgba(0,238,255,0.35)] hover:-translate-y-1 transition-all duration-300">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0ef] bg-[#1f242d]/80 border border-[#0ef]/30 px-3 py-1 rounded-full">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.period}
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1f242d] bg-[#0ef] px-3 py-1 rounded-full shadow-[0_0_10px_rgba(0,238,255,0.5)]">
                          <Award className="w-3.5 h-3.5" />
                          {item.score}
                        </span>
                      </div>

                      <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-1">
                        {item.level}
                      </p>

                      <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                        {item.degree}
                      </h3>

                      <div className="space-y-1.5 text-sm text-slate-300">
                        <p className="font-medium text-slate-200">{item.institution}</p>

                        <p className="inline-flex items-center gap-1.5 text-[#0ef] font-medium">
                          <Landmark className="w-4 h-4 shrink-0" />
                          <span>{item.board}</span>
                        </p>

                        {item.location && (
                          <p className="flex items-center gap-1.5 text-slate-400">
                            <MapPin className="w-4 h-4 text-[#0ef] shrink-0" />
                            <span>{item.location}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {item.academicProject && (
                      <div className="mt-5 pt-4 border-t border-slate-600/50">
                        <div className="flex items-start gap-2.5 bg-[#1f242d]/70 border border-[#0ef]/30 rounded-xl px-3.5 py-3">
                          <ShieldAlert className="w-4 h-4 text-[#0ef] shrink-0 mt-0.5" />
                          <div className="text-xs sm:text-sm leading-relaxed">
                            <span className="text-[#0ef] font-semibold">Academic Project: </span>
                            <span className="text-slate-200 font-medium">
                              {item.academicProject}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
