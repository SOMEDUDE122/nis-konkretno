import { useEffect, useRef, useState } from 'react';
import { Mic, Users, Heart } from 'lucide-react';

export default function About() {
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

  const features = [
    {
      icon: Mic,
      title: 'Autentični Razgovori',
      description: 'Bez scenarija, bez glume - samo iskreni razgovori sa zanimljivim ljudima.',
    },
    {
      icon: Users,
      title: 'Lokalne Priče',
      description: 'Fokus na ljude koji grade i oblikuju Niš kroz svoje delo i strast.',
    },
    {
      icon: Heart,
      title: 'Zajednica',
      description: 'Spajamo ljude kroz priče koje inspirišu i podstiču pozitivne promene.',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-32 px-6 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tight">
            O Nama
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-red-600 to-orange-600 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity duration-500" />
              <div className="relative aspect-[4/3] bg-gradient-to-br from-red-950 to-gray-900 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Mic size={120} className="text-white/10" />
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.3),transparent)]" />
              </div>
            </div>
          </div>

          <div
            className={`space-y-6 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <p className="text-xl text-gray-700 leading-relaxed">
              <span className="text-3xl font-bold text-red-600">Niš Konkretno</span> je više
              od običnog podcasta. Mi smo platforma koja daje glas ljudima koji stvaraju razliku
              u našem gradu.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Kroz opuštene ali duboke razgovore, otkrivamo priče uspeha, izazova i transformacija.
              Naša misija je da inspirišemo, edukujemo i povezujemo ljude kroz moć priče.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Bez obzira da li si preduzetnik, umetnik, aktivista ili neko ko jednostavno ima
              nešto važno da kaže - ovde je tvoje mesto.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative p-8 bg-white rounded-2xl border border-gray-100 hover:border-red-200 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="text-white" size={32} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
