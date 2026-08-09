import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import ReservationSection from './components/ReservationSection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MenuPdfModal from './components/MenuPdfModal';
import ReviewModal from './components/ReviewModal';
import FloatingActions from './components/FloatingActions';
import { Review } from './types';

export default function App() {
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [customReviews, setCustomReviews] = useState<Review[]>([]);
  const [selectedDishForReservation, setSelectedDishForReservation] = useState<string>('');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddReview = (newReview: Review) => {
    setCustomReviews((prev) => [newReview, ...prev]);
  };

  const handleSelectDishForReservation = (dishName: string) => {
    setSelectedDishForReservation(dishName);
    scrollToSection('reservas');
  };

  return (
    <div className="min-h-screen bg-[#1C1C1C] text-[#FFFEF7] selection:bg-[#D4AF37] selection:text-[#1C1C1C]">
      {/* Fixed Navbar */}
      <Navbar onOpenReservation={() => scrollToSection('reservas')} />

      {/* Main Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenReservation={() => scrollToSection('reservas')}
          onViewMenu={() => scrollToSection('menu')}
        />

        {/* 2. Sobre Nosotros */}
        <AboutSection />

        {/* 3. Menú Interactivo */}
        <MenuSection
          onOpenPdfModal={() => setShowPdfModal(true)}
          onSelectDishForReservation={handleSelectDishForReservation}
        />

        {/* 4. Galería Fotográfica */}
        <GallerySection />

        {/* 5. Sistema de Reservaciones */}
        <ReservationSection preselectedDish={selectedDishForReservation} />

        {/* 6. Reseñas y Testimonios */}
        <ReviewsSection
          onOpenReviewModal={() => setShowReviewModal(true)}
          customReviews={customReviews}
        />

        {/* 7. Ubicación y Contacto */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Quick Floating Action Buttons (Mobile WhatsApp & Phone) */}
      <FloatingActions />

      {/* Modals */}
      {showPdfModal && <MenuPdfModal onClose={() => setShowPdfModal(false)} />}
      {showReviewModal && (
        <ReviewModal
          onClose={() => setShowReviewModal(false)}
          onAddReview={handleAddReview}
        />
      )}
    </div>
  );
}
