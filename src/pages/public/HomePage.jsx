import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import WhatsAppFloat from '../../components/common/WhatsAppFloat';
import HeroSection from '../../components/sections/HeroSection';
import AboutSection from '../../components/sections/AboutSection';
import MenuSection from '../../components/sections/MenuSection';
import OffersSection from '../../components/sections/OffersSection';
import GallerySection from '../../components/sections/GallerySection';
// import EventsSection from '../../components/sections/EventsSection';
// import TestimonialsSection from '../../components/sections/TestimonialsSection';
import LocationSection from '../../components/sections/LocationSection';
import ContactSection from '../../components/sections/ContactSection';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <OffersSection />
        <GallerySection />
        {/* <EventsSection /> */}
        {/* <TestimonialsSection /> */}
        <ContactSection />
        <LocationSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

