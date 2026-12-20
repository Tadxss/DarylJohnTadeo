export default function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Daryl John Tadeo',
    jobTitle: 'Lead Software Engineer',
    description:
      'Lead Software Engineer and Full Stack Developer with 5+ years in React, Angular, Node.js, and AWS',
    url: typeof window !== 'undefined' ? window.location.href : 'https://daryljohntadeo.space/',
    sameAs: ['https://github.com/Tadxss', 'https://www.linkedin.com/in/daryljohntadeo/'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Orani',
      addressRegion: 'Bataan',
      addressCountry: 'Philippines',
    },
    email: 'daryltadss.workemail@gmail.com',
    telephone: '+63 995 507 9004',
    knowsAbout: [
      'JavaScript',
      'TypeScript',
      'React',
      'Angular',
      'Node.js',
      'AWS',
      'Full Stack Development',
      'Cloud Architecture',
      'UI/UX',
    ],
  };

  return <script type="application/ld+json">{JSON.stringify(data)}</script>;
}
