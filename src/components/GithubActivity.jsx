import { ExternalLink } from 'lucide-react';
import { githubDotClass } from '../lib/github';
import { useGithubContributions } from '../hooks/useGithubContributions';
import Reveal from './Reveal';

export default function GithubActivity({ username }) {
  const { data, status, weeks } = useGithubContributions(username);

  if (status !== 'success' || weeks.length === 0) return null;

  return (
    <section id="github" className="py-24 border-t border-inkborder relative overflow-hidden">
      <Reveal className="max-w-6xl mx-auto px-6 relative">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none"
        >
          05
        </span>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs uppercase tracking-widest text-signal font-medium">GitHub</p>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted hover:text-bone flex items-center gap-1"
          >
            @{username} <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
        <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-16 text-bone">
          Recent Activity
        </h2>
        <div className="overflow-x-auto pb-2">
          <div className="flex gap-1 min-w-max">
            {weeks.map((week, wIndex) => (
              <div key={wIndex} className="flex flex-col gap-1">
                {week.map((day, dIndex) => (
                  <div
                    key={dIndex}
                    title={day ? `${day.count} contributions on ${day.date}` : undefined}
                    className={`w-2.5 h-2.5 rounded-sm ${day ? githubDotClass(day.level) : 'bg-transparent'}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="text-muted text-sm mt-6 uppercase tracking-wide">
          {(data?.total?.lastYear ?? 0).toLocaleString()} contributions in the last year
        </p>
      </Reveal>
    </section>
  );
}
