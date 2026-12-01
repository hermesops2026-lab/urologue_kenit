import React from 'react';
import { motion } from 'motion/react';
import { BookingPrefill, CLINIC_IMAGES, CLINIC_INFO, Language, ScreenId } from '../types';
import { SmartImage } from '../components/SmartImage';
import { CabinetGoogleMap } from '../components/CabinetGoogleMap';

interface HonorairesCabinetViewProps {
  language: Language;
  onNavigate: (screen: ScreenId) => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
  quotaExceeded?: boolean;
}

const MUTUELLES = [
  { name: 'CNOPS', detail: 'Secteur public · Prise en charge & feuille de soins' },
  { name: 'CNSS / AMO', detail: 'Secteur privé · Remboursement & entente préalable' },
  { name: 'Sanlam / Saham', detail: 'Assurance maladie complémentaire conventionnée' },
  { name: 'RMA Watanya', detail: 'Prise en charge directe des actes chirurgicaux' },
  { name: 'Wafa Assurance', detail: 'Dossiers hospitaliers & bilans ambulatoires' },
  { name: 'AtlantaSanad · MGPAP', detail: 'Mutuelles complémentaires et assurances internationales' },
];

export const HonorairesCabinetView: React.FC<HonorairesCabinetViewProps> = ({
  language,
  onNavigate,
  onOpenBooking,
  quotaExceeded = false,
}) => {
  const isAr = language === 'ar';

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
            <span className="text-primary font-semibold">
              {isAr ? 'العيادة، الأتعاب والتأمين الصحي' : 'Cabinet Kénitra, Honoraires & AMO'}
            </span>
          </div>
          <span className="text-on-surface-variant">CNOM N° 12480 · Loi 09-08 CNDP</span>
        </div>
      </section>

      {/* Header */}
      <section className="w-full px-4 md:px-8 py-10 md:py-14 bg-gradient-to-b from-surface-container-low via-surface to-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-display-face text-xs uppercase tracking-[0.2em] text-primary font-bold">
              {isAr ? 'الشفافية والتغطية الصحية' : 'Transparence Tarifaire & Conventions'}
            </span>
            <h1 className="font-display-face text-3xl md:text-5xl font-bold leading-tight text-on-surface">
              {isAr ? (
                <>
                  التعريفات، <span className="text-primary">التأمين الصحي</span> وموقع العيادة بالقنيطرة
                </>
              ) : (
                <>
                  Honoraires, <span className="text-primary">AMO / Mutuelles</span> &amp; Cabinet
                  Kénitra
                </>
              )}
            </h1>
            <p className="text-base text-on-surface-variant leading-relaxed max-w-2xl">
              {isAr
                ? 'تلتزم العيادة بالوضوح التام قبل أي فحص أو تدخل جراحي، مع إعداد ملفات التكفل القبلي لدى CNOPS و CNSS وشركات التأمين الخاصة.'
                : 'Conformément aux règles déontologiques du CNOM, le cabinet du Dr Younes Jeddin privilégie une transparence totale : devis détaillé remis avant toute chirurgie et montage administratif complet pour votre mutuelle.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    motif: 'Rendez-vous Cabinet & Devis Mutuelle',
                    source: 'Page Honoraires',
                  })
                }
                className="px-5 py-3 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary-fixed hover:text-on-primary-fixed font-display-face text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[19px]">calendar_clock</span>
                <span>{isAr ? 'حجز موعد بالعيادة' : 'Prendre Rendez-vous'}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('brand')}
                className="px-4 py-3 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface border border-outline-variant/35 font-display-face text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-primary">palette</span>
                <span>{isAr ? 'الهوية البصرية للعيادة' : 'Identité Visuelle & Signalétique'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-surface-container-high border border-outline-variant/30 shadow-2xl">
              <div className="aspect-[16/10] relative">
                <SmartImage
                  src={CLINIC_IMAGES.clinicFacade}
                  alt="Façade du cabinet médical Dr Younes Jeddin à Kénitra"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-surface/90 backdrop-blur-md border border-outline-variant/30 text-xs flex flex-col gap-1">
                  <span className="font-display-face font-bold text-primary">
                    {isAr ? CLINIC_INFO.addressAr : CLINIC_INFO.addressShortFr}
                  </span>
                  <span className="text-on-surface-variant">
                    {isAr
                      ? 'فوق مشواة حسان · وسط مدينة القنيطرة · الولوج لذوي الاحتياجات الخاصة'
                      : 'Au-dessus de Michouat Hassan · Kénitra · Accès PMR & Parking'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conventions AMO & Mutuelles — Bright Ice White Section */}
      <section className="w-full px-4 md:px-8 py-14 bg-[#F4F8FC] text-[#263547] border-y border-[#B9C8D8]/60">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-2 mb-6">
            <span className="font-display-face text-xs uppercase tracking-[0.2em] text-[#1266B3] font-bold">
              {isAr ? 'التغطية الصحية والتأمينات' : 'Organismes & Mutuelles Pris en Charge'}
            </span>
            <h2 className="font-display-face text-2xl font-bold text-[#07182D]">
              {isAr ? 'تسهيل ملفات التعويض والتكفل القبلي' : 'Accompagnement AMO / CNOPS / CNSS'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MUTUELLES.map((m, idx) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
                className="p-5 rounded-2xl bg-white border border-[#B9C8D8]/80 shadow-sm flex items-start gap-3.5"
              >
                <div className="h-10 w-10 rounded-xl bg-[#07182D] text-[#20C7E8] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">verified</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display-face text-base font-bold text-[#07182D]">
                    {m.name}
                  </h3>
                  <p className="text-xs text-[#263547] leading-relaxed">{m.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Workflow & Practical Location Grid */}
      <section className="w-full px-4 md:px-8 py-14 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 p-6 md:p-8 rounded-2xl bg-surface-container-low border border-outline-variant/25 flex flex-col gap-5">
          <h3 className="font-display-face text-xl font-bold text-on-surface">
            {isAr ? 'الخدمات والمعلومات العملية بالعيادة' : 'Informations Pratiques & Horaires'}
          </h3>
          <div className="flex flex-col gap-3 text-sm text-on-surface-variant">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-[20px]">location_on</span>
              <div>
                <div className="font-semibold text-on-surface">
                  {isAr ? CLINIC_INFO.addressAr : CLINIC_INFO.addressFr}
                </div>
                <div className="text-xs">
                  14000 Kénitra, Maroc · Parking sécurisé à 50 mètres · Accès PMR &amp; Ascenseur
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-[20px]">schedule</span>
              <div>
                <div className="font-semibold text-on-surface">
                  {isAr ? 'أوقات العمل' : 'Horaires d’ouverture'}
                </div>
                <div className="text-xs">
                  Lun – Ven : 09h00 – 18h30 · Sam : 09h00 – 13h00 · Urgences Clinique 24/7
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-[20px]">call</span>
              <div>
                <div className="font-semibold text-on-surface">Secrétariat &amp; Coordination</div>
                <div className="text-xs">
                  Tél/Fax : {CLINIC_INFO.phoneFaxLocal} · Tél : {CLINIC_INFO.phoneFixe2Local} ·
                  Mobile / WhatsApp : {CLINIC_INFO.mobileLocal}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 p-6 md:p-8 rounded-2xl bg-surface-container border border-outline-variant/25 flex flex-col gap-4">
          <h3 className="font-display-face text-xl font-bold text-on-surface">
            {isAr ? 'ميثاق الأخلاقيات وحماية المعطيات' : 'Déontologie Médicale & Devis Chirurgical'}
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-on-surface-variant">
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                receipt
              </span>
              <span>
                {isAr
                  ? 'يسلم للمريض بيان تقديري مكتوب ومفصل (أتعاب الجراحة، التخدير، المصحة) قبل برمجة أي عملية.'
                  : 'Un devis chirurgical clair et détaillé (acte opératoire, anesthésie, clinique, consommables laser) est remis systématiquement avant toute intervention.'}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                shield_lock
              </span>
              <span>
                {isAr
                  ? 'حماية صارمة للسر الطبي والمعطيات الشخصية وفق القانون 09-08 (CNDP) وتوصيات الهيئة الوطنية للأطباء.'
                  : 'Secret médical absolu et conformité stricte à la Loi 09-08 (CNDP) ainsi qu’aux règles du Conseil National de l’Ordre des Médecins (CNOM N° 12480).'}
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Section 3 — Équipements de Pointe du Cabinet */}
      <section className="w-full px-4 md:px-8 pb-14 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-[#07182D] border border-[#20C7E8]/20 p-6 md:p-8 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="flex flex-col gap-1.5">
              <span className="font-display-face text-xs uppercase tracking-[0.2em] text-[#20C7E8] font-bold">
                {isAr ? 'التجهيزات الطبية للعيادة' : 'Plateau Technique Ambulatoire'}
              </span>
              <h2 className="font-display-face text-2xl font-bold text-[#F4F8FC]">
                {isAr ? 'أحدث التجهيزات التشخيصية بالعيادة' : 'Équipements de Pointe du Cabinet'}
              </h2>
            </div>
            <span className="text-xs text-[#B9C8D8]">
              {isAr
                ? 'تشخيص فوري في نفس الزيارة الطبية'
                : 'Exploration complète réalisée sur place lors de la consultation'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: 'ultrasound',
                title: isAr ? 'جهاز الفحص بالصدى عالي الدقة' : 'Échographe Haute Résolution',
                meta: 'Doppler · Sondes Rénales & Prostatiques',
                desc: isAr
                  ? 'فحص فوري للكلى، المثانة، حجم البروستات، وحساب كمية البول المتبقي بعد التبول.'
                  : 'Bilan immédiat des cavités rénales, du volume prostatique, de la paroi vésicale et du résidu post-mictionnel.',
              },
              {
                icon: 'water_drop',
                title: isAr ? 'مقياس تدفق البول المعقم' : 'Débitmètre Mictionnel Stérile',
                meta: 'Qmax ml/s · Courbe Numérique',
                desc: isAr
                  ? 'قياس موضوعي لسرعة وقوة تدفق البول لتشخيص تضخم البروستات أو ضيق الإحليل بدقة.'
                  : 'Analyse objective et non invasive du débit urinaire (Qmax) et de la courbe mictionnelle en temps réel.',
              },
              {
                icon: 'biotech',
                title: isAr ? 'معدات فحص أمراض الذكورة' : 'Instrumentation d’Examen Andrologique',
                meta: 'Fibroscopie · Li-ESWT & Bilan Vasculaire',
                desc: isAr
                  ? 'تجهيزات متكاملة للفحص الوعائي، استكشاف الإحليل بالمنظار المرن والعلاج بالموجات.'
                  : 'Évaluation andrologique confidentielle, exploration endoscopique souple et protocole ondes de choc focalisées.',
              },
            ].map((eq) => (
              <div
                key={eq.title}
                className="p-5 rounded-2xl bg-[#0b1c31]/90 border border-[#B9C8D8]/15 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="material-symbols-outlined text-[24px] text-[#20C7E8]">
                    {eq.icon}
                  </span>
                  <span className="text-[11px] font-mono text-[#B9C8D8]">{eq.meta}</span>
                </div>
                <h3 className="font-display-face text-base font-bold text-[#F4F8FC]">
                  {eq.title}
                </h3>
                <p className="text-xs text-[#B9C8D8] leading-relaxed">{eq.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Carte Interactive Google Business & Carte Professionnelle */}
      <section className="w-full px-4 md:px-8 pb-14 max-w-7xl mx-auto flex flex-col gap-6">
        <CabinetGoogleMap language={language} quotaExceeded={quotaExceeded} />

        <div className="p-6 rounded-2xl bg-surface-container border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-outline-variant/30 bg-white">
            <SmartImage
              src={CLINIC_IMAGES.clinicCard}
              alt="Carte professionnelle officielle du Dr Younes Jeddin — Urologue à Kénitra"
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-display-face text-xs uppercase tracking-[0.2em] text-primary font-bold">
              {isAr ? 'البطاقة المهنية الرسمية للطبيب' : 'Coordonnées Certifiées du Cabinet'}
            </span>
            <h3 className="font-display-face text-xl font-bold text-on-surface">
              {isAr
                ? 'الدكتور يونس جدين — جراح سابق بالمستشفى الجامعي الحسن الثاني بفاس'
                : 'Dr Younes Jeddin · Ancien Chirurgien au CHU Hassan II de Fès'}
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {isAr
                ? 'اختصاصي في أمراض وجراحة الكلي والمسالك البولية التناسلية للكبار والصغار — الفحص الداخلي والجراحة عبر المنظار، جراحة الحصر البولي، تفتيت حصى الكليتين بدون جراحة، عقم وضعف الجنس عند الرجال والختانة.'
                : 'Spécialiste en maladies et chirurgie des reins et des voies urinaires et génitales (Adultes et Enfants) : exploration endoscopique, chirurgie de la rétention urinaire, traitement sans chirurgie des calculs rénaux, infertilité masculine, dysfonction sexuelle et circoncision.'}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1 text-xs">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#25D366] text-[#07182D] font-bold flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[17px]">chat</span>
                <span>WhatsApp : {CLINIC_INFO.mobileLocal}</span>
              </a>
              <a
                href={`tel:+${CLINIC_INFO.phoneFaxDisplay.replace(/[^0-9]/g, '')}`}
                className="px-4 py-2 rounded-xl bg-surface-container-high text-on-surface border border-outline-variant/30 font-semibold"
              >
                Tél / Fax : {CLINIC_INFO.phoneFaxLocal}
              </a>
              <a
                href={`tel:+${CLINIC_INFO.phoneFixe2Display.replace(/[^0-9]/g, '')}`}
                className="px-4 py-2 rounded-xl bg-surface-container-high text-on-surface border border-outline-variant/30 font-semibold"
              >
                Tél : {CLINIC_INFO.phoneFixe2Local}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
