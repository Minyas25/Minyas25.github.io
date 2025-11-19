import { ExternalLink, Github, Sparkles } from 'lucide-react';

const projects = [
  {
    title: 'Jeu du Morpion',
    description: 'Application interactive du jeu du morpion avec logique de gameplay avancée et interface responsive.',
    image: 'https://images.pexels.com/photos/3705529/pexels-photo-3705529.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Java', 'Logique', 'Gameplay'],
    gradient: 'from-violet-600 to-purple-600',
  },
  {
    title: 'Site E-commerce',
    description: 'Plateforme e-commerce complète avec gestion des produits, panier d\'achat et système de paiement.',
    image: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Symfony', 'Angular', 'MySQL'],
    gradient: 'from-pink-600 to-rose-600',
  },
  {
    title: 'Générateur SEO',
    description: 'Outil d\'optimisation SEO avec analyse de mots-clés, génération de métadonnées et rapports détaillés.',
    image: 'https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    tags: ['JavaScript', 'API', 'Analytics'],
    gradient: 'from-violet-600 to-pink-600',
  },
];

export default function Projects() {
  return (
    <section id="projets" className="min-h-screen py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-violet-950/20 to-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
            Mes Projets
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Découvrez une sélection de mes réalisations récentes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:max-w-5xl lg:mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-black/50 rounded-xl overflow-hidden border border-violet-500/20 hover:border-violet-500/50 transition-all duration-300 hover:scale-105"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40 group-hover:opacity-60 transition-opacity`}></div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex gap-4">
                    <button className="p-3 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-colors">
                      <Github className="text-white" size={20} />
                    </button>
                    <button className="p-3 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-colors">
                      <ExternalLink className="text-white" size={20} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                  {project.title}
                  <Sparkles size={16} className="text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-white/70 text-sm mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs bg-gradient-to-r from-violet-500/20 to-pink-500/20 border border-violet-500/30 rounded-full text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 to-pink-500/0 group-hover:from-violet-500/5 group-hover:to-pink-500/5 pointer-events-none transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
