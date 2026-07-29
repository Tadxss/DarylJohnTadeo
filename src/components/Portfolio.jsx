import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Code, Database, Cloud, Zap, ChevronDown, ExternalLink, Calendar, Award, Heart } from 'lucide-react';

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
  
  // const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    frontend: ['React', 'Angular', 'Next.js', 'Vite', 'Ionic', 'Redux', 'HTML5', 'CSS3', 'SCSS'],
    backend: ['Node.js', 'Express', 'Serverless', 'PHP', '.NET Core', 'MongoDB', 'MySQL', 'PostgreSQL', 'Supabase'],
    cloud: ['AWS Lambda', 'EC2', 'S3', 'Kinesis', 'SQS', 'Jenkins', 'Azure', 'AWS CodeBuild'],
    aiTools: ['ChatGPT', 'Claude', 'Claude Code', 'GitHub Copilot', 'Cursor', 'n8n', 'Make', 'Tadabase Codebuilder']
  };

  const experiences = [
    {
      title: 'Lead Software Engineer (Team Lead)',
      company: 'Instamo',
      period: 'Jan 2025 - Present',
      type: 'Remote',
      highlights: [
        'Provided end-to-end technical leadership across the full development lifecycle—frontend, backend, and infrastructure—translating business priorities into engineering roadmaps and architectural decisions.',
        'Directed frontend and backend development using React, Next.js, Node.js, and AWS Lambda, ensuring cohesive delivery across the stack.',
        'Facilitated team scrums, sprint planning, and weekly engineering syncs to drive consistent execution and team alignment.',
        'Conducted code reviews to maintain code quality and mentor engineers on best practices.',
        'Managed AWS EC2 instances and PM2 process management for production servers and services.',
        'Administered Supabase infrastructure, including databases and auth configurations.',
        'Authored Playwright end-to-end test scripts, expanding automated QA coverage and reducing regression risk.',
        'Built and maintained CI/CD auto-deployment pipelines using AWS CodeBuild.'
      ]
    },
    {
      title: 'Jr. Software Developer',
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
      title: 'Keyboard Tester',
      tech: ['React 19', 'Vite', 'Tailwind CSS', 'Lucide React'],
      description: 'A free, browser-based keyboard tester with real-time key detection, cross-platform support, and comprehensive testing features — no install needed.',
      features: ['Real-time key visualization', 'Cross-platform support', 'Statistics tracking', 'Export test results'],
      demoLink: 'https://freekeyboardtester.netlify.app/',
      codeLink: 'https://github.com/Tadxss/KeyboardTesterPro'
    },
    {
      title: 'Password Generator',
      tech: ['React 19', 'Vite', 'Tailwind CSS', 'Web Crypto API'],
      description: 'A free, cryptographically secure password generator with customizable length, character types, bulk generation, and password history — 100% client-side.',
      features: ['Crypto-secure generation', 'Bulk generate up to 50', 'Strength & entropy meter', 'Password history'],
      demoLink: 'https://freepasswordgenerat0r.netlify.app/',
      codeLink: 'https://github.com/Tadxss/PasswordGeneratorPro'
    },
    {
      title: 'PDF ↔ Base64 Converter',
      tech: ['React 19', 'Vite', 'Tailwind CSS', 'File API'],
      description: 'A free, 100% client-side PDF ↔ Base64 converter. Upload a PDF to get its Base64 string, or paste Base64 to download the PDF — your files never leave your device.',
      features: ['PDF → Base64 encoding', 'Base64 → PDF download', '100% private & local', 'Drag & drop support'],
      demoLink: 'https://pdftobase64.netlify.app/',
      codeLink: 'https://github.com/Tadxss/PdfToBase64'
    },
    {
      title: 'JSON Formatter & Beautifier',
      tech: ['React 19', 'Vite', 'Tailwind CSS', 'Web APIs'],
      description: 'A free, 100% client-side JSON formatter and beautifier. Instantly beautify or minify JSON with adjustable indentation — your data never leaves your browser.',
      features: [
        'Beautify with 2/4 spaces or tab',
        'Minify / compact JSON',
        'Remove null & empty string values',
        'One-click copy & download',
      ],
      demoLink: 'https://freejsonformatterbeautifier.netlify.app/',
      codeLink: 'https://github.com/Tadxss/FreeJsonFormatterBeautifier'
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
    },
    {
      title: 'More Projects Coming Soon',
      tech: ['React', 'Angular', 'TypeScript', 'Low Code', 'Node.js'],
      description: 'Currently working on additional demo projects to showcase different aspects of full-stack development and modern web technologies.',
      features: ['In development', 'Various tech stacks', 'Low code solutions', 'Coming soon'],
      demoLink: '#',
      codeLink: '#',
      isComingSoon: true
    }
  ];

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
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
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              DT
            </div>
            <div className="hidden md:flex space-x-8">
              {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="hover:text-purple-400 transition-colors duration-200"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 animate-pulse"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
              Daryl John Tadeo
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-300 mb-8">
              Full Stack Developer · Team Lead | Turning Ideas into Scalable Products
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              4+ years of remote experience building and leading scalable web applications with React, Angular, Node.js, and AWS. Currently driving architecture decisions, code quality, and cloud infrastructure for a remote development team. Focused on delivering clean, performant, end-to-end solutions that drive real impact.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a href="https://drive.google.com/file/d/1ndZq8pGPZgT5xOdXKjDX40_MQxsl6L8U/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105">
              <Award size={20} />
              View Resume
            </a>
            <a href="https://www.upwork.com/freelancers/~01f8efa6454f0250af" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-700 hover:bg-green-600 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H8.761v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H1.868v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.497l1.213-5.71c1.063.679 2.285 1.109 3.718 1.109 3.271 0 5.932-2.662 5.932-5.933-.001-3.271-2.662-5.932-5.932-5.932z"/></svg>
              Upwork
            </a>
            <a href="https://github.com/Tadxss" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105">
              <Github size={20} />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/daryljohntadeo/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105">
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>

          <div className="flex justify-center items-center gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>Orani, Bataan</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>09955079004</span>
            </div>
          </div>

          <button 
            onClick={() => scrollToSection('about')}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
          >
            <ChevronDown size={32} className="text-purple-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-800/50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-white">Professional Background</h3>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                I'm a Full Stack Developer with 4+ years of remote experience building scalable web apps. I specialize in modern JavaScript frameworks, cloud architecture, and seamless user experiences.
              </p>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Currently serving as a Software Development Team Lead, I oversee architecture decisions, conduct code reviews, and manage cloud infrastructure — ensuring the team delivers high-quality software on time.
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                I hold a Bachelor's in Information Technology from Gordon College (Cum Laude) and have built everything from serverless apps to complex e-commerce platforms.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">4+</div>
                  <div className="text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">10+</div>
                  <div className="text-gray-400">Company Projects</div>
                </div>
              </div>
            </div>
            {/* <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-6 rounded-xl border border-purple-500/20">
                <Code className="w-12 h-12 text-purple-400 mb-4" />
                <h3 className="font-semibold mb-2">Frontend Development</h3>
                <p className="text-sm text-gray-400">React, Angular, TypeScript, and modern UI frameworks</p>
              </div>
              <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-6 rounded-xl border border-blue-500/20">
                <Database className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="font-semibold mb-2">Backend Development</h3>
                <p className="text-sm text-gray-400">Node.js, Express, PHP, databases, and API design</p>
              </div>
              <div className="bg-gradient-to-br from-green-600/20 to-blue-600/20 p-6 rounded-xl border border-green-500/20">
                <Cloud className="w-12 h-12 text-green-400 mb-4" />
                <h3 className="font-semibold mb-2">Cloud Architecture</h3>
                <p className="text-sm text-gray-400">AWS services, serverless, and DevOps practices</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 p-6 rounded-xl border border-yellow-500/20">
                <Zap className="w-12 h-12 text-yellow-400 mb-4" />
                <h3 className="font-semibold mb-2">Performance</h3>
                <p className="text-sm text-gray-400">Optimization, testing, and scalable solutions</p>
              </div>
            </div> */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-6 rounded-xl border border-purple-500/20">
              <Code className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="font-semibold mb-2">Frontend Development</h3>
              <p className="text-sm text-gray-400">React, Angular, TypeScript, and modern UI frameworks</p>
            </div>
            <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-6 rounded-xl border border-blue-500/20">
              <Database className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="font-semibold mb-2">Backend Development</h3>
              <p className="text-sm text-gray-400">Node.js, Express, PHP, databases, and API design</p>
            </div>
            <div className="bg-gradient-to-br from-green-600/20 to-yellow-600/20 p-6 rounded-xl border border-green-500/20">
              <Cloud className="w-12 h-12 text-green-400 mb-4" />
              <h3 className="font-semibold mb-2">Cloud & Optimization</h3>
              <p className="text-sm text-gray-400">
                AWS services, CI/CD, DevOps, Unit & E2e testing, and optimization.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-600/20 to-red-600/20 p-6 rounded-xl border border-pink-500/20">
              <Zap className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="font-semibold mb-2">AI-Assisted Development</h3>
              <p className="text-sm text-gray-400">
                Proficient with ChatGPT, Claude, GitHub Copilot, Cursor, and n8n — using AI as a tool to ship faster and smarter
              </p>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Professional Experience
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <article key={index} className="bg-slate-800/50 rounded-xl p-8 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-purple-400 mb-2">{exp.title}</h3>
                    <h4 className="text-lg text-gray-300 mb-2">{exp.company}</h4>
                  </div>
                  <div className="text-right ml-4">
                    <time className="text-gray-400 font-medium block mb-1">{exp.period}</time>
                    <span className="text-sm text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full">{exp.type}</span>
                  </div>
                </div>
                <ul className="space-y-2" role="list">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="text-gray-300 flex items-center">
                      <span className="text-purple-400 mr-3 flex-shrink-0 leading-7">•</span>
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
      <section id="skills" className="py-20 bg-slate-800/50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 p-6 rounded-xl border border-purple-500/20">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Programming Languages</h3>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((skill, index) => (
                  <span key={index} className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 p-6 rounded-xl border border-blue-500/20">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Frontend Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {skills.frontend.map((skill, index) => (
                  <span key={index} className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-600/10 to-blue-600/10 p-6 rounded-xl border border-green-500/20">
              <h3 className="text-xl font-semibold mb-4 text-green-400">Backend & Database</h3>
              <div className="flex flex-wrap gap-2">
                {skills.backend.map((skill, index) => (
                  <span key={index} className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-yellow-600/10 to-orange-600/10 p-6 rounded-xl border border-yellow-500/20">
              <h3 className="text-xl font-semibold mb-4 text-yellow-400">Cloud & DevOps</h3>
              <div className="flex flex-wrap gap-2">
                {skills.cloud.map((skill, index) => (
                  <span key={index} className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-pink-600/10 to-purple-600/10 p-6 rounded-xl border border-pink-500/20 md:col-span-2 lg:col-span-4">
              <h3 className="text-xl font-semibold mb-4 text-pink-400">AI & Low-Code Tools</h3>
              <div className="flex flex-wrap gap-2">
                {skills.aiTools.map((skill, index) => (
                  <span key={index} className="bg-pink-500/20 text-pink-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Demo Projects
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-3xl mx-auto">
            Here are some demo projects showcasing my technical skills and development approach. 
            Most of my professional work involves proprietary company projects that I've contributed to during my employment.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <article key={index} className={`rounded-xl p-6 border transition-all duration-300 hover:transform hover:scale-105 ${project.isFeatured ? 'bg-gradient-to-br from-emerald-500/15 via-slate-800/80 to-purple-500/15 border-emerald-400/50 shadow-xl shadow-emerald-500/15' : project.isConcept ? 'bg-slate-800/50 border-amber-500/40 hover:border-amber-400/70' : 'bg-slate-800/50 border-slate-700/50 hover:border-purple-500/50'} ${project.isComingSoon ? 'opacity-75' : ''}`}>
                <header className="flex items-start justify-between mb-4">
                  <h3 className={`text-xl font-bold ${project.isFeatured ? 'text-emerald-300' : 'text-purple-400'}`}>{project.title}</h3>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.isFeatured && (
                      <span className="ml-1 flex-shrink-0 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-1 rounded-full">
                        ✦ Live
                      </span>
                    )}
                    {project.isConcept && (
                      <span className="ml-1 flex-shrink-0 text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-1 rounded-full">
                        💡 Concept
                      </span>
                    )}
                  </div>
                </header>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4" role="list" aria-label="Technologies used">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-sm" role="listitem">
                      {tech}
                    </span>
                  ))}
                </div>
                <ul className="space-y-1 mb-4" role="list" aria-label="Project features">
                  {project.features.map((feature, i) => (
                    <li key={i} className="text-sm text-gray-400 flex items-center">
                      <span className="text-purple-400 mr-2" aria-hidden="true">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <footer className="flex justify-between items-center">
                  <a 
                    href={project.landingLink || project.demoLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 transition-colors ${
                      project.isComingSoon ? 'text-gray-500 cursor-not-allowed pointer-events-none'
                      : project.landingLink ? 'text-amber-400 hover:text-amber-300'
                      : project.isConcept ? 'text-gray-500 cursor-not-allowed pointer-events-none'
                      : project.isFeatured ? 'text-emerald-400 hover:text-emerald-300'
                      : 'text-purple-400 hover:text-purple-300'
                    }`}
                    aria-label={`View landing page of ${project.title}`}
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    {project.isComingSoon ? 'Coming Soon' : project.landingLink ? 'Landing Page' : project.isConcept ? 'In Planning' : 'Live Demo'}
                  </a>
                  <a 
                    href={project.codeLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 transition-colors ${project.isComingSoon || project.isConcept ? 'text-gray-500 cursor-not-allowed pointer-events-none' : 'text-gray-400 hover:text-gray-300'}`}
                    aria-label={`View source code of ${project.title}`}
                  >
                    <Github size={16} aria-hidden="true" />
                    {project.isComingSoon ? 'In Progress' : project.isConcept ? 'Pre-seed' : 'Code'}
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-800/50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            I'm always interested in new opportunities and exciting projects. Drop me a message and I'll get back to you.
          </p>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-white mb-6">Send a Message</h3>
              {formStatus === 'success' ? (
                <div className="text-center py-10">
                  <div className="text-5xl mb-4">🎉</div>
                  <p className="text-green-400 text-lg font-semibold mb-2">Message sent!</p>
                  <p className="text-gray-400 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="mt-6 text-purple-400 hover:text-purple-300 text-sm underline"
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
                    <label htmlFor="name" className="block text-sm text-gray-400 mb-1">Your Name</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Juan dela Cruz"
                      className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-gray-400 mb-1">Your Email</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="juan@email.com"
                      className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm text-gray-400 mb-1">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleFormChange}
                      placeholder="Hi Daryl, I'd like to discuss..."
                      className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                    />
                  </div>
                  {formStatus === 'error' && (
                    <p className="text-red-400 text-sm">Something went wrong. Try emailing me directly instead.</p>
                  )}
                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">Or reach me directly</h3>
                <div className="flex flex-col gap-4">
                  <a href="mailto:daryltadss.workemail@gmail.com" className="flex items-center gap-4 bg-slate-900/60 border border-slate-700/50 rounded-xl px-6 py-4 hover:border-purple-500/50 transition-all duration-300 group">
                    <div className="bg-purple-600/20 p-3 rounded-lg group-hover:bg-purple-600/30 transition-colors">
                      <Mail size={20} className="text-purple-400" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-500 mb-0.5">Email</p>
                      <p className="text-gray-200 text-sm">daryltadss.workemail@gmail.com</p>
                    </div>
                  </a>
                  <a href="tel:09955079004" className="flex items-center gap-4 bg-slate-900/60 border border-slate-700/50 rounded-xl px-6 py-4 hover:border-purple-500/50 transition-all duration-300 group">
                    <div className="bg-green-600/20 p-3 rounded-lg group-hover:bg-green-600/30 transition-colors">
                      <Phone size={20} className="text-green-400" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-500 mb-0.5">Phone</p>
                      <p className="text-gray-200 text-sm">09955079004</p>
                    </div>
                  </a>
                  <a href="https://www.linkedin.com/in/daryljohntadeo/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-slate-900/60 border border-slate-700/50 rounded-xl px-6 py-4 hover:border-purple-500/50 transition-all duration-300 group">
                    <div className="bg-blue-600/20 p-3 rounded-lg group-hover:bg-blue-600/30 transition-colors">
                      <Linkedin size={20} className="text-blue-400" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-500 mb-0.5">LinkedIn</p>
                      <p className="text-gray-200 text-sm">/in/daryljohntadeo</p>
                    </div>
                  </a>
                  <a href="https://github.com/Tadxss" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-slate-900/60 border border-slate-700/50 rounded-xl px-6 py-4 hover:border-purple-500/50 transition-all duration-300 group">
                    <div className="bg-slate-600/40 p-3 rounded-lg group-hover:bg-slate-600/60 transition-colors">
                      <Github size={20} className="text-gray-300" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-500 mb-0.5">GitHub</p>
                      <p className="text-gray-200 text-sm">github.com/Tadxss</p>
                    </div>
                  </a>
                </div>
              </div>
              <div className="bg-slate-900/60 border border-slate-700/50 rounded-xl px-6 py-5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  <span className="text-green-400 text-sm font-medium">Available for remote work</span>
                </div>
                <p className="text-gray-500 text-xs">Typically responds within 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Developer Info */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                <Code className="w-5 h-5 text-purple-400" />
                <span className="text-lg font-semibold text-slate-200">Developed by</span>
              </div>
              <p className="text-xl font-bold text-purple-400 mb-2">Daryl John Tadeo</p>
              <p className="text-slate-400 text-sm">Full Stack Developer & UI/UX Enthusiast</p>
            </div>
            
            {/* Technologies Used */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-pink-400" />
                <span className="text-lg font-semibold text-slate-200">Built with</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">React</span>
                <span className="bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium">JavaScript</span>
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">Tailwind CSS</span>
                <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium">Lucide Icons</span>
                <span className="bg-yellow-600 text-white px-3 py-1 rounded-full text-sm font-medium">Vite</span>
                <span className="bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium">Netlify</span>
                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">Web3Forms</span>
                <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium">Google Analytics</span>
              </div>
            </div>
            
            {/* Copyright */}
            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-end gap-2 mb-3">
                <Heart className="w-5 h-5 text-red-400" />
                <span className="text-lg font-semibold text-slate-200">Made with Passion</span>
              </div>
              <p className="text-slate-400 text-sm mb-2">
                © {new Date().getFullYear()} Daryl John Tadeo
              </p>
              <p className="text-slate-500 text-xs">
                Professional portfolio & project showcase
              </p>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="mt-8 pt-6 border-t border-slate-800">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-slate-400 text-sm">
                Full Stack Developer specializing in Angular, React, Node.js, PHP,and AWS cloud solutions
              </div>
              <div className="text-slate-500 text-xs">
                Available for remote opportunities worldwide
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;