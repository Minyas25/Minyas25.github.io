import { Code2, Database, Globe, Layers, Zap, Users } from 'lucide-react';

const skillsData = [
  {
    category: 'Diagnostic et résolution',
    items: [
      { icon: Code2, name: 'Diagnostic informatique', level: 85, color: 'from-violet-500 to-purple-500' },
      { icon: Zap, name: 'Résolution de problèmes', level: 88, color: 'from-pink-500 to-rose-500' },
    ]
  },
  {
    category: 'Langages de programmation',
    items: [
      { icon: Code2, name: 'JavaScript', level: 85, color: 'from-violet-500 to-pink-500' },
      { icon: Code2, name: 'Java', level: 82, color: 'from-pink-500 to-rose-500' },
      { icon: Code2, name: 'PHP', level: 80, color: 'from-violet-500 to-purple-500' },
      { icon: Code2, name: 'HTML5/CSS3', level: 90, color: 'from-purple-500 to-pink-500' },
    ]
  },
  {
    category: 'Frameworks',
    items: [
      { icon: Layers, name: 'Spring Boot', level: 78, color: 'from-violet-500 to-purple-500' },
      { icon: Layers, name: 'Angular', level: 80, color: 'from-pink-500 to-rose-500' },
      { icon: Layers, name: 'Symfony', level: 82, color: 'from-violet-500 to-pink-500' },
    ]
  },
  {
    category: 'Base de données',
    items: [
      { icon: Database, name: 'MySQL', level: 85, color: 'from-purple-500 to-pink-500' },
      { icon: Database, name: 'MongoDB', level: 75, color: 'from-violet-500 to-purple-500' },
    ]
  },
  {
    category: 'Outils & Environnements',
    items: [
      { icon: Globe, name: 'Git', level: 88, color: 'from-pink-500 to-rose-500' },
      { icon: Globe, name: 'GitHub', level: 88, color: 'from-violet-500 to-pink-500' },
      { icon: Globe, name: 'Jenkins', level: 75, color: 'from-purple-500 to-pink-500' },
      { icon: Globe, name: 'Linux', level: 80, color: 'from-violet-500 to-purple-500' },
      { icon: Globe, name: 'GitLab', level: 85, color: 'from-pink-500 to-rose-500' },
    ]
  },
  {
    category: 'Soft Skills',
    items: [
      { icon: Users, name: 'Travail en équipe', level: 90, color: 'from-violet-500 to-purple-500' },
      { icon: Users, name: 'Gestion du temps', level: 85, color: 'from-pink-500 to-rose-500' },
      { icon: Users, name: 'Résolution de problèmes', level: 88, color: 'from-violet-500 to-pink-500' },
      { icon: Users, name: 'Adaptation rapide', level: 90, color: 'from-purple-500 to-pink-500' },
      { icon: Users, name: 'Communication', level: 85, color: 'from-violet-500 to-purple-500' },
      { icon: Users, name: 'Créativité', level: 87, color: 'from-pink-500 to-rose-500' },
      { icon: Users, name: 'Écoute active', level: 88, color: 'from-violet-500 to-pink-500' },
    ]
  },
];

export default function Skills() {
  return (
    <section id="competences" className="min-h-screen py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-pink-950/20 to-black"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
          Compétences
        </h2>

        <div className="space-y-12">
          {skillsData.map((section, sectionIndex) => (
            <div key={section.category}>
              <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
                <span className="h-1 w-8 bg-gradient-to-r from-violet-500 to-pink-500 rounded"></span>
                {section.category}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="group relative p-6 bg-black/50 rounded-xl border border-violet-500/20 backdrop-blur-sm hover:border-violet-500/50 transition-all duration-300 hover:scale-105"
                      style={{ animationDelay: `${(sectionIndex * 100) + (index * 50)}ms` }}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`p-3 rounded-lg bg-gradient-to-br ${skill.color} group-hover:scale-110 transition-transform`}>
                          <Icon className="text-white" size={24} />
                        </div>
                        <h4 className="text-lg font-semibold text-white">{skill.name}</h4>
                      </div>

                      <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out group-hover:animate-pulse`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>

                      <p className="text-white/60 text-sm mt-2 text-right">{skill.level}%</p>

                      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 to-pink-500/0 group-hover:from-violet-500/10 group-hover:to-pink-500/10 rounded-xl transition-all duration-300"></div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            En constante évolution, je continue d'explorer de nouvelles technologies
            et frameworks pour rester à la pointe du développement web moderne.
          </p>
        </div>
      </div>
    </section>
  );
}
