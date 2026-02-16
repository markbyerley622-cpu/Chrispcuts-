import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Instagram from './components/Instagram';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import './App.css';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <div className="app">
      <Navbar onContactClick={openModal} />
      <main>
        <Hero onContactClick={openModal} />
        <Services onContactClick={openModal} />
        <Gallery />
        <Instagram />
        <Contact onContactClick={openModal} />
      </main>
      <Footer />
      <ContactModal isOpen={modalOpen} onClose={closeModal} />
    </div>
  );
}
