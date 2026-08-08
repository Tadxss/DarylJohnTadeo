export const projects = [
  {
    title: 'Votero',
    tech: ['Next.js', 'Supabase', 'Tailwind CSS', 'Realtime', 'QR Codes'],
    description:
      'A QR-code-based group voting and polling app for live events, classrooms, and team decisions — create a lobby, share a QR code, and collect votes instantly with no app install required.',
    features: [
      'Create multi-question lobbies',
      'QR code & link sharing',
      'Anonymous or open voting modes',
      'Live results and present mode',
    ],
    demoLink: 'https://votero-web.vercel.app/',
    codeLink: 'https://github.com/Tadxss/votero',
    isFeatured: true,
  },
  {
    title: 'CaseWatch',
    tech: ['Next.js', 'Supabase', 'Playwright', 'PWA Push API'],
    description:
      'A client portal for law firms — currently in planning. Firms onboard clients and cases; clients log in to track hearings, read court decisions, and submit requests — all in one place with in-app push notifications.',
    features: [
      'Law firm dashboard — manage clients & cases',
      'Client portal — hearings, decisions, requests',
      'In-app push notifications (PWA, no SMS costs)',
      'Automated e-court status scraping (roadmap)',
    ],
    demoLink: '#',
    codeLink: '#',
    landingLink: 'https://dt-casewatch.netlify.app',
    isConcept: true,
  },
];

export const sideProjects = [
  {
    title: 'Keyboard Tester',
    description: 'Real-time key detection and testing tool, no install needed.',
    demoLink: 'https://freekeyboardtester.netlify.app/',
    codeLink: 'https://github.com/Tadxss/KeyboardTesterPro',
  },
  {
    title: 'Password Generator',
    description: 'Crypto-secure password generation with strength scoring, 100% client-side.',
    demoLink: 'https://freepasswordgenerat0r.netlify.app/',
    codeLink: 'https://github.com/Tadxss/PasswordGeneratorPro',
  },
  {
    title: 'PDF ↔ Base64 Converter',
    description: 'Client-side PDF/Base64 conversion — files never leave the browser.',
    demoLink: 'https://pdftobase64.netlify.app/',
    codeLink: 'https://github.com/Tadxss/PdfToBase64',
  },
  {
    title: 'JSON Formatter & Beautifier',
    description: 'Beautify, minify, and clean up JSON entirely client-side.',
    demoLink: 'https://freejsonformatterbeautifier.netlify.app/',
    codeLink: 'https://github.com/Tadxss/FreeJsonFormatterBeautifier',
  },
  {
    title: 'CodeDiff',
    description: 'Line and word-level text/code diff checker with merge and file upload, 100% client-side.',
    demoLink: 'https://codedifference.netlify.app/',
    codeLink: 'https://github.com/Tadxss/CodeDiff',
  },
];
