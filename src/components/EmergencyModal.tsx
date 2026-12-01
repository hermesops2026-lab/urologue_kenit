import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScreenId } from '../types';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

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
          aria-labelledby="emergency-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg rounded-2xl bg-surface-container border border-error/40 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 bg-error-container text-on-error-container flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[24px]">e911_emergency</span>
                <div>
                  <h2 id="emergency-modal-title" className="font-display-face text-lg font-bold">
                    Urgence Urologique 24/7 · Kénitra
                  </h2>
                  <p className="text-xs opacity-90">
                    Colique Néphrétique Aiguë &amp; Rétention d&apos;Urines
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer"
                className="h-9 w-9 rounded-lg bg-black/20 flex items-center justify-center hover:bg-black/35 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5">
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/25 flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-error">
                  Signes d&apos;alerte nécessitant une prise en charge immédiate
                </span>
                <ul className="text-xs text-on-surface-variant space-y-1.5 list-disc list-inside">
                  <li>Douleur lombaire brutale et insupportable irradiant vers le bas-ventre</li>
                  <li>
                    Fièvre supérieure à 38°C ou frissons (suspicion de pyélonéphrite obstructive)
                  </li>
                  <li>Blocage complet des urines (globe vésical aigu)</li>
                  <li>Hématurie abondante avec caillots</li>
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+212537365587"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-error text-on-error font-display-face text-xs font-bold hover:brightness-110 transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">call</span>
                  <span>Appeler : 05 37 36 55 87</span>
                </a>
                <a
                  href={`https://wa.me/212668186731?text=${encodeURIComponent(
                    'URGENCE UROLOGIE : Colique néphrétique aiguë / rétention urinaire — Patient à Kénitra.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] text-surface-container-lowest font-display-face text-xs font-bold hover:brightness-110 transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>WhatsApp : 06 68 18 67 31</span>
                </a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-outline-variant/20 text-xs">
                <span className="text-on-surface-variant">
                  Vous avez déjà un scanner ou une échographie ?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('tele-orientation');
                  }}
                  className="text-primary font-semibold hover:underline cursor-pointer"
                >
                  Transmettre sur le Portail Imagerie →
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
