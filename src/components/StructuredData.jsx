export default function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Daryl John Tadeo',
    jobTitle: 'Full Stack Developer',
    description:
      'Experienced Full Stack Developer with 4+ years in React, Angular, Node.js, and AWS',
    url: typeof window !== 'undefined' ? window.location.href : 'https://daryljohntadeo.space/',
    sameAs: ['https://github.com/Tadxss', 'https://www.linkedin.com/in/daryljohntadeo/'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Orani',
      addressRegion: 'Bataan',
      addressCountry: 'Philippines',
    },
    email: 'daryltadss.workemail@gmail.com',
    telephone: '09955079004',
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
