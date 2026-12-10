import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, X, Layers, Code, Sparkles } from 'lucide-react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Juicy',
      category: 'Social & Messaging App',
      image: '/images/juicy.jpg',
      description:
        'Feature-rich communication and social platform ("Made in India. For Everyone.") offering fast messaging, HD voice & video calls, custom contact gesture shortcuts, in-chat sketching, built-in casual games, Jerry AI companion, and multi-device web sync.',
      tags: ['React', 'WebRTC', 'Real-Time Chat', 'AI Integration', 'Cross-Platform'],
      liveUrl: 'https://juicyapp.in/',
    },
    {
      id: 2,
      title: 'ASVPay (Asirvatham Pay)',
      category: 'Cloud Billing & FinTech',
      image: '/images/asvpay.png',
      description:
        'Secure cloud-based billing and GST invoicing platform for growing businesses featuring search-as-you-type product lookup, real-time stock alerts, A4 & thermal printer support, barcode scanning/generation, income statements, and instant WhatsApp receipt sharing.',
      tags: ['React', 'Cloud Billing', 'GST Invoicing', 'Inventory Sync', 'WhatsApp API'],
      liveUrl: 'https://asvpay.com/',
    },
    {
      id: 3,
      title: 'Billing System',
      category: 'Enterprise SaaS App',
      image: '/images/portfolio2.jpg',
      description:
        'A comprehensive POS and invoice management system built for high-volume transactions, automated tax calculations, customer ledgers, and real-time revenue analytics dashboards.',
      tags: ['React', 'Tailwind CSS', 'Node.js', 'Chart.js', 'REST API'],
      liveUrl: '',
    },
    {
      id: 4,
      title: 'Apartment Management System',
      category: 'Property Management SaaS',
      image: '/images/apartment.jpg',
      description:
        'End-to-end residential community and apartment management platform with flat & unit tracking, tenant directories, automated monthly maintenance billing, dues tracking, visitor entry logs, and collection analytics.',
      tags: ['React', 'Node.js', 'Database', 'Tailwind CSS', 'Role-Based Auth'],
      liveUrl: '',
    },
    {
      id: 5,
      title: 'Tank Game',
      category: 'Canvas Arcade Game',
      image: '/images/portfolio3.jpg',
      description:
        'Action-packed 2D arcade Sci-Fi tank battle game featuring custom HTML5 Canvas physics, particle explosion effects, power-up drops, and progressive enemy AI waves.',
      tags: ['JavaScript ES6+', 'HTML5 Canvas', 'Web Audio API', 'Framer Motion'],
      liveUrl: 'https://example.com/tank-game',
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 bg-[#1f242d] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            My <span className="text-[#0ef] drop-shadow-[0_0_10px_#0ef]">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-[#0ef] shadow-[0_0_10px_#0ef] mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Responsive Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative rounded-2xl overflow-hidden group shadow-xl bg-[#323946] border border-[#0ef]/20 hover:border-[#0ef] transition-all duration-500 hover:shadow-[0_0_1.5rem_#0ef]"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Hover Overlay Panel - slides up from bottom (translateY 100% to 0) with radial gradient backdrop */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1f242d] via-[#1f242d]/90 to-transparent flex flex-col justify-end p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/40 via-[#1f242d]/90 to-[#1f242d] pointer-events-none" />

                <div className="relative z-10">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0ef] mb-1 block">
                    {project.category}
                  </span>

                  <h3 className="text-2xl font-bold text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 text-xs line-clamp-3 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="neon-icon-btn w-10 h-10 bg-[#323946] border-[#0ef]"
                      aria-label="View Project Details"
                    >
                      <Eye className="w-5 h-5 text-[#0ef]" />
                    </button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neon-icon-btn w-10 h-10 bg-[#0ef] text-[#1f242d] hover:bg-white"
                        aria-label="Open Live Demo"
                      >
                        <ExternalLink className="w-5 h-5 text-[#1f242d]" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal Preview */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="bg-[#1f242d] border-2 border-[#0ef] shadow-[0_0_30px_#0ef] rounded-2xl max-w-2xl w-full overflow-hidden relative text-left"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 text-slate-300 hover:text-[#0ef] p-2 rounded-full bg-[#323946]/80 backdrop-blur"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="h-64 sm:h-72 w-full overflow-hidden relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f242d] to-transparent" />
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 text-[#0ef] text-sm font-semibold">
                  <Sparkles className="w-4 h-4" />
                  <span>{selectedProject.category}</span>
                </div>

                <h3 className="text-3xl font-extrabold text-white">
                  {selectedProject.title}
                </h3>

                <p className="text-slate-300 text-base leading-relaxed">
                  {selectedProject.description}
                </p>

                {/* Tech tags */}
                <div className="pt-2">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-[#323946] text-[#0ef] border border-[#0ef]/30 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-4">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2 rounded-full border border-slate-600 text-slate-300 hover:text-white"
                  >
                    Close
                  </button>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neon-btn py-2 px-6 gap-2 text-sm"
                    >
                      <span>View Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
