import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Code, Database, Cloud, Zap, ExternalLink, Award, CheckCircle2, Lightbulb } from 'lucide-react';

const Portfolio = () => {
  // SEO Meta tags effect
  useEffect(() => {
    document.title = "Daryl John Tadeo - Full Stack Developer | React, Angular, Node.js, AWS";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Experienced Full Stack Developer with 4+ years in React, Angular, Node.js, and AWS. Specializing in scalable web applications and cloud architecture. Based in Philippines.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Experienced Full Stack Developer with 4+ years in React, Angular, Node.js, and AWS. Specializing in scalable web applications and cloud architecture. Based in Philippines.';
      document.getElementsByTagName('head')[0].appendChild(meta);
    }

    // Keywords meta tag
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'Full Stack Developer, React Developer, Angular Developer, Node.js, AWS, JavaScript, TypeScript, Philippines Developer, Remote Developer, Web Developer');
    } else {
      const keywords = document.createElement('meta');
      keywords.name = 'keywords';
      keywords.content = 'Full Stack Developer, React Developer, Angular Developer, Node.js, AWS, JavaScript, TypeScript, Philippines Developer, Remote Developer, Web Developer';
      document.getElementsByTagName('head')[0].appendChild(keywords);
    }

    // Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      const ogTitleMeta = document.createElement('meta');
      ogTitleMeta.setAttribute('property', 'og:title');
      ogTitleMeta.content = 'Daryl John Tadeo - Full Stack Developer';
      document.getElementsByTagName('head')[0].appendChild(ogTitleMeta);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      const ogDescMeta = document.createElement('meta');
      ogDescMeta.setAttribute('property', 'og:description');
      ogDescMeta.content = 'Experienced Full Stack Developer with 4+ years in React, Angular, Node.js, and AWS. Available for remote opportunities.';
      document.getElementsByTagName('head')[0].appendChild(ogDescMeta);
    }
  }, []);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [githubData, setGithubData] = useState(null);
  const [githubStatus, setGithubStatus] = useState('loading'); // loading | success | error

  useEffect(() => {
    fetch('https://github-contributions-api.jogruber.de/v4/Tadxss?y=last')
      .then((res) => {
        if (!res.ok) throw new Error('GitHub contributions request failed');
        return res.json();
      })
      .then((data) => {
        setGithubData(data);
        setGithubStatus('success');
      })
      .catch(() => setGithubStatus('error'));
  }, []);

  const githubWeeks = React.useMemo(() => {
    if (!githubData?.contributions?.length) return [];
    const days = githubData.contributions;
    const weeks = [];
    let currentWeek = [];
    days.forEach((day, index) => {
      const dayOfWeek = new Date(day.date + 'T00:00:00').getDay();
      if (index === 0) {
        for (let i = 0; i < dayOfWeek; i++) currentWeek.push(null);
      }
      currentWeek.push(day);
      if (dayOfWeek === 6) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    });
    if (currentWeek.length) weeks.push(currentWeek);
    return weeks;
  }, [githubData]);

  const githubDotClass = (level) => {
    switch (level) {
      case 4: return 'bg-signal';
      case 3: return 'bg-signal/70';
      case 2: return 'bg-signal/40';
      case 1: return 'bg-bone/30';
      default: return 'bg-bone/10';
    }
  };

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle'); // idle | sending | success | error

  const handleFormChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '9d2f6699-80d4-4345-bbe9-b78ece5a9513',
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact from ${formData.name}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  const skills = {
    languages: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'PHP', 'C#', 'Java', 'C'],
    frontend: ['React', 'Angular', 'Next.js', 'Vite', 'Ionic', 'Redux', 'Zustand', 'TanStack Query', 'HTML5', 'CSS3', 'SCSS'],
    mobile: ['Expo (React Native)', 'Expo Router', 'React Native Web', 'NativeWind', 'EAS Build & Submit'],
    backend: ['Node.js', 'Express', 'Serverless', 'PHP', '.NET Core', 'MongoDB', 'MySQL', 'PostgreSQL', 'Supabase', 'Supabase Edge Functions (Deno)'],
    cloud: ['AWS Lambda', 'EC2', 'S3', 'Kinesis', 'SQS', 'Jenkins', 'Azure', 'AWS CodeBuild', 'GitHub Actions', 'Turborepo', 'Playwright', 'Sentry'],
    aiTools: ['ChatGPT', 'Claude', 'Claude Code', 'GitHub Copilot', 'Cursor', 'n8n', 'Make', 'Tadabase Codebuilder']
  };

  const experiences = [
    {
      title: 'Lead Software Engineer (Team Lead)',
      company: 'Instamo',
      period: 'Jan 2025 - Present',
      type: 'Remote',
      highlights: [
        'Provide end-to-end technical leadership for a team of 5 developers, facilitating scrums, sprint planning, and code reviews to drive consistent execution and mentorship.',
        'Direct frontend and backend development using React, Next.js, Node.js, and AWS Lambda, ensuring cohesive delivery across the stack.',
        'Architected a noVNC streaming setup on AWS EC2 integrated with Playwright to automate and remotely control browser-based workflows.',
        'Resolved security vulnerabilities flagged by a third-party auditor, helping the application pass independent security certification.',
        'Designed and administered the Supabase database architecture (schema, relations, and auth policies) as the app\'s primary datastore.',
        'Built CI/CD pipelines with AWS CodeBuild, cutting deployment turnaround from manual, multi-day releases to same-day.',
        'Manage AWS EC2/PM2 infrastructure and Playwright test coverage.'
      ]
    },
    {
      title: 'Software Developer',
      progression: ['Intern', 'Jr. Software Developer', 'Software Developer'],
      company: 'Meet Parker (Twenty7tec)',
      period: 'Nov 2022 - Jan 2025',
      type: 'Remote',
      highlights: [
        'Developed scalable applications with Angular, React, and TypeScript',
        'Built serverless backends using AWS Lambda, SQS, and Kinesis',
        'Integrated APIs (Twilio, MailGun) for communication solutions',
        'Automated CI/CD pipelines with Jenkins'
      ]
    },
    {
      title: 'Software Developer',
      company: 'SuiteSpot Technology',
      period: 'Sep 2023 - Jan 2024',
      type: 'Remote',
      highlights: [
        'Built dynamic frontends with Angular, Ionic, and TypeScript',
        'Maintained robust backends with Node.js and MongoDB',
        'Achieved high code quality through SonarQube testing'
      ]
    },
    {
      title: 'Full Stack Developer',
      company: '8th Sparks Technologies Inc.',
      period: 'Apr 2022 - May 2023',
      type: 'Remote',
      highlights: [
        'Delivered solutions using Ionic, Angular, and TypeScript',
        'Implemented PHP/MySQL backends with optimized performance',
        'Integrated payment gateways and third-party APIs'
      ]
    }
  ];

  const projects = [
    {
      title: 'Votero',
      tech: ['Next.js', 'Supabase', 'Tailwind CSS', 'Realtime', 'QR Codes'],
      description: 'A QR-code-based group voting and polling app for live events, classrooms, and team decisions — create a lobby, share a QR code, and collect votes instantly with no app install required.',
      features: [
        'Create multi-question lobbies',
        'QR code & link sharing',
        'Anonymous or open voting modes',
        'Live results and present mode',
      ],
      demoLink: 'https://votero-web.vercel.app/',
      codeLink: 'https://github.com/Tadxss/votero',
      isFeatured: true
    },
    {
      title: 'CaseWatch',
      tech: ['Next.js', 'Supabase', 'Playwright', 'PWA Push API'],
      description: 'A client portal for law firms — currently in planning. Firms onboard clients and cases; clients log in to track hearings, read court decisions, and submit requests — all in one place with in-app push notifications.',
      features: [
        'Law firm dashboard — manage clients & cases',
        'Client portal — hearings, decisions, requests',
        'In-app push notifications (PWA, no SMS costs)',
        'Automated e-court status scraping (roadmap)',
      ],
      demoLink: '#',
      codeLink: '#',
      landingLink: 'https://dt-casewatch.netlify.app',
      isConcept: true
    }
  ];

  const sideProjects = [
    {
      title: 'Keyboard Tester',
      description: 'Real-time key detection and testing tool, no install needed.',
      demoLink: 'https://freekeyboardtester.netlify.app/',
      codeLink: 'https://github.com/Tadxss/KeyboardTesterPro'
    },
    {
      title: 'Password Generator',
      description: 'Crypto-secure password generation with strength scoring, 100% client-side.',
      demoLink: 'https://freepasswordgenerat0r.netlify.app/',
      codeLink: 'https://github.com/Tadxss/PasswordGeneratorPro'
    },
    {
      title: 'PDF ↔ Base64 Converter',
      description: 'Client-side PDF/Base64 conversion — files never leave the browser.',
      demoLink: 'https://pdftobase64.netlify.app/',
      codeLink: 'https://github.com/Tadxss/PdfToBase64'
    },
    {
      title: 'JSON Formatter & Beautifier',
      description: 'Beautify, minify, and clean up JSON entirely client-side.',
      demoLink: 'https://freejsonformatterbeautifier.netlify.app/',
      codeLink: 'https://github.com/Tadxss/FreeJsonFormatterBeautifier'
    }
  ];

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-ink text-bone font-body">
      {/* Structured Data for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Daryl John Tadeo",
          "jobTitle": "Full Stack Developer",
          "description": "Experienced Full Stack Developer with 4+ years in React, Angular, Node.js, and AWS",
          "url": window.location.href,
          "sameAs": [
            "https://github.com/Tadxss",
            "https://www.linkedin.com/in/daryljohntadeo/"
          ],
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Orani",
            "addressRegion": "Bataan",
            "addressCountry": "Philippines"
          },
          "email": "daryltadss.workemail@gmail.com",
          "telephone": "09955079004",
          "knowsAbout": [
            "JavaScript",
            "TypeScript",
            "React",
            "Angular",
            "Node.js",
            "AWS",
            "Full Stack Development",
            "Cloud Architecture",
            "UI/UX"
          ]
        })}
      </script>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled ? 'bg-ink/95 backdrop-blur-md border-b border-inkborder' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex justify-between items-center">
            <div className="font-heading text-xl font-semibold tracking-tight text-bone">
              Daryl<span className="text-signal">.</span>
            </div>
            <div className="hidden md:flex space-x-10 text-sm text-muted">
              {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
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

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center relative pt-28 pb-16">
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-start">
            <div className="text-left">
              <div className="inline-flex items-center gap-2 border border-inkborder px-3 py-1.5 text-xs uppercase tracking-widest text-muted mb-8">
                <span className="h-1.5 w-1.5 bg-signal"></span>
                Available for remote engineering roles
              </div>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-bone mb-6 leading-[1.05] border-l-2 border-signal pl-5">
                Software Engineer building full-stack products end to end, faster with AI.
              </h1>
              <h2 className="text-lg md:text-xl text-muted mb-6 leading-relaxed pl-5">
                Full Stack & AI-Assisted Engineering · 4+ years remote | React, Next.js, Node.js, AWS
              </h2>
              <p className="text-base md:text-lg text-muted/90 max-w-2xl leading-relaxed pl-5">
                4+ years owning architecture decisions, code reviews, CI/CD, and production infrastructure across four remote engineering teams — not just writing code, but making sure the right code ships. I build daily with Claude Code and Cursor as core tools, using AI-assisted workflows to move from idea to production faster without cutting corners on quality.
              </p>

              <div className="flex flex-wrap gap-3 mt-9 pl-5">
                <a href="/Daryl_Tadeo_Resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-signal hover:bg-signal/90 text-ink px-5 py-2.5 rounded-sm transition-colors duration-200 text-sm font-semibold">
                  <Award size={18} />
                  View Resume
                </a>
                <a href="https://github.com/Tadxss" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border border-inkborder hover:border-bone/40 px-5 py-2.5 rounded-sm transition-colors duration-200 text-sm font-medium text-bone">
                  <Github size={18} />
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/daryljohntadeo/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border border-inkborder hover:border-bone/40 px-5 py-2.5 rounded-sm transition-colors duration-200 text-sm font-medium text-bone">
                  <Linkedin size={18} />
                  LinkedIn
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-muted mt-10 pl-5">
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>Orani, Bataan</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} />
                  <span>09955079004</span>
                </div>
              </div>
            </div>

            <div className="bg-inklight border border-signal/30 p-8 rounded-sm">
              <p className="text-xs uppercase tracking-widest text-signal mb-5 font-medium">How I work</p>
              <div className="space-y-5">
                <div className="border-l-2 border-signal pl-4">
                  <div className="font-heading font-semibold text-bone mb-1">Technical leadership</div>
                  <div className="text-muted text-sm leading-relaxed">Sprint planning, code review, and mentoring across remote engineering teams.</div>
                </div>
                <div className="border-l-2 border-signal pl-4">
                  <div className="font-heading font-semibold text-bone mb-1">AI-assisted engineering</div>
                  <div className="text-muted text-sm leading-relaxed">Claude Code and Cursor woven into daily development, prompting and reviewing AI-generated code like a senior would.</div>
                </div>
                <div className="border-l-2 border-signal pl-4">
                  <div className="font-heading font-semibold text-bone mb-1">Full-stack delivery</div>
                  <div className="text-muted text-sm leading-relaxed">React, Next.js, and Node.js/Lambda, with Playwright coverage for regression risk.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 border-t border-inkborder relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative">
          <span aria-hidden="true" className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none">01</span>
          <p className="text-xs uppercase tracking-widest text-signal mb-3 font-medium">About</p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-16 text-bone relative">
            Professional Background
          </h2>
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-lg text-bone/85 mb-6 leading-relaxed">
                I'm a Full Stack Software Engineer with 4+ years of remote experience directing frontend, backend, and infrastructure decisions for distributed teams.
              </p>
              <p className="text-lg text-bone/85 mb-6 leading-relaxed">
                I've built serverless backends on AWS Lambda, integrated Twilio and MailGun into production systems, and shipped Angular, React, and Ionic apps across four companies — increasingly with AI-assisted tools like Claude Code in the loop.
              </p>
              <p className="text-lg text-bone/85 mb-10 leading-relaxed">
                I hold a Bachelor's in Information Technology from Gordon College, graduating Cum Laude.
              </p>
              <div className="grid grid-cols-2 gap-8 border-t border-inkborder pt-8">
                <div>
                  <div className="font-heading text-4xl font-semibold text-signal mb-1">4+</div>
                  <div className="text-muted text-sm">Years Experience</div>
                </div>
                <div>
                  <div className="font-heading text-4xl font-semibold text-signal mb-1">4</div>
                  <div className="text-muted text-sm">Companies Shipped At</div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-6 border border-inkborder">
                <Code className="w-6 h-6 text-signal mb-3" />
                <h3 className="font-heading font-semibold mb-1 text-bone">Frontend Development</h3>
                <p className="text-sm text-muted">React, Next.js, and Angular apps built for production, not just demos</p>
              </div>
              <div className="p-6 border border-inkborder">
                <Database className="w-6 h-6 text-signal mb-3" />
                <h3 className="font-heading font-semibold mb-1 text-bone">Backend Development</h3>
                <p className="text-sm text-muted">Node.js and PHP APIs backed by MongoDB, PostgreSQL, and Supabase</p>
              </div>
              <div className="p-6 border border-inkborder">
                <Cloud className="w-6 h-6 text-signal mb-3" />
                <h3 className="font-heading font-semibold mb-1 text-bone">Cloud & Infrastructure</h3>
                <p className="text-sm text-muted">AWS Lambda/EC2 pipelines, CodeBuild CI/CD, and Playwright E2E coverage</p>
              </div>
              <div className="p-6 border border-signal/60 bg-signal/5">
                <Zap className="w-6 h-6 text-signal mb-3" />
                <h3 className="font-heading font-semibold mb-1 text-bone">AI-Assisted Workflow</h3>
                <p className="text-sm text-muted">Claude Code, Cursor, and n8n in the daily loop to ship faster without cutting corners</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 border-t border-inkborder relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative">
          <span aria-hidden="true" className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none">02</span>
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
                          <React.Fragment key={stage}>
                            {i > 0 && <span className="text-muted text-sm">→</span>}
                            <h3 className={`font-heading font-semibold ${i === exp.progression.length - 1 ? 'text-bone text-xl' : 'text-muted text-base'}`}>
                              {stage}
                            </h3>
                          </React.Fragment>
                        ))}
                      </div>
                    ) : (
                      <h3 className="font-heading text-xl font-semibold text-bone mb-1">{exp.title}</h3>
                    )}
                    <h4 className="text-base text-muted">{exp.company}</h4>
                  </div>
                  <div className="md:text-right">
                    <time className="text-muted text-sm font-medium block mb-1">{exp.period}</time>
                    <span className="text-xs text-signal border border-signal/40 px-2 py-0.5">{exp.type}</span>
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
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 border-t border-inkborder relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative">
          <span aria-hidden="true" className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none">03</span>
          <p className="text-xs uppercase tracking-widest text-signal mb-3 font-medium">Skills</p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-16 text-bone">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 border border-inkborder">
              <h3 className="font-heading text-base font-semibold mb-4 text-bone">Programming Languages</h3>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((skill, index) => (
                  <span key={index} className="bg-bone/5 text-bone/80 border border-inkborder px-3 py-1 text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-6 border border-inkborder">
              <h3 className="font-heading text-base font-semibold mb-4 text-bone">Frontend Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {skills.frontend.map((skill, index) => (
                  <span key={index} className="bg-bone/5 text-bone/80 border border-inkborder px-3 py-1 text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-6 border border-inkborder">
              <h3 className="font-heading text-base font-semibold mb-4 text-bone">Backend & Database</h3>
              <div className="flex flex-wrap gap-2">
                {skills.backend.map((skill, index) => (
                  <span key={index} className="bg-bone/5 text-bone/80 border border-inkborder px-3 py-1 text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-6 border border-inkborder">
              <h3 className="font-heading text-base font-semibold mb-4 text-bone">Cloud & DevOps</h3>
              <div className="flex flex-wrap gap-2">
                {skills.cloud.map((skill, index) => (
                  <span key={index} className="bg-bone/5 text-bone/80 border border-inkborder px-3 py-1 text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-6 border border-inkborder md:col-span-2 lg:col-span-4">
              <h3 className="font-heading text-base font-semibold mb-4 text-bone">Mobile & Monorepo Tooling</h3>
              <div className="flex flex-wrap gap-2">
                {skills.mobile.map((skill, index) => (
                  <span key={index} className="bg-bone/5 text-bone/80 border border-inkborder px-3 py-1 text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-6 border border-signal/50 bg-signal/5 md:col-span-2 lg:col-span-4">
              <h3 className="font-heading text-base font-semibold mb-4 text-bone">AI & Low-Code Tools</h3>
              <div className="flex flex-wrap gap-2">
                {skills.aiTools.map((skill, index) => (
                  <span key={index} className="bg-ink/40 text-bone/90 border border-signal/30 px-3 py-1 text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 border-t border-inkborder relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative">
          <span aria-hidden="true" className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none">04</span>
          <p className="text-xs uppercase tracking-widest text-signal mb-3 font-medium">Projects</p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-4 text-bone">
            Selected Work
          </h2>
          <p className="text-muted mb-16 max-w-2xl">
            Most of my professional work is under proprietary company codebases, so these are the projects I can show in full — built and shipped on my own time.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <article key={index} className={`p-8 border transition-colors duration-300 flex flex-col ${project.isFeatured ? 'border-signal/60 bg-signal/5' : 'border-inkborder hover:border-bone/30'}`}>
                <header className="flex items-start justify-between mb-4 gap-3">
                  <h3 className="font-heading text-xl font-semibold text-bone">{project.title}</h3>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.isFeatured && (
                      <span className="flex-shrink-0 flex items-center gap-1 text-xs font-medium text-signal border border-signal/40 px-2 py-1">
                        <CheckCircle2 size={12} aria-hidden="true" /> Live
                      </span>
                    )}
                    {project.isConcept && (
                      <span className="flex-shrink-0 flex items-center gap-1 text-xs font-medium text-muted border border-inkborder px-2 py-1">
                        <Lightbulb size={12} aria-hidden="true" /> Concept
                      </span>
                    )}
                  </div>
                </header>
                <p className="text-bone/80 mb-5 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-5" role="list" aria-label="Technologies used">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-muted border border-inkborder px-2 py-1 text-xs" role="listitem">
                      {tech}
                    </span>
                  ))}
                </div>
                <ul className="space-y-1.5 mb-6" role="list" aria-label="Project features">
                  {project.features.map((feature, i) => (
                    <li key={i} className="text-sm text-bone/70 flex items-start">
                      <span className="text-signal mr-2 flex-shrink-0" aria-hidden="true">—</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <footer className="flex justify-between items-center border-t border-inkborder pt-5 mt-auto">
                  <a
                    href={project.landingLink || project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                      project.isConcept ? 'text-muted cursor-not-allowed pointer-events-none'
                      : 'text-bone hover:text-signal'
                    }`}
                    aria-label={`View landing page of ${project.title}`}
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    {project.landingLink ? 'Landing Page' : project.isConcept ? 'In Planning' : 'Live Demo'}
                  </a>
                  <a
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 text-sm font-medium transition-colors ${project.isConcept ? 'text-muted cursor-not-allowed pointer-events-none' : 'text-muted hover:text-bone'}`}
                    aria-label={`View source code of ${project.title}`}
                  >
                    <Github size={16} aria-hidden="true" />
                    {project.isConcept ? 'Pre-seed' : 'Code'}
                  </a>
                </footer>
              </article>
            ))}
          </div>

          <div className="mt-8 p-6 border border-inkborder">
            <h3 className="text-xs uppercase tracking-widest text-muted mb-5">Also shipped — small tools, built solo</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {sideProjects.map((project, index) => (
                <div key={index} className="border border-inkborder p-4">
                  <h4 className="font-heading font-semibold text-bone text-sm mb-1">{project.title}</h4>
                  <p className="text-xs text-muted mb-3 leading-relaxed">{project.description}</p>
                  <div className="flex items-center gap-3 text-xs">
                    <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-bone hover:text-signal">
                      <ExternalLink size={12} aria-hidden="true" /> Demo
                    </a>
                    <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-muted hover:text-bone">
                      <Github size={12} aria-hidden="true" /> Code
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GitHub Activity Section */}
      {githubStatus === 'success' && githubWeeks.length > 0 && (
        <section id="github" className="py-24 border-t border-inkborder relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 relative">
            <span aria-hidden="true" className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none">05</span>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs uppercase tracking-widest text-signal font-medium">GitHub</p>
              <a href="https://github.com/Tadxss" target="_blank" rel="noopener noreferrer" className="text-xs text-muted hover:text-bone flex items-center gap-1">
                @Tadxss <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-16 text-bone">
              Recent Activity
            </h2>
            <div className="overflow-x-auto pb-2">
              <div className="flex gap-1 min-w-max">
                {githubWeeks.map((week, wIndex) => (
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
              {(githubData?.total?.lastYear ?? 0).toLocaleString()} contributions in the last year
            </p>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-24 border-t border-inkborder relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative">
          <span aria-hidden="true" className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none">06</span>
          <p className="text-xs uppercase tracking-widest text-signal mb-3 font-medium">Contact</p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-4 text-bone">
            Let's Work Together
          </h2>
          <p className="text-muted mb-16 max-w-xl">
            I'm always interested in new opportunities and exciting projects. Drop me a message and I'll get back to you.
          </p>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Contact Form */}
            <div className="border border-inkborder p-8">
              <h3 className="font-heading text-xl font-semibold text-bone mb-6">Send a Message</h3>
              {formStatus === 'success' ? (
                <div className="text-center py-10">
                  <CheckCircle2 className="w-10 h-10 text-signal mx-auto mb-4" />
                  <p className="text-bone text-lg font-semibold mb-2">Message sent!</p>
                  <p className="text-muted text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="mt-6 text-signal hover:text-signal/80 text-sm underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleFormSubmit}
                  className="space-y-5"
                >
                  <div>
                    <label htmlFor="name" className="block text-sm text-muted mb-1">Your Name</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Juan dela Cruz"
                      className="w-full bg-transparent border border-inkborder px-4 py-3 text-bone placeholder-muted/60 focus:outline-none focus:border-signal transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-muted mb-1">Your Email</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="juan@email.com"
                      className="w-full bg-transparent border border-inkborder px-4 py-3 text-bone placeholder-muted/60 focus:outline-none focus:border-signal transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm text-muted mb-1">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleFormChange}
                      placeholder="Hi Daryl, I'd like to discuss..."
                      className="w-full bg-transparent border border-inkborder px-4 py-3 text-bone placeholder-muted/60 focus:outline-none focus:border-signal transition-colors resize-none"
                    />
                  </div>
                  {formStatus === 'error' && (
                    <p className="text-red-400 text-sm">Something went wrong. Try emailing me directly instead.</p>
                  )}
                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full bg-signal hover:bg-signal/90 disabled:opacity-60 disabled:cursor-not-allowed text-ink font-semibold py-3 rounded-sm transition-colors duration-200"
                  >
                    {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="font-heading text-xl font-semibold text-bone mb-6">Or reach me directly</h3>
                <div className="flex flex-col gap-3">
                  <a href="mailto:daryltadss.workemail@gmail.com" className="flex items-center gap-4 border border-inkborder px-6 py-4 hover:border-signal/50 transition-colors duration-200 group">
                    <Mail size={20} className="text-signal flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-xs text-muted mb-0.5">Email</p>
                      <p className="text-bone text-sm">daryltadss.workemail@gmail.com</p>
                    </div>
                  </a>
                  <a href="tel:09955079004" className="flex items-center gap-4 border border-inkborder px-6 py-4 hover:border-signal/50 transition-colors duration-200 group">
                    <Phone size={20} className="text-signal flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-xs text-muted mb-0.5">Phone</p>
                      <p className="text-bone text-sm">09955079004</p>
                    </div>
                  </a>
                  <a href="https://www.linkedin.com/in/daryljohntadeo/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 border border-inkborder px-6 py-4 hover:border-signal/50 transition-colors duration-200 group">
                    <Linkedin size={20} className="text-signal flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-xs text-muted mb-0.5">LinkedIn</p>
                      <p className="text-bone text-sm">/in/daryljohntadeo</p>
                    </div>
                  </a>
                  <a href="https://github.com/Tadxss" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 border border-inkborder px-6 py-4 hover:border-signal/50 transition-colors duration-200 group">
                    <Github size={20} className="text-signal flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-xs text-muted mb-0.5">GitHub</p>
                      <p className="text-bone text-sm">github.com/Tadxss</p>
                    </div>
                  </a>
                </div>
              </div>
              <div className="border border-inkborder px-6 py-5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 bg-signal"></span>
                  <span className="text-bone text-sm font-medium">Available for remote work</span>
                </div>
                <p className="text-muted text-xs">Typically responds within 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-inkborder">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="font-heading text-lg font-semibold text-bone">Daryl John Tadeo</p>
              <p className="text-muted text-sm">Lead Software Engineer — React, Node.js, AWS</p>
            </div>
            <p className="text-muted text-sm text-center md:text-right">
              © {new Date().getFullYear()} Daryl John Tadeo. Available for remote opportunities worldwide.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;