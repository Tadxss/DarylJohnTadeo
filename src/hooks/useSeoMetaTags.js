import { useEffect } from 'react';

function setMetaByName(name, content) {
  const el = document.querySelector(`meta[name="${name}"]`);
  if (el) {
    el.setAttribute('content', content);
  } else {
    const meta = document.createElement('meta');
    meta.name = name;
    meta.content = content;
    document.getElementsByTagName('head')[0].appendChild(meta);
  }
}

function setMetaByProperty(property, content) {
  const existing = document.querySelector(`meta[property="${property}"]`);
  if (existing) return;
  const meta = document.createElement('meta');
  meta.setAttribute('property', property);
  meta.content = content;
  document.getElementsByTagName('head')[0].appendChild(meta);
}

export function useSeoMetaTags() {
  useEffect(() => {
    document.title =
      'Daryl John Tadeo - Lead Software Engineer & Full Stack Developer | React, Next.js, Node.js, AWS';

    setMetaByName(
      'description',
      'Lead Software Engineer and Full Stack Developer with 5+ years in React, Angular, Node.js, and AWS. Specializing in scalable web applications and cloud architecture. Based in Philippines.'
    );
    setMetaByName(
      'keywords',
      'Lead Software Engineer, Full Stack Developer, React Developer, Angular Developer, Node.js, AWS, JavaScript, TypeScript, Philippines Developer, Remote Developer, Web Developer'
    );
    setMetaByProperty(
      'og:title',
      'Daryl John Tadeo - Lead Software Engineer & Full Stack Developer'
    );
    setMetaByProperty(
      'og:description',
      'Lead Software Engineer and Full Stack Developer with 5+ years in React, Angular, Node.js, and AWS. Available for remote opportunities.'
    );
  }, []);
}
