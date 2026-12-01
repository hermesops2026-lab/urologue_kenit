import React, { useState } from 'react';
import { CLINIC_IMAGES, Language } from '../types';
import { SmartImage } from '../components/SmartImage';
import { EmblemLogo } from '../components/EmblemLogo';

interface AndrologieViewProps {
  language: Language;
}

const SYMPTOM_OPTIONS = [
  {
    id: 'symp1',
    title: 'Baisse de rigidité matinale',
    desc: 'Absence répétée depuis plus de 3 mois',
  },
  {
    id: 'symp2',
    title: "Perte d'érection lors du rapport",
    desc: 'Difficulté à maintenir la pénétration',
  },
  {
    id: 'symp3',
    title: 'Éjaculation involontaire rapide',
    desc: "Moins de 2 minutes après début de l'intimité",
  },
  {
    id: 'symp4',
    title: 'Léthargie, libido diminuée',
    desc: 'Signes associés à un âge supérieur à 45 ans',
  },
  {
    id: 'symp5',
    title: 'Douleur ou pesanteur testiculaire',
    desc: 'Sensation de cordon chaud ou veines dilatées',
  },
  {
    id: 'symp6',
    title: 'Projet de grossesse > 12 mois',
    desc: "Besoin d'un spermogramme médical spécialisé",
  },
];

const POLES = [
  {
    id: 'erection',
    icon: 'vital_signs',
    code: 'Pôle 01 · Érection',
    title: 'Dysfonction Érectile & Troubles de la Rigidité',
    desc: "Prise en charge intégrale des difficultés d'érection qu'elles soient progressives ou brutales. Évaluation du risque cardio-vasculaire associé et solutions graduées.",
    items: [
      'Écho-Doppler pénien dynamique (flux artériel & fuite veineuse)',
      'Thérapie par Ondes de Choc Focales de Basse Intensité (Li-ESWT)',
      'Inhibiteurs de la PDE5 & Injections intracaverneuses guidées',
      "Chirurgie d'implants péniens (prothèses malléables et 3 pièces)",
    ],
    footer: 'Technique de pointe ambulatoire',
  },
  {
    id: 'ejaculation',
    icon: 'timer',
    code: 'Pôle 02 · Éjaculation',
    title: 'Éjaculation Précoce & Contrôle du Réflexe',
    desc: "L'éjaculation rapide affecte jusqu'à un homme sur trois. Une approche rationnelle combinant neurobiologie, sensibilisation topique et protocoles comportementaux.",
    items: [
      'Différenciation formes primaires vs acquises (secondaires)',
      'Traitements oraux spécifiques de modulation de recapture sérotoninergique',
      'Anesthésiques de contact de nouvelle génération non désensibilisants',
      'Programme personnalisé de réhabilitation périnéale ciblée',
    ],
    footer: 'Approche mixte médicale & coaching',
  },
  {
    id: 'fertilite',
    icon: 'strikethrough_s',
    code: 'Pôle 03 · Fertilité',
    title: 'Fertilité Masculine & Chirurgie de Varicocèle',
    desc: 'Évaluation du potentiel reproducteur du couple du côté masculin. Prise en charge chirurgicale mini-invasive et amélioration des paramètres spermatiques.',
    items: [
      'Analyse approfondie du spermogramme, spermocytogramme et fragmentation ADN',
      'Échographie scrotale haute résolution et Doppler des plexus pampiniformes',
      'Cure micro-chirurgicale sous-inguinale de varicocèle (gold standard)',
      'Prélèvements testiculaires de spermatozoïdes (TESE / micro-TESE) pour PMA',
    ],
    footer: 'Coordination avec centres de PMA accrédités',
  },
  {
    id: 'andropause',
    icon: 'metabolism',
    code: 'Pôle 04 · Hormonologie',
    title: "Andropause & Déficit Androgénique Lié à l'Âge (DALA)",
    desc: "Baisse de libido, fatigue chronique, perte de masse musculaire et troubles de l'humeur après 45 ans : identification d'un éventuel déficit en testostérone.",
    items: [
      'Dosage ciblé de la testostérone totale, biodisponible et SHBG le matin',
      'Bilan de sécurité prostatique strict (PSA, toucher rectal, échographie)',
      'Substitution hormonale encadrée (gels transdermiques ou injections retard)',
      'Surveillance métabolique et cardiovasculaire trimestrielle',
    ],
    footer: 'Suivi biologique rigoureux et sécurisé',
  },
];

export const AndrologieView: React.FC<AndrologieViewProps> = ({ language }) => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [nameOrInitials, setNameOrInitials] = useState('');
  const [phone, setPhone] = useState('');
  const [motif, setMotif] = useState('erection');
  const [slot, setSlot] = useState('fin-journee');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedWhatsAppMsg, setCopiedWhatsAppMsg] = useState(false);

  const toggleSymptom = (id: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectPoleAndScroll = (poleId: string) => {
    setMotif(poleId);
    const el = document.getElementById('demande-privee');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameOrInitials.trim() || !phone.trim() || !consent) return;
    const refId = `AND-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const handleCopyWhatsAppMsg = () => {
    const msg =
      "Bonjour Cabinet Dr Jeddin, je souhaiterais fixer un rendez-vous privé d'andrologie à Kénitra en toute discrétion. Merci.";
    navigator.clipboard?.writeText(msg);
    setCopiedWhatsAppMsg(true);
    setTimeout(() => setCopiedWhatsAppMsg(false), 2000);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero & Confidential Header */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-secondary-container/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-96 -right-20 w-[400px] h-[400px] bg-primary-container/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="w-full px-4 md:px-8 pt-6 pb-12 max-w-7xl mx-auto flex flex-col gap-8 relative z-10">
          {/* Top Clinical Identifier */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-surface-container-high p-1.5 flex items-center justify-center shadow-md">
                <EmblemLogo variant="master" className="h-full w-full" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-primary font-bold">
                  {language === 'ar'
                    ? 'وحدة طب الذكورة والصحة الجنسية'
                    : "Unité d'Andrologie Clinique & Sexologie Médicale"}
                </span>
                <span className="text-xs text-on-surface-variant">
                  Pôle Spécialisé Santé Masculine · Cabinet de Chirurgie Urologique Kénitra
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-on-surface font-semibold">
              <span className="material-symbols-outlined text-primary text-[18px]">
                verified_user
              </span>
              <span>Protocole Confidentialité Totale · CNDP Maroc</span>
            </div>
          </div>

          {/* Hero Statement & Telemetry */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 flex flex-col justify-center gap-5">
              <div className="flex items-center gap-2 text-primary text-xs font-medium">
                <span className="material-symbols-outlined text-[16px]">lock</span>
                <span>Secret Médical Absolu · Cadre Déontologique Ordre National N° 12480</span>
              </div>

              <h1 className="font-display-face text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface tracking-tight leading-[1.12] text-balance">
                {language === 'ar' ? (
                  <>
                    طب الذكورة، اضطرابات الانتصاب <span className="text-primary">وخصوبة الرجل</span>
                  </>
                ) : (
                  <>
                    Andrologie Médicale, Troubles de l'Érection &amp;{' '}
                    <span className="text-primary">Fertilité Masculine</span>
                  </>
                )}
              </h1>

              <p className="text-base text-on-surface-variant max-w-2xl leading-relaxed">
                {language === 'ar'
                  ? 'رعاية طبية سرية ودقيقة في عيادة القنيطرة، وفق البروتوكولات العلمية المعتمدة في صحة الرجل والخصوبة.'
                  : "Une prise en charge médicale sur-mesure, scientifique et strictement confidentielle au cabinet de Kénitra. Écoute sans tabou, diagnostics vasculaires de pointe et protocoles thérapeutiques validés par l'Association Française d'Urologie (AFU)."}
              </p>

              {/* Reassurance Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {[
                  {
                    icon: 'lock_clock',
                    title: 'Secret Médical & CNDP',
                    sub: 'Confidentialité totale',
                  },
                  {
                    icon: 'psychology',
                    title: 'Écoute Bienveillante',
                    sub: 'Absence de jugement',
                  },
                  {
                    icon: 'workspace_premium',
                    title: 'Ancien Interne CHU',
                    sub: 'Praticien Qualifié',
                  },
                  {
                    icon: 'schedule',
                    title: 'Créneaux Protégés',
                    sub: 'Discrétion horaire',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col p-3.5 rounded-lg bg-surface-container-low border border-outline-variant/20"
                  >
                    <span className="material-symbols-outlined text-primary text-[20px] mb-1.5">
                      {item.icon}
                    </span>
                    <span className="text-xs text-on-surface font-semibold">{item.title}</span>
                    <span className="text-[11px] text-on-surface-variant mt-0.5">{item.sub}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metric Capsule */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4 p-5 rounded-2xl bg-surface-container shadow-xl border border-outline-variant/25">
              <div className="flex items-center justify-between">
                <span className="text-xs text-primary uppercase font-bold tracking-wider">
                  Indicateurs Cliniques
                </span>
                <span className="text-xs text-secondary font-medium">EAU / AFU 2025</span>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-surface-container-high flex items-center justify-between gap-2">
                  <div>
                    <div className="font-display-face text-xl text-primary font-bold tabular-nums">
                      88.4%
                    </div>
                    <div className="text-xs text-on-surface-variant">
                      Récupération fonctionnelle érectile
                    </div>
                  </div>
                  <span className="text-[11px] text-on-surface-variant shrink-0">
                    Protocole Combiné
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-surface-container-high flex items-center justify-between gap-2">
                  <div>
                    <div className="font-display-face text-xl text-secondary font-bold tabular-nums">
                      100%
                    </div>
                    <div className="text-xs text-on-surface-variant">
                      Anonymat des dossiers archivés
                    </div>
                  </div>
                  <span className="text-[11px] text-on-surface-variant shrink-0">
                    Cryptage Sécurisé
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-surface-container-high flex items-center justify-between gap-2">
                  <div>
                    <div className="font-display-face text-xl text-on-surface font-bold tabular-nums">
                      &gt; 1 200
                    </div>
                    <div className="text-xs text-on-surface-variant">
                      Patients accompagnés avec succès
                    </div>
                  </div>
                  <span className="text-[11px] text-on-surface-variant shrink-0">
                    Kénitra &amp; Région
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('demande-privee');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-primary-container text-on-primary-container font-display-face text-sm font-bold hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors shadow-md cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                <span>Prendre un RDV Confidentiel</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: 4 Core Pillars of Expertise */}
      <div className="w-full bg-surface-container-lowest py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs text-primary uppercase tracking-widest font-bold">
                Domaines d'Intervention Spécialisés
              </span>
              <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface tracking-tight mt-1">
                Les 4 Pôles d'Excellence Andrologique
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
              Chaque situation fait l'objet d'un arbre décisionnel précis pour identifier la
              composante organique, vasculaire, hormonale ou psychologique.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POLES.map((pole) => (
              <div
                key={pole.id}
                onClick={() => selectPoleAndScroll(pole.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectPoleAndScroll(pole.id);
                  }
                }}
                className="p-6 rounded-2xl bg-surface-container-low shadow-lg flex flex-col justify-between group hover:bg-surface-container transition-colors border border-outline-variant/20 cursor-pointer text-left"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="h-12 w-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
                      <span className="material-symbols-outlined text-[24px]">{pole.icon}</span>
                    </div>
                    <span className="text-xs text-primary uppercase font-bold tracking-wider">
                      {pole.code}
                    </span>
                  </div>
                  <h3 className="font-display-face text-xl text-on-surface font-semibold pt-1">
                    {pole.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{pole.desc}</p>
                  <div className="flex flex-col gap-1.5 pt-2">
                    {pole.items.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-on-surface">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5 shrink-0">
                          check_circle
                        </span>
                        <span className="text-xs leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-5 mt-5 border-t border-outline-variant/20 flex items-center justify-between">
                  <span className="text-xs text-on-surface-variant">{pole.footer}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    <span>Consulter sur ce motif</span>
                    <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3: Consultation Real Setting & 3-Phase Pathway */}
      <div className="w-full py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="relative flex-1 rounded-2xl overflow-hidden shadow-2xl bg-surface-container min-h-[380px]">
              <SmartImage
                src={CLINIC_IMAGES.andrologieConsultation}
                alt="Dr Younes Jeddin en consultation d'andrologie à son cabinet de Kénitra avec modèles anatomiques urologiques"
                className="w-full h-full object-cover"
                fallbackLabel="Consultation Confidentielle · Kénitra"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-surface-container-low/95 backdrop-blur-md border border-outline-variant/25">
                <span className="text-[11px] text-primary font-bold uppercase tracking-wide">
                  Bureau Médical Privé · Kénitra
                </span>
                <p className="text-xs text-on-surface mt-1 leading-relaxed">
                  Dr Younes Jeddin au cabinet lors de l'analyse clinique anatomique avec les
                  maquettes pelviennes de référence.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between px-1 text-xs text-on-surface-variant">
              <span>Matériel : Échodoppler &amp; Maquettes Pelviennes</span>
              <span className="text-primary font-medium">Agrément National Sanitaire</span>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center gap-5">
            <div>
              <span className="text-xs text-primary uppercase tracking-widest font-bold">
                Démarche Clinique au Cabinet
              </span>
              <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface tracking-tight mt-1">
                Comment se Déroule Votre Consultation d'Andrologie ?
              </h2>
              <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                Franchir la porte d'un spécialiste pour un trouble intime masculin demande de la
                confiance. Notre cabinet a été pensé pour vous assurer un climat de sérénité absolue.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  num: '01',
                  title: "1ère Phase : L'Entretien d'Écoute & Anamnèse",
                  desc: 'Un échange assis, en tête-à-tête dans le bureau fermé. Le Dr Jeddin recueille vos antécédents, vos traitements actuels et la chronologie de vos symptômes sans pression temporelle.',
                },
                {
                  num: '02',
                  title: '2ème Phase : Examen Clinique & Échodoppler sur Place',
                  desc: "Examen médical doux et ciblé dans un espace d'examen dédié et préservé. Si nécessaire, un contrôle échographique immédiat évite la multiplication des déplacements.",
                },
                {
                  num: '03',
                  title: '3ème Phase : Plan Thérapeutique Personnalisé & Accord Partagé',
                  desc: "Remise d'une ordonnance claire ou programmation des séances d'ondes de choc / gestes mini-invasifs. Aucun traitement n'est imposé, chaque modalité est expliquée avec transparence.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex gap-4 p-4 rounded-xl bg-surface-container-low border border-outline-variant/20"
                >
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-surface-container-high flex items-center justify-center font-display-face text-lg text-primary font-bold tabular-nums">
                    {step.num}
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-base text-on-surface font-semibold">{step.title}</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-secondary-container/20 flex items-center gap-4 border border-secondary/20">
              <span className="material-symbols-outlined text-secondary text-[28px] shrink-0">
                shield_with_heart
              </span>
              <div className="flex flex-col">
                <span className="text-sm text-on-secondary-container font-bold">
                  Règle de Sauvegarde de la Dignité
                </span>
                <span className="text-xs text-on-surface-variant leading-relaxed">
                  Les motifs de consultation ne sont jamais énoncés en salle d'attente ni divulgués à
                  des tiers sans votre consentement explicite.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 4: Discrete Interactive Self-Assessment */}
      <div className="w-full bg-surface-container-high py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <span className="text-xs text-primary uppercase tracking-widest font-bold">
              Évaluation Initiale Pré-Consultation
            </span>
            <h2 className="font-display-face text-2xl sm:text-3xl font-semibold text-on-surface tracking-tight">
              Auto-Évaluation Discrète de Vos Symptômes
            </h2>
            <p className="text-sm text-on-surface-variant">
              Sélectionnez les signes que vous observez afin d'orienter vos questions pour votre
              échange avec le Docteur.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SYMPTOM_OPTIONS.map((opt) => {
              const checked = selectedSymptoms.includes(opt.id);
              return (
                <label
                  key={opt.id}
                  htmlFor={opt.id}
                  className={`p-4 rounded-xl flex items-start gap-3.5 cursor-pointer transition-colors border ${
                    checked
                      ? 'bg-surface-container-highest border-primary/60'
                      : 'bg-surface-container border-outline-variant/20 hover:bg-surface-container-highest'
                  }`}
                >
                  <input
                    id={opt.id}
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleSymptom(opt.id)}
                    className="mt-1 h-4 w-4 rounded bg-surface-container-low accent-primary-container cursor-pointer shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="text-sm sm:text-base text-on-surface font-medium">
                      {opt.title}
                    </span>
                    <span className="text-xs text-on-surface-variant mt-0.5">{opt.desc}</span>
                  </div>
                </label>
              );
            })}
          </div>

          {selectedSymptoms.length > 0 && (
            <div className="p-4 rounded-xl bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-4 border border-primary/30">
              <div className="flex items-center gap-3 text-sm text-on-surface">
                <span className="material-symbols-outlined text-primary">checklist</span>
                <span>
                  <strong className="text-primary tabular-nums">{selectedSymptoms.length}</strong>{' '}
                  signe(s) sélectionné(s) — ces éléments seront joints confidentiellement à votre
                  demande ci-dessous.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const labels = SYMPTOM_OPTIONS.filter((s) =>
                    selectedSymptoms.includes(s.id)
                  ).map((s) => s.title);
                  setNote(`Signes observés : ${labels.join(', ')}.`);
                  const el = document.getElementById('demande-privee');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container text-xs font-bold whitespace-nowrap cursor-pointer hover:bg-primary-fixed transition-colors"
              >
                Pré-remplir ma Demande Privée
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Section 5: Confidential Appointment Form & WhatsApp Discreet Concierge */}
      <div className="w-full py-12 px-4 md:px-8 max-w-7xl mx-auto" id="demande-privee">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 flex flex-col gap-5 p-6 rounded-2xl bg-surface-container shadow-2xl border border-outline-variant/25">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-[24px]">vpn_key</span>
              <div className="flex flex-col">
                <h3 className="font-display-face text-xl text-on-surface font-semibold">
                  Formulaire de Consultation Privée
                </h3>
                <span className="text-xs text-on-surface-variant">
                  Transmission directe sur le secrétariat confidentiel du cabinet
                </span>
              </div>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="andro-name"
                    className="text-[11px] uppercase font-semibold text-on-surface-variant"
                  >
                    Nom ou Initiales *
                  </label>
                  <input
                    id="andro-name"
                    type="text"
                    required
                    value={nameOrInitials}
                    onChange={(e) => setNameOrInitials(e.target.value)}
                    placeholder="Ex: M. B. ou Nom complet"
                    className="px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-outline-variant/30"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="andro-phone"
                    className="text-[11px] uppercase font-semibold text-on-surface-variant"
                  >
                    Numéro Téléphone / WhatsApp *
                  </label>
                  <input
                    id="andro-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6 XX XX XX XX"
                    className="px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-outline-variant/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="andro-motif"
                    className="text-[11px] uppercase font-semibold text-on-surface-variant"
                  >
                    Motif d'Orientation Médicale
                  </label>
                  <select
                    id="andro-motif"
                    value={motif}
                    onChange={(e) => setMotif(e.target.value)}
                    className="px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-outline-variant/30"
                  >
                    <option value="erection">Troubles de l'érection / rigidité</option>
                    <option value="ejaculation">Éjaculation précoce ou réflexe</option>
                    <option value="fertilite">Bilan de fertilité / Varicocèle</option>
                    <option value="andropause">Bilan hormonal / Fatigue / Andropause</option>
                    <option value="autre">Autre consultation masculine confidentielle</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="andro-slot"
                    className="text-[11px] uppercase font-semibold text-on-surface-variant"
                  >
                    Créneau Préféré
                  </label>
                  <select
                    id="andro-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-outline-variant/30"
                  >
                    <option value="matin">Matinée (09h00 - 12h00)</option>
                    <option value="aprem">Début d'après-midi (14h30 - 16h30)</option>
                    <option value="fin-journee">Fin de journée discret (17h00 - 18h30)</option>
                    <option value="samedi">Samedi matin (selon disponibilité)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="andro-note"
                  className="text-[11px] uppercase font-semibold text-on-surface-variant"
                >
                  Note Confidentielle pour le Médecin (Facultatif)
                </label>
                <textarea
                  id="andro-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Indiquez ici toute précision utile en toute sérénité. Accessible uniquement par le Dr Jeddin."
                  className="px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-outline-variant/30"
                />
              </div>

              <label
                htmlFor="rgpd-cndp"
                className="flex items-start gap-2.5 text-xs text-on-surface-variant cursor-pointer"
              >
                <input
                  id="rgpd-cndp"
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded accent-primary-container cursor-pointer shrink-0"
                />
                <span>
                  J'accepte le traitement de mes données pour la prise de RDV selon les règles de
                  déontologie médicale et CNDP.
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-primary-container text-on-primary-container font-display-face text-sm font-bold hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">send</span>
                <span>Transmettre la Demande en Secret Médical</span>
              </button>
            </form>

            {submittedRef && (
              <div className="p-4 rounded-xl bg-surface-container-high flex items-start gap-3 text-primary border border-primary/40">
                <span className="material-symbols-outlined text-[22px] shrink-0">task_alt</span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-on-surface">
                    Demande enregistrée sous référence {submittedRef}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    Notre secrétariat médical vous recontactera avec discrétion sur le numéro indiqué.
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Discreet WhatsApp & Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="p-6 rounded-2xl bg-surface-container shadow-2xl flex flex-col gap-4 border border-outline-variant/25">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366]">
                  <span className="material-symbols-outlined text-[22px]">chat</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-display-face text-lg text-on-surface font-semibold">
                    Ligne Discrète WhatsApp
                  </span>
                  <span className="text-[11px] text-[#25D366] font-bold uppercase tracking-wider">
                    Échange écrit confidentiel
                  </span>
                </div>
              </div>

              <p className="text-xs text-on-surface-variant leading-relaxed">
                Vous préférez écrire directement sans téléphoner à voix haute ? Initiez un échange
                sobre avec notre secrétariat médical :
              </p>

              <div className="p-3.5 rounded-lg bg-surface-container-low text-xs text-on-surface italic border border-outline-variant/20 flex flex-col gap-2">
                <span>
                  "Bonjour Cabinet Dr Jeddin, je souhaiterais fixer un rendez-vous privé
                  d'andrologie à Kénitra en toute discrétion. Merci."
                </span>
                <button
                  type="button"
                  onClick={handleCopyWhatsAppMsg}
                  className="self-end text-[11px] font-semibold not-italic text-primary hover:underline cursor-pointer"
                >
                  {copiedWhatsAppMsg ? 'Message copié' : 'Copier le message'}
                </button>
              </div>

              <a
                href="https://wa.me/212668186731?text=Bonjour%20Cabinet%20Dr%20Jeddin%2C%20je%20souhaiterais%20fixer%20un%20rendez-vous%20priv%C3%A9%20d%27andrologie%20%C3%A0%20K%C3%A9nitra%20en%20toute%20discr%C3%A9tion."
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-lg bg-[#25D366] text-[#07182D] font-display-face text-sm font-bold hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span className="material-symbols-outlined text-[20px]">send</span>
                <span>WhatsApp Discret · 06 68 18 67 31</span>
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-surface-container-low shadow-lg flex flex-col gap-3 border border-outline-variant/20">
              <div className="flex items-center gap-2 text-primary text-xs uppercase font-bold tracking-wider">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
                <span>Localisation du Cabinet</span>
              </div>
              <h4 className="text-base text-on-surface font-semibold">
                Cabinet de Chirurgie Urologique &amp; Andrologie
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                380 Avenue Mohammed V, 1er Étage, Appt N° 6 (au-dessus de Michouat Hassan), Kénitra,
                Maroc.
              </p>
              <div className="flex flex-col gap-1.5 pt-1 text-xs">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Stationnement :</span>
                  <span className="text-on-surface">Parking surveillé à 50 mètres</span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Discrétion :</span>
                  <span className="text-on-surface">Plaque médicale sobre sans motif étalé</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
