import { Phone, MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function FloatingActions() {
  const whatsappNumber = RESTAURANT_INFO.whatsapp.replace(/[^0-9]/g, '');

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=Hola%20Sabor%20Urbano,%20quisiera%20consultar%20sobre%20reservaciones`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-200 group relative border border-emerald-400"
        aria-label="Contactar por WhatsApp"
        id="floating-whatsapp-btn"
      >
        <MessageCircle className="w-6 h-6 fill-white text-emerald-500" />
        <span className="absolute right-16 bg-[#1C1C1C] text-emerald-400 text-xs font-bold px-3 py-1.5 rounded-sm shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-emerald-500/30 pointer-events-none hidden sm:block">
          WhatsApp Directo
        </span>
      </a>

      {/* Direct Call Button */}
      <a
        href={`tel:${RESTAURANT_INFO.phone}`}
        className="w-13 h-13 rounded-full bg-[#D4AF37] hover:bg-[#B59328] text-[#1C1C1C] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-200 group relative border border-[#FFFEF7]/30"
        aria-label="Llamar para reservar"
        id="floating-phone-btn"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-16 bg-[#1C1C1C] text-[#D4AF37] text-xs font-bold px-3 py-1.5 rounded-sm shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-[#D4AF37]/30 pointer-events-none hidden sm:block">
          Llamar: {RESTAURANT_INFO.phone}
        </span>
      </a>
    </div>
  );
}
