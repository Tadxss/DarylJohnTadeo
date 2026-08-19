import { Cloud, Code, Database, Zap } from 'lucide-react';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-inkborder relative overflow-hidden">
      <Reveal className="max-w-6xl mx-auto px-6 relative">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none"
        >
          01
        </span>
        <p className="text-xs uppercase tracking-widest text-signal mb-3 font-medium">About</p>
        <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-16 text-bone relative">
          Professional Background
        </h2>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-lg text-bone/85 mb-6 leading-relaxed">
              I'm a Full Stack Software Engineer with 4+ years of remote experience directing
              frontend, backend, and infrastructure decisions for distributed teams.
            </p>
            <p className="text-lg text-bone/85 mb-6 leading-relaxed">
              I've built serverless backends on AWS Lambda, integrated Twilio and MailGun into
              production systems, and shipped Angular, React, and Ionic apps across four companies —
              increasingly with AI-assisted tools like Claude Code in the loop.
            </p>
            <p className="text-lg text-bone/85 mb-10 leading-relaxed">
              I hold a Bachelor's in Information Technology from Gordon College, graduating Cum
              Laude.
            </p>
            <div className="grid grid-cols-2 gap-8 border-t border-inkborder pt-8">
              <div>
                <div className="font-heading text-4xl font-semibold text-bone mb-1">4+</div>
                <div className="text-muted text-sm">Years Experience</div>
              </div>
              <div>
                <div className="font-heading text-4xl font-semibold text-bone mb-1">4</div>
                <div className="text-muted text-sm">Companies Shipped At</div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="p-6 border border-inkborder">
              <Code className="w-6 h-6 text-signal mb-3" />
              <h3 className="font-heading font-semibold mb-1 text-bone">Frontend Development</h3>
              <p className="text-sm text-muted">
                React, Next.js, and Angular apps built for production, not just demos
              </p>
            </div>
            <div className="p-6 border border-inkborder">
              <Database className="w-6 h-6 text-signal mb-3" />
              <h3 className="font-heading font-semibold mb-1 text-bone">Backend Development</h3>
              <p className="text-sm text-muted">
                Node.js and PHP APIs backed by MongoDB, PostgreSQL, and Supabase
              </p>
            </div>
            <div className="p-6 border border-inkborder">
              <Cloud className="w-6 h-6 text-signal mb-3" />
              <h3 className="font-heading font-semibold mb-1 text-bone">Cloud & Infrastructure</h3>
              <p className="text-sm text-muted">
                AWS Lambda/EC2 pipelines, CodeBuild CI/CD, and Playwright E2E coverage
              </p>
            </div>
            <div className="p-6 border border-signal/60 bg-signal/5">
              <Zap className="w-6 h-6 text-signal mb-3" />
              <h3 className="font-heading font-semibold mb-1 text-bone">AI-Assisted Workflow</h3>
              <p className="text-sm text-muted">
                Claude Code, Cursor, and n8n in the daily loop to ship faster without cutting
                corners
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
