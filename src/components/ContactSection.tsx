import { MapPin, Phone, Mail, Clock, Car, Navigation, ExternalLink, MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function ContactSection() {
  return (
    <section id="contacto" className="py-24 bg-[#121212] relative text-[#FFFEF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#708238]/15 border border-[#708238]/30 text-[#708238] text-xs uppercase tracking-widest font-semibold mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>En el Corazón del Centro Histórico</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Ubicación & Contacto
          </h2>
          <p className="text-[#FFFEF7]/70 text-sm sm:text-base mt-3 font-light">
            Estamos ubicados estratégicamente para ofrecerte una velada gastronómica inigualable.
          </p>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">
            {/* Address & Direct Phone Card */}
            <div className="p-6 bg-[#1C1C1C] border border-white/10 rounded-sm shadow-xl space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#D4AF37]/15 text-[#D4AF37] rounded-sm shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#FFFEF7]">Dirección Física</h4>
                  <p className="text-sm text-[#FFFEF7]/80 mt-1 font-light leading-relaxed">
                    {RESTAURANT_INFO.address}
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:underline font-semibold mt-2"
                  >
                    <span>Abrir en Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="h-px bg-white/10" />

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#708238]/20 text-[#708238] rounded-sm shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#FFFEF7]">Reservaciones Telefónicas</h4>
                  <p className="text-sm text-[#FFFEF7]/80 mt-1 font-light">
                    Atención directa a llamadas y grupos:
                  </p>
                  <a
                    href={`tel:${RESTAURANT_INFO.phone}`}
                    className="inline-block text-lg font-bold text-[#D4AF37] hover:underline mt-1"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="h-px bg-white/10" />

              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-950/40 text-emerald-400 rounded-sm shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#FFFEF7]">WhatsApp Directo</h4>
                  <a
                    href={`https://wa.me/${RESTAURANT_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=Hola%20Sabor%20Urbano,%20quisiera%20consultar%20sobre%20reservaciones`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:underline font-semibold mt-1"
                  >
                    <span>Chat de Atención Inmediata ({RESTAURANT_INFO.whatsapp})</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Service Hours Card */}
            <div className="p-6 bg-[#1C1C1C] border border-white/10 rounded-sm shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#D4AF37]" />
                <h4 className="font-serif text-lg font-bold text-[#FFFEF7]">Horarios de Servicio</h4>
              </div>
              <div className="space-y-2 text-sm font-light text-[#FFFEF7]/80">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Almuerzo / Comida:</span>
                  <span className="font-semibold text-[#FFFEF7]">{RESTAURANT_INFO.hours.lunch}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Cena:</span>
                  <span className="font-semibold text-[#FFFEF7]">{RESTAURANT_INFO.hours.dinner}</span>
                </div>
                <div className="pt-1 text-xs text-[#D4AF37] font-medium">
                  {RESTAURANT_INFO.hours.days}
                </div>
              </div>
            </div>

            {/* Parking Card */}
            <div className="p-6 bg-[#1C1C1C] border border-[#708238]/30 rounded-sm shadow-xl space-y-2">
              <div className="flex items-center gap-2 text-[#708238]">
                <Car className="w-5 h-5" />
                <h4 className="font-serif text-base font-bold text-[#FFFEF7]">Estacionamiento & Valet</h4>
              </div>
              <p className="text-xs text-[#FFFEF7]/80 font-light leading-relaxed">
                {RESTAURANT_INFO.parking}
              </p>
            </div>
          </div>

          {/* Right Column: Embedded Google Map View */}
          <div className="lg:col-span-7 h-full min-h-[480px] bg-[#1C1C1C] border border-[#D4AF37]/30 rounded-sm overflow-hidden shadow-2xl relative flex flex-col">
            <div className="p-4 bg-[#252525] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#FFFEF7]">
                  Mapa de Navegación Interactivo
                </span>
              </div>
              <span className="text-[10px] text-[#D4AF37] font-semibold bg-[#D4AF37]/10 px-2 py-0.5 rounded-xs">
                Centro Histórico
              </span>
            </div>

            {/* Embedded Google Maps iFrame */}
            <div className="relative flex-1 w-full h-full min-h-[420px]">
              <iframe
                title="Google Maps Location Sabor Urbano"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.288924045233!2d-3.705886!3d40.420188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI1JzEyLjciTiAzwrA0MicyMS4yIlc!5e0!3m2!1ses!2ses!4v1620000000000!5m2!1ses!2ses"
                className="w-full h-full border-0 grayscale contrast-125 opacity-90 hover:opacity-100 transition-opacity duration-300"
                allowFullScreen={false}
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#1C1C1C]/90 backdrop-blur-md p-4 rounded-sm border border-white/10 text-xs flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-[#FFFEF7] font-serif">SABOR URBANO Restaurante</p>
                  <p className="text-[#FFFEF7]/70 text-[11px]">{RESTAURANT_INFO.address}</p>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#D4AF37] text-[#1C1C1C] font-bold text-[11px] uppercase tracking-wider px-4 py-2 rounded-xs shadow hover:bg-[#B59328] transition-colors whitespace-nowrap"
                >
                  Cómo llegar
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
