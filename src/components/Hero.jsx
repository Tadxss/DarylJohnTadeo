import { motion as Motion, useReducedMotion } from 'motion/react';
import { Award, Github, Globe, Linkedin, MapPin } from 'lucide-react';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="hero" className="min-h-screen flex items-center relative pt-28 lg:pt-16 pb-16">
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-start">
          <Motion.div
            className="text-left"
            initial={shouldReduceMotion ? 'show' : 'hidden'}
            animate="show"
            variants={container}
          >
            <Motion.div
              variants={item}
              className="inline-flex items-center gap-2 border border-inkborder px-3 py-1.5 text-xs uppercase tracking-widest text-muted mb-8"
            >
              <span className="h-1.5 w-1.5 bg-signal"></span>
              Available for remote engineering roles
            </Motion.div>
            <Motion.h1
              variants={item}
              className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-bone mb-6 leading-[1.15] border-l-2 border-inkborder pl-5"
            >
              Software Engineer building full-stack products end to end, faster with AI.
            </Motion.h1>
            <Motion.h2
              variants={item}
              className="text-lg md:text-xl text-muted mb-6 leading-relaxed pl-5"
            >
              Full Stack & AI-Assisted Engineering · 4+ years remote | React, Next.js, Node.js, AWS
            </Motion.h2>
            <Motion.p
              variants={item}
              className="text-base md:text-lg text-muted/90 max-w-2xl leading-relaxed pl-5"
            >
              4+ years owning architecture decisions, code reviews, CI/CD, and production
              infrastructure across four remote engineering teams — not just writing code, but
              making sure the right code ships. I build daily with Claude Code and Cursor as core
              tools, using AI-assisted workflows to move from idea to production faster without
              cutting corners on quality.
            </Motion.p>

            <Motion.div variants={item} className="flex flex-wrap gap-3 mt-9 pl-5">
              <a
                href="/Daryl_Tadeo_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-signal hover:bg-signal/90 text-ink px-5 py-2.5 rounded-sm transition-colors duration-200 text-sm font-semibold"
              >
                <Award size={18} />
                View Resume
              </a>
              <a
                href="https://github.com/Tadxss"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-inkborder hover:border-bone/40 px-5 py-2.5 rounded-sm transition-colors duration-200 text-sm font-medium text-bone"
              >
                <Github size={18} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/daryljohntadeo/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-inkborder hover:border-bone/40 px-5 py-2.5 rounded-sm transition-colors duration-200 text-sm font-medium text-bone"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
            </Motion.div>

            <Motion.div
              variants={item}
              className="flex flex-wrap items-center gap-6 text-sm text-muted mt-10 pl-5"
            >
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Orani, Bataan</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={16} />
                <span>Open to remote, worldwide</span>
              </div>
            </Motion.div>
          </Motion.div>

          <div className="bg-inklight border border-inkborder p-8">
            <p className="text-xs uppercase tracking-widest text-signal mb-5 font-medium">
              How I work
            </p>
            <div className="space-y-5">
              <div className="border-l-2 border-inkborder pl-4">
                <div className="font-heading font-semibold text-bone mb-1">
                  Technical leadership
                </div>
                <div className="text-muted text-sm leading-relaxed">
                  Sprint planning, code review, and mentoring across remote engineering teams.
                </div>
              </div>
              <div className="border-l-2 border-inkborder pl-4">
                <div className="font-heading font-semibold text-bone mb-1">
                  AI-assisted engineering
                </div>
                <div className="text-muted text-sm leading-relaxed">
                  Claude Code and Cursor woven into daily development, prompting and reviewing
                  AI-generated code like a senior would.
                </div>
              </div>
              <div className="border-l-2 border-inkborder pl-4">
                <div className="font-heading font-semibold text-bone mb-1">Full-stack delivery</div>
                <div className="text-muted text-sm leading-relaxed">
                  React, Next.js, and Node.js/Lambda, with Playwright coverage for regression risk.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
