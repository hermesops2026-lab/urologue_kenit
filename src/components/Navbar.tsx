import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, ScreenId } from '../types';
import { EmblemLogo } from './EmblemLogo';

interface NavbarProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  onOpenBooking: () => void;
  onOpenEmergency: () => void;
}

const NAV_ITEMS: { id: ScreenId; labelFr: string; labelAr: string; isSpecialty?: boolean }[] = [
  { id: 'home', labelFr: 'Accueil', labelAr: 'الرئيسية' },
  { id: 'holep', labelFr: 'Spécialités', labelAr: 'التخصصات', isSpecialty: true },
  { id: 'atlas', labelFr: 'Atlas 3D', labelAr: 'الأطلس 3D' },
  { id: 'tele-orientation', labelFr: 'Télé-orientation', labelAr: 'التوجيه عن بعد' },
  { id: 'honoraires', labelFr: 'Cabinet & Tarifs', labelAr: 'العيادة والتأمين' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeScreen,
  onNavigate,
  language,
  onToggleLanguage,
  onOpenBooking,
  onOpenEmergency,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (screen: ScreenId) => {
    onNavigate(screen);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isSpecialtyScreen =
    activeScreen === 'holep' || activeScreen === 'calculs' || activeScreen === 'andrologie';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/30">
      <div className="max-w-[1440px] mx-auto h-16 md:h-20 px-4 md:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Clean single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded-lg cursor-pointer"
        >
          <div className="h-9 w-9 md:h-10 md:w-10 rounded-lg bg-surface-container-high flex items-center justify-center p-1.5 group-hover:bg-surface-container-highest transition-colors">
            <EmblemLogo variant="master" className="w-full h-full" />
          </div>
          <span className="font-display-face text-base md:text-lg font-bold tracking-tight text-primary whitespace-nowrap shrink-0">
            {language === 'ar' ? 'د. يونس جدين' : 'Dr Younes Jeddin'}
          </span>
        </button>

        {/* Zone 2: Single-line Nav Links */}
        <nav
          aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Navigation principale'}
          className="hidden lg:flex items-center gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.isSpecialty ? isSpecialtyScreen : activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-on-primary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-primary-container -z-0"
                  />
                )}
                <span className="relative z-10">
                  {language === 'ar' ? item.labelAr : item.labelFr}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenEmergency}
            className="hidden xl:flex items-center gap-2 px-3 py-2 rounded-lg bg-error-container text-on-error-container hover:bg-error hover:text-on-error transition-colors text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">e911_emergency</span>
            <span>{language === 'ar' ? 'طوارئ الحصى 24/7' : 'Urgence 24/7'}</span>
          </button>

          <div
            className="flex items-center bg-surface-container-high p-1 rounded-lg gap-0.5 shrink-0"
            role="group"
            aria-label="Sélecteur de langue"
          >
            <button
              type="button"
              onClick={() => onToggleLanguage('fr')}
              className={`px-2 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                language === 'fr'
                  ? 'bg-surface-container-highest text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('ar')}
              className={`px-2 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap cursor-pointer font-arabic-face ${
                language === 'ar'
                  ? 'bg-surface-container-highest text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              عربي
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-display-face text-xs md:text-sm font-bold hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors shadow-[0_0_16px_rgba(32,199,232,0.25)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">calendar_clock</span>
            <span>{language === 'ar' ? 'حجز موعد' : 'Prendre RDV'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden h-10 w-10 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-surface-container-highest transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-surface-container-low border-t border-outline-variant/30"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {(
                [
                  { id: 'home', labelFr: 'Accueil', labelAr: 'الرئيسية' },
                  { id: 'holep', labelFr: 'Prostate & Laser HoLEP', labelAr: 'البروستات بالليزر HoLEP' },
                  { id: 'calculs', labelFr: 'Calculs Rénaux & Laser', labelAr: 'حصى الكلى والليزر' },
                  { id: 'andrologie', labelFr: 'Andrologie Confidentielle', labelAr: 'طب الذكورة السري' },
                  { id: 'atlas', labelFr: 'Atlas Pédagogique 3D', labelAr: 'الأطلس التفاعلي 3D' },
                  { id: 'tele-orientation', labelFr: 'Portail Télé-orientation', labelAr: 'التوجيه عن بعد' },
                  { id: 'honoraires', labelFr: 'Cabinet, Tarifs & AMO', labelAr: 'العيادة والتغطية الصحية' },
                  { id: 'brand', labelFr: 'Identité Visuelle', labelAr: 'الهوية البصرية' },
                ] as { id: ScreenId; labelFr: string; labelAr: string }[]
              ).map((item) => {
                const isActive = activeScreen === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-start px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-primary-container text-on-primary-container font-bold'
                        : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    {language === 'ar' ? item.labelAr : item.labelFr}
                  </button>
                );
              })}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenEmergency();
                  }}
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-error-container text-on-error-container text-xs font-bold cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">e911_emergency</span>
                  <span>{language === 'ar' ? 'طوارئ 24/7' : 'Urgence 24/7'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-primary-container text-on-primary-container text-xs font-bold cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">calendar_clock</span>
                  <span>{language === 'ar' ? 'حجز موعد' : 'Prendre RDV'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
