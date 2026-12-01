import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BookingPrefill, Language, ScreenId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { BookingModal } from './components/BookingModal';
import { EmergencyModal } from './components/EmergencyModal';
import { HomeView } from './screens/HomeView';

const ProstateHolepView = lazy(() =>
  import('./screens/ProstateHolepView').then((m) => ({ default: m.ProstateHolepView }))
);
const CalculsLaserView = lazy(() =>
  import('./screens/CalculsLaserView').then((m) => ({ default: m.CalculsLaserView }))
);
const AndrologieView = lazy(() =>
  import('./screens/AndrologieView').then((m) => ({ default: m.AndrologieView }))
);
const Atlas3DView = lazy(() =>
  import('./screens/Atlas3DView').then((m) => ({ default: m.Atlas3DView }))
);
const TeleOrientationView = lazy(() =>
  import('./screens/TeleOrientationView').then((m) => ({ default: m.TeleOrientationView }))
);
const HonorairesCabinetView = lazy(() =>
  import('./screens/HonorairesCabinetView').then((m) => ({ default: m.HonorairesCabinetView }))
);
const BrandIdentityView = lazy(() =>
  import('./screens/BrandIdentityView').then((m) => ({ default: m.BrandIdentityView }))
);

export function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [language, setLanguage] = useState<Language>('fr');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>(undefined);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuota = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const handleOpenBooking = (prefill?: BookingPrefill) => {
    setBookingPrefill(prefill);
    setBookingOpen(true);
  };

  const isSpecialtyScreen =
    activeScreen === 'holep' || activeScreen === 'calculs' || activeScreen === 'andrologie';

  const routeFallback = (
    <div className="min-h-[60vh] w-full flex flex-col items-center justify-center gap-3 text-primary">
      <div className="h-10 w-10 rounded-xl bg-surface-container-high border border-primary/35 flex items-center justify-center">
        <span className="material-symbols-outlined text-[22px]">biotech</span>
      </div>
      <span className="font-display-face text-xs uppercase tracking-widest text-on-surface-variant">
        {language === 'ar' ? 'جاري تحميل الوحدة الطبية...' : 'Chargement du module clinique...'}
      </span>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Navbar
          activeScreen={activeScreen}
          onNavigate={setActiveScreen}
          language={language}
          onToggleLanguage={setLanguage}
          onOpenBooking={() => handleOpenBooking()}
          onOpenEmergency={() => setEmergencyOpen(true)}
        />

        <main className="flex-1 w-full pt-16 md:pt-20">
          {gmpQuotaExceeded && (
            <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-16 md:top-20 z-40 shadow-sm">
              <span>
                Google Maps Platform quota reached. If you are the app owner, visit{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 hover:text-amber-800"
                >
                  maps developer site
                </a>{' '}
                for instructions to update your account.
              </span>
            </div>
          )}
          {isSpecialtyScreen && (
            <div className="w-full bg-surface-container-low border-b border-outline-variant/25 px-4 md:px-8 py-2">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-display-face uppercase tracking-wider text-on-surface-variant font-semibold">
                  {language === 'ar' ? 'الأقطاب الجراحية :' : 'Pôles Cliniques :'}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      {
                        id: 'holep',
                        labelFr: 'Prostate & Laser HoLEP',
                        labelAr: 'البروستات HoLEP',
                      },
                      {
                        id: 'calculs',
                        labelFr: 'Calculs Rénaux & Laser Holmium',
                        labelAr: 'حصى الكلى والليزر',
                      },
                      {
                        id: 'andrologie',
                        labelFr: 'Andrologie Confidentielle',
                        labelAr: 'طب الذكورة السري',
                      },
                    ] as { id: ScreenId; labelFr: string; labelAr: string }[]
                  ).map((tab) => {
                    const selected = activeScreen === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setActiveScreen(tab.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`relative px-3 py-1.5 rounded-lg text-xs font-display-face transition-colors cursor-pointer ${
                          selected
                            ? 'text-on-primary-container font-bold'
                            : 'bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="specialty-tab-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-lg bg-primary-container -z-0"
                          />
                        )}
                        <span className="relative z-10">
                          {language === 'ar' ? tab.labelAr : tab.labelFr}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <Suspense fallback={routeFallback}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScreen}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeScreen === 'home' && (
                  <HomeView
                    language={language}
                    onNavigate={setActiveScreen}
                    onOpenBooking={handleOpenBooking}
                    onOpenEmergency={() => setEmergencyOpen(true)}
                    quotaExceeded={gmpQuotaExceeded}
                  />
                )}
                {activeScreen === 'holep' && (
                  <ProstateHolepView
                    language={language}
                    onNavigate={setActiveScreen}
                    onOpenBooking={handleOpenBooking}
                  />
                )}
                {activeScreen === 'calculs' && (
                  <CalculsLaserView
                    language={language}
                    onNavigate={setActiveScreen}
                    onOpenBooking={handleOpenBooking}
                    onOpenEmergency={() => setEmergencyOpen(true)}
                  />
                )}
                {activeScreen === 'andrologie' && <AndrologieView language={language} />}
                {activeScreen === 'atlas' && (
                  <Atlas3DView
                    language={language}
                    onNavigate={setActiveScreen}
                    onOpenBooking={handleOpenBooking}
                  />
                )}
                {activeScreen === 'tele-orientation' && (
                  <TeleOrientationView
                    language={language}
                    onOpenBooking={handleOpenBooking}
                    onOpenEmergency={() => setEmergencyOpen(true)}
                  />
                )}
                {activeScreen === 'honoraires' && (
                  <HonorairesCabinetView
                    language={language}
                    onNavigate={setActiveScreen}
                    onOpenBooking={handleOpenBooking}
                    quotaExceeded={gmpQuotaExceeded}
                  />
                )}
                {activeScreen === 'brand' && <BrandIdentityView language={language} />}
              </motion.div>
            </AnimatePresence>
          </Suspense>
        </main>

        <Footer
          onNavigate={setActiveScreen}
          onOpenBooking={() => handleOpenBooking()}
          onOpenEmergency={() => setEmergencyOpen(true)}
          language={language}
        />

        <MobileBottomBar
          activeScreen={activeScreen}
          onNavigate={setActiveScreen}
          onOpenEmergency={() => setEmergencyOpen(true)}
          language={language}
        />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          prefill={bookingPrefill}
        />

        <EmergencyModal
          isOpen={emergencyOpen}
          onClose={() => setEmergencyOpen(false)}
          onNavigate={setActiveScreen}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
