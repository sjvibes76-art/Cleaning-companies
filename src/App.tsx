import React, { useCallback, useEffect, useState } from 'react';
import type { FrequencyId, ServiceTypeId } from './utils/pricing';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { DiscountModal } from './components/DiscountModal';
import { HomePage, type QuickQuotePrefill } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PricingPage } from './pages/PricingPage';
import { QuotePage, type QuotePrefillState } from './pages/QuotePage';
import { CommercialPage } from './pages/CommercialPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ServiceAreasPage } from './pages/ServiceAreasPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { BlogPage } from './pages/BlogPage';
import { ToolsPage } from './pages/ToolsPage';
import { FaqPage } from './pages/FaqPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function getInitialPath(): string {
  if (typeof window === 'undefined') return '/';
  const hash = window.location.hash.replace(/^#/, '');
  if (hash && hash.startsWith('/')) return hash;
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefillState>({});
  const [quoteKey, setQuoteKey] = useState(0);

  // Session-only React state for the 10% off welcome modal
  const [discountOpen, setDiscountOpen] = useState(false);
  const [hasShownDiscountThisSession, setHasShownDiscountThisSession] = useState(false);

  const navigate = useCallback((path: string) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    setCurrentPath(normalized);
    if (typeof window !== 'undefined') {
      window.location.hash = `#${normalized}`;
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace(/^#/, '') || '/';
      setCurrentPath(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Trigger 10% off modal once per session after ~40% scroll OR 20 seconds dwell (never interrupt /quote checkout)
  useEffect(() => {
    if (hasShownDiscountThisSession || currentPath === '/quote') return;

    const timer = window.setTimeout(() => {
      setHasShownDiscountThisSession(true);
      setDiscountOpen(true);
    }, 20000);

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const scrollRatio = window.scrollY / docHeight;
      if (scrollRatio >= 0.4) {
        setHasShownDiscountThisSession(true);
        setDiscountOpen(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasShownDiscountThisSession, currentPath]);

  const startQuoteWithPrefill = (prefill: QuotePrefillState) => {
    setQuotePrefill((prev) => ({ ...prev, ...prefill }));
    setQuoteKey((k) => k + 1);
    navigate('/quote');
  };

  const handleHeroQuote = (quick: QuickQuotePrefill) => {
    startQuoteWithPrefill(quick);
  };

  const handleBookTier = (serviceType: ServiceTypeId, frequency: FrequencyId) => {
    startQuoteWithPrefill({ serviceType, frequency });
  };

  const handleApplyPromoFromModal = (code: string) => {
    startQuoteWithPrefill({ promoCode: code });
  };

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return <HomePage onNavigate={navigate} onStartQuote={handleHeroQuote} />;
    }
    if (currentPath === '/services' || currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '').replace('/services', '');
      return (
        <ServicesPage
          activeSlug={slug || undefined}
          onNavigate={navigate}
          onSelectServiceToQuote={(serviceType) => startQuoteWithPrefill({ serviceType })}
        />
      );
    }
    if (currentPath === '/pricing') {
      return <PricingPage onBookTier={handleBookTier} onNavigate={navigate} />;
    }
    if (currentPath === '/quote') {
      return <QuotePage key={quoteKey} prefill={quotePrefill} onNavigate={navigate} />;
    }
    if (currentPath === '/commercial') {
      return <CommercialPage />;
    }
    if (currentPath === '/gallery') {
      return <GalleryPage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/areas') {
      return <ServiceAreasPage onBookZip={(zip) => startQuoteWithPrefill({ zip })} />;
    }
    if (currentPath === '/reviews') {
      return <ReviewsPage onNavigate={navigate} />;
    }
    if (currentPath === '/blog' || currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '').replace('/blog', '');
      return <BlogPage activeSlug={slug || undefined} onNavigate={navigate} />;
    }
    if (currentPath === '/tools') {
      return <ToolsPage onStartQuote={(prefill) => startQuoteWithPrefill(prefill)} />;
    }
    if (currentPath === '/faq') {
      return <FaqPage onNavigate={navigate} />;
    }
    if (currentPath === '/careers') {
      return <CareersPage />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    if (currentPath === '/legal') {
      return <LegalPage />;
    }
    return <HomePage onNavigate={navigate} onStartQuote={handleHeroQuote} />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1E293B]">
      <Header currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">{renderPage()}</main>

      <Footer
        onNavigate={navigate}
        onOpenDiscountModal={() => {
          setHasShownDiscountThisSession(true);
          setDiscountOpen(true);
        }}
      />

      <FloatingActions currentPath={currentPath} onNavigate={navigate} />

      <DiscountModal
        isOpen={discountOpen}
        onClose={() => setDiscountOpen(false)}
        onApplyPromo={handleApplyPromoFromModal}
      />
    </div>
  );
}
