import { Award, Trophy, Heart, Sparkles, ChefHat, Compass } from 'lucide-react';
import { CHEF_INFO, STATISTICS } from '../data/restaurantData';

export default function AboutSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-6 h-6 text-[#D4AF37]" />;
      case 'Trophy':
        return <Trophy className="w-6 h-6 text-[#D4AF37]" />;
      case 'Heart':
        return <Heart className="w-6 h-6 text-[#D4AF37]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="nosotros" className="py-24 bg-[#1C1C1C] relative overflow-hidden">
      {/* Background Subtle Accent Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#708238]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#708238]/15 border border-[#708238]/40 text-[#708238] text-xs uppercase tracking-widest font-semibold mb-4">
            <Compass className="w-3.5 h-3.5" />
            <span>Nuestra Identidad Culinaria</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFEF7] tracking-tight">
            Sobre Nosotros
          </h2>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full" />
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Text & Story */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#D4AF37] leading-snug">
              Una sinfonía de técnicas clásicas europeas e ingredientes autóctonos de temporada.
            </h3>

            <p className="text-[#FFFEF7]/85 text-base sm:text-lg leading-relaxed font-light">
              Nacido en el corazón del centro histórico en 2012, <strong className="text-[#FFFEF7] font-semibold">SABOR URBANO</strong> surgió con una visión clara: romper las fronteras entre la alta cocina internacional y la herencia gastronómica de nuestras raíces locales.
            </p>

            <p className="text-[#FFFEF7]/80 text-base leading-relaxed font-light">
              Trabajamos mano a mano con productores, agricultores y pescadores de la región para garantizar ingredientes orgánicos y de temporada. Cada platillo es transformado a través de reducciones pacientes, fondos de cocción lenta y macerados de autor inspirados en la escuela culinaria francesa e italiana.
            </p>

            {/* Mission & Philosophy Box */}
            <div className="p-6 rounded-md bg-[#252525] border-l-4 border-[#708238] space-y-2 shadow-lg">
              <h4 className="font-serif text-lg font-bold text-[#FFFEF7] flex items-center gap-2">
                <ChefHat className="w-5 h-5 text-[#D4AF37]" />
                Nuestra Filosofía Culinaria
              </h4>
              <p className="text-sm text-[#FFFEF7]/80 italic font-light">
                "Respetar la esencia pura del ingrediente vivo, elevándolo con precisión técnica sin perder la calidez y el alma de la mesa compartida."
              </p>
            </div>

            {/* Key Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {STATISTICS.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-sm bg-[#252525]/60 border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-2">
                    {getIcon(stat.iconName)}
                    <span className="font-serif text-2xl font-bold text-[#D4AF37]">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#FFFEF7] uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="text-[11px] text-[#FFFEF7]/60 mt-1 leading-snug">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Executive Chef Card & Photos */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Gold Frame Background */}
              <div className="absolute -inset-4 rounded-sm border-2 border-[#D4AF37]/30 -rotate-2 pointer-events-none" />
              <div className="absolute -inset-4 rounded-sm border border-[#708238]/40 rotate-1 pointer-events-none" />

              {/* Chef Image Card */}
              <div className="relative bg-[#252525] rounded-sm overflow-hidden shadow-2xl border border-white/10 group">
                <img
                  src={CHEF_INFO.image}
                  alt={CHEF_INFO.name}
                  className="w-full h-[420px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/40 to-transparent opacity-90" />

                {/* Chef Bio Overlay at Bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                  <div className="inline-block px-2.5 py-0.5 bg-[#D4AF37] text-[#1C1C1C] text-[10px] font-bold uppercase tracking-widest rounded-xs">
                    Chef Ejecutivo
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-[#FFFEF7]">
                    {CHEF_INFO.name}
                  </h4>
                  <p className="text-xs text-[#D4AF37] font-medium uppercase tracking-wider">
                    {CHEF_INFO.title}
                  </p>
                  <p className="text-xs text-[#FFFEF7]/80 line-clamp-3 pt-1 italic font-light">
                    {CHEF_INFO.quote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
