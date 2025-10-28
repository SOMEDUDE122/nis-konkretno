import { useEffect, useRef, useState } from 'react';
import { Play, Calendar, ArrowLeft } from 'lucide-react';

interface EpisodesProps {
  onBack: () => void;
}

const episodes = [
  {
    id: 1,
    title: 'Matija Cvek',
    date: '12. srpanj 2025',
    description: 'Od visina, do drame, do pokraj Save direktno s proba za nadolazeće koncerte u naš podcast došao je… Matija Cvek – pjevač, spisatelj pjesama i čak amaterski nogometaš.',
    videoUrl: 'https://www.youtube.com/embed/6gXOrRKDjKw?si=Du969uL9KB9HSSyR',
    tags: ['Muzika', 'Intervju', 'Kultura'],
    isNew: true
  },
  {
    id: 2,
    title: 'Urbana Kultura u Nišu',
    date: '5. srpanj 2025',
    description: 'Razgovaramo o razvoju urbane kulture u Nišu, street artu i kreativnoj sceni koja oblikuje grad.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Kultura', 'Umjetnost', 'Grad'],
    isNew: false
  },
  {
    id: 3,
    title: 'Lokalna Gastronomija',
    date: '28. lipanj 2025',
    description: 'Otkrivamo najbolje lokalne restorane, tradicionalna jela i nove trendove u nišavskoj gastronomskoj sceni.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Hrana', 'Tradicija', 'Kultura'],
    isNew: false
  },
  {
    id: 4,
    title: 'Niški Startupovi',
    date: '21. lipanj 2025',
    description: 'Upoznajte mlade preduzetnike koji grade tehnološku budućnost Niša i stvaraju inovativna rješenja.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Biznis', 'Tehnologija', 'Inovacija'],
    isNew: false
  },
  {
    id: 5,
    title: 'Sport u Nišu',
    date: '14. lipanj 2025',
    description: 'Razgovor sa sportskim legendama iz Niša o prošlosti, sadašnjosti i budućnosti sporta u gradu.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Sport', 'Intervju', 'Povijest'],
    isNew: false
  },
  {
    id: 6,
    title: 'Obrazovanje i Mladi',
    date: '7. lipanj 2025',
    description: 'Diskusija o obrazovnom sistemu, izazovima mladih i prilikama za razvoj u Nišu.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Obrazovanje', 'Društvo', 'Mladi'],
    isNew: false
  }
];

export default function Episodes({ onBack }: EpisodesProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300 mb-8 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="font-medium">Nazad na početnu</span>
          </button>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            Sve Epizode
          </h1>
          <div className="w-24 h-1.5 bg-gradient-to-r from-red-600 to-orange-600 rounded-full" />
        </div>

        {/* Episodes Grid */}
        <div className="grid gap-8">
          {episodes.map((episode, index) => (
            <div
              key={episode.id}
              className={`transition-all duration-1000 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden border border-gray-700 hover:border-red-600 transition-all duration-500">
                {/* Video Container */}
                <div className="relative aspect-video bg-black">
                  <iframe
                    src={episode.videoUrl}
                    title={episode.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>

                {/* Episode Info */}
                <div className="p-8 md:p-12">
                  <div className="flex items-center gap-3 mb-6">
                    {episode.isNew && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-red-600/20 rounded-full border border-red-600/50">
                        <Play size={16} className="text-red-500 fill-red-500" />
                        <span className="text-red-400 font-semibold text-sm">NOVA EPIZODA</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar size={16} />
                      <span className="text-sm">{episode.date}</span>
                    </div>
                  </div>

                  <h3 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
                    {episode.title}
                  </h3>

                  <p className="text-lg text-gray-300 leading-relaxed mb-8">
                    {episode.description}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {episode.tags.map((tag) => (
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
          ))}
        </div>
      </div>
    </div>
  );
}
