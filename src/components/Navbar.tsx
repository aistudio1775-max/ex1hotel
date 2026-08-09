import { useState, useEffect } from 'react';
import { Utensils, Menu as MenuIcon, X, Phone, Calendar } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface NavbarProps {
  onOpenReservation: () => void;
}

export default function Navbar({ onOpenReservation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Update active section based on scroll
      const sections = ['inicio', 'nosotros', 'menu', 'galeria', 'reservas', 'resenas', 'contacto'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio', id: 'inicio' },
    { name: 'Sobre Nosotros', href: '#nosotros', id: 'nosotros' },
    { name: 'Menú', href: '#menu', id: 'menu' },
    { name: 'Galería', href: '#galeria', id: 'galeria' },
    { name: 'Reservaciones', href: '#reservas', id: 'reservas' },
    { name: 'Reseñas', href: '#resenas', id: 'resenas' },
    { name: 'Contacto', href: '#contacto', id: 'contacto' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1C1C1C]/95 backdrop-blur-md py-3 shadow-xl border-b border-[#D4AF37]/20'
          : 'bg-gradient-to-b from-[#1C1C1C]/90 via-[#1C1C1C]/60 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#inicio');
            }}
            className="flex items-center gap-2.5 group"
            id="brand-logo-link"
          >
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#1C1C1C] transition-all duration-300 shadow-md">
              <Utensils className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#FFFEF7] group-hover:text-[#D4AF37] transition-colors">
                SABOR URBANO
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#D4AF37]">
                Cocina Fusión
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2" id="desktop-nav">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  id={`nav-link-${link.id}`}
                  className={`px-3 py-2 text-xs xl:text-sm font-medium tracking-wider uppercase transition-all duration-200 relative ${
                    isActive
                      ? 'text-[#D4AF37]'
                      : 'text-[#FFFEF7]/80 hover:text-[#D4AF37]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#D4AF37] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* CTA Right Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="p-2 text-[#FFFEF7]/80 hover:text-[#D4AF37] transition-colors rounded-full hover:bg-white/5"
              title="Llamar directamente"
              id="header-phone-button"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={onOpenReservation}
              id="header-reserve-button"
              className="bg-[#D4AF37] hover:bg-[#B59328] text-[#1C1C1C] font-semibold text-xs uppercase tracking-widest px-4 py-2.5 rounded-sm shadow-lg hover:shadow-[#D4AF37]/20 transition-all duration-200 flex items-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-4 h-4" />
              <span>Reservar Mesa</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenReservation}
              className="sm:hidden bg-[#D4AF37] text-[#1C1C1C] p-2 rounded-sm text-xs font-semibold"
              title="Reservar"
              id="mobile-quick-reserve"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#FFFEF7] hover:text-[#D4AF37] transition-colors rounded-md focus:outline-none"
              aria-label="Abrir menú de navegación"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden bg-[#1C1C1C]/98 border-b border-[#D4AF37]/30 px-4 pt-4 pb-6 space-y-3 animate-in fade-in slide-in-from-top-4 duration-300"
          id="mobile-menu-drawer"
        >
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`px-3 py-2.5 rounded-md text-sm uppercase tracking-wider font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#D4AF37]/15 text-[#D4AF37] font-semibold border-l-2 border-[#D4AF37]'
                    : 'text-[#FFFEF7]/90 hover:bg-white/5 hover:text-[#D4AF37]'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              id="mobile-drawer-reserve-btn"
              className="w-full bg-[#D4AF37] hover:bg-[#B59328] text-[#1C1C1C] font-semibold py-3 rounded-sm text-center text-sm uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserva tu Mesa Ahora</span>
            </button>
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-[#FFFEF7] font-medium py-2.5 rounded-sm text-center text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Llamar: {RESTAURANT_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
