import { useEffect, useRef, useState } from 'react';
import { Play, Calendar } from 'lucide-react';

interface LatestEpisodeProps {
  onViewAllClick: () => void;
}

export default function LatestEpisode({ onViewAllClick }: LatestEpisodeProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="episodes"
      ref={sectionRef}
      className="py-32 px-6 bg-gray-900 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_2px,transparent_2px),linear-gradient(90deg,rgba(255,255,255,0.1)_2px,transparent_2px)] bg-[size:50px_50px]" />
      </div>

      <div className="max-w-5xl mx-auto relative">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            Najnovija Epizoda
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-red-600 to-orange-600 mx-auto rounded-full" />
        </div>

        <div
          className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden border border-gray-700 hover:border-red-600 transition-all duration-500">
            {/* Video Container */}
            <div className="relative aspect-video bg-black">
              <iframe
                src="https://www.youtube.com/embed/6gXOrRKDjKw?si=Du969uL9KB9HSSyR"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>

            {/* Episode Info */}
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-2 px-4 py-2 bg-red-600/20 rounded-full border border-red-600/50">
                  <Play size={16} className="text-red-500 fill-red-500" />
                  <span className="text-red-400 font-semibold text-sm">NOVA EPIZODA</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Calendar size={16} />
                  <span className="text-sm">12. srpanj 2025</span>
                </div>
              </div>

              <h3 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
                Matija Cvek
              </h3>

              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Od visina, do drame, do pokraj Save direktno s proba za nadolazeće koncerte
                u naš podcast došao je… Matija Cvek – pjevač, spisatelj pjesama i čak amaterski
                nogometaš.
              </p>

              <div className="flex flex-wrap gap-3">
                {['Muzika', 'Intervju', 'Kultura'].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full text-sm font-medium border border-gray-700 hover:border-red-600 hover:text-white transition-colors duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <button
            onClick={onViewAllClick}
            className="inline-flex items-center gap-3 px-8 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-600/50"
          >
            <Play size={20} className="fill-white" />
            <span>Pogledaj sve epizode</span>
          </button>
        </div>
      </div>
    </section>
  );
}
