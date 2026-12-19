import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import Preloader from './components/Preloader.jsx';
import { useTheme } from './hooks/useTheme.js';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';
import Hero from './sections/Hero.jsx';
import Journey from './sections/Journey.jsx';
import Partners from './sections/Partners.jsx';
import Projects from './sections/Projects.jsx';
import Skills from './sections/Skills.jsx';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Preloader />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar theme={theme} onToggle={toggleTheme} />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Partners />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
