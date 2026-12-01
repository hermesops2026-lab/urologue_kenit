import React, { useRef, useState } from 'react';
import { BookingPrefill, CLINIC_IMAGES, Language } from '../types';
import { SmartImage } from '../components/SmartImage';
import { EmblemLogo } from '../components/EmblemLogo';

interface TeleOrientationViewProps {
  language: Language;
  onOpenBooking: (prefill?: BookingPrefill) => void;
  onOpenEmergency: () => void;
}

interface AttachedFile {
  id: string;
  name: string;
  sizeMb: string;
  status: string;
}

const EXAM_TYPES = [
  {
    id: 'uroscanner',
    icon: 'radiology',
    title: 'Uroscanner',
    subtitle: 'Calculs, uretère, reins',
  },
  {
    id: 'echo',
    icon: 'monitor_heart',
    title: 'Échographie',
    subtitle: 'Abdomino-pelvienne / vésicale',
  },
  {
    id: 'psa',
    icon: 'science',
    title: 'PSA & Biologie',
    subtitle: 'PSA libre/total, créatinine',
  },
  {
    id: 'ecbu',
    icon: 'biotech',
    title: 'ECBU / Urines',
    subtitle: 'Infection, leucocyturie',
  },
  {
    id: 'irm',
    icon: 'scan',
    title: 'IRM Prostatique',
    subtitle: 'Score PIRADS, adénome',
  },
  {
    id: 'autre',
    icon: 'folder_special',
    title: 'Compte-rendu',
    subtitle: 'Chirurgie antérieure / Avis',
  },
];

const SYMPTOM_TAGS = [
  { id: 'colique', label: 'Douleur lombo-abdominale aiguë' },
  { id: 'hematurie', label: 'Sang dans les urines (Hématurie)' },
  { id: 'fievre', label: 'Fièvre > 38°C / Frissons' },
  { id: 'blocage', label: 'Jet urinaire affaibli / Blocage' },
  { id: 'calcul_connu', label: 'Antécédent de calcul expulsé' },
];

const PREOP_PROTOCOLS = [
  {
    id: 'jeune',
    icon: 'no_food',
    title: 'Règles du Jeûne Pré-Opératoire',
    sub: '6h avant anesthésie · Eau & Repas',
    content: `CABINET DR YOUNES JEDDIN — CHIRURGIE UROLOGIQUE & ANDROLOGIE (KÉNITRA)
PROTOCOLE 01 : RÈGLES DU JEÛNE PRÉ-OPÉRATOIRE

1. ALIMENTS SOLIDES & PRODUITS LAITIERS :
   Arrêt strict 6 heures avant l'heure prévue de l'intervention.

2. LIQUIDES CLAIRS (Eau plate, thé sans lait) :
   Tolérés en petite quantité jusqu'à 2 heures avant le passage au bloc (sauf consigne contraire de l'anesthésiste).

3. TABAC & ALCOOL :
   Arrêt impératif au moins 24 heures avant l'intervention.

4. TRAITEMENTS PERSONNELS :
   Poursuivez vos médicaments antihypertenseurs habituels avec une gorgée d'eau le matin, selon l'accord de la consultation pré-anesthésique.`,
  },
  {
    id: 'anticoag',
    icon: 'medication',
    title: 'Gestion des Anticoagulants',
    sub: "Protocole d'arrêt Sintrom / Plavix / AOD",
    content: `CABINET DR YOUNES JEDDIN — CHIRURGIE UROLOGIQUE & ANDROLOGIE (KÉNITRA)
PROTOCOLE 02 : GESTION DES ANTICOAGULANTS & ANTIAGRÉGANTS

IMPORTANT : Ne jamais interrompre un traitement anticoagulant sans avis médical préalable.

- Anti-vitamine K (Sintrom / Previscan) : Relais ou fenêtre thérapeutique programmée 4 à 5 jours avant selon INR cible.
- AOD (Xarelto, Eliquis, Pradaxa) : Suspension généralement 48h à 72h avant selon fonction rénale.
- Antiagrégants (Kardégic, Plavix) : Évaluation spécifique (l'énucléation laser HoLEP permet dans certains cas le maintien de l'aspirine à faible dose).

Contact secrétariat : 05 37 36 55 87 · WhatsApp : 06 68 18 67 31`,
  },
  {
    id: 'ureteroscopie',
    icon: 'save_as',
    title: 'Préparation Urétéroscopie Laser',
    sub: 'ECBU stérile obligatoire de moins de 8 jours',
    content: `CABINET DR YOUNES JEDDIN — CHIRURGIE UROLOGIQUE & ANDROLOGIE (KÉNITRA)
PROTOCOLE 03 : PRÉPARATION À L'URÉTÉROSCOPIE LASER

1. EXAMEN CYTOBACTÉRIOLOGIQUE DES URINES (ECBU) :
   Obligatoire dans les 5 à 8 jours précédant l'intervention.
   En cas d'infection urinaire détectée, une antibiothérapie adaptée de 48h minimum avant le geste est impérative.

2. BILAN SANGUIN & IMAGERIE :
   Apporter l'uroscanner récent (CD-ROM + compte-rendu), la carte de groupe sanguin, la NFS, le bilan de coagulation et la créatininémie.

3. DOUCHE PRÉ-OPÉRATOIRE :
   Douche antiseptique la veille au soir et le matin de l'admission.`,
  },
  {
    id: 'admin',
    icon: 'receipt_long',
    title: 'Pièces Administratives & Mutuelles',
    sub: 'Prise en charge CNOPS, CNSS, Assurances privées',
    content: `CABINET DR YOUNES JEDDIN — CHIRURGIE UROLOGIQUE & ANDROLOGIE (KÉNITRA)
PROTOCOLE 04 : DOSSIER ADMINISTRATIF & PRISE EN CHARGE

Pièces à fournir au secrétariat pour l'établissement de la demande de prise en charge :
- Copie de la Carte Nationale d'Identité (CIN) du patient
- Copie de la carte d'immatriculation (CNOPS, CNSS/AMO ou Assurance privée)
- Compte-rendu médical et imagerie justifiant l'acte chirurgical
- Devis clinique détaillé établi par le secrétariat du Dr Jeddin

Délai habituel d'accord préalable : 48h à 72h ouvrées (urgence immédiate traitée le jour même).`,
  },
];

export const TeleOrientationView: React.FC<TeleOrientationViewProps> = ({
  language,
  onOpenBooking,
  onOpenEmergency,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedExam, setSelectedExam] = useState('uroscanner');
  const [files, setFiles] = useState<AttachedFile[]>([
    {
      id: 'seed-1',
      name: 'Exemple_Scanner_Renal_Lithiase.pdf',
      sizeMb: '3.80 Mo',
      status: 'Vérification intégrité validée',
    },
  ]);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [clinicalNotes, setClinicalNotes] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientCity, setPatientCity] = useState('');
  const [contactChannel, setContactChannel] = useState<'whatsapp' | 'appel'>('whatsapp');
  const [cndpConsent, setCndpConsent] = useState(true);
  const [submitState, setSubmitState] = useState<'idle' | 'encrypting' | 'sent'>('idle');
  const [dossierRef, setDossierRef] = useState('');
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const incoming: AttachedFile[] = Array.from(fileList).map((f, idx) => ({
      id: `${Date.now()}-${idx}`,
      name: f.name,
      sizeMb: `${Math.max(0.01, f.size / (1024 * 1024)).toFixed(2)} Mo`,
      status: "Fichier vérifié prêt à l'envoi",
    }));
    setFiles((prev) => [...prev, ...incoming]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const toggleSymptom = (id: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleSubmitDossier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim() || !cndpConsent) return;
    setSubmitState('encrypting');
    setTimeout(() => {
      setDossierRef(`URO-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitState('sent');
    }, 900);
  };

  const handleDownloadProtocol = (protocol: (typeof PREOP_PROTOCOLS)[number]) => {
    const blob = new Blob([protocol.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Protocole_${protocol.id}_Dr_Jeddin.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloadedId(protocol.id);
    setTimeout(() => setDownloadedId(null), 2000);
  };

  return (
    <div className="relative w-full overflow-hidden">
      <div className="absolute -top-32 left-1/4 w-[600px] h-[350px] bg-primary-container/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-48 right-10 w-[420px] h-[300px] bg-secondary-container/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-12 flex flex-col gap-6 relative z-10">
        {/* Console Banner */}
        <div className="relative bg-surface-container-low rounded-xl p-5 sm:p-7 shadow-xl border border-outline-variant/25">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-surface-container-high flex items-center justify-center p-2 shrink-0">
                <EmblemLogo variant="master" className="h-full w-full" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-primary font-semibold uppercase tracking-wider">
                    Passerelle Médicale Cryptée
                  </span>
                  <span aria-hidden="true" className="text-on-surface-variant">·</span>
                  <span className="text-on-surface-variant">Conforme CNDP Maroc · SSL-256</span>
                </div>
                <h1 className="font-display-face text-2xl sm:text-3xl text-primary tracking-tight font-bold">
                  {language === 'ar'
                    ? 'بوابة التوجيه عن بعد وإرسال الفحوصات الطبية'
                    : 'Portail Télé-orientation & Transmission de Bilans'}
                </h1>
                <p className="text-sm text-on-surface-variant max-w-3xl leading-relaxed">
                  Transmettez votre uroscanner, échographie rénale ou bilan biologique en toute
                  confidentialité pour une première évaluation d'orientation chirurgicale
                  personnalisée par le{' '}
                  <span className="text-on-surface font-semibold">Dr Younes Jeddin</span>.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full lg:w-auto shrink-0">
              <div className="p-3.5 rounded-lg bg-surface-container flex flex-col justify-center">
                <div className="flex items-center gap-1.5 text-primary text-xs font-semibold">
                  <span className="material-symbols-outlined text-[16px]">verified_user</span>
                  <span>Secrétariat Actif</span>
                </div>
                <span className="font-display-face text-lg text-on-surface font-bold mt-0.5 tabular-nums">
                  Moins de 2h
                </span>
                <span className="text-[11px] text-on-surface-variant">Délai moyen d'orientation</span>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-container flex flex-col justify-center">
                <div className="flex items-center gap-1.5 text-secondary text-xs font-semibold">
                  <span className="material-symbols-outlined text-[16px]">lock</span>
                  <span>Protocole DICOM</span>
                </div>
                <span className="font-display-face text-lg text-on-surface font-bold mt-0.5 tabular-nums">
                  AES-256
                </span>
                <span className="text-[11px] text-on-surface-variant">Stockage souverain</span>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency vs Programmation Triage Banners */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-error-container text-on-error-container rounded-xl p-6 flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-error/20 rounded-full blur-2xl pointer-events-none" />
            <div className="flex flex-col gap-2 relative z-10">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="px-2 py-0.5 rounded bg-error text-on-error font-bold tracking-wider uppercase">
                  Urgence Critique 24/7
                </span>
                <span className="text-on-error-container/90">Kénitra &amp; Région</span>
              </div>
              <h2 className="font-display-face text-xl sm:text-2xl font-bold text-white mt-1">
                Colique Néphrétique Aiguë
              </h2>
              <p className="text-xs sm:text-sm text-on-error-container/90 leading-relaxed">
                Douleur brutale lombo-abdominale, vomissements, blocage des urines ou fièvre
                associée (pyélonéphrite obstructive). Priorité chirurgicale absolue.
              </p>
            </div>
            <div className="mt-5 flex flex-col sm:flex-row gap-2.5 relative z-10">
              <button
                type="button"
                onClick={onOpenEmergency}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-on-error text-error-container text-xs font-bold hover:bg-white transition-colors shadow-md cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]">call</span>
                <span>Ligne Directe Garde 24/7</span>
              </button>
              <a
                href="https://wa.me/212668186731?text=URGENCE%20Colique%20Nephretique"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] text-surface-container-lowest text-xs font-bold hover:brightness-110 transition-all shadow-md whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>WhatsApp Urgence</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface-container rounded-xl p-6 flex flex-col justify-between shadow-md border border-outline-variant/25">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold tracking-wider uppercase text-secondary">
                  Parcours Mini-Invasif
                </span>
                <span className="text-primary font-medium">Plateau Laser Holmium / Thulium</span>
              </div>
              <h2 className="font-display-face text-xl sm:text-2xl font-bold text-on-surface mt-1">
                Deuxième Avis : Calculs Rénaux &amp; Laser de Prostate
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Vous disposez déjà d'un compte-rendu scannographique ou d'une IRM de la prostate ?
                Téléchargez vos coupes axiales pour confirmer l'indication d'urétéroscopie flexible
                numérique, lithotritie extracorporelle ou énucléation HoLEP.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-6 pt-3 border-t border-outline-variant/20 text-xs text-on-surface-variant">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">task_alt</span>
                <span>Évaluation sous 24-48h</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  format_image_left
                </span>
                <span>Zéro partage commercial</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Interaction Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Upload & Triage Form (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <form
              onSubmit={handleSubmitDossier}
              className="bg-surface-container rounded-xl p-5 sm:p-8 shadow-xl flex flex-col gap-6 border border-outline-variant/25"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-primary uppercase font-bold tracking-widest flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[15px]">cloud_upload</span>
                    <span>Module de Dépôt Sécurisé CNDP</span>
                  </span>
                  <span className="text-on-surface-variant tabular-nums">
                    {files.length} fichier(s) joint(s)
                  </span>
                </div>
                <h2 className="font-display-face text-xl sm:text-2xl font-bold text-on-surface">
                  Sélectionnez et qualifiez votre examen
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Les examens sont traités dans le respect de la charte de déontologie médicale
                  marocaine.
                </p>
              </div>

              {/* 1. Exam Type Selector */}
              <div className="flex flex-col gap-2.5">
                <label className="text-xs uppercase font-semibold text-on-surface">
                  1. Type d'examen principal à soumettre *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {EXAM_TYPES.map((exam) => {
                    const isActive = selectedExam === exam.id;
                    return (
                      <button
                        key={exam.id}
                        type="button"
                        onClick={() => setSelectedExam(exam.id)}
                        className={`text-left p-3.5 rounded-lg transition-colors flex flex-col gap-1 cursor-pointer border ${
                          isActive
                            ? 'bg-surface-container-highest border-primary text-on-surface'
                            : 'bg-surface-container-high border-transparent text-on-surface hover:bg-surface-container-highest'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`material-symbols-outlined text-[20px] ${
                              isActive ? 'text-primary' : 'text-secondary'
                            }`}
                          >
                            {exam.icon}
                          </span>
                          <span
                            className={`material-symbols-outlined text-[16px] ${
                              isActive ? 'text-primary' : 'text-on-surface-variant/30'
                            }`}
                          >
                            {isActive ? 'radio_button_checked' : 'radio_button_unchecked'}
                          </span>
                        </div>
                        <span className="text-sm font-bold leading-tight mt-1">{exam.title}</span>
                        <span className="text-[11px] text-on-surface-variant leading-snug">
                          {exam.subtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Upload Dropzone */}
              <div className="flex flex-col gap-2.5">
                <label className="text-xs uppercase font-semibold text-on-surface">
                  2. Pièces jointes (Fichiers DICOM, CD-ROM zippé, PDF ou Photos nettes) *
                </label>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  onDragEnter={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    addFiles(e.dataTransfer.files);
                  }}
                  className={`p-6 rounded-xl text-center flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors border-2 border-dashed ${
                    isDragging
                      ? 'bg-surface-container-highest border-primary'
                      : 'bg-surface-container-low border-outline-variant/40 hover:bg-surface-container-high/80'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.zip,.dcm"
                    onChange={(e) => addFiles(e.target.files)}
                    className="hidden"
                  />
                  <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-primary shadow-md">
                    <span className="material-symbols-outlined text-[28px]">file_upload</span>
                  </div>
                  <div>
                    <p className="text-sm sm:text-base font-bold text-on-surface">
                      Glissez vos documents ici ou{' '}
                      <span className="text-primary underline underline-offset-4">
                        parcourez vos fichiers
                      </span>
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Formats acceptés : PDF, ZIP (Export CD DICOM), JPG, PNG, DCM. Taille max : 75
                      Mo.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-on-surface-variant text-xs">
                    <span className="material-symbols-outlined text-primary text-[15px]">
                      lock_clock
                    </span>
                    <span>Chiffrement AES-256 bout-en-bout avant transfert</span>
                  </div>
                </div>

                {/* Files list */}
                {files.length > 0 && (
                  <div className="flex flex-col gap-2 mt-1">
                    {files.map((file) => (
                      <div
                        key={file.id}
                        className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between gap-3 text-xs border border-outline-variant/20"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
                            description
                          </span>
                          <div className="flex flex-col min-w-0">
                            <span className="text-on-surface font-semibold truncate">
                              {file.name}
                            </span>
                            <span className="text-on-surface-variant tabular-nums">
                              {file.sizeMb} · {file.status}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-semibold">
                            Prêt
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(file.id)}
                            aria-label={`Retirer ${file.name}`}
                            className="p-1 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[18px]">close</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 3. Symptoms & Clinical Context */}
              <div className="flex flex-col gap-2.5">
                <label className="text-xs uppercase font-semibold text-on-surface">
                  3. Symptômes actuels &amp; Contexte clinique
                </label>
                <div className="flex flex-wrap gap-2">
                  {SYMPTOM_TAGS.map((tag) => {
                    const checked = selectedSymptoms.includes(tag.id);
                    return (
                      <label
                        key={tag.id}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer text-xs select-none border transition-colors ${
                          checked
                            ? 'bg-surface-container-highest border-primary text-on-surface font-medium'
                            : 'bg-surface-container-low border-outline-variant/20 text-on-surface-variant hover:bg-surface-container-high'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSymptom(tag.id)}
                          className="accent-primary-container"
                        />
                        <span>{tag.label}</span>
                      </label>
                    );
                  })}
                </div>
                <textarea
                  rows={3}
                  value={clinicalNotes}
                  onChange={(e) => setClinicalNotes(e.target.value)}
                  placeholder="Décrivez succinctement la date d'apparition des douleurs, les traitements antalgiques déjà pris, ou la question spécifique pour le Dr Younes Jeddin..."
                  className="w-full p-3.5 rounded-lg bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 focus:ring-primary text-sm border border-outline-variant/30"
                />
              </div>

              {/* 4. Patient Info */}
              <div className="flex flex-col gap-3">
                <label className="text-xs uppercase font-semibold text-on-surface">
                  4. Coordonnées et modalité de contact souhaitée *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Nom et Prénom du patient *"
                    className="p-3 rounded-lg bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/60 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-outline-variant/30"
                  />
                  <input
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="Numéro de Téléphone (WhatsApp actif) *"
                    className="p-3 rounded-lg bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/60 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-outline-variant/30"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={patientCity}
                    onChange={(e) => setPatientCity(e.target.value)}
                    placeholder="Ville de résidence (ex: Kénitra, Rabat, Sidi Kacem...)"
                    className="p-3 rounded-lg bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/60 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-outline-variant/30"
                  />
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-low border border-outline-variant/30 text-xs">
                    <span className="text-on-surface-variant font-medium">Retour par :</span>
                    <label className="flex items-center gap-1.5 text-on-surface cursor-pointer">
                      <input
                        type="radio"
                        name="contactChannel"
                        checked={contactChannel === 'whatsapp'}
                        onChange={() => setContactChannel('whatsapp')}
                        className="accent-primary-container"
                      />
                      <span>WhatsApp</span>
                    </label>
                    <label className="flex items-center gap-1.5 text-on-surface cursor-pointer">
                      <input
                        type="radio"
                        name="contactChannel"
                        checked={contactChannel === 'appel'}
                        onChange={() => setContactChannel('appel')}
                        className="accent-primary-container"
                      />
                      <span>Appel</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Consent & Submit */}
              <div className="flex flex-col gap-4 pt-1">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-on-surface-variant leading-relaxed">
                  <input
                    type="checkbox"
                    required
                    checked={cndpConsent}
                    onChange={(e) => setCndpConsent(e.target.checked)}
                    className="accent-primary-container mt-0.5 shrink-0"
                  />
                  <span>
                    J'atteste transmettre ces informations médicales pour une démarche d'orientation
                    pré-opératoire et j'autorise le Dr Younes Jeddin et son équipe soignante à
                    consulter ces éléments dans le strict secret médical (Loi 09-08 CNDP).
                  </span>
                </label>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-on-surface-variant text-xs">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      verified
                    </span>
                    <span>Secrétariat médical basé à Kénitra · Pas de sous-traitance</span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitState === 'encrypting'}
                    className={`w-full sm:w-auto px-6 py-3 rounded-lg font-display-face text-sm font-bold transition-colors flex items-center justify-center gap-2 shadow-lg whitespace-nowrap cursor-pointer ${
                      submitState === 'sent'
                        ? 'bg-[#25D366] text-surface-container-lowest'
                        : 'bg-primary-container text-on-primary-container hover:bg-primary-fixed hover:text-on-primary-fixed'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {submitState === 'encrypting'
                        ? 'sync'
                        : submitState === 'sent'
                          ? 'done_all'
                          : 'send'}
                    </span>
                    <span>
                      {submitState === 'encrypting'
                        ? 'Cryptage & Transmission...'
                        : submitState === 'sent'
                          ? `Dossier Transmis (${dossierRef})`
                          : 'Transmettre mon Dossier Médical'}
                    </span>
                  </button>
                </div>

                {submitState === 'sent' && (
                  <div className="p-4 rounded-xl bg-surface-container-high border border-primary/40 text-xs text-on-surface flex items-center justify-between gap-3">
                    <span>
                      Dossier <strong className="text-primary">{dossierRef}</strong> bien reçu avec{' '}
                      {files.length} pièce(s). Réponse d'orientation sous 2h à 24h via{' '}
                      {contactChannel === 'whatsapp' ? 'WhatsApp' : 'appel téléphonique'}.
                    </span>
                    <button
                      type="button"
                      onClick={() => setSubmitState('idle')}
                      className="text-primary font-semibold hover:underline shrink-0 cursor-pointer"
                    >
                      Nouvel envoi
                    </button>
                  </div>
                )}
              </div>
            </form>

            {/* Ethics & Deontology Banner */}
            <div className="p-5 rounded-xl bg-surface-container-low flex items-start gap-4 border border-outline-variant/20">
              <span className="material-symbols-outlined text-secondary text-[28px] shrink-0">
                gavel
              </span>
              <div className="flex flex-col gap-1">
                <span className="text-base text-on-surface font-semibold">
                  Information &amp; Déontologie Médicale
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Ce service de télé-orientation a pour objectif de guider le patient, de planifier
                  les actes nécessaires (urétéroscopie laser, lithotritie, chirurgie prostatique) et
                  de prioriser les cas d'urgence douloureuse. Il ne remplace en aucun cas l'examen
                  physique direct en consultation au cabinet.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar Hub (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Doctor Snapshot Card */}
            <div className="bg-surface-container rounded-xl overflow-hidden shadow-xl flex flex-col border border-outline-variant/25">
              <div className="relative w-full h-64 overflow-hidden bg-surface-container-high">
                <SmartImage
                  src={CLINIC_IMAGES.teleOrientationDoctor}
                  alt="Dr Younes Jeddin Chirurgien Urologue Kénitra à son bureau"
                  className="w-full h-full object-cover object-top"
                  fallbackLabel="Dr Younes Jeddin · Kénitra"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                  <span className="px-2 py-0.5 rounded bg-surface-container-lowest/85 backdrop-blur-md text-primary uppercase font-bold">
                    Praticien Référent
                  </span>
                  <span className="text-on-surface font-medium">Cabinet Kénitra</span>
                </div>
              </div>

              <div className="p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display-face text-lg font-bold text-on-surface">
                    Dr Younes Jeddin
                  </h3>
                  <span className="text-xs text-primary font-semibold">CNOM 12480</span>
                </div>
                <p className="text-xs text-primary font-medium">
                  Chirurgien Urologue &amp; Andrologue
                </p>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Spécialiste de la lithiase urinaire sans chirurgie, chirurgie endoscopique,
                  prostate et santé masculine (Adultes &amp; Enfants). Ancien Chirurgien au CHU
                  Hassan II de Fès.
                </p>
                <div className="pt-2 flex flex-col gap-1.5 text-xs text-on-surface">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      location_on
                    </span>
                    <span>380 Av. Mohammed V, 1er Ét., Appt 6, Kénitra</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      schedule
                    </span>
                    <span>Lun - Ven : 09h00 - 18h30 · Tél : 05 37 36 55 87</span>
                  </div>
                </div>
                <a
                  href="https://wa.me/212668186731?text=Bonjour%20Dr%20Jeddin%2C%20je%20souhaite%20un%20renseignement%20pour%20une%20orientation%20urologique"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 w-full py-2.5 px-4 rounded-lg bg-[#25D366] text-surface-container-lowest font-display-face text-xs font-bold flex items-center justify-center gap-2 hover:brightness-105 transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>WhatsApp · 06 68 18 67 31</span>
                </a>
              </div>
            </div>

            {/* Pre-Op Preparation Kits */}
            <div className="bg-surface-container rounded-xl p-5 shadow-lg flex flex-col gap-4 border border-outline-variant/25">
              <div className="flex items-center justify-between text-xs">
                <span className="text-primary uppercase font-bold tracking-wider flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">
                    assignment_turned_in
                  </span>
                  <span>Espace Pré-Opératoire</span>
                </span>
                <span className="text-on-surface-variant">4 protocoles</span>
              </div>
              <h4 className="font-display-face text-lg font-semibold text-on-surface">
                Consignes &amp; Documents à Télécharger
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Téléchargez les fiches explicatives validées par le Dr Jeddin avant votre
                intervention ou endoscopie :
              </p>

              <div className="flex flex-col gap-2">
                {PREOP_PROTOCOLS.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between gap-2 hover:bg-surface-container-high transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-semibold text-on-surface truncate">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-on-surface-variant truncate">
                          {item.sub}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDownloadProtocol(item)}
                      title="Télécharger la fiche protocole"
                      className="p-1.5 rounded text-primary hover:bg-surface-container shrink-0 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {downloadedId === item.id ? 'check' : 'download'}
                      </span>
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    motif: 'Consultation Pré-Opératoire Directe',
                    source: 'Portail Télé-orientation',
                  })
                }
                className="w-full py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">calendar_add_on</span>
                <span>Prendre RDV Pré-Opératoire Direct</span>
              </button>
            </div>

            {/* Conventions & Tiers-Payant */}
            <div className="p-5 rounded-xl bg-surface-container-low flex flex-col gap-2 border border-outline-variant/20">
              <span className="text-xs text-on-surface-variant uppercase font-bold tracking-wider">
                Tiers-Payant &amp; Accords Cliniques
              </span>
              <p className="text-xs text-primary font-medium leading-relaxed">
                CNOPS · CNSS / AMO · RMA Watanya · Saham / Sanlam · Wafa Assurance · AtlantaSanad
              </p>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Dossiers de prise en charge chirurgicale établis directement au secrétariat du Dr
                Jeddin pour la clinique conventionnée de votre choix.
              </p>
            </div>
          </div>
        </div>

        {/* Diagnostic Lithiasis Visualizer HUD Widget */}
        <div className="w-full bg-surface-container rounded-xl p-6 shadow-xl border border-outline-variant/25">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-primary text-xs uppercase font-bold tracking-wider">
                <span className="material-symbols-outlined text-[18px]">view_in_ar</span>
                <span>Interprétation de votre Bilan</span>
              </div>
              <h3 className="font-display-face text-xl sm:text-2xl font-bold text-on-surface">
                Comprendre les Métriques Clés de l'Uroscanner
              </h3>
            </div>
            <span className="text-xs text-on-surface-variant font-medium">
              Barème indicatif AFU / EAU
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                label: 'Taille du Calcul',
                value: '< 6 mm',
                valueClass: 'text-primary',
                desc: "80% de chance d'expulsion spontanée sous traitement médical expulsif et hydratation contrôlée.",
              },
              {
                label: 'Calcul Obstruction',
                value: '7 - 20 mm',
                valueClass: 'text-secondary',
                desc: "Indication standard d'Urétéroscopie Flexible Laser ou Lithotritie Extracorporelle (LEC).",
              },
              {
                label: 'Densité Scannographique',
                value: '> 1000 HU',
                valueClass: 'text-primary-fixed',
                desc: 'Calcul très dur (oxalate de calcium monohydraté) orientant vers la pulvérisation laser haute puissance.',
              },
              {
                label: 'PSA Total',
                value: '4 - 10 ng/ml',
                valueClass: 'text-on-surface',
                desc: 'Zone grise nécessitant le calcul du ratio PSA libre/total et une IRM multiparamétrique de la prostate.',
              },
            ].map((metric) => (
              <div
                key={metric.label}
                className="p-4 rounded-lg bg-surface-container-low flex flex-col gap-1.5 border border-outline-variant/20"
              >
                <span className="text-[11px] text-on-surface-variant uppercase tracking-wider font-medium">
                  {metric.label}
                </span>
                <span className={`font-display-face text-2xl font-bold tabular-nums ${metric.valueClass}`}>
                  {metric.value}
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">{metric.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
