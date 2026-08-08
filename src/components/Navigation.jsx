import { useEffect, useState } from 'react';

const NAV_ITEMS = ['About', 'Experience', 'Skills', 'Projects', 'Contact'];

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled ? 'bg-ink/95 backdrop-blur-md border-b border-inkborder' : 'bg-transparent'}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-5">
        <div className="flex justify-between items-center">
          <div className="font-heading text-xl font-semibold tracking-tight text-bone">
            Daryl<span className="text-signal">.</span>
          </div>
          <div className="hidden md:flex space-x-10 text-sm text-muted">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="transition-colors duration-200 hover:text-signal"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
