import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    const homeSection = document.getElementById('home');
    if (homeSection) {
      homeSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1f242d] border-t border-[#323946] py-8 px-6 md:px-12 text-slate-300 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Copyright Text */}
        <p className="text-sm md:text-base font-medium text-center md:text-left">
          Copyright &copy; 2025 by <span className="text-[#0ef] font-semibold">Prem</span> | All Rights Reserved.
        </p>

        {/* Scroll-To-Top Button */}
        <a
          href="#home"
          onClick={scrollToTop}
          className="neon-icon-btn shadow-[0_0_10px_#0ef] group"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  );
}
