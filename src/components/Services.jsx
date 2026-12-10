import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ExternalLink,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  ShieldCheck,
  Sparkles,
  Pause,
  Play,
  FileCheck,
} from 'lucide-react';

import nptelCertImg from '../Certificate/nptel_page-0001.jpg';
import srmCertImg from '../Certificate/srm.jpeg';
import nanmuthalvanCertImg from '../Certificate/nanmuthalvan.jpeg';
import iconixCertImg from '../Certificate/internship.jpeg';
import codsoftCertImg from '../Certificate/inter2.jpeg';
import pythonCourseCertImg from '../Certificate/python course.jpeg';
import aicteCertImg from '../Certificate/stiphend gov intern.jpeg';

// =========================================================================
// 🎓 CERTIFICATIONS DATA
// =========================================================================
// 💡 HOW TO ADD YOUR OWN CERTIFICATE IMAGES LATER:
// 1. Put your certificate image file in the "src/Certificate/" or "public/images/" folder
// 2. Import it or set the "image" field below with the path
// 3. If "image" is empty or null, a high-tech glowing digital certificate
//    is automatically rendered as a placeholder preview!
// =========================================================================
const CERTIFICATIONS = [
  {
    id: 1,
    title: 'Software Testing (NPTEL Elite)',
    issuer: 'NPTEL • IIT Kharagpur (SWAYAM)',
    issueDate: 'Mar 2026',
    credentialId: 'NPTEL26CS59S1067200898',
    credentialUrl: '',
    image: nptelCertImg,
    category: 'Software Testing',
    description:
      'Elite NPTEL online certification funded by MoE, Govt. of India and offered by IIT Kharagpur, covering software testing principles, test design, and quality verification.',
    skills: ['Software Testing', 'Test Case Design', 'Verification & Validation', 'QA Fundamentals'],
    highlights: 'Elite Certification • Consolidated Score: 60% • 2 Credits',
  },
  {
    id: 2,
    title: "Tech Spectrum '24 Hackathon",
    issuer: 'Ericsson & SRM IST (G-Forge)',
    issueDate: 'Oct 2024',
    credentialId: 'Tech Spectrum ’24',
    credentialUrl: '',
    image: srmCertImg,
    category: 'Hackathon',
    description:
      "Participated in the Tech Spectrum '24 Hackathon conducted by Ericsson and organized by G-Forge Club & Institution's Innovation Council at SRM Institute of Science and Technology, Tiruchirappalli.",
    skills: ['Hackathon', 'Rapid Prototyping', 'Problem Solving', 'Team Collaboration'],
    highlights: 'Conducted by Ericsson • Held on 25th October 2024',
  },
  {
    id: 3,
    title: 'Industrial Metaverse using Mixed Reality (XR)',
    issuer: 'Naan Mudhalvan (TNSDC) & InGage',
    issueDate: 'Sep 2024',
    credentialId: 'NM2024AU00073917',
    credentialUrl: '',
    image: nanmuthalvanCertImg,
    category: 'XR & Metaverse',
    description:
      'Certificate of Achievement under the Government of Tamil Nadu Naan Mudhalvan Scheme (TNSDC), conducted by InGage, for completing Industrial Metaverse using Mixed Reality (XR).',
    skills: ['Mixed Reality (XR)', 'Industrial Metaverse', 'Spatial Computing', 'AR / VR'],
    highlights: 'Issued 20/09/2024 • Digitally signed by Naan Mudhalvan',
  },
  {
    id: 4,
    title: 'Artificial Intelligence using Python',
    issuer: 'Iconix Software Solution',
    issueDate: 'Aug 2024',
    credentialId: 'Internship (Jul–Aug 2024)',
    credentialUrl: '',
    image: iconixCertImg,
    category: 'AI Internship',
    description:
      'Completed a one-month internship training program on Artificial Intelligence using Python from 08-07-2024 to 09-08-2024 at Iconix Software Solution, Tirunelveli.',
    skills: ['Python', 'Artificial Intelligence', 'Machine Learning', 'Applied AI'],
    highlights: 'One-month hands-on AI internship training',
  },
  {
    id: 5,
    title: 'Data Science Virtual Internship',
    issuer: 'CodSoft',
    issueDate: 'Jun 2024',
    credentialId: 'd1bb840',
    credentialUrl: '',
    image: codsoftCertImg,
    category: 'Data Science',
    description:
      'Successfully completed a 4-week virtual internship program in Data Science at CodSoft from 15/05/2024 to 15/06/2024, contributing to practical data science tasks and projects.',
    skills: ['Data Science', 'Python', 'Data Analysis', 'Predictive Modeling'],
    highlights: '4-Week Virtual Internship • Issued 18/06/2024',
  },
  {
    id: 6,
    title: '30 Days Masterclass on Python Programming',
    issuer: 'Pantech e Learning & IETE',
    issueDate: 'Jun 2023',
    credentialId: 'PEL_PYMCPAT_1828',
    credentialUrl: '',
    image: pythonCourseCertImg,
    category: 'Python Programming',
    description:
      'Successfully completed the 30 Days Masterclass on Python Programming organized by Pantech e Learning Pvt Ltd, Chennai in association with IETE from 10.05.2023 to 10.06.2023.',
    skills: ['Python', 'Core Programming', 'Object-Oriented Python', 'Scripting'],
    highlights: '30-Day Intensive Masterclass • May–Jun 2023',
  },
  {
    id: 7,
    title: 'IKS Division Internship Programme',
    issuer: 'Ministry of Education & AICTE',
    issueDate: 'Mar 2022',
    credentialId: 'AICTE-IKS (Jan–Mar 2022)',
    credentialUrl: '',
    image: aicteCertImg,
    category: 'Govt. Internship',
    description:
      'Completed the internship programme from 31st January to 31st March 2022 conducted by the Indian Knowledge System (IKS) Division, Ministry of Education, Govt. of India at AICTE, New Delhi.',
    skills: ['Research & Documentation', 'IKS Programme', 'Analytical Thinking', 'Collaboration'],
    highlights: 'Ministry of Education, Govt. of India @ AICTE, New Delhi',
  },
];

// =========================================================================
// 🎨 DIPLOMA / CERTIFICATE GRAPHIC (High-tech visual fallback & preview)
// =========================================================================
function CertificateGraphic({ cert, isLarge = false }) {
  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between overflow-hidden rounded-xl border border-[#0ef]/40 transition-all select-none ${
        isLarge
          ? 'p-6 sm:p-8 md:p-10 bg-gradient-to-br from-[#151922] via-[#1f242d] to-[#11141a]'
          : 'p-4 sm:p-5 bg-gradient-to-br from-[#1a202c] to-[#151922]'
      }`}
      style={{
        boxShadow: isLarge
          ? '0 0 35px rgba(0,238,255,0.18), inset 0 0 30px rgba(0,238,255,0.06)'
          : '0 8px 25px rgba(0,0,0,0.5)',
      }}
    >
      {/* Decorative Guilloche / Border Grid */}
      <div className="absolute inset-2 sm:inset-3 border border-[#0ef]/25 rounded-lg pointer-events-none" />
      <div className="absolute inset-3 sm:inset-4 border border-dashed border-[#0ef]/15 rounded-md pointer-events-none" />

      {/* Corner Ornaments */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#0ef]" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#0ef]" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#0ef]" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#0ef]" />

      {/* Watermark Logo in background */}
      <div className="absolute right-[-20px] bottom-[-20px] pointer-events-none opacity-5 text-[#0ef]">
        <Award className={isLarge ? 'w-64 h-64' : 'w-36 h-36'} />
      </div>

      {/* Top Header of Certificate */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#0ef]/20 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 sm:p-2 rounded-lg bg-[#0ef]/10 border border-[#0ef]/40 text-[#0ef]">
            <Award className={isLarge ? 'w-6 h-6' : 'w-4 h-4'} />
          </div>
          <div>
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#0ef]">
              Certificate of Achievement
            </span>
            <p className="text-[11px] sm:text-xs text-slate-400 font-medium">
              {cert.issuer}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#0ef]/10 border border-[#0ef]/30 text-[10px] font-mono text-[#0ef]">
          <ShieldCheck className="w-3 h-3" />
          <span>VERIFIED</span>
        </div>
      </div>

      {/* Middle Body */}
      <div className="relative z-10 my-4 text-center">
        <p className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-400 mb-1">
          This is proudly presented to
        </p>
        <h4
          className={`font-extrabold text-white tracking-wide ${
            isLarge ? 'text-xl sm:text-2xl md:text-3xl' : 'text-sm sm:text-base'
          }`}
        >
          Esakki Prem Kumar
        </h4>

        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#0ef] to-transparent mx-auto my-2" />

        <p className="text-[10px] sm:text-xs text-slate-400 mb-1">
          for successfully completing the specialization in
        </p>
        <h3
          className={`font-bold text-[#0ef] drop-shadow-[0_0_8px_rgba(0,238,255,0.4)] ${
            isLarge ? 'text-lg sm:text-xl md:text-2xl' : 'text-xs sm:text-sm line-clamp-1'
          }`}
        >
          {cert.title}
        </h3>
      </div>

      {/* Bottom Footer: Seal, ID & Signatures */}
      <div className="relative z-10 flex items-end justify-between border-t border-[#0ef]/20 pt-3 text-[9px] sm:text-[11px] text-slate-400">
        <div>
          <span className="block text-slate-500 font-mono uppercase text-[8px] sm:text-[9px]">
            Credential ID
          </span>
          <span className="font-mono text-[#0ef]/90 text-[9px] sm:text-[10px]">
            {cert.credentialId}
          </span>
        </div>

        {/* Holographic Seal Emblem */}
        <div className="flex flex-col items-center">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#0ef] bg-[#0ef]/15 flex items-center justify-center shadow-[0_0_12px_rgba(0,238,255,0.5)]">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#0ef]" />
          </div>
          <span className="text-[8px] uppercase tracking-wider text-[#0ef] mt-0.5 font-mono">
            Official Seal
          </span>
        </div>

        <div className="text-right">
          <span className="block text-slate-500 font-mono uppercase text-[8px] sm:text-[9px]">
            Issue Year
          </span>
          <span className="font-mono text-white text-[10px] sm:text-[11px]">
            {cert.issueDate}
          </span>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 🖼️ CERTIFICATE PREVIEW CONTAINER (Handles user image or graphic fallback)
// =========================================================================
function CertificateView({ cert, isLarge = false, onExpand }) {
  const [imgError, setImgError] = useState(false);

  // If user provided an image and it hasn't errored
  if (cert.image && !imgError) {
    return (
      <div className="relative w-full h-full rounded-xl overflow-hidden group cursor-pointer bg-[#151922]">
        <img
          src={cert.image}
          alt={cert.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="neon-btn text-xs py-2 px-4 gap-2 shadow-[0_0_15px_#0ef] pointer-events-none">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Click to Enlarge</span>
          </span>
        </div>
      </div>
    );
  }

  // Fallback high-tech digital certificate
  return (
    <div
      onClick={onExpand}
      className="relative w-full h-full cursor-pointer group"
    >
      <CertificateGraphic cert={cert} isLarge={isLarge} />
      <div className="absolute inset-0 bg-[#0ef]/10 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity flex items-center justify-center backdrop-blur-[2px]">
        <span className="neon-btn text-xs py-2 px-4 gap-1.5 shadow-[0_0_15px_#0ef] pointer-events-none">
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Click to Preview</span>
        </span>
      </div>
    </div>
  );
}

// =========================================================================
// 🚀 MAIN CERTIFICATIONS COMPONENT
// =========================================================================
export default function Services() {
  const [selectedCert, setSelectedCert] = useState(CERTIFICATIONS[0]);
  const [isPaused, setIsPaused] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentIndex = CERTIFICATIONS.findIndex((c) => c.id === selectedCert.id);

  // Move to the next (step = 1) or previous (step = -1) certificate
  const shiftCert = (step) => {
    setSelectedCert((prev) => {
      const i = CERTIFICATIONS.findIndex((c) => c.id === prev.id);
      const next = (i + step + CERTIFICATIONS.length) % CERTIFICATIONS.length;
      return CERTIFICATIONS[next];
    });
  };

  const openPreview = (cert) => {
    setSelectedCert(cert);
    setIsModalOpen(true);
  };

  // Keyboard controls only while the popup is open
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false);
      if (e.key === 'ArrowRight') shiftCert(1);
      if (e.key === 'ArrowLeft') shiftCert(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isModalOpen]);

  return (
    <section
      id="certifications"
      className="py-24 bg-[#1f242d] text-white relative overflow-hidden"
    >
      {/* Anchor tag for backward compatibility with #services navigation links */}
      <span id="services" className="absolute -top-24" />

      {/* Scoped CSS for the continuous infinite row animation */}
      <style>{`
        @keyframes certRowMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .cert-marquee-track {
          display: flex;
          width: max-content;
          animation: certRowMarquee 40s linear infinite;
        }
        .cert-marquee-track.is-paused,
        .cert-marquee-wrapper:hover .cert-marquee-track {
          animation-play-state: paused !important;
        }
      `}</style>

      {/* Cyber Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(0,238,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(0,238,255,0.12)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_75%)]" />

      {/* Ambient Glow Orbs */}
      <div className="absolute top-10 left-10 w-80 h-80 rounded-full bg-[#0ef]/10 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#0ef]/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#323946] border border-[#0ef]/30 text-[#0ef] text-sm font-medium mb-4 shadow-[0_0_15px_rgba(0,238,255,0.2)]">
            <Award className="w-4 h-4" />
            <span>Verified Credentials & Specializations</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            My <span className="text-[#0ef] drop-shadow-[0_0_10px_#0ef]">Certifications</span>
          </h2>
          <div className="w-24 h-1 bg-[#0ef] shadow-[0_0_10px_#0ef] mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* =========================================================================
            AUTO ROW-BASED MOVING CAROUSEL (Infinite Marquee)
            ========================================================================= */}
        <div className="relative">
          {/* Controls Bar */}
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="w-2 h-2 rounded-full bg-[#0ef] animate-ping" />
              <span>Auto-Scrolling Showcase ({CERTIFICATIONS.length} Credentials)</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPaused((prev) => !prev)}
                className="flex items-center gap-1.5 px-3 py-1 text-xs rounded-lg bg-[#323946] hover:bg-[#0ef]/20 border border-[#0ef]/30 text-slate-300 hover:text-[#0ef] transition-colors"
                title={isPaused ? 'Resume auto scroll' : 'Pause auto scroll'}
              >
                {isPaused ? <Play className="w-3.5 h-3.5 text-[#0ef]" /> : <Pause className="w-3.5 h-3.5 text-[#0ef]" />}
                <span>{isPaused ? 'Play Scroll' : 'Pause Scroll'}</span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => shiftCert(-1)}
                  className="p-1.5 rounded-lg bg-[#323946] hover:bg-[#0ef] text-slate-300 hover:text-[#1f242d] border border-[#0ef]/30 transition-all cursor-pointer"
                  title="Previous Certificate"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => shiftCert(1)}
                  className="p-1.5 rounded-lg bg-[#323946] hover:bg-[#0ef] text-slate-300 hover:text-[#1f242d] border border-[#0ef]/30 transition-all cursor-pointer"
                  title="Next Certificate"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Marquee Track Viewport (no edge overlays, no outline box) */}
          <div className="cert-marquee-wrapper relative overflow-hidden py-4">
            {/* Continuous Marquee Track: Double-rendered for infinite seamless loop */}
            <div className={`cert-marquee-track ${isPaused ? 'is-paused' : ''}`}>
              {[...CERTIFICATIONS, ...CERTIFICATIONS].map((cert, idx) => {
                const isSelected = selectedCert.id === cert.id;
                return (
                  <div
                    key={`${cert.id}-${idx}`}
                    onClick={() => openPreview(cert)}
                    className="w-[290px] sm:w-[340px] md:w-[380px] flex-shrink-0 px-3 cursor-pointer"
                  >
                    <div
                      className={`relative rounded-xl p-3 sm:p-4 transition-colors duration-300 bg-[#323946] border ${
                        isSelected
                          ? 'border-[#0ef] shadow-[0_0_20px_#0ef] bg-[#252b36]'
                          : 'border-[#0ef]/20 hover:border-[#0ef]/70 hover:shadow-[0_0_12px_rgba(0,238,255,0.3)]'
                      }`}
                    >
                      {/* Mini Certificate Card Visual */}
                      <div className="w-full h-36 sm:h-44 mb-3 rounded-lg overflow-hidden">
                        <CertificateView
                          cert={cert}
                          isLarge={false}
                          onExpand={() => openPreview(cert)}
                        />
                      </div>

                      {/* Header Info */}
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-400 mb-1">
                        <span className="text-[#0ef] font-mono text-[11px] truncate">
                          {cert.issuer}
                        </span>
                        <span className="flex items-center gap-1 text-[11px]">
                          <Calendar className="w-3 h-3 text-[#0ef]" />
                          {cert.issueDate}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1">
                        {cert.title}
                      </h3>

                      <p className="text-slate-300 text-xs line-clamp-2 mt-1 leading-relaxed">
                        {cert.description}
                      </p>

                      <div className="mt-3 pt-2.5 border-t border-[#0ef]/15 flex items-center justify-between text-xs">
                        <span className="text-[11px] text-[#0ef] font-mono">
                          {cert.category}
                        </span>
                        <span className="text-slate-400 hover:text-[#0ef] flex items-center gap-1 text-[11px] font-medium">
                          <span>View Detail</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          POPUP CERTIFICATE PREVIEW
          ========================================================================= */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#1f242d] border-2 border-[#0ef] shadow-[0_0_40px_rgba(0,238,255,0.4)] rounded-2xl sm:rounded-3xl p-5 sm:p-8 overflow-hidden text-left"
              role="dialog"
              aria-modal="true"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-[#323946] text-slate-300 hover:text-[#0ef] hover:border-[#0ef] border border-transparent transition-all cursor-pointer"
                aria-label="Close Preview"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex items-center gap-3 mb-6 pr-12">
                <div className="p-2.5 rounded-xl bg-[#0ef]/10 border border-[#0ef] text-[#0ef]">
                  <FileCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#0ef] font-mono">
                    Official Credential Preview • {selectedCert.issuer}
                  </p>
                </div>
              </div>

              {/* Certificate Viewport with prev / next */}
              <div className="relative">
                <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden mb-6 border border-[#0ef]/40 shadow-inner">
                  {selectedCert.image ? (
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.title}
                      className="w-full h-full object-contain bg-[#12151c]"
                    />
                  ) : (
                    <CertificateGraphic cert={selectedCert} isLarge={true} />
                  )}
                </div>

                <button
                  onClick={() => shiftCert(-1)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-[#1f242d]/90 hover:bg-[#0ef] text-white hover:text-[#1f242d] border border-[#0ef]/40 transition-all"
                  title="Previous Certificate"
                  aria-label="Previous Certificate"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => shiftCert(1)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-[#1f242d]/90 hover:bg-[#0ef] text-white hover:text-[#1f242d] border border-[#0ef]/40 transition-all"
                  title="Next Certificate"
                  aria-label="Next Certificate"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Bottom Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#0ef]/20">
                <div className="text-xs text-slate-400 font-mono text-center sm:text-left">
                  <span>Credential ID: </span>
                  <span className="text-[#0ef] font-bold">{selectedCert.credentialId}</span>
                  <span className="mx-2">•</span>
                  <span>Issued: {selectedCert.issueDate}</span>
                  <span className="mx-2">•</span>
                  <span>{currentIndex + 1} of {CERTIFICATIONS.length}</span>
                </div>

                <div className="flex items-center gap-3">
                  {selectedCert.credentialUrl && (
                    <a
                      href={selectedCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#323946] hover:bg-[#0ef]/20 border border-[#0ef]/40 text-slate-200 hover:text-[#0ef] text-xs font-semibold transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Verify Credential</span>
                    </a>
                  )}

                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="neon-btn text-xs py-2.5 px-6"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}