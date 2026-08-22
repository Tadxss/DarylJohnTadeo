import { motion as Motion } from 'motion/react';
import { CheckCircle2, ExternalLink, Github, Lightbulb } from 'lucide-react';
import { projects, sideProjects } from '../data/projects';
import Reveal from './Reveal';

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-inkborder relative overflow-hidden">
      <Reveal className="max-w-6xl mx-auto px-6 relative">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none"
        >
          04
        </span>
        <p className="text-xs uppercase tracking-widest text-signal mb-3 font-medium">Projects</p>
        <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-4 text-bone">
          Selected Work
        </h2>
        <p className="text-muted mb-16 max-w-2xl">
          Most of my professional work is under proprietary company codebases, so these are the
          projects I can show in full — built and shipped on my own time.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Motion.article
              key={index}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className={`p-8 border transition-colors duration-300 flex flex-col ${project.isFeatured ? 'border-signal/60 bg-signal/5' : 'border-inkborder hover:border-bone/30'}`}
            >
              <header className="flex items-start justify-between mb-4 gap-3">
                <h3 className="font-heading text-xl font-semibold text-bone">{project.title}</h3>
                <div className="flex flex-wrap items-center gap-2">
                  {project.isFeatured && (
                    <span className="flex-shrink-0 flex items-center gap-1 text-xs font-medium text-signal border border-signal/40 px-2 py-1">
                      <CheckCircle2 size={12} aria-hidden="true" /> Live
                    </span>
                  )}
                  {project.isConcept && (
                    <span className="flex-shrink-0 flex items-center gap-1 text-xs font-medium text-muted border border-inkborder px-2 py-1">
                      <Lightbulb size={12} aria-hidden="true" /> Concept
                    </span>
                  )}
                </div>
              </header>
              <p className="text-bone/80 mb-5 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-5" role="list" aria-label="Technologies used">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-muted border border-inkborder px-2 py-1 text-xs"
                    role="listitem"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <ul className="space-y-1.5 mb-6" role="list" aria-label="Project features">
                {project.features.map((feature, i) => (
                  <li key={i} className="text-sm text-bone/70 flex items-start">
                    <span className="text-signal mr-2 flex-shrink-0" aria-hidden="true">
                      —
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <footer className="flex justify-between items-center border-t border-inkborder pt-5 mt-auto">
                <a
                  href={project.landingLink || project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                    project.isConcept && !project.landingLink
                      ? 'text-muted cursor-not-allowed pointer-events-none'
                      : 'text-bone hover:text-signal'
                  }`}
                  aria-label={`View landing page of ${project.title}`}
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  {project.landingLink
                    ? 'Landing Page'
                    : project.isConcept
                      ? 'In Planning'
                      : 'Try It Live'}
                </a>
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 text-sm font-medium transition-colors ${project.isConcept ? 'text-muted cursor-not-allowed pointer-events-none' : 'text-muted hover:text-bone'}`}
                  aria-label={`View source code of ${project.title}`}
                >
                  <Github size={16} aria-hidden="true" />
                  {project.isConcept ? 'Pre-seed' : 'Code'}
                </a>
              </footer>
            </Motion.article>
          ))}
        </div>

        <div className="mt-8 p-6 border border-inkborder">
          <h3 className="text-xs uppercase tracking-widest text-muted mb-5">
            Also shipped — small tools, built solo
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sideProjects.map((project, index) => (
              <div key={index} className="border border-inkborder p-4">
                <h4 className="font-heading font-semibold text-bone text-sm mb-1">
                  {project.title}
                </h4>
                <p className="text-xs text-muted mb-3 leading-relaxed">{project.description}</p>
                <div className="flex items-center gap-3 text-xs">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-bone hover:text-signal"
                  >
                    <ExternalLink size={12} aria-hidden="true" /> Demo
                  </a>
                  <a
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-muted hover:text-bone"
                  >
                    <Github size={12} aria-hidden="true" /> Code
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
