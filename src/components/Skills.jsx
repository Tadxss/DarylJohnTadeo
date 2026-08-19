import { motion as Motion } from 'motion/react';
import { skills } from '../data/skills';
import Reveal from './Reveal';

function SkillGroup({ title, items, highlighted = false }) {
  return (
    <Motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className={`p-6 border ${highlighted ? 'border-signal/50 bg-signal/5' : 'border-inkborder'}`}
    >
      <h3 className="font-heading text-base font-semibold mb-4 text-bone">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <span
            key={skill}
            className={
              highlighted
                ? 'bg-ink/40 text-bone/90 border border-signal/30 px-3 py-1 text-sm'
                : 'bg-bone/5 text-bone/80 border border-inkborder px-3 py-1 text-sm'
            }
          >
            {skill}
          </span>
        ))}
      </div>
    </Motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-inkborder relative overflow-hidden">
      <Reveal className="max-w-6xl mx-auto px-6 relative">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none"
        >
          03
        </span>
        <p className="text-xs uppercase tracking-widest text-signal mb-3 font-medium">Skills</p>
        <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-16 text-bone">
          Technical Skills
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkillGroup title="Programming Languages" items={skills.languages} />
          <SkillGroup title="Frontend Technologies" items={skills.frontend} />
          <SkillGroup title="Backend & Database" items={skills.backend} />
          <SkillGroup title="Cloud & DevOps" items={skills.cloud} />
          <div className="md:col-span-2 lg:col-span-4">
            <SkillGroup title="Mobile & Monorepo Tooling" items={skills.mobile} />
          </div>
          <div className="md:col-span-2 lg:col-span-4">
            <SkillGroup title="AI & Low-Code Tools" items={skills.aiTools} highlighted />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
