import { Fragment } from 'react';
import { experiences } from '../data/experiences';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-inkborder relative overflow-hidden">
      <Reveal className="max-w-6xl mx-auto px-6 relative">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none"
        >
          02
        </span>
        <p className="text-xs uppercase tracking-widest text-signal mb-3 font-medium">Experience</p>
        <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-16 text-bone">
          Career Timeline
        </h2>
        <div className="relative border-l border-inkborder ml-1.5 space-y-14">
          {experiences.map((exp, index) => (
            <article key={index} className="relative pl-10">
              <span className="absolute -left-[7px] top-1.5 w-3 h-3 bg-signal rounded-full ring-4 ring-ink"></span>
              <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-2">
                <div className="flex-1">
                  {exp.progression ? (
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
                      {exp.progression.map((stage, i) => (
                        <Fragment key={stage}>
                          {i > 0 && <span className="text-muted text-sm">→</span>}
                          <h3
                            className={`font-heading font-semibold ${i === exp.progression.length - 1 ? 'text-bone text-xl' : 'text-muted text-base'}`}
                          >
                            {stage}
                          </h3>
                        </Fragment>
                      ))}
                    </div>
                  ) : (
                    <h3 className="font-heading text-xl font-semibold text-bone mb-1">
                      {exp.title}
                    </h3>
                  )}
                  <h4 className="text-base text-muted">{exp.company}</h4>
                </div>
                <div className="md:text-right">
                  <time className="text-muted text-sm font-medium block mb-1">{exp.period}</time>
                  <span className="text-xs text-signal border border-signal/40 px-2 py-0.5">
                    {exp.type}
                  </span>
                </div>
              </div>
              <ul className="space-y-2" role="list">
                {exp.highlights.map((highlight, i) => (
                  <li key={i} className="text-bone/80 flex items-start text-[15px] leading-relaxed">
                    <span className="text-signal mr-3 flex-shrink-0">—</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
