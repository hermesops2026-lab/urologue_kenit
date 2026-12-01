import React, { Suspense, lazy, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { BookingPrefill, CLINIC_IMAGES, CLINIC_INFO, Language, ScreenId } from '../types';
import { EmblemLogo } from '../components/EmblemLogo';
import { SmartImage } from '../components/SmartImage';
import { CabinetGoogleMap } from '../components/CabinetGoogleMap';

const Hero3DCanvas = lazy(() =>
  import('../components/Hero3DCanvas').then((m) => ({ default: m.Hero3DCanvas }))
);

interface HomeViewProps {
  language: Language;
  onNavigate: (screen: ScreenId) => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
  onOpenEmergency: () => void;
  quotaExceeded?: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({
  language,
  onNavigate,
  onOpenBooking,
  onOpenEmergency,
  quotaExceeded = false,
}) => {
  const isAr = language === 'ar';
  const [heroMode, setHeroMode] = useState<'3d' | 'portrait'>('3d');
  const [inlineMotif, setInlineMotif] = useState('Première Consultation Urologie');
  const [inlineSlot, setInlineSlot] = useState('Matin (09h00 – 12h30)');
  const [inlineName, setInlineName] = useState('');
  const [inlinePhone, setInlinePhone] = useState('');
  const [inlineConfirmedRef, setInlineConfirmedRef] = useState<string | null>(null);

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineName.trim() || !inlinePhone.trim()) return;
    const ref = `RDV-${Math.floor(10000 + Math.random() * 89999)}`;
    setInlineConfirmedRef(ref);
  };

  const isSoftwareGl = useMemo(() => {
    try {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      return true;
    }
  }, []);

  const triageCards: {
    id: string;
    screen?: ScreenId;
    action?: () => void;
    badge: string;
    title: string;
    desc: string;
    cta: string;
    icon: string;
    urgent?: boolean;
  }[] = [
    {
      id: 'urgence',
      action: onOpenEmergency,
      badge: isAr ? 'طوارئ 24/7' : 'Urgence 24/7',
      title: isAr ? 'المغص الكلوي الحاد والانسداد' : 'Colique Néphrétique Aiguë',
      desc: isAr
        ? 'ألم كلوي حاد، دم في البول أو احتباس بولي. توجيه مستعجل وحجز استشفائي فوري.'
        : 'Douleur lombaire hyperalgique, hématurie brutale ou blocage mictionnel. Triage prioritaire < 15 min.',
      cta: isAr ? 'فتح خط الطوارئ' : 'Protocole Urgence 24/7',
      icon: 'e911_emergency',
      urgent: true,
    },
    {
      id: 'calculs',
      screen: 'calculs',
      badge: isAr ? 'تفتيت بالليزر' : 'Endo-Urologie Laser',
      title: isAr ? 'حصى الكلى والمسالك (Holmium)' : 'Calculs Rénaux & Laser Holmium',
      desc: isAr
        ? 'تقييم حجم الحصى (< 6 مم / 7-20 مم / > 20 مم) والتفتيت بالمنظار المرن بدون جراحة مفتوحة.'
        : 'Grille de triage par taille (< 6mm / 7-20mm / > 20mm) et urétéroscopie souple laser sans incision.',
      cta: isAr ? 'محاكاة وتقييم الحصى' : 'Explorer Calculs & Laser',
      icon: 'flare',
    },
    {
      id: 'holep',
      screen: 'holep',
      badge: isAr ? 'تقنية HoLEP' : 'Gold Standard EAU',
      title: isAr ? 'تضخم البروستات الحميد بالليزر' : 'Adénome de la Prostate (HoLEP)',
      desc: isAr
        ? 'اختبار IPSS التفاعلي، مقارنة EAU واستئصال البروستات بالليزر مع الحفاظ على الانتصاب.'
        : 'Auto-évaluation IPSS en 3 clics, comparatif HoLEP vs RTUP sans incision et sortie en 24h.',
      cta: isAr ? 'اختبار IPSS و HoLEP' : 'Fiche HoLEP & Score IPSS',
      icon: 'medical_services',
    },
    {
      id: 'andrologie',
      screen: 'andrologie',
      badge: isAr ? 'سرية تامة' : 'Protocole Confidentiel',
      title: isAr ? 'طب الذكورة والخصوبة' : 'Andrologie & Santé Masculine',
      desc: isAr
        ? 'استشارات سرية لضعف الانتصاب، القذف السريع، دوالي الخصية وتأخر الإنجاب.'
        : 'Consultation discrète : dysfonction érectile, ondes de choc Li-ESWT, varicocèle et fertilité.',
      cta: isAr ? 'مساحة سرية للمريض' : 'Consultation Confidentielle',
      icon: 'verified_user',
    },
  ];

  const ecosystemCards: {
    screen: ScreenId;
    icon: string;
    tag: string;
    title: string;
    desc: string;
    cta: string;
  }[] = [
    {
      screen: 'atlas',
      icon: 'view_in_ar',
      tag: isAr ? 'محاكاة 3D' : 'Console 3D WebGL',
      title: isAr ? 'الأطلس التفاعلي ثلاثي الأبعاد' : 'Atlas Pédagogique 3D Urologique',
      desc: isAr
        ? 'استكشف تشريح الكلى، الحالب، المثانة والبروستات وتأثير ألياف الليزر بشكل تفاعلي.'
        : 'Manipulez l’anatomie urinaire en temps réel : reins, uretères, calcul, prostate et fibre laser Holmium.',
      cta: isAr ? 'فتح الأطلس 3D' : 'Ouvrir l’Atlas 3D',
    },
    {
      screen: 'tele-orientation',
      icon: 'upload_file',
      tag: isAr ? 'ملفات مشفرة' : 'Portail Sécurisé CNDP',
      title: isAr ? 'إرسال الفحوصات والتوجيه عن بعد' : 'Portail Télé-orientation & Imagerie',
      desc: isAr
        ? 'أرسل صور السكانير، الرنين المغناطيسي وتحاليل PSA لتسريع برمجة العملية الجراحية.'
        : 'Déposez votre uroscanner, IRM prostatique ou bilan PSA et téléchargez les consignes pré-opératoires.',
      cta: isAr ? 'إيداع الملف الطبي' : 'Déposer mon Dossier',
    },
    {
      screen: 'honoraires',
      icon: 'receipt_long',
      tag: isAr ? 'CNOPS / CNSS' : 'AMO & Mutuelles',
      title: isAr ? 'الأتعاب، التأمين وموقع العيادة' : 'Honoraires, Conventions & Cabinet',
      desc: isAr
        ? 'الشفافية في التكاليف، التغطية الصحية الإجبارية والخاصة وعنوان العيادة بالقنيطرة.'
        : 'Conventions CNOPS, CNSS, assurances privées, transparence tarifaire et accès cabinet à Kénitra.',
      cta: isAr ? 'التأمين ومعلومات العيادة' : 'Tarifs & Accès Kénitra',
    },
    {
      screen: 'brand',
      icon: 'palette',
      tag: isAr ? 'الهوية البصرية' : 'Brand Master HUD',
      title: isAr ? 'دليل الهوية البصرية والشعار' : 'Identité Visuelle & Normes Graphiques',
      desc: isAr
        ? 'الشعار الرسمي المزدوج، الألوان، بطاقات العمل وواجهة العيادة ثلاثية الأبعاد.'
        : 'Planche officielle du logo, palette Midnight HUD, cartes de visite et signalétique du cabinet.',
      cta: isAr ? 'عرض الهوية البصرية' : 'Voir l’Identité Visuelle',
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* 1. DARK IMMERSIVE HERO — Midnight Navy #07182D + Real 3D Centerpiece */}
      <section className="relative w-full px-4 md:px-8 pt-10 pb-14 md:pt-14 md:pb-20 overflow-hidden bg-gradient-to-b from-[#07182D] via-[#051427] to-[#031429] border-b border-primary/20">
        {/* Precision Optical HUD Grid + Controlled Laser Sweep */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern height="44" id="home-hud-grid" patternUnits="userSpaceOnUse" width="44">
                <path
                  className="text-[#20C7E8]"
                  d="M 44 0 L 0 0 0 44"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect fill="url(#home-hud-grid)" height="100%" width="100%" />
          </svg>
        </div>
        <div
          aria-hidden="true"
          className="animate-laser-sweep pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#20C7E8] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 end-1/4 w-[420px] h-[420px] rounded-full bg-[#1266B3]/20 blur-3xl"
        />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Asymmetric Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-[#0b1c31]/90 border border-[#20C7E8]/35 p-2 flex items-center justify-center shadow-[0_0_24px_rgba(32,199,232,0.18)] shrink-0">
                <EmblemLogo variant="master" className="w-full h-full" />
              </div>
              <div className="flex flex-col">
                <span className="font-display-face text-xs uppercase tracking-[0.22em] text-[#20C7E8] font-bold">
                  {isAr ? 'القنيطرة · المغرب · التميز الجراحي' : 'Kénitra · Maroc · Chirurgie Endo-Urologique'}
                </span>
                <p className="font-display-face text-base md:text-lg font-bold text-[#F4F8FC]">
                  {isAr
                    ? 'د. يونس جدين — جراح المسالك البولية وأمراض الذكورة'
                    : 'Dr Younes Jeddin · Chirurgien Urologue & Andrologue'}
                </p>
              </div>
            </div>

            <h1 className="font-display-face text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] tracking-tight text-[#F4F8FC]">
              {isAr ? (
                <>
                  جراحة المسالك البولية بالليزر{' '}
                  <span className="text-[#20C7E8]">دون شق جراحي</span> وبدقة عالية
                </>
              ) : (
                <>
                  Chirurgie Urologique Laser{' '}
                  <span className="text-[#20C7E8]">Haute Précision</span> &amp; Andrologie
                </>
              )}
            </h1>

            <p className="text-base md:text-lg text-[#B9C8D8] leading-relaxed max-w-2xl">
              {isAr
                ? 'جراح سابق بالمستشفى الجامعي الحسن الثاني بفاس، اختصاصي في أمراض وجراحة الكلي والمسالك البولية التناسلية (الكبار والصغار). تفتيت الحصى بالليزر بدون جراحة، استئصال البروستات (HoLEP)، وطب الذكورة بالقنيطرة.'
                : 'Ancien Chirurgien au CHU Hassan II de Fès, Spécialiste en maladies et chirurgie des reins et des voies urinaires et génitales (Adultes & Enfants). Endo-urologie laser, calculs sans chirurgie, HoLEP, andrologie et circoncision à Kénitra.'}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    motif: 'Première Consultation Urologie',
                    source: 'Accueil Cabinet',
                  })
                }
                className="px-5 py-3.5 rounded-xl bg-[#20C7E8] text-[#07182D] hover:bg-[#6CE1FF] font-display-face text-sm font-bold flex items-center gap-2 transition-all shadow-[0_0_24px_rgba(32,199,232,0.28)] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">calendar_clock</span>
                <span>{isAr ? 'حجز موعد بالعيادة' : 'Prendre Rendez-vous'}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tele-orientation')}
                className="px-5 py-3.5 rounded-xl bg-[#0b1c31]/80 hover:bg-[#142a47] text-[#F4F8FC] border border-[#B9C8D8]/25 font-display-face text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px] text-[#20C7E8]">
                  radiology
                </span>
                <span>{isAr ? 'إرسال صور السكانير / PSA' : 'Déposer Imagerie / PSA'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenEmergency}
                className="px-4 py-3.5 rounded-xl bg-error-container text-on-error-container hover:bg-error hover:text-on-error font-display-face text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[19px]">e911_emergency</span>
                <span>{isAr ? 'طوارئ الحصى 24/7' : 'Urgence Calculs 24/7'}</span>
              </button>
            </div>

            {/* Trust Credentials Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                { label: 'CNOM N° 12480', sub: isAr ? 'اعتماد وطني' : 'Ordre des Médecins' },
                { label: 'Membre AFU', sub: isAr ? 'الجمعية الفرنسية' : 'Urologie France' },
                { label: 'Fellow EAU', sub: isAr ? 'البورد الأوروبي' : 'European Board' },
                { label: 'AMO · CNOPS', sub: isAr ? 'التغطية الصحية' : 'CNSS & Mutuelles' },
              ].map((cred, idx) => (
                <motion.div
                  key={cred.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + idx * 0.06, duration: 0.3 }}
                  className="p-3 rounded-xl bg-[#0b1c31]/80 border border-[#B9C8D8]/15 flex flex-col gap-0.5"
                >
                  <span className="font-display-face text-xs font-bold text-[#20C7E8]">
                    {cred.label}
                  </span>
                  <span className="text-[11px] text-[#B9C8D8]">{cred.sub}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Interactive 3D Clinical Centerpiece + Portrait Toggle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl overflow-hidden bg-[#07182D] border border-[#20C7E8]/30 shadow-2xl">
              {/* Top Interactive Mode Switcher */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#0b1c31] border-b border-[#B9C8D8]/15 text-xs">
                <span className="font-display-face font-semibold text-[#20C7E8] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">view_in_ar</span>
                  <span>
                    {heroMode === '3d'
                      ? isAr
                        ? 'نموذج تفاعلي 3D'
                        : 'Sculpture Optique 3D'
                      : isAr
                      ? 'الجراح المسؤول'
                      : 'Dr Younes Jeddin'}
                  </span>
                </span>
                <div className="flex items-center gap-1 bg-[#07182D] p-0.5 rounded-lg border border-[#B9C8D8]/15">
                  <button
                    type="button"
                    onClick={() => setHeroMode('3d')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer ${
                      heroMode === '3d'
                        ? 'bg-[#20C7E8] text-[#07182D]'
                        : 'text-[#B9C8D8] hover:text-[#F4F8FC]'
                    }`}
                  >
                    3D
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroMode('portrait')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer ${
                      heroMode === 'portrait'
                        ? 'bg-[#20C7E8] text-[#07182D]'
                        : 'text-[#B9C8D8] hover:text-[#F4F8FC]'
                    }`}
                  >
                    {isAr ? 'الصورة' : 'Praticien'}
                  </button>
                </div>
              </div>

              <div className="aspect-[4/4] w-full relative">
                {heroMode === '3d' ? (
                  <Suspense
                    fallback={
                      <SmartImage
                        src={CLINIC_IMAGES.brandPortrait}
                        alt="Dr Younes Jeddin — Chirurgien Urologue à Kénitra"
                        className="w-full h-full object-cover"
                      />
                    }
                  >
                    <Hero3DCanvas isSoftwareGl={isSoftwareGl} />
                  </Suspense>
                ) : (
                  <SmartImage
                    src={CLINIC_IMAGES.brandPortrait}
                    alt="Dr Younes Jeddin — Chirurgien Urologue à Kénitra"
                    className="w-full h-full object-cover"
                  />
                )}

                {/* Controlled Telemetry Footer Strip (Opaque for WebGL compliance) */}
                <div className="absolute bottom-3 start-3 end-3 p-3.5 rounded-xl bg-[#07182D]/95 border border-[#20C7E8]/25 flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-display-face text-[11px] uppercase tracking-wider text-[#20C7E8] font-bold">
                      {heroMode === '3d'
                        ? isAr
                          ? 'اسحب للتدوير'
                          : 'Glisser pour pivoter · WebGL'
                        : isAr
                        ? 'تخصصات دقيقة'
                        : 'Plateau Technique Laser'}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#F4F8FC]">
                      {isAr
                        ? 'هولميوم، ثوليوم، وتصوير داخلي رقمي'
                        : 'Holmium-YAG · Énucléation HoLEP · Li-ESWT'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('atlas')}
                    className="px-3 py-2 rounded-lg bg-[#20C7E8] text-[#07182D] text-xs font-bold shrink-0 hover:bg-[#6CE1FF] transition-colors cursor-pointer"
                  >
                    {isAr ? 'أطلس 3D كامل' : 'Atlas 3D Complet'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. BRIGHT ICE WHITE SECTION (#F4F8FC) — 4 Patient Archetype Clinical Pathways */}
      <section className="w-full bg-[#F4F8FC] text-[#263547] px-4 md:px-8 py-14 md:py-18 border-b border-[#B9C8D8]/60">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9"
          >
            <div className="flex flex-col gap-2">
              <span className="font-display-face text-xs uppercase tracking-[0.2em] text-[#1266B3] font-bold">
                {isAr ? 'المسارات السريرية' : 'Parcours Cliniques Spécialisés'}
              </span>
              <h2 className="font-display-face text-2xl md:text-3xl font-bold text-[#07182D]">
                {isAr
                  ? 'اختر المسار المناسب لحالتك الطبية'
                  : 'Orientation immédiate selon votre motif clinique'}
              </h2>
            </div>
            <span className="text-xs font-medium text-[#263547]/80">
              {isAr
                ? 'استجابة سريعة لطوارئ المسالك البولية بالقنيطرة'
                : 'Protocoles EAU & AFU · Kénitra & Région Gharb'}
            </span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {triageCards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.06, duration: 0.35 }}
                className={`rounded-2xl p-6 flex flex-col justify-between gap-5 border transition-all shadow-sm hover:shadow-md ${
                  card.urgent
                    ? 'bg-[#fff5f5] border-[#93000a]/30 hover:border-[#93000a]'
                    : 'bg-white border-[#B9C8D8]/70 hover:border-[#1266B3]'
                }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`h-11 w-11 rounded-xl flex items-center justify-center ${
                        card.urgent
                          ? 'bg-[#93000a] text-white'
                          : 'bg-[#07182D] text-[#20C7E8]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[24px]">{card.icon}</span>
                    </div>
                    <span
                      className={`text-[11px] font-display-face font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                        card.urgent
                          ? 'bg-[#93000a]/10 text-[#93000a]'
                          : 'bg-[#1266B3]/10 text-[#1266B3]'
                      }`}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-display-face text-lg font-bold text-[#07182D]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#263547] leading-relaxed">{card.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => (card.action ? card.action() : card.screen && onNavigate(card.screen))}
                  className={`w-full py-2.5 px-4 rounded-xl font-display-face text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                    card.urgent
                      ? 'bg-[#93000a] text-white hover:bg-[#b3000d]'
                      : 'bg-[#07182D] text-[#F4F8FC] hover:bg-[#1266B3]'
                  }`}
                >
                  <span>{card.cta}</span>
                  <span className="material-symbols-outlined text-[16px]">
                    {isAr ? 'arrow_back' : 'arrow_forward'}
                  </span>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2B. PROFIL & RÉASSURANCE PRATICIEN — Hospital-University Credentials & Photography */}
      <section className="w-full px-4 md:px-8 py-14 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="col-span-2 sm:col-span-1 lg:col-span-2 rounded-2xl overflow-hidden border border-primary/25 bg-[#07182D] aspect-[16/10]">
              <SmartImage
                src={CLINIC_IMAGES.brandPortrait}
                alt="Dr Younes Jeddin — Chirurgien Urologue et Andrologue à Kénitra"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="col-span-2 sm:col-span-1 lg:col-span-2 rounded-2xl overflow-hidden border border-outline-variant/25 bg-[#07182D] aspect-[16/9]">
              <SmartImage
                src={CLINIC_IMAGES.brandConsultation}
                alt="Consultation spécialisée au cabinet médical à Kénitra"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 p-6 md:p-8 rounded-3xl bg-[#07182D] border border-primary/20 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-display-face text-xs uppercase tracking-[0.2em] text-[#20C7E8] font-bold">
                {isAr ? 'السيرة الأكاديمية والجراحية' : 'Profil & Réassurance Praticien'}
              </span>
              <h2 className="font-display-face text-2xl md:text-3xl font-bold text-[#F4F8FC]">
                {isAr
                  ? 'د. يونس جدين — خبرة استشفائية وجامعية في الجراحة الدقيقة'
                  : 'Dr Younes Jeddin · Titres Hospitalo-Universitaires & Accréditations'}
              </h2>
              <p className="text-sm text-[#B9C8D8] leading-relaxed">
                {isAr
                  ? 'جراح سابق بالمستشفى الجامعي الحسن الثاني بفاس، اختصاصي في أمراض وجراحة الكلي والمسالك البولية التناسلية للكبار والصغار: الفحص الداخلي والجراحة عبر المنظار، جراحة الحصر البولي، تفتيت حصى الكليتين بدون جراحة، عقم وضعف الجنس عند الرجال والختانة.'
                  : 'Ancien Chirurgien au CHU Hassan II de Fès, Membre AFU & Fellow EAU. Prise en charge médico-chirurgicale complète pour adultes et enfants : endoscopie urologique, chirurgie de la rétention urinaire, lithotritie sans chirurgie ouverte, infertilité masculine, dysfonction sexuelle et circoncision.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                {
                  icon: 'school',
                  title: isAr
                    ? 'جراح سابق بالمستشفى الجامعي الحسن الثاني بفاس'
                    : 'Ancien Chirurgien CHU Hassan II de Fès',
                  sub: isAr
                    ? 'اختصاصي الكلي والمسالك البولية (الكبار والصغار)'
                    : 'Adultes & Enfants · Endo-urologie & Andrologie',
                },
                {
                  icon: 'verified',
                  title: 'Membre AFU & Fellow EAU · CNOM 12480',
                  sub: isAr
                    ? 'الفحص الداخلي والجراحة عبر المنظار والليزر'
                    : 'Exploration endoscopique, Laser Holmium & HoLEP',
                },
                {
                  icon: 'medical_services',
                  title: isAr
                    ? 'تفتيت الحصى، الحصر البولي والختانة'
                    : 'Calculs Sans Chirurgie · Rétention · Circoncision',
                  sub: isAr
                    ? 'عقم وضعف الجنس عند الرجال بسرية تامة'
                    : 'Infertilité masculine & troubles sexuels confidentiels',
                },
                {
                  icon: 'call',
                  title: isAr
                    ? 'واتساب : 31 67 18 68 06 · 87 55 36 37 05'
                    : 'WhatsApp : 06 68 18 67 31 · 05 37 36 55 87',
                  sub: isAr
                    ? 'الهاتف : 73 63 35 08 08 · 380 شارع محمد الخامس'
                    : 'Tél : 08 08 35 63 73 · 380 Av. Mohammed V, Kénitra',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-[#0b1c31]/90 border border-[#B9C8D8]/15 flex items-start gap-3"
                >
                  <span className="material-symbols-outlined text-[20px] text-[#20C7E8] shrink-0">
                    {item.icon}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-display-face font-bold text-[#F4F8FC]">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-[#B9C8D8]">{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    motif: 'Consultation Spécialisée Dr Jeddin',
                    source: 'Profil Praticien',
                  })
                }
                className="px-5 py-2.5 rounded-xl bg-[#20C7E8] text-[#07182D] hover:bg-[#6CE1FF] font-display-face text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">calendar_clock</span>
                <span>{isAr ? 'حجز استشارة مباشرة' : 'Consulter le Dr Jeddin'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('honoraires')}
                className="px-4 py-2.5 rounded-xl bg-[#0b1c31] hover:bg-[#142a47] text-[#F4F8FC] border border-[#B9C8D8]/25 font-display-face text-xs font-semibold transition-colors cursor-pointer"
              >
                {isAr ? 'التغطية الصحية وموقع العيادة' : 'Conventions AMO & Accès'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DARK IMMERSIVE ECOSYSTEM & ARCHITECTURAL CABINET SECTION (#031429 / #07182D) */}
      <section className="w-full px-4 md:px-8 pb-14 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl bg-[#07182D] border border-[#20C7E8]/20 p-6 md:p-8 flex flex-col gap-8 shadow-2xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-display-face text-xs uppercase tracking-[0.2em] text-[#20C7E8] font-bold">
                {isAr ? 'الأدوات الرقمية للمريض' : 'Écosystème Digital Patient'}
              </span>
              <h2 className="font-display-face text-2xl md:text-3xl font-bold text-[#F4F8FC]">
                {isAr
                  ? 'أطلس ثلاثي الأبعاد، توجيه عن بعد وشفافية التأمين الصحي'
                  : 'Préparez votre consultation, simulez en 3D et vérifiez votre couverture AMO'}
              </h2>
            </div>

            <a
              href={`https://wa.me/${CLINIC_INFO.whatsappDigits}?text=${encodeURIComponent(
                isAr
                  ? 'مرحباً دكتور يونس جدين، أود الاستفسار عن موعد استشارة في جراحة المسالك البولية.'
                  : 'Bonjour Dr Younes Jeddin, je souhaite prendre un rendez-vous au cabinet de Kénitra.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl bg-[#0b1c31] hover:bg-[#1266B3] border border-[#20C7E8]/40 text-[#F4F8FC] font-display-face text-xs font-bold flex items-center gap-2 shrink-0 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] text-[#20C7E8]">chat</span>
              <span>{isAr ? 'واتساب : 06 68 18 67 31' : 'WhatsApp : 06 68 18 67 31'}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ecosystemCards.map((item, idx) => (
              <motion.button
                key={item.screen}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
                onClick={() => {
                  onNavigate(item.screen);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-start p-5 rounded-2xl bg-[#0b1c31]/90 hover:bg-[#122742] border border-[#B9C8D8]/15 hover:border-[#20C7E8]/50 flex flex-col justify-between gap-4 transition-all cursor-pointer group"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <span className="material-symbols-outlined text-[24px] text-[#20C7E8]">
                      {item.icon}
                    </span>
                    <span className="text-[10px] font-display-face uppercase tracking-wider text-[#B9C8D8] font-bold">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-display-face text-base font-bold text-[#F4F8FC] group-hover:text-[#20C7E8] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#B9C8D8] leading-relaxed">{item.desc}</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#20C7E8]">
                  <span>{item.cta}</span>
                  <span className="material-symbols-outlined text-[15px]">
                    {isAr ? 'arrow_back' : 'arrow_forward'}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* 4. INLINE PRE-QUALIFIED APPOINTMENT REQUEST */}
          <div className="p-6 rounded-2xl bg-[#0b1c31]/90 border border-[#20C7E8]/25 flex flex-col gap-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div>
                <span className="font-display-face text-xs uppercase tracking-[0.2em] text-[#20C7E8] font-bold">
                  {isAr ? 'برمجة سريعة للموعد' : 'Prise de Rendez-vous Pré-qualifiée'}
                </span>
                <h3 className="font-display-face text-lg md:text-xl font-bold text-[#F4F8FC] mt-0.5">
                  {isAr
                    ? 'اختر سبب الزيارة والتوقيت المناسب ليتم تأكيد موعدك'
                    : 'Sélectionnez votre motif et créneau souhaité pour confirmation immédiate'}
                </h3>
              </div>
              <span className="text-xs text-[#B9C8D8]">
                CNDP Loi 09-08 · {isAr ? 'حماية تامة للبيانات' : 'Confidentialité médicale'}
              </span>
            </div>

            {inlineConfirmedRef ? (
              <div className="p-5 rounded-xl bg-[#07182D] border border-[#20C7E8]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-mono font-bold text-[#20C7E8] tabular-nums">
                    {isAr ? 'رقم الطلب :' : 'Référence :'} {inlineConfirmedRef}
                  </span>
                  <p className="text-sm font-semibold text-[#F4F8FC]">
                    {inlineName} · {inlineMotif} · {inlineSlot}
                  </p>
                  <p className="text-xs text-[#B9C8D8]">
                    {isAr
                      ? 'تم تسجيل طلبك المبدئي. يمكنك تأكيد الموعد مباشرة عبر واتساب العيادة.'
                      : 'Pré-qualification enregistrée. Validez votre créneau en un clic avec le secrétariat WhatsApp.'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappDigits}?text=${encodeURIComponent(
                      `Bonjour secrétariat Dr Jeddin, demande de RDV pré-qualifiée (${inlineConfirmedRef}) — Patient: ${inlineName}, Tél: ${inlinePhone}, Motif: ${inlineMotif}, Créneau: ${inlineSlot}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-[#20C7E8] text-[#07182D] hover:bg-[#6CE1FF] text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">chat</span>
                    <span>{isAr ? 'تأكيد عبر واتساب' : 'Confirmer sur WhatsApp'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setInlineConfirmedRef(null)}
                    className="px-3 py-2.5 rounded-xl bg-[#122742] text-[#B9C8D8] hover:text-[#F4F8FC] text-xs font-semibold cursor-pointer"
                  >
                    {isAr ? 'تعديل' : 'Modifier'}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleInlineSubmit}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
              >
                <div className="lg:col-span-3 flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-[#B9C8D8]">
                    {isAr ? 'سبب الاستشارة' : 'Motif clinique'}
                  </label>
                  <select
                    value={inlineMotif}
                    onChange={(e) => setInlineMotif(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#07182D] border border-[#B9C8D8]/25 text-xs text-[#F4F8FC] focus:outline-none focus:border-[#20C7E8]"
                  >
                    <option>Première Consultation Urologie</option>
                    <option>Calculs Rénaux / Colique</option>
                    <option>Adénome Prostate / HoLEP</option>
                    <option>Andrologie Confidentielle</option>
                    <option>Cancérologie / Second Avis</option>
                  </select>
                </div>

                <div className="lg:col-span-3 flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-[#B9C8D8]">
                    {isAr ? 'الفترة المناسبة' : 'Créneau souhaité'}
                  </label>
                  <select
                    value={inlineSlot}
                    onChange={(e) => setInlineSlot(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#07182D] border border-[#B9C8D8]/25 text-xs text-[#F4F8FC] focus:outline-none focus:border-[#20C7E8]"
                  >
                    <option>Matin (09h00 – 12h30)</option>
                    <option>Après-midi (14h30 – 18h30)</option>
                    <option>Samedi Matin (09h00 – 13h00)</option>
                    <option>Prioritaire / Urgent 24h</option>
                  </select>
                </div>

                <div className="lg:col-span-2 flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-[#B9C8D8]">
                    {isAr ? 'الاسم الكامل' : 'Nom & Prénom'}
                  </label>
                  <input
                    type="text"
                    required
                    value={inlineName}
                    onChange={(e) => setInlineName(e.target.value)}
                    placeholder={isAr ? 'الاسم' : 'Ex: Karim B.'}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#07182D] border border-[#B9C8D8]/25 text-xs text-[#F4F8FC] placeholder:text-[#B9C8D8]/45 focus:outline-none focus:border-[#20C7E8]"
                  />
                </div>

                <div className="lg:col-span-2 flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-[#B9C8D8]">
                    {isAr ? 'رقم الهاتف' : 'Téléphone / GSM'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={inlinePhone}
                    onChange={(e) => setInlinePhone(e.target.value)}
                    placeholder="+212 6 ..."
                    className="w-full px-3 py-2.5 rounded-xl bg-[#07182D] border border-[#B9C8D8]/25 text-xs text-[#F4F8FC] placeholder:text-[#B9C8D8]/45 focus:outline-none focus:border-[#20C7E8]"
                  />
                </div>

                <div className="lg:col-span-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-[#20C7E8] text-[#07182D] hover:bg-[#6CE1FF] font-display-face text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isAr ? 'تأكيد الموعد' : 'Pré-réserver'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Cabinet Banner with Official Matching Facade */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-6 border-t border-[#B9C8D8]/15">
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#20C7E8]/25 aspect-[16/9]">
              <SmartImage
                src={CLINIC_IMAGES.clinicFacade}
                alt="Cabinet Chirurgical Dr Younes Jeddin Kénitra"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-display-face text-xs uppercase tracking-widest text-[#20C7E8] font-bold">
                {isAr ? 'عنوان العيادة بالقنيطرة' : 'Cabinet Médical & Plateau Technique — Kénitra'}
              </span>
              <h3 className="font-display-face text-xl font-bold text-[#F4F8FC]">
                {isAr ? CLINIC_INFO.addressAr : CLINIC_INFO.addressFr}
              </h3>
              <p className="text-sm text-[#B9C8D8] leading-relaxed">
                {isAr
                  ? 'مجهز بفحص التدفق البولي، التصوير بالموجات فوق الصوتية، ومرتبط بأحدث غرف العمليات المجهزة بالليزر (HoLEP & Holmium-YAG) مع استقبال ملفات CNOPS و CNSS.'
                  : 'Équipé en débitmétrie urinaire, échographie urologique haute résolution et relié aux blocs opératoires conventionnés laser Holmium / HoLEP. Dossiers CNOPS, CNSS / AMO et mutuelles privées préparés sur place.'}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('honoraires')}
                  className="px-4 py-2 rounded-lg bg-[#1266B3] hover:bg-[#20C7E8] hover:text-[#07182D] text-xs font-bold text-[#F4F8FC] transition-colors cursor-pointer"
                >
                  {isAr ? 'الأوقات والتغطية الصحية' : 'Horaires, Plan & Conventions AMO'}
                </button>
                <span className="px-4 py-2 rounded-lg bg-[#0b1c31] border border-[#B9C8D8]/15 text-xs text-[#20C7E8] font-semibold">
                  {CLINIC_INFO.phoneFaxLocal} · {CLINIC_INFO.phoneFixe2Local} · WhatsApp{' '}
                  {CLINIC_INFO.mobileLocal}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 5. GOOGLE BUSINESS & INTERACTIVE GOOGLE MAPS PLATFORM SECTION */}
      <section className="w-full px-4 md:px-8 pb-14 max-w-7xl mx-auto">
        <CabinetGoogleMap language={language} quotaExceeded={quotaExceeded} />
      </section>
    </div>
  );
};
