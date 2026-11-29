'use client';

import { ArrowDown, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cAccent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cMauve/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-cAccent font-medium mb-4 tracking-wide uppercase text-sm">
            Software Developer · DevSecOps-minded
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cH1 leading-tight mb-6">
            Hi, I&apos;m{' '}
            <span className="gradient-text">Fidel Cedric Odoyo</span>
          </h1>
          <p className="text-lg sm:text-xl text-cMuted max-w-2xl mx-auto mb-8 leading-relaxed">
            I build web apps and developer tools with TypeScript, React,
            Next.js, and Node. I like a clear scope, a working release, and
            knowing what the system does when something goes wrong.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <button onClick={() => scrollTo('projects')} className="btn-primary">
            View Projects
            <ArrowDown size={16} />
          </button>
          <button onClick={() => scrollTo('contact')} className="btn-secondary">
            Get In Touch
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-6"
        >
          <a
            href="https://github.com/Polymerthcedric"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-cSurface/50 border border-cBorder/30 text-cMuted hover:text-cBody hover:border-cAccent/30 transition-all duration-200"
            aria-label="GitHub Polymerthcedric"
            title="@Polymerthcedric"
          >
            <GithubIcon />
          </a>
          <a
            href="https://github.com/fidelcedric"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-cSurface/50 border border-cBorder/30 text-cMuted hover:text-cBody hover:border-cAccent/30 transition-all duration-200"
            aria-label="GitHub fidelcedric"
            title="@fidelcedric"
          >
            <GithubIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/fidel-odoyo"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-cSurface/50 border border-cBorder/30 text-cMuted hover:text-cBody hover:border-cAccent/30 transition-all duration-200"
            aria-label="LinkedIn"
          >
            <LinkedinIcon />
          </a>
          <a
            href="https://www.youtube.com/@askodoyo"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-cSurface/50 border border-cBorder/30 text-cMuted hover:text-cBody hover:border-cAccent/30 transition-all duration-200"
            aria-label="YouTube @askodoyo"
            title="@askodoyo"
          >
            <YoutubeIcon />
          </a>
          <a
            href="mailto:fidelcedricodoyo@gmail.com"
            className="p-3 rounded-xl bg-cSurface/50 border border-cBorder/30 text-cMuted hover:text-cBody hover:border-cAccent/30 transition-all duration-200"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
