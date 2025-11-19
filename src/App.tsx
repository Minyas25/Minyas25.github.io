import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />

      <footer className="py-8 text-center border-t border-violet-500/20 bg-black/50 backdrop-blur-sm">
        <p className="text-white/60">
          © 2024 - Créé avec passion par{' '}
          <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent font-semibold">
            Votre Nom
          </span>
        </p>
      </footer>
    </div>
  );
}

export default App;
