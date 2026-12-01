import { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { Helmet } from 'react-helmet';

import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import Projects from './pages/Projects';
import ResumeViewer from './pages/ResumeViewer';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AnimatedSection from './components/AnimatedSection';
import Skills from './components/Skills';

function ScrollToSection() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return null;
}
function MainLayout() {
  return (
    <>
      <Navbar />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="min-h-screen w-full">
        <main id="main-content">
          <AnimatedSection id="home">
            <Home />
          </AnimatedSection>
          <AnimatedSection id="experience">
            <Experience />
          </AnimatedSection>
          <AnimatedSection id="projects">
            <Projects />
          </AnimatedSection>
          <AnimatedSection id="skills">
            <Skills />
          </AnimatedSection>
          <AnimatedSection id="about">
            <About />
          </AnimatedSection>
          <AnimatedSection id="contact">
            <Contact />
          </AnimatedSection>
        </main>
        <Footer />
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollToSection />
      <Helmet>
        <title>Rohan Shinde | Software Engineer</title>
        <meta
          name="description"
          content="Rohan Shinde, software engineer and USC computer science graduate student. Selected work in job scheduling, marketplace operations, and replicated storage."
        />
        <meta property="og:title" content="Rohan Shinde | Software Engineer" />
        <meta
          property="og:description"
          content="Rohan Shinde, software engineer and USC computer science graduate student. Selected work in job scheduling, marketplace operations, and replicated storage."
        />
        <meta
          property="og:image"
          content="https://rohanshinde24.github.io/images/og-image.jpeg"
        />
        <meta property="og:url" content="https://rohanshinde24.github.io" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Rohan Shinde | Software Engineer" />
        <meta
          name="twitter:description"
          content="Rohan Shinde, software engineer and USC computer science graduate student. Selected work in job scheduling, marketplace operations, and replicated storage."
        />
        <meta
          name="twitter:image"
          content="https://rohanshinde24.github.io/images/og-image.jpeg"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="theme-color" content="#FAFAF7" />
      </Helmet>

      <Routes>
        <Route path="/" element={<MainLayout />} />
        <Route path="/resume" element={<ResumeViewer />} />
      </Routes>
    </Router>
  );
}

export default App;
