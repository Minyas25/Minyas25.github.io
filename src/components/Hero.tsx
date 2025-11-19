import { Code2, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [text, setText] = useState('');
  const fullText = 'Développeur Web Front-End';
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  return (
    <section
      id="accueil"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-black to-pink-900/20"></div>

      <div className="absolute inset-0 opacity-30">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-violet-500 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8 inline-block p-4 bg-gradient-to-br from-violet-500/20 to-pink-500/20 rounded-full backdrop-blur-sm border border-violet-500/30 animate-bounce">
          <Code2 size={48} className="text-violet-400" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-violet-400 via-pink-400 to-violet-400 bg-clip-text text-transparent animate-pulse">
          Yasmine.C
        </h1>

        <div className="text-2xl md:text-3xl text-white/90 mb-8 h-12 flex items-center justify-center">
          <span>{text}</span>
          <span className={`ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'}`}>|</span>
        </div>

        <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto">
          Création d'expériences web modernes et performantes
        </p>

        <button
          onClick={() => document.getElementById('projets')?.scrollIntoView({ behavior: 'smooth' })}
          className="group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-pink-600 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-violet-500/50"
        >
          <span className="relative z-10 flex items-center gap-2">
            Voir mes projets
            <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>
      </div>
    </section>
  );
}
