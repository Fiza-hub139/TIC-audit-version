// src/App.jsx
import { lazy, Suspense, useEffect } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { contactInformation, socialLinks } from './data/contactData';

const About = lazy(() => import('./pages/About'));
const Programs = lazy(() => import('./pages/Programs'));
const Internships = lazy(() => import('./pages/Internships'));
const Consultation = lazy(() => import('./pages/Consultation'));
const Workshops = lazy(() => import('./pages/Workshops'));
const Contact = lazy(() => import('./pages/Contact'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function buildFooterContact(info) {
  return {
    email: info?.email?.status === 'verified' ? info.email.href || info.email.value : '',
    phone: info?.phone?.status === 'verified' ? info.phone.href || info.phone.value : '',
    location: info?.location?.status === 'verified' ? info.location.value : '',
  };
}

function buildFooterSocials(links) {
  if (!Array.isArray(links)) return [];

  return links
    .filter((item) => item && item.enabled && typeof item.url === 'string' && item.url.trim())
    .map((item) => ({
      key: (item.id || item.platform || '').toLowerCase(),
      label: item.platform || item.id,
      url: item.url.trim(),
    }));
}

export default function App() {
  const { pathname } = useLocation();
  const footerContact = buildFooterContact(contactInformation);
  const footerSocials = buildFooterSocials(socialLinks);

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip text-[#3F4143]">
      <ScrollToTop />
      <Header />

      <main id="main-content" className="w-full flex-1">
        <ErrorBoundary key={pathname}>
        <Suspense fallback={<div role="status" aria-label="Loading" className="mx-auto grid max-w-7xl gap-6 p-8 md:grid-cols-3">{[1, 2, 3].map((i) => <div key={i} className="h-80 animate-pulse rounded-3xl bg-[#F5F9F8]" />)}</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="/workshops" element={<Workshops />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
        </ErrorBoundary>
      </main>

      <Chatbot />
      <Footer
        contact={footerContact}
        socialLinks={footerSocials}
      />
    </div>
  );
}