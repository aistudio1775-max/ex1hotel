import { X, Download, Printer, Utensils, Star, Check } from 'lucide-react';
import { MENU_ITEMS, RESTAURANT_INFO } from '../data/restaurantData';
import { useState } from 'react';

interface MenuPdfModalProps {
  onClose: () => void;
}

export default function MenuPdfModal({ onClose }: MenuPdfModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => {
      // Simulate file download
      const element = document.createElement('a');
      const file = new Blob([
        `SABOR URBANO - MENÚ EJECUTIVO DIGITAL\n\n` +
        `Donde la Tradición se Reinventa\n` +
        `Ubicación: ${RESTAURANT_INFO.address}\n` +
        `Reservaciones: ${RESTAURANT_INFO.phone}\n\n` +
        MENU_ITEMS.map(i => `${i.name} - $${i.price.toFixed(2)}\n${i.description}\n`).join('\n')
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = 'Sabor_Urbano_Menu_Oficial.pdf';
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
      id="menu-pdf-modal"
    >
      <div
        className="relative max-w-3xl w-full bg-[#1C1C1C] border border-[#D4AF37]/40 rounded-sm shadow-2xl p-6 sm:p-10 my-8 space-y-8 text-[#FFFEF7]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-[#D4AF37] text-white hover:text-[#1C1C1C] rounded-full transition-colors"
          aria-label="Cerrar vista de menú"
          id="close-menu-pdf-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2 border-b border-white/10 pb-6">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
            <Utensils className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-3xl font-bold tracking-wider text-[#FFFEF7]">
            SABOR URBANO
          </h3>
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
            Menú de Autor • Carta Completa
          </p>
          <p className="text-xs text-[#FFFEF7]/60 font-light">
            {RESTAURANT_INFO.address} • Tel: {RESTAURANT_INFO.phone}
          </p>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#252525] p-4 rounded-sm border border-white/10">
          <span className="text-xs text-[#FFFEF7]/80 font-medium">
            Formato oficial para impresión y consulta fuera de línea:
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-[#FFFEF7] rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir</span>
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-[#D4AF37] hover:bg-[#B59328] text-[#1C1C1C] rounded-sm text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-md"
            >
              {downloaded ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
              <span>{downloaded ? 'Descargado' : 'Descargar PDF'}</span>
            </button>
          </div>
        </div>

        {/* Preview Content of Menu */}
        <div className="space-y-8 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
          {['entradas', 'platos_fuertes', 'postres', 'bebidas'].map((catKey) => {
            const catItems = MENU_ITEMS.filter((i) => i.category === catKey);
            const titleMap: Record<string, string> = {
              entradas: 'Entradas & Abridores de Apetito',
              platos_fuertes: 'Platos Fuertes & Cortes de Autor',
              postres: 'Postres Artesanales & Repostería',
              bebidas: 'Cava de Vinos & Coctelería',
            };

            return (
              <div key={catKey} className="space-y-4">
                <h4 className="font-serif text-xl font-bold text-[#D4AF37] border-b border-[#D4AF37]/30 pb-1">
                  {titleMap[catKey]}
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {catItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-baseline gap-4">
                      <div>
                        <span className="font-semibold text-sm text-[#FFFEF7]">{item.name}</span>
                        {item.isChefSpecial && (
                          <span className="ml-2 text-[10px] text-[#D4AF37] border border-[#D4AF37]/40 px-1.5 py-0.2 rounded-xs">
                            Insignia
                          </span>
                        )}
                        <p className="text-xs text-[#FFFEF7]/60 font-light">{item.description}</p>
                      </div>
                      <span className="font-serif font-bold text-sm text-[#D4AF37] whitespace-nowrap">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-white/10 text-center text-xs text-[#FFFEF7]/50 font-light">
          * Precios incluyen IVA. Por favor consulte con el capitán de meseros si tiene alergias alimentarias.
        </div>
      </div>
    </div>
  );
}
