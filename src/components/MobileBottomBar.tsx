import React from 'react';
import { Language, ScreenId } from '../types';

interface MobileBottomBarProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onOpenEmergency: () => void;
  language: Language;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  activeScreen,
  onNavigate,
  onOpenEmergency,
  language,
}) => {
  const isAr = language === 'ar';
  const isSpecialty =
    activeScreen === 'holep' || activeScreen === 'calculs' || activeScreen === 'andrologie';

  const handleGo = (screen: ScreenId) => {
    onNavigate(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label={isAr ? 'شريط التنقل السريع للهاتف' : 'Navigation mobile rapide'}
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#07182D]/95 border-t border-outline-variant/30 px-1.5 py-1.5"
    >
      <div className="grid grid-cols-5 items-center gap-1 max-w-md mx-auto">
        <button
          type="button"
          onClick={() => handleGo('home')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] rounded-lg text-[10px] font-display-face transition-colors cursor-pointer ${
            activeScreen === 'home'
              ? 'text-primary bg-surface-container-high font-bold'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[19px]">home</span>
          <span className="truncate max-w-full">{isAr ? 'الرئيسية' : 'Accueil'}</span>
        </button>

        <button
          type="button"
          onClick={() => handleGo('holep')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] rounded-lg text-[10px] font-display-face transition-colors cursor-pointer ${
            isSpecialty
              ? 'text-primary bg-surface-container-high font-bold'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[19px]">medical_services</span>
          <span className="truncate max-w-full">{isAr ? 'التخصصات' : 'Spécialités'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenEmergency}
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] rounded-lg text-[10px] font-display-face bg-error-container text-on-error-container font-bold transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[19px]">e911_emergency</span>
          <span className="truncate max-w-full">{isAr ? 'طوارئ 24/7' : 'Urgences'}</span>
        </button>

        <button
          type="button"
          onClick={() => handleGo('tele-orientation')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] rounded-lg text-[10px] font-display-face transition-colors cursor-pointer ${
            activeScreen === 'tele-orientation'
              ? 'text-primary bg-surface-container-high font-bold'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[19px]">radiology</span>
          <span className="truncate max-w-full">{isAr ? 'التوجيه' : 'Télé-orient.'}</span>
        </button>

        <button
          type="button"
          onClick={() => handleGo('honoraires')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] rounded-lg text-[10px] font-display-face transition-colors cursor-pointer ${
            activeScreen === 'honoraires'
              ? 'text-primary bg-surface-container-high font-bold'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[19px]">location_on</span>
          <span className="truncate max-w-full">{isAr ? 'العيادة' : 'Contact'}</span>
        </button>
      </div>
    </nav>
  );
};
