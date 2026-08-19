import About from './About';
import Contact from './Contact';
import Experience from './Experience';
import Footer from './Footer';
import GithubActivity from './GithubActivity';
import Hero from './Hero';
import Projects from './Projects';
import Sidebar from './Sidebar';
import Skills from './Skills';
import StructuredData from './StructuredData';
import { useSeoMetaTags } from '../hooks/useSeoMetaTags';

const GITHUB_USERNAME = 'Tadxss';

const Portfolio = () => {
  useSeoMetaTags();

  return (
    <div className="min-h-screen bg-ink text-bone font-body">
      <StructuredData />
      <Sidebar />
      <div className="lg:pl-64">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <GithubActivity username={GITHUB_USERNAME} />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Portfolio;
