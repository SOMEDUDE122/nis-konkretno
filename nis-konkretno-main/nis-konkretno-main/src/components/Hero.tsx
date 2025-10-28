import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;

      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const xPercent = (clientX / innerWidth - 0.5) * 20;
      const yPercent = (clientY / innerHeight - 0.5) * 20;

      heroRef.current.style.transform = `translate(${xPercent}px, ${yPercent}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="relative h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-red-950 to-black">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-600 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />

      {/* Content */}
      <div ref={heroRef} className="relative h-full flex items-center justify-center px-6 transition-transform duration-200 ease-out">
        <div className="max-w-5xl text-center">
          <div className="overflow-hidden mb-6">
            <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter animate-slide-up">
              NIŠ
            </h1>
          </div>
          <div className="overflow-hidden mb-8">
            <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 tracking-tighter animate-slide-up-delay">
              KONKRETNO
            </h2>
          </div>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-delay">
            Podcast koji donosi iskrene razgovore sa ljudima koji oblikuju naš grad.
            Bez filtera, bez cenzure - samo konkretne priče.
          </p>

          <button
            onClick={onExploreClick}
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-white text-gray-900 font-bold text-lg rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50 animate-fade-in-delay-2"
          >
            <span className="relative z-10">Saznaj više</span>
            <ChevronDown className="relative z-10 group-hover:translate-y-1 transition-transform duration-300" size={24} />
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white/50" size={32} />
      </div>
    </section>
  );
}
