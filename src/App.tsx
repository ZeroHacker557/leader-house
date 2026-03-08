import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { LanguageProvider } from './i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Courses from './components/Courses';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import RegistrationModal from './components/RegistrationModal';
import NotFound from './components/NotFound';

// Extract the main landing page into a separate component for cleaner routing
function MainLanding() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <>
      <Navbar onOpenModal={openModal} />
      <Hero onOpenModal={openModal} />
      <Features />
      <Gallery />
      <Courses />
      <Testimonials />
      <Footer />
      <RegistrationModal isOpen={modalOpen} onClose={closeModal} />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: '"Inter", sans-serif',
            borderRadius: '12px',
            padding: '14px 20px',
          },
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLanding />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
