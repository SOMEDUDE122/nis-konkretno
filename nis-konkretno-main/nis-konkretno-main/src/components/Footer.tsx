import { Youtube, Facebook, Instagram, Smartphone } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const socialLinks = [
    { icon: Youtube, label: 'YouTube', href: '#' },
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Smartphone, label: 'TikTok', href: '#' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-black mb-4 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              NIŠ KONKRETNO
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Podcast koji donosi iskrene razgovore sa ljudima koji oblikuju naš grad.
              Pridruži nam se u otkrivanju priča koje inspirišu i povezuju zajednicu.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-red-600 hover:to-orange-600 transition-all duration-300 hover:scale-110 border border-gray-700 hover:border-transparent"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Brze Veze</h4>
            <ul className="space-y-3">
              {['Početna', 'O nama', 'Epizode', 'Kontakt'].map((item, index) => (
                <li key={item}>
                  <button
                    onClick={() =>
                      onNavigate(['home', 'about', 'episodes', 'contact'][index])
                    }
                    className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Ostani Obavešten</h4>
            <p className="text-gray-400 text-sm mb-4">
              Prijavi se za najnovije epizode i ekskluzivni sadržaj.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email adresa"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-red-600 text-white placeholder-gray-500 text-sm"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg font-semibold hover:scale-105 transition-all duration-300 text-sm">
                OK
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; 2025 Niš Konkretno. Sva prava zadržana.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors duration-300">
              Politika Privatnosti
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300">
              Uslovi Korišćenja
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
