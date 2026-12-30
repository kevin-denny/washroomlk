import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetricsStrip from './components/MetricsStrip';
import HtrBentoGrid from './components/HtrBentoGrid';
import ComparisonTable from './components/ComparisonTable';
import ProcessTimeline from './components/ProcessTimeline';
import Applications from './components/Applications';
import FooterQuote from './components/FooterQuote';
import InspectionModal from './components/InspectionModal';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const scrollToForm = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onBookInspection={openModal} />

      <main>
        <Hero onBookInspection={openModal} />
        <MetricsStrip />
        <HtrBentoGrid />
        <ComparisonTable />
        <ProcessTimeline />
        <Applications />
      </main>

      <FooterQuote />

      <InspectionModal
        isOpen={modalOpen}
        onClose={closeModal}
        onScrollToForm={scrollToForm}
      />

      <WhatsAppButton />
    </div>
  );
}

