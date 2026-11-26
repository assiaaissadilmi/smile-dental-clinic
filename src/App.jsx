import { useState } from 'react';

const DENTAL_SERVICES = [
  {
    id: 'whitening',
    title: 'Blanchiment dentaire au laser',
    category: 'esthetic',
    categoryLabel: 'Esthétique',
    duration: '45 min',
    description:
      'Éclaircissement doux et maîtrisé pour raviver l’éclat naturel de l’émail tout en préservant le confort dentaire.',
  },
  {
    id: 'veneers',
    title: 'Facettes esthétiques du sourire',
    category: 'esthetic',
    categoryLabel: 'Esthétique',
    duration: '2 séances',
    description:
      'Harmonisation de la teinte et de la forme des dents pour un sourire équilibré et naturel.',
  },
  {
    id: 'cleaning',
    title: 'Détartrage & polissage dentaire',
    category: 'care',
    categoryLabel: 'Soins & Prévention',
    duration: '30 min',
    description:
      'Élimination en douceur du tartre et de la plaque avec polissage final pour des gencives saines.',
  },
  {
    id: 'fillings',
    title: 'Soin des caries & obturations esthétiques',
    category: 'care',
    categoryLabel: 'Soins & Prévention',
    duration: '40 min',
    description:
      'Restauration discrète à la teinte de la dent naturelle afin de protéger et renforcer la structure dentaire.',
  },
  {
    id: 'root-canal',
    title: 'Traitement endodontique des racines',
    category: 'care',
    categoryLabel: 'Soins & Prévention',
    duration: '60 min',
    description:
      'Prise en charge ciblée et apaisante visant à soulager la douleur et conserver la dent naturelle.',
  },
  {
    id: 'implants-ortho',
    title: 'Implantologie & orthodontie',
    category: 'implant-ortho',
    categoryLabel: 'Implant & Ortho',
    duration: 'Plan sur mesure',
    description:
      'Remplacement durable des dents absentes et alignement progressif des dents selon un plan clinique adapté.',
  },
];

function ServiceIllustration({ id }) {
  switch (id) {
    case 'veneers':
      return (
        <svg
          viewBox="0 0 320 112"
          className="w-full h-24 rounded-xl bg-emerald-50/75 dark:bg-slate-900/75 border border-emerald-600/10 dark:border-emerald-400/10"
          role="img"
          aria-label="Illustration facettes esthétiques du sourire"
        >
          <rect x="92" y="28" width="42" height="58" rx="14" fill="#ffffff" stroke="#0d9488" strokeWidth="3" />
          <rect x="139" y="24" width="42" height="64" rx="14" fill="#ffffff" stroke="#0d9488" strokeWidth="3" />
          <rect x="186" y="28" width="42" height="58" rx="14" fill="#ffffff" stroke="#0d9488" strokeWidth="3" />
          <path d="M103 40 V72 M150 36 V74 M197 40 V72" stroke="#5eead4" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'cleaning':
      return (
        <svg
          viewBox="0 0 320 112"
          className="w-full h-24 rounded-xl bg-cyan-50/75 dark:bg-slate-900/75 border border-cyan-600/10 dark:border-cyan-400/10"
          role="img"
          aria-label="Illustration détartrage et polissage dentaire"
        >
          <rect x="86" y="34" width="82" height="16" rx="8" fill="#0d9488" />
          <rect x="164" y="28" width="38" height="28" rx="6" fill="#ffffff" stroke="#0f766e" strokeWidth="2.5" />
          <line x1="174" y1="30" x2="174" y2="54" stroke="#14b8a6" strokeWidth="2" />
          <line x1="183" y1="30" x2="183" y2="54" stroke="#14b8a6" strokeWidth="2" />
          <line x1="192" y1="30" x2="192" y2="54" stroke="#14b8a6" strokeWidth="2" />
          <circle cx="222" cy="42" r="5" fill="#2dd4bf" opacity="0.8" />
          <circle cx="236" cy="34" r="3.5" fill="#10b981" opacity="0.8" />
          <circle cx="232" cy="54" r="4" fill="#0d9488" opacity="0.7" />
        </svg>
      );
    case 'fillings':
      return (
        <svg
          viewBox="0 0 320 112"
          className="w-full h-24 rounded-xl bg-teal-50/75 dark:bg-slate-900/75 border border-teal-600/10 dark:border-teal-400/10"
          role="img"
          aria-label="Illustration soin des caries et obturation esthétique"
        >
          <path
            d="M148 22 C132 22 121 32 121 49 C121 65 128 80 133 102 C135 111 143 112 147 103 L152 88 C154 84 166 84 168 88 L173 103 C177 112 185 111 187 102 C192 80 199 65 199 49 C199 32 188 22 172 22 Z"
            fill="#ffffff"
            stroke="#0f766e"
            strokeWidth="3"
          />
          <path d="M146 34 Q160 28 174 34 L168 48 H152 Z" fill="#99f6e4" stroke="#0d9488" strokeWidth="2" />
          <path
            d="M154 41 L158 45 L167 36"
            fill="none"
            stroke="#0f766e"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'root-canal':
      return (
        <svg
          viewBox="0 0 320 112"
          className="w-full h-24 rounded-xl bg-emerald-50/75 dark:bg-slate-900/75 border border-emerald-600/10 dark:border-emerald-400/10"
          role="img"
          aria-label="Illustration traitement endodontique des racines"
        >
          <path
            d="M146 20 C130 20 120 30 120 46 C120 62 127 78 131 102 C133 110 141 110 145 101 L150 84 C153 78 167 78 170 84 L175 101 C179 110 187 110 189 102 C193 78 200 62 200 46 C200 30 190 20 174 20 Z"
            fill="#ffffff"
            stroke="#0f766e"
            strokeWidth="3"
          />
          <path d="M142 84 L138 100 M178 84 L182 100" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" />
          <circle cx="160" cy="44" r="8" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2" />
        </svg>
      );
    case 'implants-ortho':
      return (
        <svg
          viewBox="0 0 320 112"
          className="w-full h-24 rounded-xl bg-cyan-50/75 dark:bg-slate-900/75 border border-cyan-600/10 dark:border-cyan-400/10"
          role="img"
          aria-label="Illustration implant dentaire et alignement orthodontique"
        >
          <rect x="136" y="22" width="48" height="32" rx="11" fill="#ffffff" stroke="#0f766e" strokeWidth="3" />
          <rect x="148" y="54" width="24" height="44" rx="4" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2.5" />
          <line x1="145" y1="64" x2="175" y2="64" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="145" y1="74" x2="175" y2="74" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="145" y1="84" x2="175" y2="84" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 320 112"
          className="w-full h-24 rounded-xl bg-teal-50/75 dark:bg-slate-900/75 border border-teal-600/10 dark:border-teal-400/10"
          role="img"
          aria-label="Illustration blanchiment dentaire éclatant"
        >
          <path
            d="M148 22 C132 22 121 32 121 49 C121 65 128 80 133 102 C135 111 143 112 147 103 L152 88 C154 84 166 84 168 88 L173 103 C177 112 185 111 187 102 C192 80 199 65 199 49 C199 32 188 22 172 22 C166 22 162 25 160 25 C158 25 154 22 148 22 Z"
            fill="#ffffff"
            stroke="#0d9488"
            strokeWidth="3"
          />
          <path d="M104 34 L107 41 L114 44 L107 47 L104 54 L101 47 L94 44 L101 41 Z" fill="#10b981" />
          <path d="M216 30 L218.5 36 L224 38.5 L218.5 41 L216 47 L213.5 41 L208 38.5 L213.5 36 Z" fill="#14b8a6" />
          <circle cx="160" cy="54" r="16" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="3 3" />
        </svg>
      );
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedService, setSelectedService] = useState(DENTAL_SERVICES[0].title);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState('Matin (08h30 - 11h30)');
  const [confirmation, setConfirmation] = useState(null);

  const filteredServices =
    activeCategory === 'all'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((item) => item.category === activeCategory);

  const handleSelectService = (title) => {
    setSelectedService(title);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggleTheme = () => {
    document.documentElement.classList.toggle('dark');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmation({
      name: patientName.trim(),
      phone: patientPhone.trim(),
      service: selectedService,
      timeSlot: preferredTime,
    });
    setPatientName('');
    setPatientPhone('');
  };

  return (
    <div className="min-h-screen relative">
      {/* لمسات خلفية ناعمة وهادئة */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
        <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-teal-300/25 dark:bg-teal-500/10 blur-3xl absolute -top-20 -right-20 animate-float-slow" />
        <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-emerald-200/35 dark:bg-emerald-400/10 blur-3xl absolute top-1/3 -left-24 animate-float-delayed" />
        <div className="w-72 h-72 rounded-full bg-cyan-200/25 dark:bg-cyan-500/10 blur-3xl absolute bottom-10 right-1/4" />
      </div>

      {/* شريط التنقل العلوي */}
      <header className="sticky top-0 z-40 border-b border-teal-900/10 dark:border-teal-200/10 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-500 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3c-2.5 0-4.5 1.3-5.6 3.2-.8 1.4-1.4 3.4-.9 5.6.4 1.9 1.3 4.6 2.1 7.2.3 1 1.6 1.2 2.1.3l1.2-2.2c.3-.5 1-.5 1.3 0l1.2 2.2c.5.9 1.8.7 2.1-.3.8-2.6 1.7-5.3 2.1-7.2.5-2.2-.1-4.2-.9-5.6C16.5 4.3 14.5 3 12 3z"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="block text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                Smile Dental Clinic
              </span>
              <span className="block text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                Clinique Dentaire Smile • Algérie
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-bold text-slate-600 dark:text-slate-300">
            <a href="#services" className="hover:text-teal-600 dark:hover:text-teal-300 transition-colors">
              Services
            </a>
            <a href="#booking" className="hover:text-teal-600 dark:hover:text-teal-300 transition-colors">
              Rendez-vous
            </a>
            <a href="#clinic-info" className="hover:text-teal-600 dark:hover:text-teal-300 transition-colors">
              Accès & Horaires
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              id="theme-toggle"
              type="button"
              onClick={handleToggleTheme}
              aria-label="Basculer entre le mode clair et le mode sombre"
              className="p-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-teal-800 dark:text-teal-200 border border-teal-700/15 dark:border-teal-300/15 transition-colors"
            >
              <svg className="w-4 h-4 hidden dark:block" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M7.05 7.05L5.636 5.636m12.728 0l-1.414 1.414M7.05 16.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              <svg className="w-4 h-4 block dark:hidden" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            </button>
            <a
              href="#booking"
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
            >
              Prendre RDV
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 dark:bg-teal-400/10 text-teal-800 dark:text-teal-200 text-xs font-bold border border-teal-600/20 dark:border-teal-300/20">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Soins dentaires apaisants & équipements modernes en Algérie</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Un sourire sain et éclatant <span className="text-teal-600 dark:text-teal-300">en toute sérénité</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                À <strong>Smile Dental Clinic (Clinique Dentaire Smile)</strong>, votre confort et votre sécurité sont au cœur de chaque visite : diagnostic précis, stérilisation rigoureuse et soins adaptés aux adultes comme aux enfants.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#booking"
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-sm font-extrabold shadow-md shadow-teal-600/15 transition-all"
                >
                  Réserver un rendez-vous
                </a>
                <a
                  href="#services"
                  className="px-6 py-3.5 rounded-2xl clinic-card text-slate-800 dark:text-slate-100 hover:border-teal-500/50 text-sm font-bold transition-all"
                >
                  Découvrir les soins
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4">
                <div className="clinic-card rounded-2xl p-4 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-teal-500/15 text-teal-700 dark:text-teal-300 flex items-center justify-center font-extrabold text-sm shrink-0">
                    ✓
                  </span>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white">Stérilisation certifiée</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Protocole d'hygiène strict</div>
                  </div>
                </div>
                <div className="clinic-card rounded-2xl p-4 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-extrabold text-sm shrink-0">
                    ✦
                  </span>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white">Imagerie & précision</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Équipements dentaires récents</div>
                  </div>
                </div>
                <div className="clinic-card rounded-2xl p-4 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 flex items-center justify-center font-extrabold text-sm shrink-0">
                    ♡
                  </span>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white">Approche douce</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Suivi attentif et rassurant</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="clinic-card rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-4">
                  <div>
                    <span className="text-xs font-bold text-teal-600 dark:text-teal-300">Clinique Dentaire Smile</span>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Santé & esthétique du sourire</h2>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                    RDV ouverts
                  </span>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-teal-50/90 via-emerald-50/70 to-cyan-50/90 dark:from-slate-900/90 dark:via-teal-950/50 dark:to-slate-900/90 border border-teal-600/15 dark:border-teal-400/15 p-3">
                  <svg
                    viewBox="0 0 420 190"
                    className="w-full h-40 sm:h-44 rounded-xl"
                    role="img"
                    aria-label="Illustration d'une dent saine protégée par un bouclier de soin et des instruments dentaires"
                  >
                    <defs>
                      <linearGradient id="heroToothGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="100%" stopColor="#e6fffa" />
                      </linearGradient>
                      <linearGradient id="heroShieldGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#0d9488" />
                        <stop offset="100%" stopColor="#10b981" />
                      </linearGradient>
                    </defs>
                    <circle cx="72" cy="44" r="24" fill="#14b8a6" fillOpacity="0.12" />
                    <circle cx="352" cy="148" r="32" fill="#10b981" fillOpacity="0.12" />
                    <path
                      d="M24 166 Q115 142 210 162 T396 152"
                      fill="none"
                      stroke="#0d9488"
                      strokeOpacity="0.2"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                    />
                    <g transform="translate(64, 42)">
                      <line x1="22" y1="54" x2="22" y2="112" stroke="#0f766e" strokeWidth="5" strokeLinecap="round" />
                      <circle cx="22" cy="30" r="22" fill="#ffffff" stroke="#0d9488" strokeWidth="4" />
                      <path d="M12 22 Q20 16 28 22" fill="none" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" />
                    </g>
                    <g transform="translate(162, 24)">
                      <path
                        d="M48 12 C28 12 14 25 14 46 C14 66 23 86 29 116 C32 130 42 134 47 121 L53 102 C55 97 61 97 63 102 L69 121 C74 134 84 130 87 116 C93 86 102 66 102 46 C102 25 88 12 68 12 C62 12 59 15 58 15 C57 15 54 12 48 12 Z"
                        fill="url(#heroToothGrad)"
                        stroke="#0f766e"
                        strokeWidth="3.5"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M32 32 C28 38 27 47 29 56"
                        fill="none"
                        stroke="#14b8a6"
                        strokeWidth="3"
                        strokeLinecap="round"
                        opacity="0.65"
                      />
                      <path d="M88 18 L90.5 24.5 L97 27 L90.5 29.5 L88 36 L85.5 29.5 L79 27 L85.5 24.5 Z" fill="#10b981" />
                    </g>
                    <g transform="translate(292, 46)">
                      <path
                        d="M28 6 L52 16 V38 C52 55 41 68 28 74 C15 68 4 55 4 38 V16 L28 6 Z"
                        fill="url(#heroShieldGrad)"
                      />
                      <path
                        d="M19 39 L25 45 L38 31"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </svg>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="p-3.5 rounded-2xl bg-teal-50/70 dark:bg-slate-900/70 flex items-center justify-between">
                    <span className="font-bold text-slate-700 dark:text-slate-200">Bilan & consultation initiale</span>
                    <span className="text-xs font-extrabold text-teal-700 dark:text-teal-300">Tous les jours</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-slate-900/70 flex items-center justify-between">
                    <span className="font-bold text-slate-700 dark:text-slate-200">Esthétique & harmonie du sourire</span>
                    <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">Rendu naturel</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-cyan-50/70 dark:bg-slate-900/70 flex items-center justify-between">
                    <span className="font-bold text-slate-700 dark:text-slate-200">Implantologie & orthodontie</span>
                    <span className="text-xs font-extrabold text-cyan-700 dark:text-cyan-300">Plans personnalisés</span>
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Sam – Jeu • 08h30 – 18h00</span>
                  <a href="#booking" className="font-extrabold text-teal-600 dark:text-teal-300 hover:underline">
                    Choisir un créneau →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* الخدمات */}
        <section id="services" className="py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-teal-600 dark:text-teal-300">
                Nos soins dentaires
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                Sélectionnez le soin adapté à vos besoins
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl">
                Cliquez sur un soin pour le présélectionner automatiquement dans le formulaire de prise de rendez-vous ci-dessous.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Catégories de soins dentaires">
              {[
                { key: 'all', label: 'Tous' },
                { key: 'esthetic', label: 'Esthétique' },
                { key: 'care', label: 'Soins & Prévention' },
                { key: 'implant-ortho', label: 'Implant & Ortho' },
              ].map((tab) => {
                const isActive = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveCategory(tab.key)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'clinic-card text-slate-700 dark:text-slate-200 hover:border-teal-500/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => {
              const isSelected = service.title === selectedService;
              return (
                <article
                  key={service.id}
                  onClick={() => handleSelectService(service.title)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectService(service.title);
                    }
                  }}
                  className={`service-item clinic-card rounded-3xl p-6 cursor-pointer flex flex-col justify-between gap-5 ${
                    isSelected
                      ? 'ring-2 ring-teal-500 border-teal-500 shadow-md shadow-teal-500/10'
                      : 'hover:border-teal-500/40'
                  }`}
                >
                  <div className="space-y-3">
                    <ServiceIllustration id={service.id} />

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="px-3 py-1 rounded-full bg-teal-500/10 dark:bg-teal-400/10 text-teal-700 dark:text-teal-300 text-xs font-bold">
                        {service.categoryLabel}
                      </span>
                      <span className="text-xs font-bold text-slate-400 dark:text-slate-500">{service.duration}</span>
                    </div>

                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{service.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{service.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs font-extrabold">
                    <span className={isSelected ? 'text-teal-600 dark:text-teal-300' : 'text-slate-500 dark:text-slate-400'}>
                      {isSelected ? '✓ Présélectionné dans le formulaire' : 'Cliquer pour sélectionner'}
                    </span>
                    <span className="text-teal-600 dark:text-teal-300">Réserver →</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* نموذج المواعيد */}
        <section id="booking" className="py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="clinic-card rounded-3xl p-6 sm:p-10 shadow-sm">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-teal-500/10 dark:bg-teal-400/10 text-teal-700 dark:text-teal-300 text-xs font-extrabold">
                  Réservation rapide
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                  Prenez rendez-vous chez <span className="text-teal-600 dark:text-teal-300">Smile Dental Clinic</span>
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Indiquez vos coordonnées, le soin souhaité et votre tranche horaire préférée ; notre équipe vous contactera pour confirmer votre venue.
                </p>

                <div className="p-4 rounded-2xl bg-teal-50/80 dark:bg-slate-900/80 border border-teal-600/15 dark:border-teal-400/15 space-y-1">
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400">Soin présélectionné :</div>
                  <div className="text-sm font-extrabold text-teal-800 dark:text-teal-200">{selectedService}</div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 bg-white/70 dark:bg-slate-900/60 p-5 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="patient-name" className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                        Nom complet *
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Ex. : Amira Boualam"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="patient-phone" className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                        Téléphone *
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        required
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        placeholder="05 / 06 / 07 XX XX XX XX"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="service-select" className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                        Soin souhaité *
                      </label>
                      <select
                        id="service-select"
                        required
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                      >
                        {DENTAL_SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="preferred-time" className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                        Créneau horaire préféré *
                      </label>
                      <select
                        id="preferred-time"
                        required
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                      >
                        <option value="Matin (08h30 - 11h30)">Matin (08h30 - 11h30)</option>
                        <option value="Milieu de journée (11h30 - 14h30)">Milieu de journée (11h30 - 14h30)</option>
                        <option value="Après-midi (14h30 - 18h00)">Après-midi (14h30 - 18h00)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-sm font-extrabold shadow-md shadow-teal-600/15 transition-all"
                  >
                    Confirmer la demande de rendez-vous
                  </button>

                  {confirmation && (
                    <div
                      className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-900 dark:text-emerald-200 text-sm leading-relaxed"
                      role="status"
                      aria-live="polite"
                    >
                      <div className="font-extrabold text-emerald-700 dark:text-emerald-300 mb-1">
                        Demande de rendez-vous enregistrée
                      </div>
                      <div>
                        Merci <strong>{confirmation.name}</strong>. Votre demande pour le soin{' '}
                        <strong>{confirmation.service}</strong> sur le créneau <strong>{confirmation.timeSlot}</strong> a
                        bien été prise en compte ; l'équipe de Smile Dental Clinic vous joindra au{' '}
                        <strong>{confirmation.phone}</strong> pour confirmer votre rendez-vous.
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* المعلومات والمواعيد */}
        <section id="clinic-info" className="py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="mb-10 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-teal-600 dark:text-teal-300">
              Infos pratiques
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Horaires d'ouverture & localisation
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="clinic-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-teal-500/15 text-teal-700 dark:text-teal-300 flex items-center justify-center font-extrabold">
                  🕒
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Heures d'accueil</h3>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-2.5 border-b border-slate-200/70 dark:border-slate-800">
                  <span className="font-bold text-slate-700 dark:text-slate-200">Samedi – Jeudi</span>
                  <span className="font-extrabold text-teal-700 dark:text-teal-300">08h30 – 18h00</span>
                </div>
                <div className="flex items-center justify-between py-2.5 border-b border-slate-200/70 dark:border-slate-800">
                  <span className="font-bold text-slate-700 dark:text-slate-200">Consultations & urgences dentaires</span>
                  <span className="font-bold text-slate-600 dark:text-slate-300">Selon disponibilités</span>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <span className="font-bold text-slate-700 dark:text-slate-200">Vendredi</span>
                  <span className="font-bold text-rose-600 dark:text-rose-400">Fermé</span>
                </div>
              </div>
            </div>

            <div className="clinic-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-extrabold">
                  📍
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Adresse & contact</h3>
              </div>

              <div className="space-y-3.5 text-sm">
                <div className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80">
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-bold">Adresse</div>
                  <div className="font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                    Quartier Ennour, Centre-Ville — Algérie
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80">
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-bold">Téléphone</div>
                    <div className="font-extrabold text-teal-700 dark:text-teal-300 mt-0.5">
                      +213 (0) 550 28 41 90
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80">
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-bold">E-mail</div>
                    <div className="font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                      contact@smiledental-dz.com
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-teal-900/10 dark:border-teal-200/10 py-8 px-4 sm:px-6 text-center sm:text-left">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <div className="font-extrabold text-slate-800 dark:text-slate-200">
            Smile Dental Clinic — Clinique Dentaire Smile
          </div>
          <div>Tous droits réservés © 2026</div>
        </div>
      </footer>
    </div>
  );
}