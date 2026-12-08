import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { Footer } from './components/Footer';
import { type DockTheme, Header, type PageView } from './components/Header';
import { HomePage } from './components/HomePage';
import { PrivacyModal } from './components/PrivacyModal';
import { SchedulePage } from './components/SchedulePage';
import { VisitModal } from './components/VisitModal';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#horarios') {
      return 'schedule';
    }
    return 'home';
  });

  const [dockTheme, setDockTheme] = useState<DockTheme>('light');
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);
  const [visitModalOpen, setVisitModalOpen] = useState(false);
  const [visitModalPlan, setVisitModalPlan] = useState('Black Legend');
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.2,
  });

  useEffect(() => {
    if (activePage === 'home' && pendingSectionId) {
      const targetId = pendingSectionId;
      setPendingSectionId(null);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }, [activePage, pendingSectionId]);

  const handleNavigateHome = (sectionId?: string) => {
    if (activePage !== 'home') {
      setActivePage('home');
      setPendingSectionId(sectionId ?? 'inicio');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } else if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateSchedule = () => {
    setActivePage('schedule');
    setDockTheme('light');
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    });
  };

  const handleOpenVisitModal = (planName = 'Black Legend') => {
    setVisitModalPlan(planName);
    setVisitModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-[#f4f4f5]">
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[3px] bg-[#ffffff] mix-blend-difference origin-left z-50 pointer-events-none"
          aria-hidden="true"
        />
        <main className="flex-1">
          {activePage === 'home' ? (
            <HomePage
              onNavigateSchedule={handleNavigateSchedule}
              onOpenVisitModal={handleOpenVisitModal}
              onDockThemeChange={setDockTheme}
            />
          ) : (
            <SchedulePage
              onNavigateToVisit={() => handleOpenVisitModal('Black Legend')}
            />
          )}
        </main>

        <Footer
          activePage={activePage}
          onNavigateHome={handleNavigateHome}
          onNavigateSchedule={handleNavigateSchedule}
          onOpenPrivacy={() => setPrivacyModalOpen(true)}
        />

        <Header
          activePage={activePage}
          dockTheme={dockTheme}
          onNavigateHome={handleNavigateHome}
          onNavigateSchedule={handleNavigateSchedule}
          onOpenVisitModal={handleOpenVisitModal}
        />

        <VisitModal
          isOpen={visitModalOpen}
          initialPlan={visitModalPlan}
          onClose={() => setVisitModalOpen(false)}
          onOpenPrivacy={() => setPrivacyModalOpen(true)}
        />

        <PrivacyModal
          isOpen={privacyModalOpen}
          onClose={() => setPrivacyModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
