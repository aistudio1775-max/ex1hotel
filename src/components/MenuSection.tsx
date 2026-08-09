import { useState } from 'react';
import { MenuCategory, MenuItem } from '../types';
import { MENU_ITEMS } from '../data/restaurantData';
import { Download, Sparkles, Flame, Leaf, Wheat, Star, Utensils } from 'lucide-react';

interface MenuSectionProps {
  onOpenPdfModal: () => void;
  onSelectDishForReservation?: (dishName: string) => void;
}

export default function MenuSection({ onOpenPdfModal, onSelectDishForReservation }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('entradas');

  const categories: { id: MenuCategory; label: string; icon: string }[] = [
    { id: 'entradas', label: 'Entradas', icon: '🥗' },
    { id: 'platos_fuertes', label: 'Platos Fuertes', icon: '🥩' },
    { id: 'postres', label: 'Postres', icon: '🍰' },
    { id: 'bebidas', label: 'Bebidas & Coctelería', icon: '🍸' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);
  const chefSpecials = MENU_ITEMS.filter((item) => item.isChefSpecial);

  const renderTagIcon = (tag: string) => {
    switch (tag) {
      case 'vegetariano':
        return (
          <span
            key={tag}
            className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#708238]/20 text-[#708238] border border-[#708238]/30 font-medium"
            title="Vegetariano"
          >
            <Leaf className="w-3 h-3" /> Vegetariano
          </span>
        );
      case 'picante':
        return (
          <span
            key={tag}
            className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-800/30 font-medium"
            title="Picante / Especiado"
          >
            <Flame className="w-3 h-3" /> Picante
          </span>
        );
      case 'sin_gluten':
        return (
          <span
            key={tag}
            className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-amber-950/40 text-amber-300 border border-amber-800/30 font-medium"
            title="Sin Gluten"
          >
            <Wheat className="w-3 h-3" /> Sin Gluten
          </span>
        );
      case 'recomendado':
        return (
          <span
            key={tag}
            className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 font-medium"
            title="Recomendado por el Chef"
          >
            <Star className="w-3 h-3 fill-[#D4AF37]" /> Recomendado
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="menu" className="py-24 bg-[#121212] relative text-[#FFFEF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold mb-4">
            <Utensils className="w-3.5 h-3.5" />
            <span>Carta Gastronómica</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Nuestro Menú Interactivo
          </h2>
          <p className="text-[#FFFEF7]/70 text-sm sm:text-base mt-3 font-light">
            Explora las creaciones de nuestro chef. Ingredientes de origen controlado y maridaje sugerido.
          </p>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full" />
        </div>

        {/* CHEF'S SIGNATURE DISHES (PLATOS DEL CHEF DESTACADOS) */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-serif text-2xl font-bold text-[#D4AF37]">
              Platos Insignia del Chef
            </h3>
            <div className="flex-1 h-px bg-gradient-to-r from-[#D4AF37]/40 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {chefSpecials.map((dish) => (
              <div
                key={dish.id}
                className="bg-[#1C1C1C] rounded-sm overflow-hidden border border-[#D4AF37]/20 hover:border-[#D4AF37] transition-all duration-300 shadow-xl flex flex-col group"
              >
                {dish.image && (
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#D4AF37] text-[#1C1C1C] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-xs shadow-md">
                      Plato Insignia
                    </div>
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-serif text-lg font-bold text-[#FFFEF7] group-hover:text-[#D4AF37] transition-colors leading-snug">
                        {dish.name}
                      </h4>
                      <span className="font-serif text-lg font-bold text-[#D4AF37] whitespace-nowrap">
                        ${dish.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-[#FFFEF7]/70 font-light leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex flex-wrap gap-1.5 items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {dish.tags?.map((t) => renderTagIcon(t))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CATEGORY TABS NAV */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 bg-[#1C1C1C] rounded-sm border border-white/10 shadow-lg">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                id={`menu-tab-${cat.id}`}
                className={`px-5 py-3 rounded-xs text-xs sm:text-sm uppercase tracking-wider font-semibold transition-all duration-200 flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? 'bg-[#D4AF37] text-[#1C1C1C] shadow-md'
                    : 'text-[#FFFEF7]/80 hover:text-[#D4AF37] hover:bg-white/5'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* MENU ITEMS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 max-w-5xl mx-auto">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-sm bg-[#1C1C1C]/70 border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/15 pb-2">
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-[#FFFEF7] group-hover:text-[#D4AF37] transition-colors">
                    {item.name}
                  </h4>
                  <span className="font-serif text-lg sm:text-xl font-bold text-[#D4AF37] whitespace-nowrap">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#FFFEF7]/70 font-light mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags?.map((t) => renderTagIcon(t))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ALLERGEN LEGEND & DOWNLOAD PDF BUTTON */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 bg-[#1C1C1C] p-6 rounded-sm">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#FFFEF7]/70">
            <span className="font-semibold text-[#FFFEF7]">Simbología de la casa:</span>
            <span className="flex items-center gap-1"><Leaf className="w-3.5 h-3.5 text-[#708238]" /> Vegetariano</span>
            <span className="flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-red-400" /> Picante</span>
            <span className="flex items-center gap-1"><Wheat className="w-3.5 h-3.5 text-amber-300" /> Sin Gluten</span>
            <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-[#D4AF37]" /> Plato Insignia</span>
          </div>

          <button
            onClick={onOpenPdfModal}
            id="download-menu-pdf-btn"
            className="w-full md:w-auto bg-[#708238] hover:bg-[#58672a] text-[#FFFEF7] font-semibold text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Descargar Menú Digital (PDF)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
