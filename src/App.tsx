import { lazy, Suspense } from 'react';
import { Toaster } from 'sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/layout/ScrollToTop';
import ErrorBoundary from '@/components/features/ErrorBoundary';
import Index from '@/pages/Index';
import NotFound from '@/pages/NotFound';
import { useLanguage } from '@/hooks/useLanguage';
const Contact = lazy(() => import('@/pages/Contact'));
const Solution = lazy(() => import('@/pages/Solution'));

export default function App() {
  const { t, isArabic } = useLanguage();
  return <ErrorBoundary><TooltipProvider>
    <Toaster theme="dark" dir={isArabic ? 'rtl' : 'ltr'} position={isArabic ? 'top-left' : 'top-right'} richColors />
    <BrowserRouter><ScrollToTop />
      <a href="#page-content" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:p-4 focus:text-primary-foreground">{t('Skip to content')}</a>
      <Header /><div id="page-content" tabIndex={-1}>
        <Suspense fallback={<div role="status" className="shell flex min-h-[60vh] items-center justify-center py-20 text-accent">{t('Loading your next possibility...')}</div>}>
          <Routes><Route path="/" element={<Index />} /><Route path="/solutions/:slug" element={<Solution />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes>
        </Suspense>
      </div><Footer />
    </BrowserRouter>
  </TooltipProvider></ErrorBoundary>;
}
