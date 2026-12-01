import React, { Suspense, useMemo, useState } from 'react';
import { BookingPrefill, Language, ScreenId } from '../types';
import { AtlasCanvas, AtlasViewMode, OrganId } from '../components/AtlasCanvas';

interface Atlas3DViewProps {
  language: Language;
  onNavigate: (screen: ScreenId) => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

interface OrganInfo {
  id: OrganId;
  titleFr: string;
  titleAr: string;
  subtitleFr: string;
  subtitleAr: string;
  descriptionFr: string;
  descriptionAr: string;
  procedureFr: string;
  procedureAr: string;
  metric: string;
  targetScreen: ScreenId;
  ctaLabelFr: string;
  ctaLabelAr: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

const ORGANS: Record<OrganId, OrganInfo> = {
  reins: {
    id: 'reins',
    titleFr: 'Parenchyme Rénal (Reins Droit & Gauche)',
    titleAr: 'نسيج الكلى والتجاويف الكلوية',
    subtitleFr: 'Filtration glomérulaire & cavités pyélocalicielles',
    subtitleAr: 'الترشيح الكلوي والكؤوس الكلوية',
    descriptionFr:
      'Les reins filtrent le sang et produisent l’urine évacuée via les calices et le bassinet. Les calculs caliciels peuvent être fragmentés par urétéroscopie souple laser.',
    descriptionAr:
      'تقوم الكليتان بتصفية الدم وإفراز البول عبر الكؤوس والحويضة. يمكن تفتيت الحصى الكلوية بالمنظار المرن بالليزر دون جراحة مفتوحة.',
    procedureFr: 'Urétéroscopie Souple Laser / NLPC',
    procedureAr: 'المنظار المرن بالليزر / NLPC',
    metric: '11.5 cm · Filtration',
    targetScreen: 'calculs',
    ctaLabelFr: 'Fiche Calculs Rénaux',
    ctaLabelAr: 'صفحة حصى الكلى',
    cameraPos: [0, 2.2, 6.2],
    cameraTarget: [0, 1.5, 0],
  },
  ureteres: {
    id: 'ureteres',
    titleFr: 'Uretères Bilatéraux',
    titleAr: 'الحالبان الأيمن والأيسر',
    subtitleFr: 'Conduits musculo-muqueux (25–30 cm)',
    subtitleAr: 'قنوات نقل البول من الكلى إلى المثانة',
    descriptionFr:
      'Canaux acheminant l’urine des bassinets rénaux vers la vessie par péristaltisme. Un calcul enclavé dans l’uretère déclenche une colique néphrétique aiguë.',
    descriptionAr:
      'قناتان تنقلان البول نحو المثانة. انسداد الحالب بحصوة يسبب نوبة المغص الكلوي الحاد.',
    procedureFr: 'Urétéroscopie Laser Holmium · Sonde JJ',
    procedureAr: 'منظار الحالب بالليزر Holmium',
    metric: '28 cm · Péristaltisme',
    targetScreen: 'calculs',
    ctaLabelFr: 'Évaluer un Calcul',
    ctaLabelAr: 'تقييم حالة الحصى',
    cameraPos: [2.8, 0.7, 5.4],
    cameraTarget: [0, 0.4, 0],
  },
  calcul: {
    id: 'calcul',
    titleFr: 'Lithiase Urinaire (Calcul Urétéral & Caliciel)',
    titleAr: 'حصوة الحالب والكأس الكلوي',
    subtitleFr: 'Cristallisation d’oxalate de calcium ou d’acide urique',
    subtitleAr: 'تبلور أملاح الكالسيوم أو حمض اليوريك',
    descriptionFr:
      'Visualisé au tiers moyen de l’uretère et en suspension calicielle. Selon la taille et la densité (HU) à l’uroscanner, le laser Holmium pulvérise le calcul en fine poussière.',
    descriptionAr:
      'تظهر هنا في الحالب وفي الكأس الكلوي. حسب الحجم والكثافة (HU) في السكانير، يقوم ليزر هولميوم بتبخيرها إلى غبار ناعم.',
    procedureFr: 'Pulvérisation Laser (Dusting) sans incision',
    procedureAr: 'التفتيت بالليزر بدون شق جراحي',
    metric: '11 mm · 1150 HU',
    targetScreen: 'tele-orientation',
    ctaLabelFr: 'Déposer mon Uroscanner',
    ctaLabelAr: 'إرسال صور السكانير',
    cameraPos: [2.6, 0.7, 3.3],
    cameraTarget: [0.85, 0.45, 0.15],
  },
  vessie: {
    id: 'vessie',
    titleFr: 'Vessie & Trigone Vésical',
    titleAr: 'المثانة البولية والمثلث المثاني',
    subtitleFr: 'Réservoir musculaire (capacité 350–500 ml)',
    subtitleAr: 'خزان عضلي بسعة 350 إلى 500 مل',
    descriptionFr:
      'En cas d’obstruction prostatique chronique, la paroi vésicale (détrusor) s’épaissit pour lutter contre l’obstacle, causant pollakiurie nocturne et résidu post-mictionnel.',
    descriptionAr:
      'في حالة تضخم البروستات المزمن، تتضخم عضلة المثانة لمقاومة الانسداد مما يسبب التبول الليلي المتكرر.',
    procedureFr: 'Bilan Échographique & Débitmétrie',
    procedureAr: 'الفحص بالصدى وقياس تدفق البول',
    metric: '350–500 ml',
    targetScreen: 'holep',
    ctaLabelFr: 'Tester mon Score IPSS',
    ctaLabelAr: 'اختبار مؤشر IPSS',
    cameraPos: [-2.4, -0.8, 4.6],
    cameraTarget: [0, -1.15, 0],
  },
  prostate: {
    id: 'prostate',
    titleFr: 'Glande Prostatique & Loge Adénomateuse',
    titleAr: 'غدة البروستات والورم الحميد',
    subtitleFr: 'Zone de transition péri-urétrale (HBP)',
    subtitleAr: 'المنطقة الانتقالية المحيطة بالإحليل',
    descriptionFr:
      'L’hypertrophie bénigne comprime l’urètre prostatique. L’énucléation HoLEP sépare anatomiquement l’adénome de la capsule prostatique en préservant le sphincter externe.',
    descriptionAr:
      'يضغط التضخم الحميد على مجرى البول. تقنية HoLEP تستأصل الورم بدقة مع الحفاظ الكامل على الصمام والانتصاب.',
    procedureFr: 'Énucléation Laser HoLEP (0 mm d’incision)',
    procedureAr: 'استئصال بالليزر HoLEP بدون جراحة',
    metric: 'Loge HBP · Sphincter préservé',
    targetScreen: 'holep',
    ctaLabelFr: 'Fiche Clinique HoLEP',
    ctaLabelAr: 'ملف تقنية HoLEP',
    cameraPos: [2.2, -1.6, 3.6],
    cameraTarget: [0, -2.05, 0],
  },
  laser: {
    id: 'laser',
    titleFr: 'Fibre Laser Holmium-YAG Pulsée 120W',
    titleAr: 'ألياف الليزر هولميوم النبضي 120 واط',
    subtitleFr: 'Navigation endoscopique par voies naturelles',
    subtitleAr: 'عبور عبر المسالك الطبيعية تحت التوجيه المرئي',
    descriptionFr:
      'Fibre optique souple de 200 à 550 µm acheminée par voie transurétrale sous contrôle vidéo HD pour traiter simultanément calculs urinaires et adénome prostatique.',
    descriptionAr:
      'ألياف بصرية مرنة توجه عبر القنوات الطبيعية بدقة عالية لتفتيت الحصى أو إزالة تضخم البروستات.',
    procedureFr: 'Endo-Urologie Haute Précision',
    procedureAr: 'جراحة المناظير الدقيقة',
    metric: '2100 nm · 120 W',
    targetScreen: 'holep',
    ctaLabelFr: 'Consulter le Dr Jeddin',
    ctaLabelAr: 'استشارة د. جدين',
    cameraPos: [2.4, -0.9, 4.4],
    cameraTarget: [0.2, -1.0, 0.1],
  },
};

export const Atlas3DView: React.FC<Atlas3DViewProps> = ({
  language,
  onNavigate,
  onOpenBooking,
}) => {
  const isAr = language === 'ar';
  const [selectedOrgan, setSelectedOrgan] = useState<OrganId>('prostate');
  const [explodedAmount, setExplodedAmount] = useState(0);
  const [laserActive, setLaserActive] = useState(true);
  const [showHotspots, setShowHotspots] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [viewMode, setViewMode] = useState<AtlasViewMode>('standard');
  const [mobileListMode, setMobileListMode] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [cameraGoal, setCameraGoal] = useState<{
    pos: [number, number, number];
    target: [number, number, number];
    nonce: number;
  }>({
    pos: [0, 0.4, 7.6],
    target: [0, 0, 0],
    nonce: 0,
  });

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

  const handleSelectOrgan = (id: OrganId) => {
    setSelectedOrgan(id);
    const info = ORGANS[id];
    setCameraGoal((prev) => ({
      pos: info.cameraPos,
      target: info.cameraTarget,
      nonce: prev.nonce + 1,
    }));
  };

  const handleViewModeChange = (mode: AtlasViewMode) => {
    setViewMode(mode);
    if (mode === 'laser') {
      setLaserActive(true);
      handleSelectOrgan('calcul');
    } else if (mode === 'holep') {
      handleSelectOrgan('prostate');
    } else if (mode === 'standard') {
      setCameraGoal((prev) => ({
        pos: [0, 0.4, 7.6],
        target: [0, 0, 0],
        nonce: prev.nonce + 1,
      }));
    }
  };

  const activeInfo = ORGANS[selectedOrgan];

  const telemetry = useMemo(() => {
    const beamOn = laserActive || viewMode === 'laser';
    if (viewMode === 'holep' || selectedOrgan === 'prostate') {
      return {
        energy: beamOn ? '2.0 J' : '0.0 J',
        freq: beamOn ? '50 Hz' : '0 Hz',
        target: '65 g · Loge HBP',
      };
    }
    return {
      energy: beamOn ? '1.2 J' : '0.0 J',
      freq: beamOn ? '40 Hz' : '0 Hz',
      target: activeInfo.metric,
    };
  }, [laserActive, viewMode, selectedOrgan, activeInfo.metric]);

  const shortLabels: Record<OrganId, { fr: string; ar: string }> = {
    reins: { fr: 'Reins', ar: 'الكليتان' },
    ureteres: { fr: 'Uretères', ar: 'الحالبان' },
    calcul: { fr: 'Calcul Urinaire', ar: 'حصوة البول' },
    vessie: { fr: 'Vessie', ar: 'المثانة' },
    prostate: { fr: 'Prostate HoLEP', ar: 'البروستات HoLEP' },
    laser: { fr: 'Fibre Laser', ar: 'ألياف الليزر' },
  };

  const modeTabs: { id: AtlasViewMode; labelFr: string; labelAr: string }[] = [
    { id: 'standard', labelFr: 'Anatomie Complète', labelAr: 'تشريح كامل' },
    { id: 'laser', labelFr: 'Focus Laser Holmium', labelAr: 'مسار الليزر' },
    { id: 'holep', labelFr: 'Coupe Adénome HoLEP', labelAr: 'تضخم البروستات' },
    { id: 'xray', labelFr: 'Contraste Scanner HUD', labelAr: 'تباين السكانير' },
  ];

  return (
    <div className="w-full flex flex-col bg-surface">
      {/* Compact Top Banner + Mode Switcher */}
      <div className="max-w-7xl w-full mx-auto px-4 md:px-8 pt-6 pb-4 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="text-xs text-primary uppercase tracking-widest font-semibold">
            {isAr
              ? 'الأطلس الجراحي التفاعلي (React Three Fiber)'
              : 'Console Pédagogique & Anatomique WebGL · React Three Fiber'}
          </span>
          <h1 className="font-display-face text-2xl sm:text-4xl font-bold text-on-surface tracking-tight mt-1">
            {isAr ? 'الأطلس ثلاثي الأبعاد للمسالك البولية' : 'Atlas 3D Urologique Interactif'}
          </h1>
        </div>

        {/* Visualization Mode Bar & Mobile Fallback Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 bg-surface-container p-1 rounded-xl border border-outline-variant/25">
            {modeTabs.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleViewModeChange(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-display-face transition-colors cursor-pointer ${
                  viewMode === m.id
                    ? 'bg-primary-container text-on-primary-container font-bold'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {isAr ? m.labelAr : m.labelFr}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileListMode((prev) => !prev)}
            className="px-3 py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-xs font-semibold text-primary border border-primary/30 cursor-pointer flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">
              {mobileListMode ? 'view_in_ar' : 'smartphone'}
            </span>
            <span>
              {mobileListMode
                ? isAr
                  ? 'تشغيل المشهد 3D'
                  : 'Vue 3D WebGL'
                : isAr
                ? 'وضع الهاتف المبسط'
                : 'Mode Fiche Mobile'}
            </span>
          </button>
        </div>
      </div>

      {/* Main Viewport or Clean Mobile Fallback */}
      <div className="max-w-7xl w-full mx-auto px-4 md:px-8 pb-10">
        {mobileListMode ? (
          <div className="rounded-2xl bg-[#F4F8FC] text-[#263547] border border-[#B9C8D8] p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(Object.keys(ORGANS) as OrganId[]).map((key) => {
              const org = ORGANS[key];
              const isSel = selectedOrgan === key;
              return (
                <div
                  key={key}
                  onClick={() => setSelectedOrgan(key)}
                  className={`p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    isSel
                      ? 'bg-white border-[#1266B3] shadow-md'
                      : 'bg-white/80 border-[#B9C8D8]/70 hover:border-[#1266B3]/60'
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase text-[#1266B3]">
                      <span>{isAr ? org.procedureAr : org.procedureFr}</span>
                      <span>{org.metric}</span>
                    </div>
                    <h3 className="font-display-face text-base font-bold text-[#07182D]">
                      {isAr ? org.titleAr : org.titleFr}
                    </h3>
                    <p className="text-xs text-[#263547] leading-relaxed">
                      {isAr ? org.descriptionAr : org.descriptionFr}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(org.targetScreen);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#07182D] text-[#F4F8FC] text-xs font-bold hover:bg-[#1266B3] transition-colors cursor-pointer"
                    >
                      {isAr ? org.ctaLabelAr : org.ctaLabelFr}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenBooking({ motif: org.procedureFr });
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#20C7E8]/20 text-[#07182D] text-xs font-semibold hover:bg-[#20C7E8]/35 transition-colors cursor-pointer"
                    >
                      {isAr ? 'حجز موعد' : 'Prendre RDV'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="relative w-full h-[560px] sm:h-[650px] rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant/35 shadow-2xl">
            <Suspense
              fallback={
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-[#031429] text-primary text-xs font-display-face">
                  <span className="material-symbols-outlined text-[32px]">view_in_ar</span>
                  <span>
                    {isAr
                      ? 'جاري تحميل المشهد ثلاثي الأبعاد...'
                      : 'Initialisation de la scène 3D...'}
                  </span>
                </div>
              }
            >
              <AtlasCanvas
                selectedOrgan={selectedOrgan}
                onSelectOrgan={handleSelectOrgan}
                explodedAmount={explodedAmount}
                laserActive={laserActive}
                showHotspots={showHotspots}
                autoRotate={autoRotate}
                viewMode={viewMode}
                cameraGoal={cameraGoal}
                language={language}
                isSoftwareGl={isSoftwareGl}
              />
            </Suspense>

            {/* Minimal Top-Start Anatomical Readout Badge (No backdrop-blur over WebGL) */}
            <div className="hidden sm:block absolute top-4 start-4 max-w-sm rounded-xl bg-[#07182D]/95 border border-primary/30 p-4 shadow-lg pointer-events-auto z-30">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                  {isAr ? activeInfo.procedureAr : activeInfo.procedureFr}
                </span>
                <span className="text-[10px] text-on-surface-variant">{activeInfo.metric}</span>
              </div>
              <h2 className="font-display-face text-base font-bold text-on-surface mt-1">
                {isAr ? activeInfo.titleAr : activeInfo.titleFr}
              </h2>
              <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                {isAr ? activeInfo.descriptionAr : activeInfo.descriptionFr}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => onNavigate(activeInfo.targetScreen)}
                  className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary-container text-xs font-bold hover:bg-primary-fixed transition-colors cursor-pointer"
                >
                  {isAr ? activeInfo.ctaLabelAr : activeInfo.ctaLabelFr}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      motif: activeInfo.procedureFr,
                      note: `Demande suite à consultation de l'Atlas 3D (${activeInfo.titleFr}).`,
                    })
                  }
                  className="px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-container-highest transition-colors cursor-pointer"
                >
                  {isAr ? 'رأي د. جدين' : 'Avis Dr Jeddin'}
                </button>
              </div>
            </div>

            {/* Compact Top-End Laser & Calculus Telemetry HUD (Solid surface, no backdrop-blur over WebGL) */}
            <div className="hidden md:flex flex-col gap-1.5 absolute top-4 end-4 rounded-xl bg-[#07182D]/95 border border-primary/30 px-3.5 py-3 shadow-lg z-30 min-w-[200px]">
              <span className="text-[10px] font-display-face font-bold uppercase tracking-widest text-primary">
                {isAr ? 'بيانات القياس المباشرة' : 'Télémétrie Optique HUD'}
              </span>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] font-mono tabular-nums">
                <span className="text-on-surface-variant">
                  {isAr ? 'طاقة الليزر' : 'Puissance'}
                </span>
                <span className="text-on-surface font-bold text-end">{telemetry.energy}</span>
                <span className="text-on-surface-variant">
                  {isAr ? 'التردد' : 'Fréquence'}
                </span>
                <span className="text-on-surface font-bold text-end">{telemetry.freq}</span>
                <span className="text-on-surface-variant">{isAr ? 'الهدف' : 'Cible'}</span>
                <span className="text-primary font-bold text-end">{telemetry.target}</span>
              </div>
            </div>

            {/* Collapsible Bottom Control Dock */}
            <div
              className={`absolute left-1/2 -translate-x-1/2 bottom-4 w-[94%] max-w-4xl flex flex-col items-center transition-transform duration-200 z-30 ${
                dockCollapsed ? 'translate-y-[calc(100%-32px)]' : 'translate-y-0'
              }`}
            >
              <button
                type="button"
                onClick={() => setDockCollapsed((prev) => !prev)}
                className="px-4 py-1 rounded-t-lg bg-[#0b1c31]/95 border border-b-0 border-outline-variant/40 text-[11px] font-semibold text-primary hover:text-on-surface transition-colors cursor-pointer"
              >
                {dockCollapsed
                  ? isAr
                    ? '▴ إظهار أدوات التحكم 3D'
                    : '▴ Afficher les contrôles 3D'
                  : isAr
                  ? '▾ إخفاء أدوات التحكم'
                  : '▾ Masquer les contrôles'}
              </button>

              <div className="w-full rounded-xl bg-[#07182D]/95 border border-outline-variant/40 p-3 sm:p-4 shadow-2xl flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {(Object.keys(ORGANS) as OrganId[]).map((key) => {
                    const active = selectedOrgan === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleSelectOrgan(key)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-primary-container text-on-primary-container font-bold'
                            : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {isAr ? shortLabels[key].ar : shortLabels[key].fr}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2 border-t border-outline-variant/25 text-xs">
                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <label
                      htmlFor="exploded-slider"
                      className="text-on-surface-variant whitespace-nowrap"
                    >
                      {isAr ? 'تفكيك الطبقات :' : 'Vue Éclatée :'}
                    </label>
                    <input
                      id="exploded-slider"
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={explodedAmount}
                      onChange={(e) => setExplodedAmount(parseFloat(e.target.value))}
                      className="w-full sm:w-40 accent-primary-container cursor-pointer"
                    />
                    <span className="text-primary font-mono tabular-nums w-10 text-end">
                      {Math.round(explodedAmount * 100)}%
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowHotspots((prev) => !prev)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        showHotspots
                          ? 'bg-primary-container/20 text-primary border border-primary/40'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {isAr ? 'التسميات :' : 'Hotspots :'} {showHotspots ? (isAr ? 'مفعلة' : 'ON') : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLaserActive((prev) => !prev)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        laserActive
                          ? 'bg-primary-container/20 text-primary border border-primary/40'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {isAr ? 'الليزر :' : 'Laser :'}{' '}
                      {laserActive ? (isAr ? 'مفعل' : 'Activé') : isAr ? 'مخفي' : 'Masqué'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutoRotate((prev) => !prev)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        autoRotate
                          ? 'bg-primary-container/20 text-primary border border-primary/40'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {isAr ? 'دوران تلقائي :' : 'Auto-Rotation :'}{' '}
                      {autoRotate ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExplodedAmount(0);
                        setAutoRotate(false);
                        setViewMode('standard');
                        setCameraGoal((prev) => ({
                          pos: [0, 0.4, 7.6],
                          target: [0, 0, 0],
                          nonce: prev.nonce + 1,
                        }));
                      }}
                      className="px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface text-xs cursor-pointer"
                    >
                      {isAr ? 'نظرة شاملة' : 'Vue Globale'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Transparent Model Note */}
        <p className="mt-3 text-[11px] text-on-surface-variant flex flex-wrap items-center justify-between gap-2">
          <span>
            Modélisation WebGL interactive temps réel (anatomie schématique procédurale R3F, prête
            pour maillage anatomique externe `.glb`/`.gltf` certifié).
          </span>
          <span className="text-primary font-semibold">
            {ORGANS[selectedOrgan].titleFr} · {ORGANS[selectedOrgan].metric}
          </span>
        </p>
      </div>
    </div>
  );
};
