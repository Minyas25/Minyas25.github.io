import { User, Target, Rocket } from 'lucide-react';

export default function About() {
  return (
    <section id="apropos" className="min-h-screen py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-violet-950/20 to-black"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
          À propos de moi
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-6 bg-violet-500/10 rounded-lg border border-violet-500/20 backdrop-blur-sm hover:bg-violet-500/20 transition-all duration-300">
              <User className="text-violet-400 mt-1 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Qui suis-je ?</h3>
                <p className="text-white/70">
                  Développeuse web passionnée par la création d'interfaces modernes et intuitives.
                  Je transforme des idées en expériences numériques engageantes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-pink-500/10 rounded-lg border border-pink-500/20 backdrop-blur-sm hover:bg-pink-500/20 transition-all duration-300">
              <Target className="text-pink-400 mt-1 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Mon parcours</h3>
                <p className="text-white/70">
                  Autodidacte et curieuse, j'ai développé mes compétences à travers des projets
                  personnels et professionnels, en restant constamment à jour avec les dernières technologies.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-violet-500/10 rounded-lg border border-violet-500/20 backdrop-blur-sm hover:bg-violet-500/20 transition-all duration-300">
              <Rocket className="text-violet-400 mt-1 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Mes objectifs</h3>
                <p className="text-white/70">
                  Rejoindre une équipe dynamique pour créer des produits innovants et continuer
                  à développer mon expertise dans le développement web moderne.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-violet-600 to-pink-600 p-1">
              <img
                src=""
                alt="Développement Web"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-violet-500 to-pink-500 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-pink-500 to-violet-500 rounded-full blur-3xl opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
