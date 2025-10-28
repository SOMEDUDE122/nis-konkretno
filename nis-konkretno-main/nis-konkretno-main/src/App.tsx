import { useEffect, useState } from 'react';
import { Youtube, Facebook, Instagram, Menu, X } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import LatestEpisode from './components/LatestEpisode';
import Stats from './components/Stats';
import Footer from './components/Footer';
import Episodes from './components/Episodes';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showEpisodesPage, setShowEpisodesPage] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  if (showEpisodesPage) {
    return <Episodes onBack={() => setShowEpisodesPage(false)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-lg py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div
            className={`text-2xl font-black tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-red-600' : 'text-white'
            }`}
          >
            NIŠ KONKRETNO
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {['Početna', 'O nama', 'Epizode', 'Kontakt'].map((item, index) => (
              <button
                key={item}
                onClick={() =>
                  scrollToSection(
                    ['home', 'about', 'episodes', 'contact'][index]
                  )
                }
                className={`font-medium transition-all duration-300 hover:scale-105 relative group ${
                  scrolled ? 'text-gray-800' : 'text-white'
                }`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden transition-colors duration-300 ${
              scrolled ? 'text-gray-800' : 'text-white'
            }`}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl shadow-lg">
            <nav className="flex flex-col p-6 gap-4">
              {['Početna', 'O nama', 'Epizode', 'Kontakt'].map((item, index) => (
                <button
                  key={item}
                  onClick={() =>
                    scrollToSection(
                      ['home', 'about', 'episodes', 'contact'][index]
                    )
                  }
                  className="text-gray-800 font-medium text-left py-2 hover:text-red-600 transition-colors duration-300"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        <Hero onExploreClick={() => scrollToSection('about')} />
        <About />
        <LatestEpisode onViewAllClick={() => setShowEpisodesPage(true)} />
        <Stats />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}

export default App;
