import { Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Phone,
  Truck,
  Navigation,
  Car,
  MessageCircle,
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import WhatsAppFloat from '../../components/common/WhatsAppFloat';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const LANDMARKS = [
  {
    title: 'Kahalgaon & NH-33 Access',
    detail: 'Easily reachable from Kahalgaon town and NH-33 via Ram Pur / Nayachak road.',
  },
  {
    title: 'Plus Code: 78J7+C7 Ram Pur',
    detail: 'Search "Moon Light The Farm Retreat" or Plus Code 78J7+C7 on Google Maps for exact turn-by-turn navigation.',
  },
  {
    title: 'Family Parking & Orchard Entry',
    detail: 'Spacious on-site parking available for families, birthday groups, and wedding guests.',
  },
];

export default function LocationPage() {
  const { settings } = useRestaurant();

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.restaurantName}, I need help with directions to reach the venue.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5]">
      <Navbar />

      {/* 1. Warm Crimson Hero Banner */}
      <section className="relative pt-36 pb-20 bg-[#240907] text-white text-center overflow-hidden">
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
            Location &amp; Directions
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-200 max-w-xl mx-auto leading-relaxed">
            Ram Pur, Nayachak, Bihar 813222 &mdash; nestled inside a peaceful 100+ tree mango orchard near Kahalgaon.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* 2. Clean Hairline Location Directory (No Boxy Cards) */}
        <section className="py-16 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="border-y border-stone-300/80 divide-y lg:divide-y-0 lg:divide-x divide-stone-300/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            <div className="py-7 sm:px-6 lg:pl-0">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-red-700 mb-3">
                <MapPin className="w-4 h-4" />
                <span>01 • Address</span>
              </div>
              <p className="font-sans text-base font-bold text-stone-900 leading-snug">
                Ram Pur, Nayachak, Bihar 813222
              </p>
              <p className="text-xs text-stone-500 mt-1.5">
                Google Plus Code: <span className="font-mono text-stone-700">78J7+C7 Ram Pur</span>
              </p>
            </div>

            <div className="py-7 sm:px-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-red-700 mb-3">
                <Clock className="w-4 h-4" />
                <span>02 • Hours</span>
              </div>
              <ul className="space-y-1.5 text-sm text-stone-600">
                {settings.openingHours.map((slot) => (
                  <li key={slot.days} className="flex justify-between gap-3">
                    <span>{slot.days}</span>
                    <span className="font-semibold text-stone-900">
                      {slot.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="py-7 sm:px-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-red-700 mb-3">
                <Phone className="w-4 h-4" />
                <span>03 • Bookings</span>
              </div>
              <a
                href={`tel:${settings.phone}`}
                className="inline-block font-sans text-lg font-bold text-stone-900 hover:text-red-700 transition-colors"
              >
                {settings.phone}
              </a>
              <p className="text-xs text-stone-500 mt-1.5">
                Table reservations, birthdays &amp; destination marriages
              </p>
            </div>

            <div className="py-7 sm:px-6 lg:pr-0">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-red-700 mb-3">
                <Truck className="w-4 h-4" />
                <span>04 • Delivery</span>
              </div>
              <p className="font-sans text-base font-bold text-stone-900">
                Up to 10 Kilometres
              </p>
              <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
                Prepaid home delivery on all available dishes (T&amp;C apply).
              </p>
            </div>
          </div>
        </section>

        {/* 3. Full-Width Map */}
        <section className="w-full h-[440px] sm:h-[500px] bg-stone-100 border-y border-stone-200 overflow-hidden">
          <iframe
            title="Moon Light The Farm Retreat Location"
            src="https://maps.google.com/maps?q=Moon+Light+The+Farm+Retreat,+Ram+Pur,+Nayachak,+Bihar+813222&z=15&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>

        {/* 4. How to Reach & Landmarks (Warm Light + Blush Cards) */}
        <section className="py-16 lg:py-20 bg-white border-t border-stone-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-red-700 font-bold mb-2">
                  Travel Guide
                </p>
                <h2 className="font-sans text-3xl font-bold text-stone-900">
                  How to Reach Us
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={settings.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-700 hover:bg-red-800 text-white text-sm font-semibold px-6 py-2.5 shadow-xs transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Start Navigation
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-200 hover:border-red-300 bg-white text-stone-800 text-sm font-semibold px-5 py-2.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LANDMARKS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#FCF7F5] border border-red-100/90 p-6 transition hover:border-red-200 hover:shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 text-red-700 flex items-center justify-center mb-4">
                    <Car className="w-5 h-5" />
                  </div>
                  <h3 className="font-sans text-base font-bold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-red-700 hover:text-red-900"
              >
                Want to book a table before arriving? Reserve now &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
