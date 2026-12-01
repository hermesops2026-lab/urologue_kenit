import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookingPrefill, CLINIC_IMAGES, Language, ScreenId } from '../types';
import { SmartImage } from '../components/SmartImage';

interface CalculsLaserViewProps {
  language: Language;
  onNavigate: (screen: ScreenId) => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
  onOpenEmergency: () => void;
}

type StoneSize = 'lt6' | '7to20' | 'gt20';
type StoneLocation = 'rein' | 'uretere' | 'vessie';
type StoneDensity = 'lt1000' | 'gte1000';

export const CalculsLaserView: React.FC<CalculsLaserViewProps> = ({
  language,
  onNavigate,
  onOpenBooking,
  onOpenEmergency,
}) => {
  const isAr = language === 'ar';
  const [size, setSize] = useState<StoneSize>('7to20');
  const [location, setLocation] = useState<StoneLocation>('uretere');
  const [density, setDensity] = useState<StoneDensity>('gte1000');

  const recommendation = useMemo(() => {
    if (size === 'lt6' && location === 'uretere') {
      return {
        protocol: isAr
          ? 'العلاج الدوائي الطارد والمراقبة (TME)'
          : 'Traitement Médical Expulsif (TME) & Surveillance',
        technique: isAr ? 'احتمال الخروج التلقائي مرتفع (> 70%)' : 'Expulsion spontanée fréquente (70–80%)',
        details: isAr
          ? 'في غياب الحمى أو الألم المستمر أو توسع الكلية الحاد، يتم وصف مسكنات وموسعات الحالب مع المراقبة بالصورة الصوتية. إذا استمر الحصى > 4 أسابيع يُبرمج التفتيت بالليزر.'
          : 'En l’absence de fièvre, d’insuffisance rénale ou de douleur réfractaire, une thérapie médicale expulsive est privilégiée avec contrôle échographique. En cas d’échec à 4 semaines, une urétéroscopie laser est indiquée.',
        stay: isAr ? 'متابعة بالعيادة' : 'Suivi ambulatoire',
        badgeClass: 'bg-secondary/20 text-secondary border-secondary/35',
      };
    }

    if (size === 'gt20' && location === 'rein') {
      return {
        protocol: isAr
          ? 'استئصال الحصى عبر الجلد (Mini-NLPC) أو بالمنظار المرن على مرحلتين'
          : 'Mini-NLPC Percutanée ou Urétéroscopie Laser en 2 temps',
        technique: isAr ? 'للحصى الكبيرة أو المرجانية > 20 مم' : 'Recommandation EAU pour lithiase > 20 mm',
        details: isAr
          ? 'بالنسبة للحصى الكلوية الكبيرة (> 20 مم)، يتيح ثقب دقيق جداً عبر الظهر أو التفتيت المتسلسل بالليزر هولميوم إزالة الكتلة الحجرية بالكامل مع الحفاظ على النسيج الكلوي.'
          : 'Pour les calculs rénaux volumineux (> 20 mm), la Mini-Néphrolithotomie Percutanée ou une urétéroscopie souple laser séquentielle permet une clairance complète tout en préservant le parenchyme rénal.',
        stay: isAr ? 'إقامة 24 إلى 48 ساعة' : 'Hospitalisation 24–48h',
        badgeClass: 'bg-primary-container/25 text-primary border-primary/40',
      };
    }

    if (size === '7to20' && location === 'rein' && density === 'lt1000') {
      return {
        protocol: isAr
          ? 'المنظار المرن بالليزر Holmium أو التفتيت بالموجات (LEC)'
          : 'Urétéroscopie Souple Laser Holmium (URSS) ou LEC',
        technique: isAr ? 'خياران فعالان حسب موقع الكأس الكلوي' : 'Choix guidé par l’anatomie calicielle',
        details: isAr
          ? 'إذا كانت كثافة الحصى أقل من 1000 وحدة هاونسفيلد، يمكن الاختيار بين التفتيت الخارجي بالموجات أو التفتيت المباشر بالمنظار المرن بالليزر (نسبة نجاح فورية > 92%).'
          : 'Avec une densité < 1000 HU, l’urétéroscopie souple laser offre un taux de guérison en un temps > 92%, tandis que la lithotritie extracorporelle (LEC) reste une alternative selon la localisation.',
        stay: isAr ? 'جراحة اليوم الواحد (24 ساعة)' : 'Chirurgie ambulatoire 24h',
        badgeClass: 'bg-primary-container/25 text-primary border-primary/40',
      };
    }

    return {
      protocol: isAr
        ? 'منظار الحالب والكلية المرن بالليزر هولميوم (URSS + Dusting)'
        : 'Urétéroscopie Souple Laser Holmium (Pulvérisation Dusting)',
      technique: isAr ? 'بدون أي شق جلدي — دقة فائقة' : '100% par voies naturelles · Sans cicatrice',
      details: isAr
        ? 'ألياف الليزر Holmium-YAG تمر عبر المجاري الطبيعية لتبخير الحصى إلى غبار دقيق (Dusting) يخرج تلقائياً في البول، حتى في حالات الكثافة العالية (>= 1000 HU).'
        : 'Une micro-caméra souple numérique guide la fibre Laser Holmium par les voies naturelles pour pulvériser le calcul en fine poussière (Dusting), y compris pour les calculs durs (≥ 1000 HU).',
      stay: isAr ? 'الخروج في نفس اليوم أو 24 ساعة' : 'Ambulatoire / Sortie 24h',
      badgeClass: 'bg-primary-container/25 text-primary border-primary/40',
    };
  }, [size, location, density, isAr]);

  const sizeLabel = size === 'lt6' ? '< 6 mm' : size === '7to20' ? '7 – 20 mm' : '> 20 mm';
  const locLabel =
    location === 'rein' ? 'Rein / Calice' : location === 'uretere' ? 'Uretère' : 'Vessie';
  const densityLabel = density === 'lt1000' ? '< 1000 HU' : '≥ 1000 HU';

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumb */}
      <section className="w-full px-4 md:px-8 py-2.5 bg-surface-container-lowest border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-on-surface-variant">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">home</span>
              <span>{isAr ? 'الرئيسية' : 'Accueil'}</span>
            </button>
            <span aria-hidden="true">/</span>
            <span>{isAr ? 'التخصصات' : 'Spécialités'}</span>
            <span aria-hidden="true">/</span>
            <span className="text-primary font-semibold">
              {isAr ? 'حصى الكلى والليزر هولميوم' : 'Lithiase Rénale & Laser Holmium'}
            </span>
          </div>
          <span className="text-on-surface-variant">
            {isAr ? 'تقييم فوري للمغص الكلوي' : 'Prise en charge urgence & programmée · Kénitra'}
          </span>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative w-full px-4 md:px-8 py-10 md:py-14 bg-gradient-to-b from-surface-container-low via-surface to-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-primary-container/20 border border-primary/35 w-fit">
              <span className="material-symbols-outlined text-[16px] text-primary">flare</span>
              <span className="font-display-face text-xs font-bold uppercase tracking-wider text-primary">
                {isAr ? 'جراحة المسالك بالليزر هولميوم' : 'Endo-Urologie Laser Holmium-YAG'}
              </span>
            </div>

            <h1 className="font-display-face text-3xl md:text-5xl font-bold leading-tight text-on-surface">
              {isAr ? (
                <>
                  تفتيت حصى الكلى والحالب{' '}
                  <span className="text-primary">بالليزر بدون جراحة</span>
                </>
              ) : (
                <>
                  Calculs Rénaux &amp; Urétéroscopie{' '}
                  <span className="text-primary">Laser Holmium</span>
                </>
              )}
            </h1>

            <p className="text-base text-on-surface-variant leading-relaxed max-w-2xl">
              {isAr
                ? 'علاج شامل لحصى الكلى، الحالب والمثانة عبر المناظير المرنة الرقمية وألياف الليزر عالية التردد، مع استقبال مستعجل لحالات المغص الكلوي على مدار 24 ساعة.'
                : 'Traitement mini-invasif des calculs rénaux et urétéraux par voies naturelles. La pulvérisation laser Holmium (Dusting) élimine les lithiases sans cicatrice avec retour à domicile en 24 heures.'}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('tele-orientation')}
                className="px-5 py-3 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary-fixed hover:text-on-primary-fixed font-display-face text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[19px]">radiology</span>
                <span>{isAr ? 'إرسال صور السكانير' : 'Déposer mon Uroscanner'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenEmergency}
                className="px-4 py-3 rounded-xl bg-error-container text-on-error-container hover:bg-error hover:text-on-error font-display-face text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">e911_emergency</span>
                <span>{isAr ? 'ألم كلوي حاد الآن؟' : 'Crise de Colique Néphrétique ?'}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('atlas')}
                className="px-4 py-3 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface border border-outline-variant/35 font-display-face text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-primary">
                  view_in_ar
                </span>
                <span>{isAr ? 'رؤية الحصى 3D' : 'Voir le Calcul en 3D'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-surface-container-high border border-outline-variant/30 shadow-2xl">
              <div className="aspect-[16/11] relative">
                <SmartImage
                  src={CLINIC_IMAGES.holepSurgeonOR}
                  alt="Bloc opératoire endo-urologie laser Holmium"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-surface/90 backdrop-blur-md border border-outline-variant/30 flex items-center justify-between text-xs">
                  <span className="font-display-face font-bold text-primary">
                    {isAr ? 'نسبة النجاح > 94%' : 'Taux sans fragment résiduel > 94%'}
                  </span>
                  <span className="text-on-surface-variant">
                    {isAr ? 'خروج خلال 24 ساعة' : 'Ambulatoire 24h'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Stone Triage Grid */}
      <section className="w-full px-4 md:px-8 py-12 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-surface-container border border-outline-variant/30 p-6 md:p-8 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-display-face text-xs uppercase tracking-[0.2em] text-primary font-bold">
              {isAr ? 'توجيه سريري حسب تقرير السكانير' : 'Grille de Triage Clinique — Lithiase Urinaire'}
            </span>
            <h2 className="font-display-face text-2xl md:text-3xl font-bold text-on-surface">
              {isAr
                ? 'حدد خصائص الحصى لمعرفة البروتوكول الأنسب'
                : 'Simulez l’indication opératoire selon votre Uroscanner'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Controls */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              {/* Size */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-display-face uppercase tracking-wider text-on-surface-variant font-bold">
                  {isAr ? '1. حجم الحصى (بالمليمتر)' : '1. Taille du calcul mesurée'}
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'lt6', label: '< 6 mm', sub: isAr ? 'صغير' : 'Petit' },
                      { id: '7to20', label: '7 – 20 mm', sub: isAr ? 'متوسط' : 'Intermédiaire' },
                      { id: 'gt20', label: '> 20 mm', sub: isAr ? 'كبير' : 'Volumineux' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSize(opt.id)}
                      className={`p-3.5 rounded-xl border text-start transition-all cursor-pointer ${
                        size === opt.id
                          ? 'bg-primary-container text-on-primary-container border-primary font-bold'
                          : 'bg-surface-container-high text-on-surface border-outline-variant/25 hover:border-primary/40'
                      }`}
                    >
                      <div className="font-display-face text-base font-bold">{opt.label}</div>
                      <div className="text-[11px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-display-face uppercase tracking-wider text-on-surface-variant font-bold">
                  {isAr ? '2. موقع الحصى' : '2. Localisation anatomique'}
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'uretere', label: isAr ? 'الحالب' : 'Uretère' },
                      { id: 'rein', label: isAr ? 'الكلية' : 'Rein / Calice' },
                      { id: 'vessie', label: isAr ? 'المثانة' : 'Vessie' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLocation(opt.id)}
                      className={`p-3 rounded-xl border text-center text-sm font-display-face transition-all cursor-pointer ${
                        location === opt.id
                          ? 'bg-primary-container text-on-primary-container border-primary font-bold'
                          : 'bg-surface-container-high text-on-surface border-outline-variant/25 hover:border-primary/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Density */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-display-face uppercase tracking-wider text-on-surface-variant font-bold">
                  {isAr ? '3. كثافة الحصى (وحدة هاونسفيلد HU)' : '3. Densité au scanner (Uroscanner)'}
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { id: 'lt1000', label: '< 1000 HU', sub: isAr ? 'متوسط الصلابة' : 'Dureté modérée' },
                      { id: 'gte1000', label: '≥ 1000 HU', sub: isAr ? 'صلب جداً (أوكسالات)' : 'Calcul dense / dur' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDensity(opt.id)}
                      className={`p-3 rounded-xl border text-start transition-all cursor-pointer ${
                        density === opt.id
                          ? 'bg-primary-container text-on-primary-container border-primary font-bold'
                          : 'bg-surface-container-high text-on-surface border-outline-variant/25 hover:border-primary/40'
                      }`}
                    >
                      <div className="font-display-face text-sm font-bold">{opt.label}</div>
                      <div className="text-[11px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommendation Output */}
            <AnimatePresence mode="wait">
              <motion.div
                key={recommendation.protocol}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="lg:col-span-6 p-6 rounded-2xl bg-surface-container-high border border-primary/30 animate-hud-glow flex flex-col gap-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`px-3 py-1 rounded-md text-xs font-display-face font-bold border ${recommendation.badgeClass}`}
                  >
                    {recommendation.technique}
                  </span>
                  <span className="text-xs font-semibold text-on-surface-variant">
                    {recommendation.stay}
                  </span>
                </div>

                <h3 className="font-display-face text-xl md:text-2xl font-bold text-primary">
                  {recommendation.protocol}
                </h3>

                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {recommendation.details}
                </p>

                <div className="p-3.5 rounded-xl bg-surface-container text-xs text-on-surface-variant border border-outline-variant/20">
                  <strong className="text-error">
                    {isAr ? 'تنبيه طوارئ :' : 'Signes d’alerte infectieuse : '}
                  </strong>
                  {isAr
                    ? 'أي ألم كلوي مصحوب بحمى (> 38.5 درجة) أو انحباس البول يستدعي استشارة عاجلة لتفريغ الكلية.'
                    : 'Toute douleur rénale associée à une fièvre (> 38,5°C) ou à une anurie impose une prise en charge urologique en urgence.'}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        motif: 'Calculs Rénaux / Colique Néphrétique',
                        note: `Profil simulateur : ${sizeLabel} · ${locLabel} · ${densityLabel} -> ${recommendation.protocol}`,
                        source: 'Grille Triage Calculs',
                      })
                    }
                    className="px-4 py-2.5 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary-fixed hover:text-on-primary-fixed font-display-face text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px]">calendar_clock</span>
                    <span>{isAr ? 'برمجة استشارة / فحص السكانير' : 'Valider avec le Dr Jeddin'}</span>
                  </button>

                  <a
                    href={`https://wa.me/212668186731?text=${encodeURIComponent(
                      `Bonjour Dr Jeddin, j'ai un calcul rénal (${sizeLabel}, ${locLabel}, ${densityLabel}) et je souhaite un avis pour un traitement laser.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-surface-container text-primary border border-primary/35 hover:bg-surface-container-highest font-display-face text-xs font-bold flex items-center gap-2 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[17px]">chat</span>
                    <span>{isAr ? 'إرسال عبر واتساب' : 'Avis WhatsApp Calculs'}</span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3 Techniques Grid — Bright Ice White Clinical Contrast */}
      <section className="w-full px-4 md:px-8 py-14 bg-[#F4F8FC] text-[#263547] border-t border-[#B9C8D8]/60">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: 'flare',
              title: isAr ? 'منظار الحالب المرن بالليزر' : 'Urétéroscopie Souple Laser (URSS)',
              tag: 'Gold Standard < 20 mm',
              desc: isAr
                ? 'دخول عبر المجرى الطبيعي بكاميرا دقيقة وألياف ليزر لتفتيت الحصى إلى غبار ناعم دون جروح.'
                : 'Accès rétrograde sans incision via un vidéo-urétéroscope souple. Pulvérisation directe par fibre Laser Holmium.',
            },
            {
              icon: 'waves',
              title: isAr ? 'التفتيت بالموجات التصادمية (LEC)' : 'Lithotritie Extracorporelle (LEC)',
              tag: 'Non-invasif < 1000 HU',
              desc: isAr
                ? 'موجات صوتية مركزة من خارج الجسم لتفتيت الحصى القابلة للتفتيت داخل الكلية دون تخدير عام.'
                : 'Ondes de choc focalisées externes fragmentant les calculs rénaux de faible à moyenne densité.',
            },
            {
              icon: 'precision_manufacturing',
              title: isAr ? 'استئصال الحصى عبر الجلد (Mini-NLPC)' : 'Néphrolithotomie Mini-NLPC',
              tag: 'Calculs > 20 mm',
              desc: isAr
                ? 'تقنية دقيقة بمدخل قطره بضعة مليمترات لإزالة الحصى الكلوية الكبيرة في تدخل واحد.'
                : 'Mini-accès percutané millimétrique dédié aux calculs coralliformes ou volumineux supérieurs à 20 mm.',
            },
          ].map((tech, idx) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.32 }}
              className="p-6 rounded-2xl bg-white border border-[#B9C8D8]/80 shadow-sm flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-[26px] text-[#1266B3]">
                  {tech.icon}
                </span>
                <span className="text-[11px] font-display-face font-bold text-[#1266B3] bg-[#1266B3]/10 px-2.5 py-1 rounded-md">
                  {tech.tag}
                </span>
              </div>
              <h3 className="font-display-face text-lg font-bold text-[#07182D]">{tech.title}</h3>
              <p className="text-sm text-[#263547] leading-relaxed">{tech.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Protocole Chirurgical Sans Incision (4 étapes) + Alerte Colique Néphrétique 24/7 */}
      <section className="w-full px-4 md:px-8 py-14 max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col gap-2">
          <span className="font-display-face text-xs uppercase tracking-[0.2em] text-primary font-bold">
            {isAr ? 'المسار العلاجي الدقيق' : 'Protocole Chirurgical Sans Incision'}
          </span>
          <h2 className="font-display-face text-2xl md:text-3xl font-bold text-on-surface">
            {isAr
              ? 'أربع خطوات لتفتيت الحصى والعودة السريعة للحياة الطبيعية'
              : 'De l’uroscanner à la sortie ambulatoire en 4 étapes maîtrisées'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: '01',
              title: isAr ? 'التشخيص بالسكانير' : 'Uroscanner & Densité HU',
              desc: isAr
                ? 'قياس دقيق لحجم الحصوة وموقعها وكثافتها لتحديد طاقة الليزر المثالية.'
                : 'Cartographie millimétrique de la taille, du calice et de la dureté (Unités Hounsfield).',
            },
            {
              step: '02',
              title: isAr ? 'المنظار المرن الرقمي' : 'Endoscopie Souple HD',
              desc: isAr
                ? 'دخول بالكاميرا الدقيقة عبر القنوات الطبيعية دون أي جرح أو خياطة.'
                : 'Navigation atraumatique par les voies naturelles jusqu’au calcul rénal ou urétéral.',
            },
            {
              step: '03',
              title: isAr ? 'التفتيت بالليزر 120 واط' : 'Pulvérisation Laser Holmium',
              desc: isAr
                ? 'تحويل الحصى إلى غبار ناعم (Dusting) يخرج مع البول تلقائياً.'
                : 'Fragmentation et pulvérisation en fine poussière (Dusting 120W) sous contrôle visuel.',
            },
            {
              step: '04',
              title: isAr ? 'الخروج في نفس اليوم' : 'Sortie Ambulatoire < 24h',
              desc: isAr
                ? 'استشفاء قصير مع تعافٍ سريع وعودة للحياة اليومية خلال 48 ساعة.'
                : 'Récupération rapide, suivi échographique ciblé et reprise d’activité sous 48 heures.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-5 rounded-2xl bg-surface-container border border-outline-variant/25 flex flex-col gap-2.5"
            >
              <span className="font-mono text-xs font-bold text-primary tabular-nums">
                {item.step}.
              </span>
              <h3 className="font-display-face text-base font-bold text-on-surface">
                {item.title}
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Dedicated 24/7 Hyperalgic Renal Colic Banner */}
        <div className="p-6 md:p-8 rounded-3xl bg-error-container/25 border border-error/40 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="h-12 w-12 rounded-2xl bg-error text-on-error flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[26px]">e911_emergency</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-display-face text-xs uppercase tracking-widest text-error font-bold">
                {isAr ? 'أولوية قصوى على مدار الساعة' : 'Alerte Colique Néphrétique Hyperalgique 24/7'}
              </span>
              <h3 className="font-display-face text-xl font-bold text-on-surface">
                {isAr
                  ? 'ألم كلوي لا يطاق، حمى أو توقف البول؟'
                  : 'Douleur rénale aiguë, fièvre (> 38,5°C) ou blocage mictionnel ?'}
              </h3>
              <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                {isAr
                  ? 'توجيه فوري لتسكين الألم وإجراء فحص عاجل أو تصريف الكلية لحماية وظائفها.'
                  : 'Orientation clinique prioritaire (< 15 min) pour antalgie adaptée, bilan d’imagerie en urgence et désobstruction rénale au bloc opératoire de Kénitra.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenEmergency}
              className="px-5 py-3 rounded-xl bg-error text-on-error hover:opacity-90 font-display-face text-xs font-bold flex items-center gap-2 transition-opacity cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">emergency</span>
              <span>{isAr ? 'تفعيل بروتوكول الطوارئ' : 'Protocole Urgence 24/7'}</span>
            </button>
            <a
              href={`https://wa.me/212668186731?text=${encodeURIComponent(
                'URGENCE COLIQUE NÉPHRÉTIQUE : Douleur rénale aiguë à Kénitra — demande de triage prioritaire Dr Jeddin.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-3 rounded-xl bg-surface-container-high border border-error/35 text-on-surface hover:bg-surface-container-highest font-display-face text-xs font-bold flex items-center gap-2 transition-colors"
            >
              <span className="material-symbols-outlined text-[17px] text-error">chat</span>
              <span>{isAr ? 'واتساب الطوارئ' : 'WhatsApp Urgence'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
