import { useState, FormEvent } from 'react';
import { Calendar as CalendarIcon, Clock, Users, User, Phone, Mail, MessageSquare, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { ReservationFormData } from '../types';

interface ReservationSectionProps {
  preselectedDish?: string;
}

export default function ReservationSection({ preselectedDish }: ReservationSectionProps) {
  const [formData, setFormData] = useState<ReservationFormData>({
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow as default
    time: '20:30',
    guests: 2,
    fullName: '',
    phone: '',
    email: '',
    specialRequests: preselectedDish ? `Interés en degustar: ${preselectedDish}` : '',
    seatingPreference: 'interior',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReservation, setSubmittedReservation] = useState<{
    code: string;
    details: ReservationFormData;
  } | null>(null);

  const availableTimeSlots = [
    { label: 'Almuerzo - 13:00 hrs', value: '13:00' },
    { label: 'Almuerzo - 13:30 hrs', value: '13:30' },
    { label: 'Almuerzo - 14:00 hrs', value: '14:00' },
    { label: 'Almuerzo - 14:30 hrs', value: '14:30' },
    { label: 'Cena - 20:00 hrs', value: '20:00' },
    { label: 'Cena - 20:30 hrs', value: '20:30' },
    { label: 'Cena - 21:00 hrs', value: '21:00' },
    { label: 'Cena - 21:30 hrs', value: '21:30' },
    { label: 'Cena - 22:00 hrs', value: '22:00' },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const code = 'SU-' + Math.floor(100000 + Math.random() * 900000);
      setSubmittedReservation({
        code,
        details: { ...formData },
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleDownloadIcs = () => {
    if (!submittedReservation) return;
    const { details, code } = submittedReservation;
    const title = `Reserva en Sabor Urbano (${code})`;
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Sabor Urbano//Reservaciones//ES
BEGIN:VEVENT
SUMMARY:${title}
DESCRIPTION:Reserva confirmada para ${details.guests} personas. Código: ${code}
LOCATION:${RESTAURANT_INFO.address}
DTSTART:${details.date.replace(/-/g, '')}T${details.time.replace(':', '')}00Z
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Reserva_SaborUrbano_${code}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="reservas" className="py-24 bg-[#121212] relative overflow-hidden text-[#FFFEF7]">
      {/* Background Ambience Image */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000"
          alt="Ambiente de Sabor Urbano"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold mb-4">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Mesa Asegurada</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Reserva tu Experiencia
          </h2>
          <p className="text-[#FFFEF7]/70 text-sm sm:text-base mt-3 font-light">
            Garantiza tu espacio para disfrutar de nuestro menú de autor. Confirmación inmediata.
          </p>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full" />
        </div>

        {/* Main Reservation Container */}
        <div className="max-w-4xl mx-auto bg-[#1C1C1C] border border-[#D4AF37]/30 rounded-sm shadow-2xl p-6 sm:p-10 relative overflow-hidden">
          {/* Subtle Top Gold Banner */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#708238] via-[#D4AF37] to-[#708238]" />

          {submittedReservation ? (
            /* CONFIRMATION SCREEN AFTER SUBMISSION */
            <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-[#D4AF37]/20 border-2 border-[#D4AF37] rounded-full flex items-center justify-center mx-auto text-[#D4AF37]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">
                  ¡Reservación Confirmada!
                </span>
                <h3 className="font-serif text-3xl font-bold text-[#FFFEF7]">
                  Te esperamos en Sabor Urbano
                </h3>
                <p className="text-xs text-[#FFFEF7]/60">
                  Código de confirmación: <strong className="text-[#D4AF37]">{submittedReservation.code}</strong>
                </p>
              </div>

              {/* Summary Card */}
              <div className="max-w-md mx-auto bg-[#252525] p-6 rounded-sm border border-white/10 text-left space-y-3 text-sm">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-[#FFFEF7]/60">Nombre:</span>
                  <span className="font-semibold text-[#FFFEF7]">{submittedReservation.details.fullName}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-[#FFFEF7]/60">Fecha y Hora:</span>
                  <span className="font-semibold text-[#D4AF37]">
                    {submittedReservation.details.date} a las {submittedReservation.details.time} hrs
                  </span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-[#FFFEF7]/60">Personas:</span>
                  <span className="font-semibold text-[#FFFEF7]">{submittedReservation.details.guests} comensales</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-[#FFFEF7]/60">Zona:</span>
                  <span className="font-semibold text-[#FFFEF7] capitalize">{submittedReservation.details.seatingPreference}</span>
                </div>
                {submittedReservation.details.specialRequests && (
                  <div className="pt-1">
                    <span className="text-[#FFFEF7]/60 block text-xs">Notas:</span>
                    <span className="text-xs text-[#FFFEF7]/80 italic">{submittedReservation.details.specialRequests}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                <button
                  onClick={handleDownloadIcs}
                  className="bg-[#D4AF37] hover:bg-[#B59328] text-[#1C1C1C] font-bold px-6 py-3 rounded-sm text-xs uppercase tracking-widest shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <CalendarIcon className="w-4 h-4" />
                  <span>Guardar en Calendario</span>
                </button>

                <button
                  onClick={() => setSubmittedReservation(null)}
                  className="bg-white/10 hover:bg-white/20 text-[#FFFEF7] font-semibold px-6 py-3 rounded-sm text-xs uppercase tracking-widest border border-white/10 transition-colors"
                >
                  Realizar otra reserva
                </button>
              </div>
            </div>
          ) : (
            /* RESERVATION FORM */
            <form onSubmit={handleSubmit} className="space-y-6" id="reservation-form">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Date Picker */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-2 flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-[#D4AF37]" />
                    Fecha
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-[#252525] border border-white/15 focus:border-[#D4AF37] text-[#FFFEF7] rounded-sm px-3.5 py-3 text-sm focus:outline-none transition-colors"
                  />
                </div>

                {/* Time Picker */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#D4AF37]" />
                    Horario
                  </label>
                  <select
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-[#252525] border border-white/15 focus:border-[#D4AF37] text-[#FFFEF7] rounded-sm px-3.5 py-3 text-sm focus:outline-none transition-colors"
                  >
                    {availableTimeSlots.map((slot) => (
                      <option key={slot.value} value={slot.value} className="bg-[#1C1C1C]">
                        {slot.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Guests Selector */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-2 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#D4AF37]" />
                    Número de Personas
                  </label>
                  <div className="flex items-center bg-[#252525] border border-white/15 rounded-sm">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, guests: Math.max(1, formData.guests - 1) })}
                      className="px-3.5 py-3 text-[#D4AF37] hover:bg-white/5 font-bold transition-colors"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center font-bold text-sm text-[#FFFEF7]">
                      {formData.guests} {formData.guests === 1 ? 'Persona' : 'Personas'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, guests: Math.min(12, formData.guests + 1) })}
                      className="px-3.5 py-3 text-[#D4AF37] hover:bg-white/5 font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Seating Preference */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-2">
                  Preferencia de Ambiente
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'interior', label: 'Salón Principal' },
                    { id: 'terraza', label: 'Terraza Nocturna' },
                    { id: 'barra', label: 'Barra Culinaria' },
                  ].map((seat) => (
                    <button
                      type="button"
                      key={seat.id}
                      onClick={() =>
                        setFormData({ ...formData, seatingPreference: seat.id as 'interior' | 'terraza' | 'barra' })
                      }
                      className={`py-2.5 px-3 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all border ${
                        formData.seatingPreference === seat.id
                          ? 'bg-[#D4AF37] text-[#1C1C1C] border-[#D4AF37]'
                          : 'bg-[#252525] text-[#FFFEF7]/70 border-white/10 hover:border-[#D4AF37]/50'
                      }`}
                    >
                      {seat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Personal Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-2 flex items-center gap-2">
                    <User className="w-4 h-4 text-[#D4AF37]" />
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. María Gutiérrez"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#252525] border border-white/15 focus:border-[#D4AF37] text-[#FFFEF7] rounded-sm px-3.5 py-3 text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-2 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#D4AF37]" />
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+34 612 345 678"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#252525] border border-white/15 focus:border-[#D4AF37] text-[#FFFEF7] rounded-sm px-3.5 py-3 text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#D4AF37]" />
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ejemplo@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#252525] border border-white/15 focus:border-[#D4AF37] text-[#FFFEF7] rounded-sm px-3.5 py-3 text-sm focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#FFFEF7]/80 font-semibold mb-2 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                  Comentarios Especiales o Alergias (Opcional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Ej. Aniversario, preferencia de mesa junto a la ventana, alergia a mariscos..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full bg-[#252525] border border-white/15 focus:border-[#D4AF37] text-[#FFFEF7] rounded-sm px-3.5 py-3 text-sm focus:outline-none transition-colors"
                />
              </div>

              {/* Submit & Call Option */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  className="inline-flex items-center gap-2 text-xs text-[#D4AF37] hover:underline font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Prefero llamar: {RESTAURANT_INFO.phone}</span>
                </a>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="confirm-reservation-btn"
                  className="w-full sm:w-auto bg-[#D4AF37] hover:bg-[#B59328] text-[#1C1C1C] font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-sm shadow-xl hover:shadow-[#D4AF37]/20 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Procesando reservación...</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Confirmar Reservación</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
