export default function Footer() {
  return (
    <footer className="border-t border-inkborder">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-heading text-lg font-semibold text-bone">Daryl John Tadeo</p>
            <p className="text-muted text-sm">Lead Software Engineer — React, Node.js, AWS</p>
          </div>
          <p className="text-muted text-sm text-center md:text-right">
            © {new Date().getFullYear()} Daryl John Tadeo. Available for remote opportunities
            worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
