import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookingPrefill } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill?: BookingPrefill;
}

const MOTIFS = [
  'Bilan Prostatique / Laser HoLEP',
  'Calculs Rénaux & Colique Néphrétique',
  'Andrologie & Santé Masculine (Confidentiel)',
  'Consultation Pré-Opératoire Directe',
  'Autre Motif Urologique',
];

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, prefill }) => {
  const [motif, setMotif] = useState(MOTIFS[0]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('Matinée (09h00 - 12h00)');
  const [note, setNote] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (prefill?.motif && MOTIFS.includes(prefill.motif)) {
        setMotif(prefill.motif);
      }
      if (prefill?.note) {
        setNote(prefill.note);
      }
      setConfirmedRef(null);
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setConfirmedRef(`RDV-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg rounded-2xl bg-surface-container border border-outline-variant/40 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
        <div className="p-5 bg-surface-container-high flex items-center justify-between border-b border-outline-variant/25">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-primary text-[22px]">
              calendar_clock
            </span>
            <div>
              <h2
                id="booking-modal-title"
                className="font-display-face text-lg font-bold text-on-surface"
              >
                Prendre Rendez-vous · Cabinet Kénitra
              </h2>
              <p className="text-xs text-on-surface-variant">
                Dr Younes Jeddin · 380 Av. Mohammed V, Appt 6, Kénitra
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="h-9 w-9 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-6">
          {confirmedRef ? (
            <div className="flex flex-col items-center text-center gap-4 py-4">
              <div className="w-14 h-14 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[30px]">task_alt</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase font-bold tracking-wider text-primary">
                  Demande Confirmée · Réf. {confirmedRef}
                </span>
                <h3 className="font-display-face text-xl font-bold text-on-surface">
                  Votre demande de rendez-vous est enregistrée
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed max-w-sm mt-1">
                  Le secrétariat du Dr Younes Jeddin vous contactera rapidement au{' '}
                  <strong className="text-on-surface">{phone}</strong> pour valider l'horaire exact
                  pour : <strong className="text-primary">{motif}</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-lg bg-primary-container text-on-primary-container text-sm font-bold hover:bg-primary-fixed transition-colors cursor-pointer"
              >
                Fermer
              </button>
            </div>
          ) : (
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="modal-motif"
                  className="text-xs font-semibold text-on-surface-variant uppercase"
                >
                  Motif de consultation
                </label>
                <select
                  id="modal-motif"
                  value={motif}
                  onChange={(e) => setMotif(e.target.value)}
                  className="px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm border border-outline-variant/30 focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {MOTIFS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-name"
                    className="text-xs font-semibold text-on-surface-variant uppercase"
                  >
                    Nom complet *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nom et prénom"
                    className="px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm border border-outline-variant/30 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-phone"
                    className="text-xs font-semibold text-on-surface-variant uppercase"
                  >
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6 XX XX XX XX"
                    className="px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm border border-outline-variant/30 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-date"
                    className="text-xs font-semibold text-on-surface-variant uppercase"
                  >
                    Date souhaitée
                  </label>
                  <input
                    id="modal-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm border border-outline-variant/30 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-slot"
                    className="text-xs font-semibold text-on-surface-variant uppercase"
                  >
                    Créneau horaire
                  </label>
                  <select
                    id="modal-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm border border-outline-variant/30 focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Matinée (09h00 - 12h00)">Matinée (09h00 - 12h00)</option>
                    <option value="Après-midi (14h30 - 18h30)">Après-midi (14h30 - 18h30)</option>
                    <option value="Samedi matin (09h00 - 13h00)">Samedi matin (09h00 - 13h00)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="modal-note"
                  className="text-xs font-semibold text-on-surface-variant uppercase"
                >
                  Précision clinique (optionnel)
                </label>
                <textarea
                  id="modal-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Examens disponibles (PSA, échographie, uroscanner...)"
                  className="px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm border border-outline-variant/30 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface text-xs font-semibold cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-display-face text-xs sm:text-sm font-bold hover:bg-primary-fixed transition-colors cursor-pointer"
                >
                  Confirmer la Demande de RDV
                </button>
              </div>
            </form>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
