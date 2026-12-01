import React, { useState } from 'react';
import { CLINIC_IMAGES, Language } from '../types';
import { EmblemLogo } from '../components/EmblemLogo';
import { SmartImage } from '../components/SmartImage';

interface BrandIdentityViewProps {
  language: Language;
}

const COLOR_TOKENS = [
  {
    name: 'Midnight Navy',
    hex: '#07182D',
    rgb: 'RGB: 7, 24, 45',
    cmyk: 'CMJN: 84, 47, 0, 82',
    role: '60% DOMINANTE',
    bgClass: 'bg-[#07182D]',
    tagClass: 'text-white bg-black/40',
  },
  {
    name: 'Medical Blue',
    hex: '#1266B3',
    rgb: 'RGB: 18, 102, 179',
    cmyk: 'CMJN: 90, 43, 0, 30',
    role: '20% PRIMAIRE',
    bgClass: 'bg-[#1266B3]',
    tagClass: 'text-white bg-black/40',
  },
  {
    name: 'Electric Cyan',
    hex: '#20C7E8',
    rgb: 'RGB: 32, 199, 232',
    cmyk: 'CMJN: 86, 14, 0, 9',
    role: '10% ACCENT',
    bgClass: 'bg-[#20C7E8]',
    tagClass: 'text-[#07182D] bg-white/70',
  },
  {
    name: 'Ice White',
    hex: '#F4F8FC',
    rgb: 'RGB: 244, 248, 252',
    cmyk: 'CMJN: 3, 2, 0, 1',
    role: '10% CLINICAL',
    bgClass: 'bg-[#F4F8FC]',
    tagClass: 'text-[#07182D] bg-black/10',
  },
  {
    name: 'Graphite',
    hex: '#263547',
    rgb: 'RGB: 38, 53, 71',
    cmyk: 'CMJN: 46, 25, 0, 72',
    role: 'FONTE TITRES',
    bgClass: 'bg-[#263547]',
    tagClass: 'text-white bg-black/40',
  },
  {
    name: 'Silver Chrome',
    hex: '#B9C8D8',
    rgb: 'RGB: 185, 200, 216',
    cmyk: 'CMJN: 14, 7, 0, 15',
    role: 'MÉTALLIQUE 3D',
    bgClass: 'bg-[#B9C8D8]',
    tagClass: 'text-[#07182D] bg-white/50',
  },
];

export const BrandIdentityView: React.FC<BrandIdentityViewProps> = ({ language }) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeCardSide, setActiveCardSide] = useState<'both' | 'recto' | 'verso'>('both');
  const [boardLightboxOpen, setBoardLightboxOpen] = useState(false);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Ambient Optical Scrim & Header Presentation */}
      <div className="relative w-full overflow-hidden px-4 md:px-8 py-10">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-gradient-to-b from-primary/15 via-primary-container/10 to-transparent blur-3xl pointer-events-none rounded-full" />

        <div className="relative z-10 flex flex-col gap-5 max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-on-surface-variant">
            <span className="text-primary font-semibold uppercase tracking-wider">
              Medical Technology Premium · Charte Consolidée 2025
            </span>
            <div className="flex items-center gap-2">
              <span className="text-primary font-semibold">DIRECTION ARTISTIQUE OFFICIELLE</span>
              <span aria-hidden="true">·</span>
              <span>KÉNITRA, ROYAUME DU MAROC</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <p className="text-xs tracking-[0.22em] text-primary uppercase font-semibold">
                {language === 'ar'
                  ? 'الهوية البصرية والمعايير المؤسسية'
                  : 'Charte Graphique & Déclinaison Officielle du Logo'}
              </p>
              <h1 className="font-display-face text-3xl sm:text-5xl text-on-surface font-bold tracking-tight leading-[1.08] text-balance">
                Brand Identity &amp; Visual System Master
              </h1>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-3 pt-2">
                <span className="font-display-face text-2xl sm:text-3xl text-primary font-bold">
                  Dr Younes Jeddine
                </span>
                <span className="hidden sm:inline text-on-surface-variant text-xl">—</span>
                <span className="font-display-face text-lg text-on-surface-variant font-medium">
                  Chirurgien Urologue
                </span>
                <span
                  className="font-arabic-face text-xl text-primary font-bold sm:ml-auto"
                  dir="rtl"
                >
                  د. يونس جدين{' '}
                  <span className="text-on-surface-variant text-sm font-normal">
                    · جراح المسالك البولية
                  </span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-end">
              <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-1.5 shadow-md border border-outline-variant/25">
                <div className="flex items-center justify-between text-on-surface-variant text-[11px] font-semibold">
                  <span>ACCÉLÉRATEUR DE MARQUE</span>
                  <span className="text-primary font-bold">EXCELLENCE CLINIQUE</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Harmonisation biomédicale des supports physiques, télémétriques, architecturaux et
                  chirurgicaux du Cabinet Privé d'Urologie &amp; d'Andrologie.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="w-full px-4 md:px-8 flex flex-col gap-12 max-w-7xl mx-auto pb-14">
        {/* 00. Planche Officielle de Déclinaison du Logo (Uploaded Asset) */}
        <section className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface tracking-tight">
              Planche Officielle — Déclinaison du Logo
            </h2>
            <button
              type="button"
              onClick={() => setBoardLightboxOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-high text-primary hover:bg-surface-container-highest text-xs font-semibold transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">zoom_in</span>
              <span>Agrandir la Planche HD</span>
            </button>
          </div>

          <div className="rounded-2xl overflow-hidden bg-surface-container-lowest border border-primary/30 shadow-2xl">
            <div className="relative">
              <img
                src="/assets/aistudio/logo02_123b2828.png"
                alt="Planche officielle de déclinaison du logo Dr Younes Jeddine : emblème 3D chrome et cyan, cartes de visite recto-verso, enseigne architecturale, icônes et palette chromatique"
                className="w-full h-auto object-cover block"
              />
            </div>
            <div className="p-4 sm:p-5 bg-surface-container flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant/25 text-xs">
              <div className="flex flex-wrap items-center gap-3 text-on-surface-variant">
                <span className="text-primary font-semibold">
                  Emblème Chrome 3D &amp; Cyan Électrique
                </span>
                <span aria-hidden="true">·</span>
                <span>Déclinaisons App Icon (Dark / Medical Blue / Graphite)</span>
                <span aria-hidden="true">·</span>
                <span>Papeterie &amp; Enseigne Kénitra</span>
              </div>
              <a
                href="/assets/aistudio/logo02_123b2828.png"
                download="Dr_Younes_Jeddine_Declinaison_Logo.png"
                className="inline-flex items-center gap-1.5 text-primary font-semibold hover:underline"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
                <span>Télécharger la planche PNG</span>
              </a>
            </div>
          </div>
        </section>

        {/* 01. Le Symbole & La Géométrie Sacrée Clinique */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface tracking-tight">
              01. Le Symbole &amp; La Géométrie Sacrée Clinique
            </h2>
            <span className="text-xs text-on-surface-variant uppercase tracking-wider">
              Architecture Morphologique 1:1
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Visual Master HUD Canvas */}
            <div className="lg:col-span-7 rounded-xl bg-surface-container-lowest p-6 flex flex-col items-center justify-center relative overflow-hidden shadow-xl min-h-[440px] border border-outline-variant/25">
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage: 'radial-gradient(circle at 1px 1px, #20c7e8 1px, transparent 0)',
                  backgroundSize: '24px 24px',
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[340px] h-[340px] rounded-full border border-primary/20" />
                <div className="absolute w-[260px] h-[260px] rounded-full border border-dashed border-primary/15" />
                <div className="absolute w-[180px] h-[180px] rounded-full border border-primary/20" />
                <div className="absolute h-full w-[1px] bg-primary/10" />
                <div className="absolute w-full h-[1px] bg-primary/10" />
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <EmblemLogo
                  variant="master"
                  className="w-56 h-56 sm:w-64 sm:h-64 drop-shadow-[0_0_28px_rgba(32,199,232,0.45)]"
                />
                <div className="mt-4 text-center">
                  <span className="font-display-face text-lg font-bold text-on-surface tracking-tight">
                    EMBLÈME BIOMÉDICAL MASTER
                  </span>
                  <p className="text-[11px] text-primary tracking-widest mt-1">
                    AXE DE SYMÉTRIE BILATÉRALE (ΔX = 0.00)
                  </p>
                </div>
              </div>

              <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-on-surface-variant text-[10px] tracking-wider">
                <span>RATIO MODULAIRE 1:1.00</span>
                <span className="text-primary hidden sm:inline">
                  ANATOMIE RÉGÉNÉRATIVE &amp; LASER ENDO-UROLOGIQUE
                </span>
                <span>SPEC : CAD-VECTOR</span>
              </div>
            </div>

            {/* Semantic Analysis Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="p-6 rounded-xl bg-surface-container flex flex-col gap-4 shadow-md border border-outline-variant/25">
                <span className="text-xs text-primary uppercase tracking-widest font-semibold">
                  Exégèse Morphologique
                </span>
                <h3 className="font-display-face text-xl font-semibold text-on-surface">
                  3 Piliers Sémantiques Fondateurs
                </h3>

                <div className="flex flex-col gap-3">
                  {[
                    {
                      num: '01',
                      title: 'Les Ailes Rénales (Parenchyme & Écrin)',
                      desc: "Double cornet sculpté en chrome poli matérialisant les reins gauche et droit, ainsi que l'enveloppe protectrice du geste chirurgical.",
                    },
                    {
                      num: '02',
                      title: 'Les Uretères & Faisceau Cyan (Laser Holmium)',
                      desc: "Les conduits bilatéraux convergents et l'arc orbital cyan incarnent l'arbre urinaire libre et la précision infinitésimale de la fibre laser.",
                    },
                    {
                      num: '03',
                      title: 'Le Noyau Vésico-Sphinctérien Central',
                      desc: "Goutte nacrée stabilisatrice symbolisant l'intégrité vésicale, le contrôle sphinctérien et la restauration fonctionnelle du patient.",
                    },
                  ].map((pillar) => (
                    <div
                      key={pillar.num}
                      className="flex items-start gap-3 p-3.5 rounded-lg bg-surface-container-high"
                    >
                      <div className="h-8 w-8 rounded bg-surface-container-highest flex items-center justify-center text-primary shrink-0 text-xs font-bold tabular-nums">
                        {pillar.num}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm text-on-surface font-semibold">
                          {pillar.title}
                        </span>
                        <p className="text-xs text-on-surface-variant leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low flex items-center justify-between gap-3 border border-outline-variant/20">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    verified
                  </span>
                  <span className="text-xs text-on-surface font-medium">
                    Validé Collège Chirurgical &amp; Déontologie
                  </span>
                </div>
                <span className="text-[11px] text-on-surface-variant shrink-0">
                  PROPORTIONS OMPIC
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 02. Les 4 Variantes Officielles du Logotype */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface tracking-tight">
              02. Les 4 Variantes Officielles du Logotype
            </h2>
            <span className="text-xs text-on-surface-variant uppercase tracking-wider">
              Déclinaisons Chromatiques &amp; App Icons
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Variant 1 */}
            <div className="flex flex-col rounded-xl bg-surface-container-lowest p-4 shadow-lg border border-outline-variant/25">
              <div className="h-44 rounded-lg bg-[#07182D] flex flex-col items-center justify-center relative p-3">
                <EmblemLogo variant="dark" className="w-16 h-16" />
                <div className="mt-2 text-center">
                  <span className="font-display-face text-sm font-bold text-on-surface block">
                    Dr Younes Jeddine
                  </span>
                  <span className="text-[9px] text-primary tracking-widest uppercase block">
                    — Chirurgien urologue —
                  </span>
                </div>
              </div>
              <div className="mt-3 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm text-on-surface font-semibold">01 · MASTER DARK</span>
                  <span className="text-[10px] text-primary font-bold">PRINCIPALE</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Environnements digitaux immersifs, écrans scialytiques, consoles robotiques et
                  portail web.
                </p>
              </div>
            </div>

            {/* Variant 2 */}
            <div className="flex flex-col rounded-xl bg-surface-container-high p-4 shadow-lg border border-outline-variant/25">
              <div className="h-44 rounded-lg bg-[#F4F8FC] flex flex-col items-center justify-center p-3 text-[#00315D]">
                <EmblemLogo variant="light" className="w-16 h-16" />
                <div className="mt-2 text-center text-[#07182D]">
                  <span className="font-display-face text-sm font-bold block">
                    Dr Younes Jeddine
                  </span>
                  <span className="text-[9px] text-[#1266B3] tracking-widest uppercase block">
                    — Chirurgien urologue —
                  </span>
                </div>
              </div>
              <div className="mt-3 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm text-on-surface font-semibold">02 · MEDICAL BLUE</span>
                  <span className="text-[10px] text-secondary font-bold">PRINT</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Ordonnances officielles sur fond Ice White (#F4F8FC), correspondances et rapports
                  médicaux.
                </p>
              </div>
            </div>

            {/* Variant 3 */}
            <div className="flex flex-col rounded-xl bg-surface-container p-4 shadow-lg border border-outline-variant/25">
              <div className="h-44 rounded-lg bg-[#F4F8FC] flex flex-col items-center justify-center p-3 text-[#263547]">
                <EmblemLogo variant="monochrome" className="w-16 h-16" />
                <div className="mt-2 text-center text-[#263547]">
                  <span className="font-display-face text-sm font-bold block">
                    Dr Younes Jeddine
                  </span>
                  <span className="text-[9px] text-[#263547]/80 tracking-widest uppercase block">
                    — Chirurgien urologue —
                  </span>
                </div>
              </div>
              <div className="mt-3 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm text-on-surface font-semibold">03 · GRAPHITE MONO</span>
                  <span className="text-[10px] text-on-surface-variant font-bold">GRAVURE</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Tampons officiels de l'Ordre des Médecins (#263547), gravure laser et documents
                  monochromes.
                </p>
              </div>
            </div>

            {/* Variant 4 */}
            <div className="flex flex-col rounded-xl bg-surface-container-low p-4 shadow-lg border border-outline-variant/25">
              <div className="h-44 rounded-lg bg-surface-container-lowest flex items-center justify-center p-3">
                <div className="w-24 h-24 rounded-2xl bg-[#07182D] border border-primary/30 flex items-center justify-center shadow-[0_0_24px_rgba(32,199,232,0.25)] relative">
                  <EmblemLogo variant="master" className="w-16 h-16" />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center text-[10px] text-on-primary font-bold">
                    ✓
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm text-on-surface font-semibold">04 · APP ICON 3D</span>
                  <span className="text-[10px] text-primary font-bold">MOBILE</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Icône d'application Patient Portal, raccourcis urgence colique néphrétique et
                  favicon HD.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 03. Signature Typographique Bilingue Verbatim */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface tracking-tight">
              03. Signature Typographique Bilingue Verbatim
            </h2>
            <span className="text-xs text-on-surface-variant uppercase tracking-wider">
              Poppins / Space Grotesk &amp; Noto Sans Arabic
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 p-6 rounded-xl bg-surface-container flex flex-col gap-5 shadow-lg border border-outline-variant/25">
              <div className="flex items-center justify-between text-on-surface-variant text-xs">
                <span>SPÉCIMEN DU BLOC TITRE OFFICIEL</span>
                <span className="text-primary font-bold">RATIO D'ÉCHELLE 1:1</span>
              </div>

              <div className="p-8 rounded-xl bg-surface-container-lowest flex flex-col items-center justify-center gap-2 text-center relative overflow-hidden">
                <div className="absolute inset-x-8 top-4 h-[1px] bg-primary/20" />
                <div className="absolute inset-x-8 bottom-4 h-[1px] bg-primary/20" />
                <div className="absolute inset-y-4 left-8 w-[1px] bg-primary/20" />
                <div className="absolute inset-y-4 right-8 w-[1px] bg-primary/20" />
                <span className="text-[10px] text-primary/70 tracking-widest mb-2">
                  ZONE D'EXCLUSION : 1X (X = HAUTEUR DU SYMBOLE)
                </span>

                <span className="font-display-face text-3xl sm:text-4xl text-on-surface font-bold tracking-tight">
                  Dr Younes Jeddine
                </span>

                <div className="flex items-center justify-center gap-3 text-primary">
                  <span className="h-[2px] w-10 sm:w-16 bg-primary rounded-full" />
                  <span className="text-xs sm:text-sm tracking-[0.22em] font-semibold">
                    Chirurgien urologue
                  </span>
                  <span className="h-[2px] w-10 sm:w-16 bg-primary rounded-full" />
                </div>

                <div className="flex flex-col items-center mt-3" dir="rtl">
                  <span className="font-arabic-face text-3xl sm:text-4xl font-bold text-on-surface leading-tight">
                    د. يونس جدين
                  </span>
                  <span className="font-arabic-face text-lg sm:text-xl font-medium text-on-surface-variant mt-1">
                    جراح المسالك البولية
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-surface-container-high flex flex-col gap-1">
                  <span className="text-xs text-primary font-bold">
                    CARACTÈRE LATIN : POPPINS / SPACE GROTESK
                  </span>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Typographie géométrique (Titres &amp; UI) utilisée en graisse Bold pour le
                    patronyme et Regular/Medium pour la spécialité.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-surface-container-high flex flex-col gap-1">
                  <span className="text-xs text-primary font-bold">
                    CARACTÈRE ARABE : NOTO SANS ARABIC
                  </span>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Tracé harmonieux respectant la calligraphie naskh institutionnelle avec
                    modernisme optique et lisibilité immédiate.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl bg-surface-container-low flex flex-col justify-between gap-5 shadow-md border border-outline-variant/20">
              <div className="flex flex-col gap-2">
                <span className="text-xs text-primary uppercase tracking-widest font-semibold">
                  Règles Déontologiques
                </span>
                <h4 className="font-display-face text-xl text-on-surface font-semibold">
                  Protocole de Mention
                </h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Toute reproduction publique du bloc-marque doit impérativement associer le
                  patronyme chirurgical à la qualification légale « Chirurgien urologue » / « جراح
                  المسالك البولية », conformément aux arrêtés du Conseil National de l'Ordre des
                  Médecins.
                </p>
              </div>
              <div className="flex flex-col gap-2 pt-4 border-t border-outline-variant/20 text-xs">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Hauteur minimale symbole :</span>
                  <span className="text-primary font-semibold tabular-nums">18 mm / 48 px</span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Écartement nom / spécialité :</span>
                  <span className="text-primary font-semibold tabular-nums">8 pt fixe</span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Filets latéraux :</span>
                  <span className="text-primary font-semibold">2 pt (#20C7E8)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04. Palette Chromatique Officielle & Color Tokens */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface tracking-tight">
              04. Palette Chromatique Officielle &amp; Color Tokens
            </h2>
            <span className="text-xs text-on-surface-variant uppercase tracking-wider">
              Cliquez sur une nuance pour copier le code HEX
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {COLOR_TOKENS.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                className="flex flex-col rounded-xl overflow-hidden bg-surface-container shadow-md text-left hover:ring-1 hover:ring-primary transition-all cursor-pointer border border-outline-variant/20"
              >
                <div className={`h-28 w-full ${swatch.bgClass} relative p-3 flex items-end`}>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${swatch.tagClass}`}>
                    {swatch.role}
                  </span>
                </div>
                <div className="p-3.5 flex flex-col gap-0.5">
                  <span className="text-sm font-bold text-on-surface">{swatch.name}</span>
                  <span className="text-xs text-primary font-mono font-semibold">
                    {copiedHex === swatch.hex ? 'Copié !' : swatch.hex}
                  </span>
                  <span className="text-[11px] text-on-surface-variant tabular-nums">
                    {swatch.rgb}
                  </span>
                  <span className="text-[11px] text-on-surface-variant tabular-nums">
                    {swatch.cmyk}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 05. Papeterie Clinique Réelle & Éléments Fidélisés */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface tracking-tight">
              05. Papeterie Clinique Réelle &amp; Éléments Fidélisés
            </h2>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-container-high">
              {(
                [
                  { id: 'both', label: 'Recto + Verso' },
                  { id: 'recto', label: 'Recto' },
                  { id: 'verso', label: 'Verso' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCardSide(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    activeCardSide === tab.id
                      ? 'bg-primary-container text-on-primary-container font-bold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Business Card Recto & Verso */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="p-6 rounded-xl bg-surface-container-low flex flex-col gap-5 shadow-lg border border-outline-variant/25 h-full justify-between">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-on-surface-variant">
                  <span className="text-primary font-bold">
                    CARTE PROFESSIONNELLE (FORMAT 85 × 55 MM)
                  </span>
                  <span>SOFT-TOUCH &amp; VERNIS SÉLECTIF 3D</span>
                </div>

                {(activeCardSide === 'both' || activeCardSide === 'recto') && (
                  <div className="relative w-full rounded-xl bg-gradient-to-br from-[#07182D] via-[#092240] to-[#040f1d] p-6 shadow-2xl overflow-hidden flex flex-col justify-between min-h-[210px] border border-primary/20">
                    <div className="flex items-center justify-between relative z-10 gap-3">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 flex items-center justify-center shrink-0">
                          <EmblemLogo variant="master" className="w-full h-full" />
                        </div>
                        <div className="h-12 w-[1px] bg-outline-variant/50 hidden sm:block" />
                        <div className="flex flex-col">
                          <span className="font-display-face text-lg text-on-surface font-bold">
                            Dr Younes Jeddine
                          </span>
                          <span className="text-xs text-primary tracking-wider">
                            — Chirurgien urologue —
                          </span>
                        </div>
                      </div>
                      <div className="text-right" dir="rtl">
                        <span className="font-arabic-face text-lg font-bold text-on-surface block">
                          د. يونس جدين
                        </span>
                        <span className="font-arabic-face text-xs text-on-surface-variant block">
                          جراح المسالك البولية
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10 flex items-end justify-between pt-8 text-xs">
                      <span className="text-on-surface-variant tracking-wider uppercase">
                        CABINET D'UROLOGIE &amp; ANDROLOGIE
                      </span>
                      <span className="text-primary font-semibold">RECTO SOMBRE</span>
                    </div>
                  </div>
                )}

                {(activeCardSide === 'both' || activeCardSide === 'verso') && (
                  <div className="relative w-full rounded-xl bg-[#F4F8FC] p-6 shadow-xl overflow-hidden flex flex-col justify-between min-h-[210px] text-[#07182D]">
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-16 h-16 shrink-0">
                        <EmblemLogo variant="light" className="w-full h-full" />
                      </div>
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#263547]">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[#1266B3] text-[18px]">
                            location_on
                          </span>
                          <span>380 Av. Mohammed V, Appt 6, Kénitra</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[#1266B3] text-[18px]">
                            call
                          </span>
                          <span>+212 6 68 18 67 31</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[#1266B3] text-[18px]">
                            mail
                          </span>
                          <span>contact@dr-jeddine.ma</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[#1266B3] text-[18px]">
                            language
                          </span>
                          <span>www.dr-jeddine.ma</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-[#263547]/80 pt-4">
                      <span>Agrément CNOPS · CNSS · Assurances</span>
                      <span className="font-bold text-[#1266B3]">VERSO CLAIR</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Stylized A4 Prescription Header Sheet */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="p-6 rounded-xl bg-[#F4F8FC] text-[#07182D] shadow-2xl flex flex-col justify-between h-full relative overflow-hidden">
                <div className="flex flex-col gap-4 relative z-10">
                  <div className="flex items-start justify-between gap-2 pb-2">
                    <div className="flex flex-col">
                      <span className="font-display-face text-lg font-bold text-[#07182D]">
                        Dr Younes JEDDINE
                      </span>
                      <span className="text-[11px] font-semibold text-[#0060AC] tracking-wider uppercase">
                        Chirurgien Urologue &amp; Andrologue
                      </span>
                      <span className="text-[11px] text-[#263547] mt-1">
                        Ancien Chirurgien CHU Hassan II de Fès
                      </span>
                      <span className="text-[11px] text-[#263547]">
                        Adultes &amp; Enfants · CNOM N° 12480
                      </span>
                    </div>
                    <div className="text-right flex flex-col" dir="rtl">
                      <span className="font-arabic-face text-base font-bold text-[#07182D]">
                        د. يونس جدين
                      </span>
                      <span className="font-arabic-face text-xs font-semibold text-[#0060AC]">
                        جراح المسالك البولية
                      </span>
                      <span className="font-arabic-face text-[10px] text-[#263547] mt-1">
                        أمراض وجراحة الكلى والمسالك والذكورة
                      </span>
                    </div>
                  </div>

                  <div className="h-[2px] w-full bg-gradient-to-r from-[#1266B3] via-[#20C7E8] to-[#1266B3]" />

                  <div className="py-4 flex flex-col gap-3">
                    <div className="flex justify-between text-xs text-[#263547]">
                      <span>Kénitra, le : ____ / ____ / 2025</span>
                      <span>Patient : ___________________</span>
                    </div>
                    <div className="mt-4 flex flex-col gap-2 text-[#263547]/70 italic text-xs leading-relaxed">
                      <p className="font-semibold not-italic text-[#07182D]">
                        Rx — Modèle d'Ordonnance Déontologique
                      </p>
                      <p>1. Traitement urologique ciblé — selon posologie prescrite</p>
                      <p>2. Contrôle échographique des voies urinaires sous 15 jours</p>
                      <p>3. Hydratation contrôlée (1,5 à 2 L / jour)</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#1266B3]/20 relative z-10 flex flex-col items-center text-center gap-0.5 text-[11px] text-[#263547]">
                  <span className="font-semibold text-[#0060AC]">
                    Cabinet Médical et Chirurgical Spécialisé
                  </span>
                  <span>
                    380 Av. Mohammed V, 1er Ét., Appt 6 (Michouat Hassan), Kénitra · Tél/Fax : 05 37
                    36 55 87 · GSM : 06 68 18 67 31
                  </span>
                  <span className="text-[10px] opacity-75">
                    Document officiel conforme à la déontologie médicale marocaine
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06. Enseigne Architecturale 3D & Praticien en Situation */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface tracking-tight">
              06. Enseigne Architecturale 3D &amp; Praticien en Situation
            </h2>
            <span className="text-xs text-on-surface-variant uppercase tracking-wider">
              Incarnation Physique &amp; Haute Technicité
            </span>
          </div>

          <div className="rounded-xl overflow-hidden bg-surface-container shadow-2xl border border-outline-variant/25">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-8 relative min-h-[340px] bg-surface-container-lowest">
                <SmartImage
                  src={CLINIC_IMAGES.clinicFacade}
                  alt="Façade architecturale du cabinet Dr Younes Jeddine à Kénitra avec enseigne 3D rétro-éclairée"
                  className="w-full h-full object-cover min-h-[340px]"
                  fallbackLabel="Façade Clinique · Kénitra"
                />
              </div>
              <div className="lg:col-span-4 p-6 flex flex-col justify-between bg-surface-container-high">
                <div className="flex flex-col gap-2">
                  <span className="text-xs text-primary uppercase tracking-widest font-semibold">
                    Signalétique Urbaine Kénitra
                  </span>
                  <h3 className="font-display-face text-xl text-on-surface font-semibold">
                    Enseigne Murale en Granit Graphite &amp; Acier Inox
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Lettrage découpé au laser avec double rétro-éclairage LED IP67 4500K et halo cyan
                    périmétrique. Finition thermo-laquée résistant aux embruns atlantiques de
                    Kénitra.
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 pt-4 text-xs">
                  <div className="flex items-center gap-2 text-primary font-semibold">
                    <span className="material-symbols-outlined text-[18px]">tungsten</span>
                    <span>ÉCLAIRAGE AUTOMATISÉ CRÉPUSCULAIRE</span>
                  </div>
                  <span className="text-on-surface-variant">
                    Intégration façade conforme aux normes architecturales
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Human Trio In-Action Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                img: CLINIC_IMAGES.brandOR,
                alt: 'Chirurgien au bloc opératoire stérile avec scialytique',
                kicker: 'Haute Technicité · Bloc',
                title: 'Chirurgie Mini-Invasive & Laser',
                desc: "Interventions d'urétéroscopie souple, néphrolithotomie percutanée et laser HoLEP en milieu stérile d'excellence.",
              },
              {
                img: CLINIC_IMAGES.brandPortrait,
                alt: 'Portrait professionnel du Dr Younes Jeddine au cabinet',
                kicker: 'Incarnation Humaine',
                title: 'Dr Younes Jeddine · Fondateur',
                desc: 'Chirurgien Urologue & Andrologue qualifié, alliant rigueur académique internationale et écoute empathique de proximité.',
              },
              {
                img: CLINIC_IMAGES.brandConsultation,
                alt: 'Médecin expliquant les soins dans un cabinet médical',
                kicker: 'Écoute & Pédagogie',
                title: 'Consultation & Suivi Sur-Mesure',
                desc: 'Explication transparente des protocoles thérapeutiques grâce aux modèles anatomiques et aux bilans personnalisés.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="flex flex-col rounded-xl overflow-hidden bg-surface-container shadow-lg border border-outline-variant/20"
              >
                <div className="relative h-72 overflow-hidden bg-surface-container-lowest">
                  <SmartImage
                    src={card.img}
                    alt={card.alt}
                    className="w-full h-full object-cover object-top"
                    fallbackLabel={card.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-surface/85 backdrop-blur-md text-primary text-[11px] uppercase font-semibold tracking-wider">
                    {card.kicker}
                  </span>
                </div>
                <div className="p-5 flex flex-col gap-1.5">
                  <span className="text-base text-on-surface font-semibold">{card.title}</span>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 07. Brand Signature Banner */}
        <section className="rounded-2xl bg-gradient-to-r from-surface-container-lowest via-surface-container to-surface-container-low p-8 sm:p-10 flex flex-col items-center justify-center text-center gap-4 shadow-2xl relative overflow-hidden border border-outline-variant/25">
          <div className="absolute w-96 h-32 bg-primary/15 blur-3xl rounded-full pointer-events-none" />
          <div className="flex items-center gap-3 text-primary relative z-10">
            <span className="h-0.5 w-12 bg-primary rounded-full" />
            <span className="material-symbols-outlined text-[24px]">verified_user</span>
            <span className="h-0.5 w-12 bg-primary rounded-full" />
          </div>
          <div className="flex flex-col gap-1 z-10">
            <h3 className="font-display-face text-2xl sm:text-3xl text-on-surface font-bold tracking-tight">
              Expertise. Innovation. Bien-être.
            </h3>
            <p className="font-arabic-face text-xl font-semibold text-primary" dir="rtl">
              خبرة. ابتكار. رعاية.
            </p>
          </div>
          <p className="text-xs text-on-surface-variant max-w-2xl z-10 leading-relaxed">
            L'ensemble des actifs visuels, emblèmes, typographies et formulations chromatiques de ce
            système constituent la charte officielle du Cabinet du Dr Younes Jeddine à Kénitra.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-on-surface-variant text-xs z-10">
            <span>© 2025 Cabinet Dr Younes Jeddine</span>
            <span aria-hidden="true">·</span>
            <span>CNOM N° 12480</span>
            <span aria-hidden="true">·</span>
            <span>Kénitra, Maroc</span>
          </div>
        </section>
      </div>

      {/* Lightbox Modal for Logo Board */}
      {boardLightboxOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Planche officielle de déclinaison du logo en haute définition"
          onClick={() => setBoardLightboxOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-primary/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setBoardLightboxOpen(false)}
              aria-label="Fermer l'aperçu"
              className="absolute top-3 right-3 z-10 h-10 w-10 rounded-lg bg-surface-container/90 text-on-surface flex items-center justify-center hover:bg-primary-container hover:text-on-primary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]">close</span>
            </button>
            <img
              src="/assets/aistudio/logo02_123b2828.png"
              alt="Planche officielle de déclinaison du logo Dr Younes Jeddine"
              className="w-full h-auto max-h-[88vh] object-contain block"
            />
          </div>
        </div>
      )}
    </div>
  );
};
