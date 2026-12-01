import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookingPrefill, CLINIC_IMAGES, Language, ScreenId } from '../types';
import { SmartImage } from '../components/SmartImage';
import { EmblemLogo } from '../components/EmblemLogo';

interface ProstateHolepViewProps {
  language: Language;
  onNavigate: (screen: ScreenId) => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: "Quel est l'impact réel du laser HoLEP sur la vie sexuelle et l'érection ?",
    answer:
      "L'énucléation HoLEP préserve intégralement les bandelettes nerveuses de l'érection qui cheminent à l'extérieur de la capsule prostatique. La fonction érectile n'est donc pas altérée chez les patients qui conservaient une érection normale avant l'opération. En revanche, comme pour toute chirurgie prostatique désobstruante, l'intervention entraîne une éjaculation rétrograde (le sperme reflue vers la vessie au moment de l'orgasme, sans douleur ni danger). Le plaisir et la sensation orgasmique restent parfaitement intacts.",
  },
  {
    id: 'faq-2',
    question: 'Quelle est la durée de convalescence avant la reprise du travail ?',
    answer:
      "L'absence de cicatrice cutanée externe accélère considérablement la récupération physique. La plupart des patients sédentaires peuvent reprendre une activité professionnelle légère au bout de 7 à 10 jours. Il est conseillé d'éviter les efforts physiques intenses, le port de charges lourdes (> 10 kg), le cyclisme et les longs trajets en voiture pendant 3 à 4 semaines pour laisser cicatriser la loge prostatique.",
  },
  {
    id: 'faq-3',
    question: "L'intervention au laser HoLEP est-elle remboursée par la CNOPS, la CNSS ou les mutuelles privées ?",
    answer:
      "Oui. L'énucléation prostatique endoscopique fait l'objet d'une prise en charge conventionnée auprès des régimes obligatoires (CNOPS, CNSS / AMO) et des assurances complémentaires marocaines et internationales (Saham, RMA, AXA, Allianz, etc.). Le cabinet du Dr Younes Jeddin et la clinique partenaire vous délivrent un devis clair et les formulaires de prise en charge préalable dès votre consultation de programmation.",
  },
  {
    id: 'faq-4',
    question: 'HoLEP ou ThuLEP : quelle est la différence entre les deux lasers ?',
    answer:
      "Le laser Holmium (HoLEP) et le laser Thulium (ThuLEP) reposent tous deux sur le principe chirurgical d'énucléation anatomique de l'adénome en suivant le plan capsulaire. Le Thulium fonctionne en onde continue apportant une vaporisation-coagulation très douce, tandis que l'Holmium fonctionne par impulsions très efficaces pour disséquer les tissus fibreux et pulvériser d'éventuels calculs vésicaux associés. Le Dr Jeddin maîtrise ces deux technologies et adapte l'énergie laser à votre profil anatomique.",
  },
];

export const ProstateHolepView: React.FC<ProstateHolepViewProps> = ({
  language,
  onNavigate,
  onOpenBooking,
}) => {
  const [answers, setAnswers] = useState<{ q1: number | null; q2: number | null; q3: number | null }>({
    q1: null,
    q2: null,
    q3: null,
  });
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const hasSelectedAny = answers.q1 !== null || answers.q2 !== null || answers.q3 !== null;
  const totalScore = (answers.q1 ?? 0) + (answers.q2 ?? 0) + (answers.q3 ?? 0);

  const getSeverity = () => {
    if (!hasSelectedAny) {
      return {
        label: 'Sélectionnez vos réponses ci-dessus',
        colorClass: 'text-on-surface',
      };
    }
    if (totalScore === 0) {
      return {
        label: 'Aucune gêne significative signalée',
        colorClass: 'text-on-surface',
      };
    }
    if (totalScore <= 4) {
      return {
        label: 'Gêne Mictionnelle Légère (Surveillance annuelle)',
        colorClass: 'text-secondary',
      };
    }
    if (totalScore <= 8) {
      return {
        label: 'Gêne Modérée (Bilan urologique recommandé)',
        colorClass: 'text-primary',
      };
    }
    return {
      label: 'Obstruction Sévère (Indication HoLEP Laser à évaluer)',
      colorClass: 'text-error',
    };
  };

  const severity = getSeverity();

  const handleInterpretWithDoctor = () => {
    onOpenBooking({
      motif: 'Bilan Prostatique / Laser HoLEP',
      note: hasSelectedAny
        ? `Auto-évaluation IPSS indicative : Score ${totalScore}/15 (${severity.label}).`
        : 'Souhaite un bilan prostatique complet (PSA, débitmétrie, échographie).',
      source: 'Fiche Clinique HoLEP',
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Breadcrumb & Protocol Bar */}
      <section className="w-full px-4 md:px-8 py-2.5 bg-surface-container-lowest border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-on-surface-variant">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">home</span>
              <span>{language === 'ar' ? 'الرئيسية' : 'Accueil'}</span>
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate('calculs')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'التخصصات' : 'Spécialités'}
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-primary font-semibold">
              {language === 'ar'
                ? 'استئصال البروستات بالليزر (HoLEP / ThuLEP)'
                : 'Prostate & Énucléation Laser (HoLEP / ThuLEP)'}
            </span>
          </div>
          <div className="flex items-center gap-4 text-on-surface-variant">
            <span className="hidden md:inline">Protocole EAU Guidelines 2024 · Gold Standard</span>
            <span>Disponibilité Bloc Laser : Clinique Kénitra</span>
          </div>
        </div>
      </section>

      {/* Surgical Header & Hero Unit */}
      <section className="relative w-full px-4 md:px-8 py-10 md:py-14 overflow-hidden bg-gradient-to-b from-surface-container-low via-surface to-surface">
        {/* Optical Grid Backdrop */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern height="40" id="laser-grid" patternUnits="userSpaceOnUse" width="40">
                <path
                  className="text-primary"
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect fill="url(#laser-grid)" height="100%" width="100%" />
          </svg>
        </div>
        <div className="absolute -top-32 right-1/4 w-96 h-96 rounded-full bg-primary-container/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-5">
            <div className="flex items-center gap-2 text-xs text-primary font-medium">
              <span>{language === 'ar' ? 'قطب الجراحة الطفيفة التوغل' : 'Pôle Chirurgie Mini-Invasive'}</span>
              <span aria-hidden="true" className="text-on-surface-variant">·</span>
              <span className="text-secondary">Holmium Laser Enucleation of Prostate</span>
            </div>

            <h1 className="font-display-face text-3xl sm:text-5xl lg:text-[54px] font-bold text-on-surface leading-[1.1] tracking-tight text-balance">
              {language === 'ar' ? (
                <>
                  تضخم البروستات الحميد <span className="text-primary">وليزر هوليب HoLEP</span>
                </>
              ) : (
                <>
                  Adénome de la Prostate <span className="text-primary">&amp; Laser HoLEP</span>
                </>
              )}
            </h1>

            <p className="text-base text-on-surface-variant max-w-2xl leading-relaxed">
              {language === 'ar'
                ? 'العلاج الجراحي المرجعي لتضخم البروستات الحميد عبر المسالك الطبيعية بدون جرح خارجي، مع الحفاظ التام على الصمام البولي واستعادة التبول الطبيعي سريعاً.'
                : "Traitement chirurgical de référence de l'Hypertrophie Bénigne de la Prostate (HBP). Intervention par les voies naturelles sans incision externe, assurant un déblocage urinaire complet, la préservation sphinctérienne et une reprise immédiate de la miction."}
            </p>

            {/* Clinical Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-3.5 rounded-lg bg-surface-container-high flex flex-col gap-0.5 border border-outline-variant/20">
                <div className="flex items-center gap-1.5 text-primary text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px]">radio_button_checked</span>
                  <span>Incision</span>
                </div>
                <span className="font-display-face text-xl font-semibold text-on-surface tabular-nums">
                  0 mm
                </span>
                <span className="text-xs text-on-surface-variant">Voies naturelles</span>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-container-high flex flex-col gap-0.5 border border-outline-variant/20">
                <div className="flex items-center gap-1.5 text-primary text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px]">timelapse</span>
                  <span>Sondage</span>
                </div>
                <span className="font-display-face text-xl font-semibold text-on-surface tabular-nums">
                  &lt; 24h
                </span>
                <span className="text-xs text-on-surface-variant">Ablation rapide</span>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-container-high flex flex-col gap-0.5 border border-outline-variant/20">
                <div className="flex items-center gap-1.5 text-primary text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px]">straighten</span>
                  <span>Volume</span>
                </div>
                <span className="font-display-face text-xl font-semibold text-on-surface">
                  Illimité
                </span>
                <span className="text-xs text-on-surface-variant">De 30g à &gt;200g</span>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-container-high flex flex-col gap-0.5 border border-outline-variant/20">
                <div className="flex items-center gap-1.5 text-primary text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px]">verified_user</span>
                  <span>Couverture</span>
                </div>
                <span className="font-display-face text-xl font-semibold text-on-surface">
                  CNOPS/CNSS
                </span>
                <span className="text-xs text-on-surface-variant">Conventions &amp; Assur.</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('bilan-rdv')}
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary-container font-display-face text-sm font-bold shadow-[0_0_20px_rgba(32,199,232,0.3)] hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                <span>
                  {language === 'ar' ? 'برمجة فحص البروستات' : 'Programmer un Bilan Prostatique'}
                </span>
              </button>
              <a
                href="https://wa.me/212668186731?text=Bonjour%20Dr%20Jeddin%2C%20je%20souhaite%20un%20avis%20pour%20un%20ad%C3%A9nome%20de%20la%20prostate%20(HoLEP)"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-lg bg-surface-container-highest text-primary hover:bg-surface-container-high font-display-face text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]">chat</span>
                <span>Avis Secrétariat WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Surgeon Operating Room Focus */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-2xl overflow-hidden bg-surface-container-high shadow-2xl min-h-[420px] lg:min-h-[480px]">
              <SmartImage
                src={CLINIC_IMAGES.holepSurgeonOR}
                alt="Dr Younes Jeddin au bloc opératoire en chirurgie urologique et énucléation prostatique"
                className="w-full h-full object-cover object-top filter brightness-95 contrast-105"
                fallbackLabel="Plateau Laser HoLEP · Clinique Kénitra"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/35 to-transparent" />

              {/* Top Identity Overlay */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <div className="px-3 py-1.5 rounded-lg bg-surface-container-lowest/90 backdrop-blur-md flex items-center gap-2.5 border border-outline-variant/30">
                  <EmblemLogo variant="master" className="h-7 w-7 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-on-surface font-bold uppercase tracking-wider">
                      Plateau Laser Kénitra
                    </span>
                    <span className="text-xs text-primary font-medium">Dr Younes Jeddin</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded bg-primary-container text-on-primary-container text-[10px] font-bold tracking-wider uppercase whitespace-nowrap">
                  Endo-Urologie
                </span>
              </div>

              {/* Bottom Technology Card */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-surface-container-lowest/95 backdrop-blur-md flex flex-col gap-1 border border-outline-variant/30">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-on-surface-variant uppercase tracking-wider font-medium">
                    Technologie Opératoire
                  </span>
                  <span className="text-xs text-primary font-semibold">
                    Laser Holmium Lumenis 120W
                  </span>
                </div>
                <p className="text-xs text-on-surface leading-relaxed">
                  Chirurgie anatomique d'énucléation prostatique : coagulation hémostatique en temps
                  réel et morcellation sous contrôle vidéo haute définition.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Telemetry Grid (4 Surgical Data Cards) */}
      <section className="w-full px-4 md:px-8 py-8 bg-surface-container-low">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-xl bg-surface-container flex flex-col justify-between hover:bg-surface-container-high transition-colors">
            <div className="flex items-center justify-between text-on-surface-variant mb-3">
              <span className="text-xs uppercase tracking-wider font-medium">
                Durée Hospitalisation
              </span>
              <span className="material-symbols-outlined text-primary text-[22px]">apartment</span>
            </div>
            <div>
              <div className="font-display-face text-4xl font-bold text-primary tracking-tight tabular-nums">
                24h<span className="text-lg text-on-surface font-normal"> - 48h</span>
              </div>
              <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                Ambulatoire ou court séjour contre 5 à 7 jours en chirurgie ouverte classique.
              </p>
            </div>
            <div className="mt-4 pt-2 flex items-center gap-1.5 text-secondary text-xs font-medium">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              <span>Sortie sans sonde fréquente à J1</span>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-surface-container flex flex-col justify-between hover:bg-surface-container-high transition-colors">
            <div className="flex items-center justify-between text-on-surface-variant mb-3">
              <span className="text-xs uppercase tracking-wider font-medium">
                Risque de Récidive
              </span>
              <span className="material-symbols-outlined text-primary text-[22px]">
                published_with_changes
              </span>
            </div>
            <div>
              <div className="font-display-face text-4xl font-bold text-primary tracking-tight tabular-nums">
                &lt; 1%
              </div>
              <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                À 10 ans de recul clinique grâce au retrait complet de la capsule anatomique.
              </p>
            </div>
            <div className="mt-4 pt-2 flex items-center gap-1.5 text-secondary text-xs font-medium">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              <span>Résultat durable définitif</span>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-surface-container flex flex-col justify-between hover:bg-surface-container-high transition-colors">
            <div className="flex items-center justify-between text-on-surface-variant mb-3">
              <span className="text-xs uppercase tracking-wider font-medium">
                Reprise Mictionnelle
              </span>
              <span className="material-symbols-outlined text-primary text-[22px]">water_drop</span>
            </div>
            <div>
              <div className="font-display-face text-3xl sm:text-4xl font-bold text-primary tracking-tight">
                Immédiate
              </div>
              <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                Débit urinaire restauré dès l'ablation de sonde avec soulagement vésical direct.
              </p>
            </div>
            <div className="mt-4 pt-2 flex items-center gap-1.5 text-secondary text-xs font-medium">
              <span className="material-symbols-outlined text-[16px]">speed</span>
              <span>Qmax multiplié par 3 en moyenne</span>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-surface-container flex flex-col justify-between hover:bg-surface-container-high transition-colors">
            <div className="flex items-center justify-between text-on-surface-variant mb-3">
              <span className="text-xs uppercase tracking-wider font-medium">Succès Clinique</span>
              <span className="material-symbols-outlined text-primary text-[22px]">
                health_and_safety
              </span>
            </div>
            <div>
              <div className="font-display-face text-4xl font-bold text-primary tracking-tight tabular-nums">
                98%
              </div>
              <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                De satisfaction des patients quant à la disparition des levers nocturnes.
              </p>
            </div>
            <div className="mt-4 pt-2 flex items-center gap-1.5 text-secondary text-xs font-medium">
              <span className="material-symbols-outlined text-[16px]">shield_with_heart</span>
              <span>Sphincter externe préservé</span>
            </div>
          </div>
        </div>
      </section>

      {/* Understanding Symptoms & Interactive IPSS Score Calculator */}
      <section className="w-full px-4 md:px-8 py-12 bg-surface">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs text-primary uppercase tracking-widest font-semibold">
                Diagnostic Clinique &amp; Dépistage
              </span>
              <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface mt-1">
                Reconnaître les Signes de l'Hypertrophie de Prostate
              </h2>
              <p className="text-sm text-on-surface-variant max-w-2xl mt-2 leading-relaxed">
                L'adénome prostatique comprime l'urètre et engendre des troubles du bas appareil
                urinaire (TUBA). Évaluez la sévérité de vos symptômes mictionnels.
              </p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-high text-on-surface-variant text-xs shrink-0">
              <span className="material-symbols-outlined text-primary text-[18px]">info</span>
              <span>Score International des Symptômes (IPSS)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: 4 Primary Symptoms */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[22px]">bedtime</span>
                </div>
                <h3 className="text-base font-semibold text-on-surface">Pollakiurie Nocturne</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Plus de 2 à 4 réveils chaque nuit pour uriner, perturbant le sommeil et provoquant
                  une fatigue chronique.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[22px]">hourglass_empty</span>
                </div>
                <h3 className="text-base font-semibold text-on-surface">Dysurie &amp; Attente</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Difficulté à amorcer le jet, poussée abdominale nécessaire et sensation d'évacuation
                  incomplète de la vessie.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[22px]">water</span>
                </div>
                <h3 className="text-base font-semibold text-on-surface">Jet Faible &amp; Haché</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Diminution nette du calibre du jet urinaire, miction en plusieurs temps et gouttes
                  retardataires prolongées.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[22px]">
                    notification_important
                  </span>
                </div>
                <h3 className="text-base font-semibold text-on-surface">Mictions Impérieuses</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Envies soudaines et pressantes (urgences mictionnelles) difficiles à retenir pouvant
                  conduire à des fuites.
                </p>
              </div>
            </div>

            {/* Right: Interactive IPSS Rapid Evaluator Console */}
            <div className="lg:col-span-7 p-6 rounded-2xl bg-surface-container-low flex flex-col justify-between shadow-xl border border-outline-variant/25">
              <div className="flex items-center justify-between pb-4">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-[28px]">
                    assessment
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-on-surface">
                      Auto-Évaluation IPSS Interactive
                    </h3>
                    <span className="text-xs text-on-surface-variant">
                      Questionnaire médical indicatif en 3 questions clés
                    </span>
                  </div>
                </div>
                {hasSelectedAny && (
                  <button
                    type="button"
                    onClick={() => setAnswers({ q1: null, q2: null, q3: null })}
                    className="px-3 py-1 rounded bg-surface-container-highest text-xs text-primary hover:bg-surface-bright transition-colors cursor-pointer"
                  >
                    Réinitialiser
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-4">
                {/* Question 1 */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-on-surface">
                    1. Combien de fois vous levez-vous par nuit pour uriner ?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { label: '0 - 1 fois', val: 0 },
                      { label: '2 fois', val: 2 },
                      { label: '3 fois', val: 3 },
                      { label: '4+ fois', val: 5 },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, q1: opt.val }))}
                        className={`p-2.5 rounded-lg text-xs text-center transition-colors cursor-pointer whitespace-nowrap ${
                          answers.q1 === opt.val
                            ? 'bg-primary-container text-on-primary-container font-bold'
                            : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Question 2 */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-on-surface">
                    2. À quelle fréquence avez-vous un jet urinaire faible ou interrompu ?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { label: 'Jamais', val: 0 },
                      { label: 'Rarement', val: 2 },
                      { label: 'Souvent', val: 4 },
                      { label: 'Toujours', val: 5 },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, q2: opt.val }))}
                        className={`p-2.5 rounded-lg text-xs text-center transition-colors cursor-pointer whitespace-nowrap ${
                          answers.q2 === opt.val
                            ? 'bg-primary-container text-on-primary-container font-bold'
                            : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Question 3 */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-on-surface">
                    3. Avez-vous la sensation que votre vessie n'est pas complètement vidée ?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { label: 'Jamais', val: 0 },
                      { label: '< 1 fois / 2', val: 2 },
                      { label: '> 1 fois / 2', val: 4 },
                      { label: 'Tout le temps', val: 5 },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, q3: opt.val }))}
                        className={`p-2.5 rounded-lg text-xs text-center transition-colors cursor-pointer whitespace-nowrap ${
                          answers.q3 === opt.val
                            ? 'bg-primary-container text-on-primary-container font-bold'
                            : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Result Console */}
              <motion.div
                layout
                className="mt-5 p-4 rounded-xl bg-surface-container-highest border border-primary/25 animate-hud-glow flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <motion.div
                    key={totalScore}
                    initial={{ scale: 0.85, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-display-face text-2xl font-bold tabular-nums shrink-0"
                  >
                    {totalScore}
                  </motion.div>
                  <div className="flex flex-col">
                    <span className="text-[11px] uppercase tracking-wider text-on-surface-variant">
                      Indice de Sévérité Estimé (0–15)
                    </span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={severity.label}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className={`text-sm sm:text-base font-bold ${severity.colorClass}`}
                      >
                        {severity.label}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2 shrink-0">
                  <a
                    href={`https://wa.me/212668186731?text=${encodeURIComponent(
                      hasSelectedAny
                        ? `Bonjour Dr Younes Jeddin, j'ai complété mon auto-évaluation IPSS sur la plateforme : Score ${totalScore}/15 (${severity.label}). Je souhaite un avis pour un bilan HoLEP.`
                        : `Bonjour Dr Younes Jeddin, je souhaite un avis urologique concernant la prostate et la technique laser HoLEP.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2.5 rounded-lg bg-surface-container text-primary border border-primary/40 hover:bg-surface-container-high text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">chat</span>
                    <span>WhatsApp IPSS</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleInterpretWithDoctor}
                    className="px-4 py-2.5 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-fixed transition-colors text-center whitespace-nowrap cursor-pointer"
                  >
                    Interpréter avec le Dr Jeddin
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step HoLEP Clinical Pathway */}
      <section className="w-full px-4 md:px-8 py-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 text-center max-w-3xl mx-auto">
            <span className="text-xs text-primary uppercase tracking-widest font-semibold">
              Protocole Chirurgical Sans Incision
            </span>
            <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface">
              Le Parcours Thérapeutique HoLEP en 4 Étapes
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              De l'évaluation diagnostique précise au cabinet jusqu'à la libération mictionnelle
              totale. Une approche endoscopique sécurisée.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                tag: 'Étape Pré-Op',
                icon: 'troubleshoot',
                title: 'Bilan Pré-Opératoire Complet',
                desc: "Dosage sérique du PSA (élimination d'un foyer malin), débitmétrie mictionnelle (débit de pointe Qmax < 10 ml/s), et échographie vésico-prostatique mesurant le résidu post-mictionnel.",
                footer: 'Cartographie volumétrique',
              },
              {
                step: '02',
                tag: 'Endoscopie',
                icon: 'save_as',
                title: 'Énucléation Laser par Voies Naturelles',
                desc: "Introduction du résectoscope fin par l'urètre. Le faisceau laser Holmium sépare méticuleusement l'adénome obstructif de la capsule prostatique saine avec hémostase simultanée sans saignement.",
                footer: 'Sphincter externe respecté',
              },
              {
                step: '03',
                tag: 'Extraction',
                icon: 'science',
                title: 'Morcellation Vésicale & Anapath',
                desc: "Les lobes prostatiques énucléés sont poussés dans la vessie puis broyés à l'aide d'un morcellateur mécanique haute précision sous aspiration continue. 100% du tissu est analysé.",
                footer: 'Analyse histologique garantie',
              },
              {
                step: '04',
                tag: 'Rétablissement',
                icon: 'airline_seat_recline_normal',
                title: 'Ablation de Sonde & Sortie',
                desc: 'La sonde vésicale temporaire est généralement retirée après seulement 18 à 24 heures. Le patient retrouve une miction spontanée et claire avant son retour à domicile.',
                footer: "Reprise d'activité rapide",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-surface-container flex flex-col justify-between group hover:bg-surface-container-high transition-colors"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-display-face text-2xl text-primary font-bold tabular-nums">
                      {item.step}
                    </span>
                    <span className="text-xs text-secondary font-medium">{item.tag}</span>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
                  </div>
                  <h3 className="text-base font-semibold text-on-surface">{item.title}</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-4 pt-2 text-on-surface-variant text-xs flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[15px]">check</span>
                  <span>{item.footer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scientific Comparison Table — Hybrid Ice White Editorial Contrast */}
      <section className="w-full px-4 md:px-8 py-14 bg-[#F4F8FC] text-[#263547] border-y border-[#B9C8D8]/60">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs text-[#1266B3] uppercase tracking-widest font-bold">
                Comparatif Scientifique EAU
              </span>
              <h2 className="font-display-face text-2xl sm:text-3xl font-bold text-[#07182D] mt-1">
                Pourquoi le Laser HoLEP est la Technique de Référence
              </h2>
              <p className="text-sm text-[#263547] max-w-2xl mt-2 leading-relaxed">
                Analyse comparative objective entre le Laser Holmium, la résection transurétrale
                monopolaire/bipolaire (RTUP) et la chirurgie ouverte conventionnelle.
              </p>
            </div>
            <span className="text-xs font-bold text-[#1266B3] bg-[#1266B3]/10 px-3 py-1.5 rounded-lg shrink-0">
              Recommandation Grade A · EAU
            </span>
          </div>

          <div className="w-full overflow-x-auto rounded-2xl bg-white shadow-lg border border-[#B9C8D8]/80">
            <table className="w-full text-start border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#07182D] text-[#F4F8FC] text-xs uppercase tracking-wider">
                  <th className="p-4 text-start">Critère Clinique</th>
                  <th className="p-4 bg-[#1266B3] text-white text-start">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px]">star</span>
                      <span>Laser HoLEP (Dr Jeddin)</span>
                    </div>
                  </th>
                  <th className="p-4 text-[#B9C8D8] text-start">RTUP Classique (Bipolaire/Mono)</th>
                  <th className="p-4 text-[#B9C8D8] text-start">Chirurgie Ouverte (Taille Vésicale)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B9C8D8]/45 text-xs sm:text-sm text-[#263547]">
                {[
                  [
                    'Incision Cutanée',
                    'Aucune (Voies naturelles transurétrales)',
                    'Aucune (Transurétrale)',
                    'Incision abdominale basse (8 à 12 cm)',
                    true,
                  ],
                  [
                    'Volume Prostatique Admissible',
                    'Illimité (30 g jusqu’à > 250 g)',
                    'Limité (< 60 - 80 g maximum)',
                    'Réservé aux très gros volumes (> 80 g)',
                    false,
                  ],
                  [
                    'Saignement & Hémostase',
                    'Quasi-nul (Photocoagulation laser immédiate)',
                    'Modéré à significatif',
                    'Élevé (Risque de transfusion sanguine)',
                    true,
                  ],
                  [
                    'Durée du Port de Sonde',
                    '< 24 heures (Ablation précoce)',
                    '2 à 4 jours',
                    '5 à 7 jours',
                    true,
                  ],
                  [
                    'Patients sous Anticoagulants',
                    'Faisable sous surveillance stricte',
                    'Délicat / Contre-indication relative',
                    'Contre-indication majeure',
                    true,
                  ],
                  [
                    'Analyse Anatomopathologique',
                    'Oui (Totalité du tissu extrait intact)',
                    'Oui (Copeaux de résection thermique)',
                    'Oui (Adénome énucléé)',
                    false,
                  ],
                  [
                    'Risque de Réintervention à 10 ans',
                    '< 1% (Énucléation capsulaire complète)',
                    '10% à 15% (Repousse du tissu résiduel)',
                    '< 2%',
                    false,
                  ],
                ].map(([criteria, holep, rtup, open, isErrorHighlight], idx) => (
                  <tr key={idx} className="hover:bg-[#F4F8FC] transition-colors">
                    <td className="p-4 font-bold text-[#07182D]">{criteria as string}</td>
                    <td className="p-4 bg-[#20C7E8]/10 text-[#07182D] font-bold">
                      {holep as string}
                    </td>
                    <td className="p-4 text-[#263547]">{rtup as string}</td>
                    <td
                      className={`p-4 ${
                        isErrorHighlight ? 'text-[#93000a] font-semibold' : 'text-[#263547]'
                      }`}
                    >
                      {open as string}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive Clinical FAQ Accordion */}
      <section className="w-full px-4 md:px-8 py-12 bg-surface-container-low">
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2 text-center">
            <span className="text-xs text-primary uppercase tracking-widest font-semibold">
              Transparence Médicale &amp; Déontologie
            </span>
            <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface">
              Questions Fréquentes sur l'Intervention Prostatique
            </h2>
            <p className="text-sm text-on-surface-variant">
              Des réponses médicales précises basées sur les preuves scientifiques et le code
              déontologique du CNOM.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl bg-surface-container overflow-hidden border border-outline-variant/20"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left hover:bg-surface-container-high transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base text-on-surface font-semibold flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
                        help_outline
                      </span>
                      <span>{faq.question}</span>
                    </span>
                    <span
                      className={`material-symbols-outlined text-primary text-[22px] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-on-surface-variant text-sm leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Appointment & WhatsApp Triage Console */}
      <section className="w-full px-4 md:px-8 py-12 bg-surface" id="bilan-rdv">
        <div className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-r from-surface-container via-surface-container-high to-surface-container p-6 sm:p-10 relative overflow-hidden shadow-2xl border border-outline-variant/25">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-primary-container/10 blur-3xl pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold uppercase tracking-wider text-primary">
                  Consultation Spécialisée Prostate
                </span>
                <span aria-hidden="true" className="text-on-surface-variant">·</span>
                <span className="text-on-surface-variant">Cabinet Dr Younes Jeddin · Kénitra</span>
              </div>
              <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface leading-tight">
                Évaluez votre Bilan Prostatique{' '}
                <span className="text-primary">(PSA, Débitmétrie &amp; Écho)</span>
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant max-w-2xl leading-relaxed">
                Prenez rendez-vous directement pour une analyse complète de vos examens urologiques,
                une débitmétrie en cabinet et l'évaluation de l'indication chirurgicale par laser
                HoLEP.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://wa.me/212668186731?text=Bonjour%20Dr%20Jeddin%2C%20je%20souhaite%20prendre%20rendez-vous%20au%20cabinet%20pour%20un%20bilan%20ad%C3%A9nome%20de%20la%20prostate%20(PSA%20%2F%20Laser)"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-[#003112] font-display-face text-sm font-bold hover:brightness-105 transition-all whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                  <span>Demande WhatsApp Directe</span>
                </a>
                <button
                  type="button"
                  onClick={handleInterpretWithDoctor}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-primary-container text-on-primary-container font-display-face text-sm font-bold hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">calendar_clock</span>
                  <span>Réserver en Ligne</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 p-5 rounded-2xl bg-surface-container-lowest/90 backdrop-blur-md flex flex-col gap-3 border border-outline-variant/25">
              <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
                <span>Cabinet de Consultation</span>
              </div>
              <p className="text-sm text-on-surface leading-relaxed">
                380, Avenue Mohammed V, 1er Étage, Appt N° 6 (au-dessus de Michouat Hassan), Kénitra.
              </p>
              <div className="flex flex-col gap-1.5 text-on-surface-variant text-xs">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary">phone</span>
                  <span>Secrétariat : 05 37 36 55 87 · 08 08 35 63 73</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary">schedule</span>
                  <span>Lun - Ven : 09h00 - 18h30 · Sam : 09h00 - 13h00</span>
                </div>
              </div>
              <div className="pt-2 text-primary text-xs font-medium">
                Secrétariat médical ouvert aux nouveaux bilans
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
