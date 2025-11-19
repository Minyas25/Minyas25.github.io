import { Mail, Github, Linkedin, Send, MapPin, Phone } from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: '#', color: 'hover:text-violet-400' },
    { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-pink-400' },
    { icon: Mail, label: 'Email', href: 'mailto:votre@email.com', color: 'hover:text-violet-400' },
  ];

  return (
    <section id="contact" className="min-h-screen py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-pink-950/20 to-black"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
            Contactez-moi
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Vous avez un projet en tête ? Discutons-en !
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="p-6 bg-violet-500/10 rounded-xl border border-violet-500/20 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-white mb-6">Informations</h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-violet-500 to-purple-500 rounded-lg">
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Email</p>
                    <p className="text-white">yasmine.chaiboubi@outlook.fr</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg">
                    <Phone className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Téléphone</p>
                    <p className="text-white">+33 7 67 53 26 79</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-violet-500 to-pink-500 rounded-lg">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Localisation</p>
                    <p className="text-white">Paris, France</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-pink-500/10 rounded-xl border border-pink-500/20 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white mb-4">Réseaux sociaux</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className={`p-4 bg-black/50 rounded-lg border border-violet-500/20 text-white/80 ${social.color} transition-all duration-300 hover:scale-110 hover:border-violet-500/50`}
                      aria-label={social.label}
                    >
                      <Icon size={24} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-white/80 mb-2">
                Nom
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-black/50 border border-violet-500/20 rounded-lg text-white placeholder-white/40 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
                placeholder="Votre nom"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-white/80 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-black/50 border border-violet-500/20 rounded-lg text-white placeholder-white/40 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
                placeholder="yasmine.chaiboubi@outlook.fr"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-white/80 mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={6}
                className="w-full px-4 py-3 bg-black/50 border border-violet-500/20 rounded-lg text-white placeholder-white/40 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all resize-none"
                placeholder="Votre message..."
                required
              />
            </div>

            <button
              type="submit"
              className="w-full group relative px-6 py-4 bg-gradient-to-r from-violet-600 to-pink-600 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-violet-500/50"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Envoyer le message
                <Send size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
