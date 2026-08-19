import { useState } from 'react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { Eye, Github, Linkedin, Menu, User, X } from 'lucide-react';
import { useVisitorStats } from '../hooks/useVisitorStats';

const NAV_ITEMS = ['About', 'Experience', 'Skills', 'Projects', 'Contact'];

const AVATAR_TONES = ['bg-signal/70', 'bg-bone/20', 'bg-muted/40', 'bg-signal/40'];
const MAX_AVATARS = 4;

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
}

function VisitorStats() {
  const { viewCount, liveViewers, status } = useVisitorStats();

  if (status !== 'success') return null;

  const avatarCount = Math.min(liveViewers, MAX_AVATARS);
  const overflow = liveViewers - MAX_AVATARS;

  return (
    <div className="flex flex-col gap-3">
      {liveViewers > 0 && (
        <div>
          <div className="flex -space-x-2">
            {Array.from({ length: avatarCount }).map((_, i) => (
              <span
                key={i}
                className={`flex items-center justify-center w-7 h-7 rounded-full border-2 border-ink ${AVATAR_TONES[i % AVATAR_TONES.length]}`}
              >
                <User className="w-3.5 h-3.5 text-bone" />
              </span>
            ))}
            {overflow > 0 && (
              <span className="flex items-center justify-center w-7 h-7 rounded-full border-2 border-ink bg-inklight text-[10px] text-muted">
                +{overflow}
              </span>
            )}
          </div>
          <p className="text-xs text-bone mt-2">{liveViewers} people viewing now</p>
        </div>
      )}
      <span className="flex items-center gap-1.5 text-xs text-muted">
        <Eye className="w-3.5 h-3.5" />
        {viewCount.toLocaleString()} views
      </span>
    </div>
  );
}

function SidebarContent({ onNavigate }) {
  return (
    <div className="flex flex-col h-full px-6 py-8">
      <div className="font-heading text-xl font-semibold tracking-tight text-bone">
        Daryl<span className="text-signal">.</span>
      </div>

      <nav className="flex flex-col gap-1 mt-12">
        {NAV_ITEMS.map((item) => (
          <button
            key={item}
            onClick={() => {
              scrollToSection(item.toLowerCase());
              onNavigate?.();
            }}
            className="text-left text-sm text-muted hover:text-signal transition-colors duration-200 py-1.5"
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4 mt-10">
        <a
          href="https://github.com/Tadxss"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-muted hover:text-bone transition-colors duration-200"
        >
          <Github size={18} />
        </a>
        <a
          href="https://www.linkedin.com/in/daryljohntadeo/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-muted hover:text-bone transition-colors duration-200"
        >
          <Linkedin size={18} />
        </a>
      </div>

      <div className="mt-auto pt-10">
        <VisitorStats />
      </div>
    </div>
  );
}

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 border-r border-inkborder bg-ink z-40">
        <SidebarContent />
      </aside>

      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-ink/95 backdrop-blur-md border-b border-inkborder">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="font-heading text-xl font-semibold tracking-tight text-bone">
            Daryl<span className="text-signal">.</span>
          </div>
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className="text-bone"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <Motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="absolute inset-y-0 left-0 w-72 bg-ink border-r border-inkborder"
            >
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="absolute top-8 right-6 text-bone"
              >
                <X size={22} />
              </button>
              <SidebarContent onNavigate={() => setIsOpen(false)} />
            </Motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
