import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import WhatsAppFloat from '../../components/common/WhatsAppFloat';
import ContactSection from '../../components/sections/ContactSection';
import { useRestaurant } from '../../context/RestaurantContext';

export default function ContactPage() {
  const { settings } = useRestaurant();

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5]">
      <Navbar />

      {/* Warm Crimson Hero Banner */}
      <section className="relative pt-28 sm:pt-36 pb-14 sm:pb-20 bg-[#240907] text-white text-center overflow-hidden">
        <img
          src="/visit-dining.jpg"
          alt={settings.restaurantName}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#290907]/75 via-[#1f0706]/60 to-[#290907]/85" />

        <div className="relative z-10 max-w-3xl mx-auto px-5">
          <div className="flex items-center justify-center gap-3 mb-2.5">
            <span className="w-8 h-px bg-red-400" />
            <p className="text-xs uppercase tracking-[0.24em] text-red-300 font-semibold">
              {settings.restaurantName}
            </p>
            <span className="w-8 h-px bg-red-400" />
          </div>
          <h1 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight">
            Reservations &amp; Contact
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-200 max-w-xl mx-auto leading-relaxed">
            Book a table under our mango orchard, plan a family celebration, or reach us directly on WhatsApp.
          </p>
        </div>
      </section>

      <main className="flex-1">
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
