import { useState, useEffect } from 'react';
import { REVIEWS, RESTAURANT_INFO } from '../data/restaurantData';
import { Review } from '../types';
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquarePlus, Award, CheckCircle } from 'lucide-react';

interface ReviewsSectionProps {
  onOpenReviewModal: () => void;
  customReviews?: Review[];
}

export default function ReviewsSection({ onOpenReviewModal, customReviews = [] }: ReviewsSectionProps) {
  const allReviews = [...customReviews, ...REVIEWS];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % allReviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [allReviews.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + allReviews.length) % allReviews.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % allReviews.length);
  };

  const activeReview = allReviews[currentIndex];

  return (
    <section id="resenas" className="py-24 bg-[#1C1C1C] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>Opiniones de nuestros Comensales</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFEF7] tracking-tight">
            Reseñas & Testimonios
          </h2>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full" />
        </div>

        {/* Integration Rating Badges Banner */}
        <div className="max-w-3xl mx-auto mb-12 p-6 rounded-sm bg-[#252525] border border-white/10 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D4AF37] font-bold text-lg font-serif">
              G
            </div>
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                ))}
                <span className="font-bold text-sm text-[#FFFEF7] ml-2">
                  {RESTAURANT_INFO.googleRating}
                </span>
              </div>
              <p className="text-xs text-[#FFFEF7]/60 mt-0.5">
                Google Reviews ({RESTAURANT_INFO.googleReviewCount}+ reseñas verificadas)
              </p>
            </div>
          </div>

          <div className="h-8 w-px bg-white/10 hidden sm:block" />

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-lg font-serif">
              TA
            </div>
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                ))}
                <span className="font-bold text-sm text-[#FFFEF7] ml-2">
                  {RESTAURANT_INFO.tripAdvisorRating}
                </span>
              </div>
              <p className="text-xs text-[#FFFEF7]/60 mt-0.5">
                TripAdvisor • Certificado de Excelencia Culinaria
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Carousel */}
        <div className="max-w-4xl mx-auto relative bg-[#252525] border border-[#D4AF37]/30 rounded-sm p-8 sm:p-12 shadow-2xl">
          <Quote className="w-12 h-12 text-[#D4AF37]/20 absolute top-6 left-6 pointer-events-none" />

          <div className="relative z-10 min-h-[200px] flex flex-col justify-between space-y-6 animate-in fade-in duration-300">
            {/* Stars */}
            <div className="flex items-center gap-1 text-[#D4AF37]">
              {[...Array(activeReview.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#D4AF37]" />
              ))}
            </div>

            {/* Comment */}
            <p className="font-serif text-lg sm:text-2xl text-[#FFFEF7] leading-relaxed italic">
              "{activeReview.comment}"
            </p>

            {/* Author details */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10 flex-wrap gap-4">
              <div className="flex items-center gap-4">
                {activeReview.avatar ? (
                  <img
                    src={activeReview.avatar}
                    alt={activeReview.author}
                    className="w-12 h-12 rounded-full object-cover border border-[#D4AF37]"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37] text-[#1C1C1C] flex items-center justify-center font-bold font-serif text-lg">
                    {activeReview.author.charAt(0)}
                  </div>
                )}
                <div>
                  <h4 className="font-serif font-bold text-base text-[#FFFEF7] flex items-center gap-1.5">
                    {activeReview.author}
                    <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </h4>
                  <p className="text-xs text-[#D4AF37]">{activeReview.role || 'Comensal Verificado'}</p>
                </div>
              </div>

              <div className="text-right">
                <span className="inline-block px-2.5 py-1 bg-white/5 border border-white/10 rounded-xs text-[10px] text-[#FFFEF7]/70 uppercase tracking-widest font-semibold">
                  Vía {activeReview.platform} • {activeReview.date}
                </span>
              </div>
            </div>
          </div>

          {/* Carousel Control Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2">
              {allReviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === idx ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Ir a la reseña ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#D4AF37] text-white hover:text-[#1C1C1C] transition-colors"
                aria-label="Reseña anterior"
                id="prev-review-btn"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#D4AF37] text-white hover:text-[#1C1C1C] transition-colors"
                aria-label="Siguiente reseña"
                id="next-review-btn"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Leave a Review Button */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenReviewModal}
            id="write-review-modal-btn"
            className="inline-flex items-center gap-2 px-6 py-3 bg-transparent hover:bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37] rounded-sm text-xs uppercase tracking-widest font-semibold transition-colors"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Déjanos tu reseña en Sabor Urbano</span>
          </button>
        </div>
      </div>
    </section>
  );
}
