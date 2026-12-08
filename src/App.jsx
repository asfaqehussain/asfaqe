import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import EngineeringFocus from './components/EngineeringFocus';
import About from './components/About';
import Awards from './components/Awards';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import AskAssistant from './components/AskAssistant';

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen overflow-x-clip">
        <ScrollProgress />
        <div className="atmosphere" aria-hidden="true" />
        <div className="bg-grid" aria-hidden="true" />
        <Header />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          <Hero />
          <Experience />
          <Skills />
          <EngineeringFocus />
          <Projects />
          <Awards />
          <About />
        </main>
        <Footer />
        <AskAssistant />
      </div>
    </ThemeProvider>
  );
}