import { ChevronDown, Calendar, UtensilsCrossed, Star } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface HeroProps {
  onOpenReservation: () => void;
  onViewMenu: () => void;
}

export default function Hero({ onOpenReservation, onViewMenu }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1C1C1C]"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=2000"
          alt="Plato signature de Sabor Urbano"
          className="w-full h-full object-cover object-center scale-105 animate-subtle-zoom"
          loading="eager"
        />
        {/* Subtle Dark Overlay (40-50% Opacity) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/60 to-[#1C1C1C]/40" />
      </div>

      {/* Hero Content Box */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center flex flex-col items-center">
        {/* Rating Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1C1C]/80 border border-[#D4AF37]/40 backdrop-blur-md mb-6 animate-fade-in shadow-lg">
          <div className="flex items-center text-[#D4AF37]">
            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
          </div>
          <span className="text-xs font-semibold tracking-wider text-[#FFFEF7]">
            {RESTAURANT_INFO.googleRating} / 5.0 en Google & TripAdvisor
          </span>
        </div>

        {/* Main Title */}
        <h1
          id="hero-main-title"
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-[#FFFEF7] tracking-tight leading-[1.1] mb-6 max-w-4xl"
        >
          Donde la Tradición <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFEF7] via-[#D4AF37] to-[#B59328]">
            se Reinventa
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-2xl text-[#FFFEF7]/90 font-light max-w-2xl mb-10 tracking-wide font-sans leading-relaxed">
          Cocina de autor con alma local y técnica europea en el centro histórico de la ciudad.
        </p>

        {/* Two Primary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenReservation}
            id="hero-cta-reserve"
            className="w-full sm:w-auto bg-[#D4AF37] hover:bg-[#B59328] text-[#1C1C1C] font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-sm shadow-xl hover:shadow-[#D4AF37]/30 transition-all duration-300 flex items-center justify-center gap-3 transform hover:-translate-y-1 active:translate-y-0"
          >
            <Calendar className="w-5 h-5" />
            <span>Reserva tu mesa</span>
          </button>

          <button
            onClick={onViewMenu}
            id="hero-cta-menu"
            className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-[#FFFEF7] border-2 border-[#FFFEF7] hover:border-[#D4AF37] hover:text-[#D4AF37] font-semibold text-sm uppercase tracking-widest px-8 py-4 rounded-sm backdrop-blur-xs transition-all duration-300 flex items-center justify-center gap-3"
          >
            <UtensilsCrossed className="w-5 h-5" />
            <span>Ver menú</span>
          </button>
        </div>

        {/* Highlight Feature Badges */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10 text-center max-w-3xl w-full">
          <div>
            <p className="text-[#D4AF37] font-serif text-xl sm:text-2xl font-bold">100% Fresco</p>
            <p className="text-xs text-[#FFFEF7]/70 uppercase tracking-widest mt-0.5">Ingredientes Locales</p>
          </div>
          <div>
            <p className="text-[#D4AF37] font-serif text-xl sm:text-2xl font-bold">Baja Temperatura</p>
            <p className="text-xs text-[#FFFEF7]/70 uppercase tracking-widest mt-0.5">Técnicas Europeas</p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-[#D4AF37] font-serif text-xl sm:text-2xl font-bold">Cava de Autor</p>
            <p className="text-xs text-[#FFFEF7]/70 uppercase tracking-widest mt-0.5">Maridaje Seleccionado</p>
          </div>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <a
        href="#nosotros"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-[#FFFEF7]/70 hover:text-[#D4AF37] transition-colors flex flex-col items-center gap-1 group"
        aria-label="Desplazarse hacia abajo"
        id="scroll-indicator"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#FFFEF7]/60 group-hover:text-[#D4AF37]">
          Descubre Más
        </span>
        <ChevronDown className="w-6 h-6 animate-bounce text-[#D4AF37]" />
      </a>
    </section>
  );
}
