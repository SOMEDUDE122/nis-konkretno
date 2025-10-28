import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Eye, Users } from 'lucide-react';

export default function Stats() {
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

  const stats = [
    {
      icon: TrendingUp,
      number: '50+',
      label: 'Objavljenih Epizoda',
      color: 'from-red-600 to-orange-600',
    },
    {
      icon: Eye,
      number: '100K+',
      label: 'Ukupnih Pregleda',
      color: 'from-orange-600 to-amber-600',
    },
    {
      icon: Users,
      number: '15K+',
      label: 'Pratitelja',
      color: 'from-amber-600 to-yellow-600',
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-32 px-6 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-200 rounded-full blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-orange-200 rounded-full blur-3xl opacity-20 animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto relative">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tight">
            Naši Brojevi
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-red-600 to-orange-600 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`group relative transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              <div className="relative p-10 bg-white rounded-3xl border border-gray-100 hover:border-transparent transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 overflow-hidden">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                {/* Icon */}
                <div className={`relative w-20 h-20 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  <stat.icon className="text-white" size={36} />
                </div>

                {/* Number */}
                <div className={`relative text-6xl md:text-7xl font-black bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-4 group-hover:scale-105 transition-transform duration-500`}>
                  {stat.number}
                </div>

                {/* Label */}
                <div className="relative text-xl font-semibold text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
                  {stat.label}
                </div>

                {/* Decorative Corner */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 rounded-bl-full transform translate-x-16 -translate-y-16 group-hover:translate-x-12 group-hover:-translate-y-12 transition-transform duration-500`} />
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div
          className={`text-center mt-20 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-block p-12 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-gray-700">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Želiš biti gost?
            </h3>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl">
              Imaš inspirativnu priču? Kontaktiraj nas i postani deo Niš Konkretno zajednice.
            </p>
            <a
              href="mailto:kontakt@niskoncretno.rs"
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-lg rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-600/50"
            >
              Pošalji nam poruku
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
