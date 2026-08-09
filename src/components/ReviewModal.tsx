import { useState, FormEvent } from 'react';
import { X, Star, CheckCircle, Sparkles } from 'lucide-react';
import { Review } from '../types';

interface ReviewModalProps {
  onClose: () => void;
  onAddReview: (review: Review) => void;
}

export default function ReviewModal({ onClose, onAddReview }: ReviewModalProps) {
  const [rating, setRating] = useState(5);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [comment, setComment] = useState('');
  const [platform, setPlatform] = useState<'Google' | 'TripAdvisor'>('Google');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author || !comment) return;

    const newReview: Review = {
      id: 'custom-' + Date.now(),
      author,
      role: role || 'Comensal Sabor Urbano',
      rating,
      comment,
      date: 'Hoy',
      platform,
    };

    onAddReview(newReview);
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
      id="review-modal-backdrop"
    >
      <div
        className="relative max-w-lg w-full bg-[#1C1C1C] border border-[#D4AF37]/40 rounded-sm shadow-2xl p-6 sm:p-8 space-y-6 text-[#FFFEF7]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-[#D4AF37] text-white hover:text-[#1C1C1C] rounded-full transition-colors"
          aria-label="Cerrar modal de reseña"
          id="close-review-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-[#D4AF37]/20 text-[#D4AF37] border-2 border-[#D4AF37] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#FFFEF7]">
              ¡Muchas gracias por tu reseña!
            </h3>
            <p className="text-xs text-[#FFFEF7]/70 font-light">
              Tu opinión ha sido agregada a nuestro muro de comensales.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" id="add-review-form">
            <div className="text-center space-y-1">
              <span className="text-xs text-[#D4AF37] font-bold uppercase tracking-widest">
                Tu Experiencia Importa
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#FFFEF7]">
                Déjanos tu Reseña
              </h3>
            </div>

            {/* Rating Stars Selector */}
            <div className="text-center space-y-2">
              <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/70 font-semibold">
                Calificación en Estrellas
              </label>
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 focus:outline-none transition-transform hover:scale-125"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-white/20'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Form Fields */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-1">
                Tu Nombre *
              </label>
              <input
                type="text"
                required
                placeholder="Ej. Roberto Fernández"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full bg-[#252525] border border-white/15 focus:border-[#D4AF37] text-[#FFFEF7] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-1">
                Título o Cargo (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej. Cliente frecuente / Foodie"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-[#252525] border border-white/15 focus:border-[#D4AF37] text-[#FFFEF7] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-1">
                Plataforma
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPlatform('Google')}
                  className={`py-2 text-xs font-semibold rounded-sm border ${
                    platform === 'Google'
                      ? 'bg-[#D4AF37] text-[#1C1C1C] border-[#D4AF37]'
                      : 'bg-[#252525] text-white/70 border-white/10'
                  }`}
                >
                  Google Reviews
                </button>
                <button
                  type="button"
                  onClick={() => setPlatform('TripAdvisor')}
                  className={`py-2 text-xs font-semibold rounded-sm border ${
                    platform === 'TripAdvisor'
                      ? 'bg-[#D4AF37] text-[#1C1C1C] border-[#D4AF37]'
                      : 'bg-[#252525] text-white/70 border-white/10'
                  }`}
                >
                  TripAdvisor
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-1">
                Reseña / Comentarios *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Cuéntanos qué te parecieron los platillos, el servicio y el ambiente..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-[#252525] border border-white/15 focus:border-[#D4AF37] text-[#FFFEF7] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#D4AF37] hover:bg-[#B59328] text-[#1C1C1C] font-bold text-xs uppercase tracking-widest py-3.5 rounded-sm shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Publicar Reseña</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
