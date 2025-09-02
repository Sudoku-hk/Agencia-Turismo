import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from './components/ui/toaster';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import ToursSection from './components/sections/ToursSection';
import PackagesSection from './components/sections/PackagesSection';
import ReservationsSection from './components/sections/ReservationsSection';
import WhyChooseUsSection from './components/sections/WhyChooseUsSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/layout/Footer';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    tour: '',
    date: '',
    people: '1',
    name: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toursData = [
    {
      id: 1,
      name: "Viaja por Machupicchu",
      description: "Explora la biodiversidad más rica del planeta en una experiencia única de 5 días.",
      price: "$1,299",
      duration: "5 días",
      image: "Lush Amazon rainforest with exotic wildlife and indigenous guides"
    },
    {
      id: 2,
      name: "Safari Africano Premium",
      description: "Observa los Big Five en su hábitat natural con alojamiento de lujo.",
      price: "$2,899",
      duration: "7 días",
      image: "African safari with elephants and lions in golden savanna sunset"
    },
    {
      id: 3,
      name: "Islas Paradisíacas del Caribe",
      description: "Relájate en playas de arena blanca y aguas cristalinas turquesas.",
      price: "$1,799",
      duration: "6 días",
      image: "Tropical Caribbean beach with crystal clear turquoise water and palm trees"
    },
    {
      id: 4,
      name: "Expedición al Himalaya",
      description: "Trekking hacia el campamento base del Everest con guías expertos.",
      price: "$3,499",
      duration: "14 días",
      image: "Majestic Himalayan mountains with snow-capped peaks and trekking paths"
    },
    {
      id: 5,
      name: "Cultura Japonesa Auténtica",
      description: "Sumérgete en tradiciones milenarias, templos y gastronomía única.",
      price: "$2,199",
      duration: "8 días",
      image: "Traditional Japanese temple with cherry blossoms and Mount Fuji"
    },
    {
      id: 6,
      name: "Aurora Boreal en Islandia",
      description: "Presencia el espectáculo natural más impresionante del mundo.",
      price: "$2,599",
      duration: "5 días",
      image: "Northern lights dancing over Icelandic landscape with glaciers"
    }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="scroll-smooth">
      <Helmet>
        <title>Aventura Global - Descubre el Mundo de una Manera Única</title>
        <meta name="description" content="Agencia de turismo innovadora que ofrece experiencias únicas y auténticas alrededor del mundo. Tours personalizados, aventuras extremas y viajes culturales." />
        <meta property="og:title" content="Aventura Global - Descubre el Mundo de una Manera Única" />
        <meta property="og:description" content="Agencia de turismo innovadora que ofrece experiencias únicas y auténticas alrededor del mundo. Tours personalizados, aventuras extremas y viajes culturales." />
      </Helmet>

      <Toaster />

      <Navbar 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
        scrolled={scrolled} 
        scrollToSection={scrollToSection} 
      />
      <HeroSection scrollToSection={scrollToSection} />
      <ToursSection 
        tours={toursData} 
        setFormData={setFormData}
        scrollToSection={scrollToSection} 
      />
      <PackagesSection />
      <ReservationsSection 
        toursData={toursData}
        formData={formData}
        setFormData={setFormData}
      />
      <WhyChooseUsSection />
      <ContactSection />
      <Footer scrollToSection={scrollToSection} />
    </div>
  );
}

export default App;