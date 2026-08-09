import { useState, FormEvent } from 'react';
import { Utensils, Instagram, Facebook, Send, CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#1C1C1C] border-t border-[#D4AF37]/30 text-[#FFFEF7] relative pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Philosophy (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#inicio" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                <Utensils className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-wider text-[#FFFEF7]">
                  SABOR URBANO
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#D4AF37]">
                  Cocina Fusión & Autor
                </span>
              </div>
            </a>

            <p className="text-xs text-[#FFFEF7]/70 font-light leading-relaxed">
              Donde la tradición culinaria se reinventa mediante técnicas vanguardistas europeas e ingredientes autóctonos frescos. Una experiencia de autor en el centro de la ciudad.
            </p>

            <div className="space-y-1.5 pt-2 text-xs text-[#FFFEF7]/80">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{RESTAURANT_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:underline">
                  {RESTAURANT_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:underline">
                  {RESTAURANT_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#D4AF37] tracking-wider uppercase">
              Navegación Rápida
            </h4>
            <ul className="space-y-2 text-xs uppercase tracking-wider font-medium text-[#FFFEF7]/80">
              <li>
                <a href="#inicio" className="hover:text-[#D4AF37] transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-[#D4AF37] transition-colors">
                  Sobre Nosotros & Chef
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#D4AF37] transition-colors">
                  Carta & Menú Interactivo
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-[#D4AF37] transition-colors">
                  Galería de Ambiente
                </a>
              </li>
              <li>
                <a href="#reservas" className="hover:text-[#D4AF37] transition-colors">
                  Sistema de Reservaciones
                </a>
              </li>
              <li>
                <a href="#resenas" className="hover:text-[#D4AF37] transition-colors">
                  Testimonios & Reseñas
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-[#D4AF37] transition-colors">
                  Ubicación & Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter Signup & Social (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#D4AF37] tracking-wider uppercase">
              Club Gastronómico
            </h4>
            <p className="text-xs text-[#FFFEF7]/70 font-light leading-relaxed">
              Recibe invitaciones exclusivas a nuestras noches de maridaje, eventos privados y cambios de menú de estación.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#708238]/20 border border-[#708238] rounded-sm text-xs text-[#FFFEF7] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#708238]" />
                <span>¡Suscripción exitosa! Te enviaremos novedades pronto.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Tu correo electrónico..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-[#252525] border border-white/15 focus:border-[#D4AF37] text-xs text-[#FFFEF7] px-3.5 py-3 rounded-sm focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#D4AF37] hover:bg-[#B59328] text-[#1C1C1C] px-5 py-3 rounded-sm font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Unirme</span>
                </button>
              </form>
            )}

            {/* Social Media Gold Icons */}
            <div className="pt-2 space-y-2">
              <span className="text-[10px] text-[#FFFEF7]/50 uppercase tracking-widest block font-semibold">
                Síguenos en Redes Sociales
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#252525] border border-white/10 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1C1C1C] transition-all duration-200"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#252525] border border-white/10 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1C1C1C] transition-all duration-200"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FFFEF7]/50 font-light">
          <div>
            © {new Date().getFullYear()} SABOR URBANO. Todos los derechos reservados.
          </div>

          {/* Payment Methods Accepted */}
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-wider text-[#FFFEF7]/60">
            <span>Aceptamos:</span>
            <div className="flex items-center gap-1.5 font-bold text-[#FFFEF7]">
              <span className="px-2 py-0.5 bg-white/5 rounded border border-white/10">VISA</span>
              <span className="px-2 py-0.5 bg-white/5 rounded border border-white/10">Mastercard</span>
              <span className="px-2 py-0.5 bg-white/5 rounded border border-white/10">AMEX</span>
              <span className="px-2 py-0.5 bg-white/5 rounded border border-white/10">Apple Pay</span>
              <span className="px-2 py-0.5 bg-white/5 rounded border border-white/10">Efectivo</span>
            </div>
          </div>

          <div>
            Diseñado con precisión culinaria para <strong className="text-[#D4AF37] font-semibold">Sabor Urbano</strong>
          </div>
        </div>
      </div>
    </footer>
  );
}
