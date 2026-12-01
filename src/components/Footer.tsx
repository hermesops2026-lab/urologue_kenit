import React from 'react';
import { Language, ScreenId } from '../types';
import { EmblemLogo } from './EmblemLogo';

interface FooterProps {
  onNavigate: (screen: ScreenId) => void;
  onOpenEmergency: () => void;
  onOpenBooking: () => void;
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenEmergency,
  onOpenBooking,
  language,
}) => {
  const handleNav = (screen: ScreenId) => {
    onNavigate(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface-container-lowest text-on-surface pt-12 pb-24 md:pb-8 border-t border-outline-variant/25">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Identity */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-surface-container-high flex items-center justify-center p-1.5">
                <EmblemLogo variant="master" className="w-full h-full" />
              </div>
              <span className="font-display-face text-lg text-primary font-bold">
                {language === 'ar' ? 'د. يونس جدين' : 'Dr Younes Jeddin'}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-on-surface-variant">
              Chirurgien Urologue &amp; Andrologue (Adultes &amp; Enfants). Ancien Chirurgien au CHU
              Hassan II de Fès. Endo-urologie, chirurgie mini-invasive du rein, lithiases sans
              chirurgie, rétention urinaire, infertilité masculine et circoncision à Kénitra.
            </p>
            <div className="flex flex-col gap-1 text-xs text-on-surface-variant">
              <span className="font-display-face uppercase tracking-wider text-[11px] text-primary font-semibold">
                Accréditations Officielles
              </span>
              <p className="text-xs text-on-surface-variant">
                CNOM N° 12480 · Ancien Chirurgien CHU Hassan II Fès · AFU / EAU
              </p>
            </div>
          </div>

          {/* Column 2: Specialties */}
          <div className="flex flex-col gap-3">
            <span className="font-display-face text-base text-on-surface font-semibold">
              {language === 'ar' ? 'التخصصات والخدمات' : 'Spécialités Traitées & Outils'}
            </span>
            <div className="flex flex-col gap-2 items-start">
              <button
                type="button"
                onClick={() => handleNav('home')}
                className="text-start text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                {language === 'ar' ? 'الصفحة الرئيسية للعيادة' : 'Accueil Cabinet & Parcours'}
              </button>
              <button
                type="button"
                onClick={() => handleNav('calculs')}
                className="text-start text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                {language === 'ar'
                  ? 'حصى الكلى والليزر هولميوم'
                  : 'Lithiase Urinaire & Laser Holmium'}
              </button>
              <button
                type="button"
                onClick={() => handleNav('holep')}
                className="text-start text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                {language === 'ar'
                  ? 'تضخم البروستات وليزر HoLEP'
                  : 'HBP · Adénome de la Prostate (HoLEP)'}
              </button>
              <button
                type="button"
                onClick={() => handleNav('andrologie')}
                className="text-start text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                {language === 'ar'
                  ? 'طب الذكورة والخصوبة السري'
                  : 'Andrologie, Érection & Fertilité'}
              </button>
              <button
                type="button"
                onClick={() => handleNav('tele-orientation')}
                className="text-start text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                {language === 'ar'
                  ? 'جراحة أورام المسالك البولية وسلس البول'
                  : 'Cancérologie Urologique & Incontinence'}
              </button>
              <button
                type="button"
                onClick={() => handleNav('atlas')}
                className="text-start text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                {language === 'ar'
                  ? 'الأطلس التفاعلي ثلاثي الأبعاد'
                  : 'Atlas Pédagogique 3D Urologique'}
              </button>
              <button
                type="button"
                onClick={() => handleNav('tele-orientation')}
                className="text-start text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                {language === 'ar'
                  ? 'بوابة التوجيه وإرسال السكانير'
                  : 'Portail Télé-orientation & Imagerie DICOM'}
              </button>
              <button
                type="button"
                onClick={() => handleNav('honoraires')}
                className="text-start text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                {language === 'ar'
                  ? 'الأتعاب والتأمين الصحي (CNOPS/CNSS)'
                  : 'Honoraires, AMO / Mutuelles & Accès'}
              </button>
              <button
                type="button"
                onClick={() => handleNav('brand')}
                className="text-start text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                {language === 'ar'
                  ? 'دليل الهوية البصرية والشعار'
                  : 'Charte Visuelle & Identité Institutionnelle'}
              </button>
              <button
                type="button"
                onClick={onOpenBooking}
                className="text-start text-xs text-primary font-semibold hover:underline transition-colors cursor-pointer pt-1"
              >
                {language === 'ar'
                  ? 'برمجة استشارة بالعيادة'
                  : 'Programmer une Consultation au Cabinet'}
              </button>
            </div>
          </div>

          {/* Column 3: Urgences */}
          <div className="flex flex-col gap-3">
            <span className="font-display-face text-base text-on-surface font-semibold">
              Urgences &amp; Garde Kénitra
            </span>
            <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2.5 border border-outline-variant/25">
              <div className="flex items-center gap-2 text-error">
                <span className="material-symbols-outlined text-[18px]">emergency</span>
                <span className="font-display-face text-xs font-bold uppercase tracking-wider">
                  Colique Néphrétique Aiguë
                </span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Douleur rénale intense, blocage mictionnel ou fièvre associée. Prise en charge
                hospitalière prioritaire 24/7.
              </p>
              <button
                type="button"
                onClick={onOpenEmergency}
                className="inline-flex items-center justify-center px-3 py-2 rounded-lg bg-surface-container-high text-primary hover:bg-surface-container-highest text-xs font-semibold transition-colors cursor-pointer"
              >
                Ligne Urgences Clinique
              </button>
            </div>
            <div className="flex flex-col gap-1 text-xs text-on-surface-variant">
              <span>380 Av. Mohammed V, 1er Ét., Appt N° 6 (Michouat Hassan), Kénitra</span>
              <span>Tél/Fax : 05 37 36 55 87 · Tél : 08 08 35 63 73</span>
              <span>Mobile / WhatsApp : 06 68 18 67 31</span>
              <span>Lun - Ven : 09h00 - 18h30 · Sam : 09h00 - 13h00</span>
            </div>
          </div>

          {/* Column 4: Ethics & CNDP */}
          <div className="flex flex-col gap-3">
            <span className="font-display-face text-base text-on-surface font-semibold">
              Cadre Déontologique &amp; Accès
            </span>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Ce portail respecte strictement les recommandations du Conseil National de l'Ordre des
              Médecins du Maroc (CNOM N° 12480). Il vise exclusivement l'information médicale des
              patients et ne remplace pas une consultation physique.
            </p>
            <div className="flex flex-col gap-1.5 items-start text-xs text-on-surface-variant">
              <span>Conventions : CNOPS, CNSS / AMO, Assurances Privées</span>
              <span>Protection des données : Conformité Loi 09-08 CNDP</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-outline-variant/20 text-xs text-on-surface-variant">
          <span>
            © 2025 Cabinet de Chirurgie Urologique &amp; Andrologie — Dr Younes Jeddin. Tous droits
            réservés.
          </span>
          <div className="flex items-center gap-3">
            <span>CNOM N° 12480</span>
            <span aria-hidden="true">·</span>
            <span>Confidentialité CNDP</span>
            <span aria-hidden="true">·</span>
            <span>Kénitra, Maroc</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
