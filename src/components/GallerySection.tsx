import { useState } from 'react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { GalleryItem } from '../types';
import { Maximize2, X, Image as ImageIcon } from 'lucide-react';

export default function GallerySection() {
  const [selectedFilter, setSelectedFilter] = useState<string>('todos');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  const filters = [
    { id: 'todos', label: 'Todos' },
    { id: 'platillos', label: 'Platillos' },
    { id: 'ambiente', label: 'Ambiente' },
    { id: 'equipo', label: 'Equipo & Cocina' },
    { id: 'ingredientes', label: 'Ingredientes' },
  ];

  const filteredGallery =
    selectedFilter === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedFilter);

  return (
    <section id="galeria" className="py-24 bg-[#1C1C1C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold mb-4">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Atmósfera & Gastronomía</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFEF7] tracking-tight">
            Galería Fotográfica
          </h2>
          <p className="text-[#FFFEF7]/70 text-sm sm:text-base mt-3 font-light">
            Un recorrido visual por nuestros espacios, creaciones culinarias y pasión por el detalle.
          </p>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              id={`gallery-filter-${filter.id}`}
              className={`px-4 py-2 rounded-sm text-xs sm:text-sm uppercase tracking-wider font-semibold transition-all duration-200 ${
                selectedFilter === filter.id
                  ? 'bg-[#D4AF37] text-[#1C1C1C] shadow-md'
                  : 'bg-[#252525] text-[#FFFEF7]/80 hover:bg-[#333] hover:text-[#D4AF37]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Masonry Photo Grid (3 cols desktop, 1 col mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="relative group cursor-pointer overflow-hidden rounded-sm bg-[#252525] border border-white/5 shadow-xl aspect-[4/3] sm:aspect-square"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />

              {/* Hover Dark Overlay with Expand Icon */}
              <div className="absolute inset-0 bg-[#1C1C1C]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                <div className="flex justify-end">
                  <div className="p-2 bg-[#D4AF37] text-[#1C1C1C] rounded-full shadow-lg">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-[#D4AF37] uppercase tracking-widest font-bold">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-xl font-bold text-[#FFFEF7] mt-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#FFFEF7]/80 font-light mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setLightboxImage(null)}
          id="gallery-lightbox-modal"
        >
          <div
            className="relative max-w-4xl w-full bg-[#1C1C1C] border border-[#D4AF37]/30 rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 p-2.5 bg-black/60 hover:bg-[#D4AF37] text-white hover:text-[#1C1C1C] rounded-full transition-colors"
              aria-label="Cerrar imagen"
              id="close-lightbox-btn"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Lightbox Content */}
            <div className="flex flex-col md:flex-row">
              <div className="md:w-3/5 bg-black flex items-center justify-center max-h-[70vh] md:max-h-[80vh]">
                <img
                  src={lightboxImage.imageUrl}
                  alt={lightboxImage.title}
                  className="max-h-[70vh] md:max-h-[80vh] w-full object-contain"
                />
              </div>

              <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between bg-[#1C1C1C]">
                <div className="space-y-4">
                  <span className="inline-block px-2.5 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-[10px] uppercase tracking-widest font-bold rounded-xs border border-[#D4AF37]/30">
                    Sabor Urbano • {lightboxImage.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#FFFEF7]">
                    {lightboxImage.title}
                  </h3>
                  <p className="text-sm text-[#FFFEF7]/80 font-light leading-relaxed">
                    {lightboxImage.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10 mt-6">
                  <p className="text-xs text-[#FFFEF7]/50 italic">
                    Fotografía oficial de la casa. Reserva tu mesa para vivir la experiencia gastronómica.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
