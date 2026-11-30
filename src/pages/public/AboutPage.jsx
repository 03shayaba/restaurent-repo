import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Leaf,
  MapPin,
  MessageCircle,
  PartyPopper,
  Phone,
  ShieldCheck,
  Trees,
  Truck,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import WhatsAppFloat from '../../components/common/WhatsAppFloat';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const STORY_HIGHLIGHTS = [
  { icon: Leaf, label: 'Natural Ambience' },
  { icon: UtensilsCrossed, label: 'Delicious Food' },
  { icon: Users, label: 'Perfect for Families' },
];

const PILLARS = [
  {
    icon: UtensilsCrossed,
    title: 'Dine-In & Outdoor Experience',
    desc: 'Enjoy freshly prepared meals under the peaceful shade of our mango orchard.',
  },
  {
    icon: PartyPopper,
    title: 'Events & Celebrations',
    desc: 'Dedicated lawn & venue setups for Birthdays, Anniversaries & Destination Marriages.',
  },
  {
    icon: Trees,
    title: '100+ Tree Orchard',
    desc: 'Relax in calm, green, and private surroundings away from the city rush.',
  },
  {
    icon: ShieldCheck,
    title: 'Family Friendly',
    desc: 'A safe, welcoming, and joyful retreat designed for families & kids of all ages.',
  },
];

const CUISINE_LIST = ['Indian', 'Chinese', 'Mughlai', 'Tandooris', 'Sweets'];

export default function AboutPage() {
  const { settings } = useRestaurant();

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.restaurantName}, I would like to inquire about a family visit or celebration.`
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

        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-px bg-red-400" />
            <p className="text-xs uppercase tracking-[0.24em] text-red-300 font-semibold">
              About Us
            </p>
            <span className="w-8 h-px bg-red-400" />
          </div>
          <h1 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight text-white">
            A Mango Orchard Retreat Built for Families &amp; Celebrations
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 leading-relaxed">
            {settings.tagline} &mdash; Ram Pur, Nayachak, Bihar.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* 2. Story & Asymmetric Photo Collage */}
        <section className="py-16 lg:py-24 bg-[#FBF9F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left: Photo Collage + Floating Happy Guests Badge */}
              <div className="lg:col-span-6 relative pb-10 sm:pb-12">
                <div className="w-[82%] rounded-2xl overflow-hidden bg-stone-200 aspect-[4/3.8] shadow-lg border border-stone-200/70">
                  <img
                    src="/aboutus.png"
                    alt={settings.restaurantName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Top-Right Floating Guests Badge */}
                <div className="absolute right-2 sm:right-6 top-4 flex items-center gap-3 rounded-2xl border border-stone-100 bg-white/95 px-4 py-2.5 shadow-md backdrop-blur-xs">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-700">
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-stone-900 leading-tight">
                      4.8 &#9733;
                    </p>
                    <p className="text-[11px] text-stone-500">Happy Guests</p>
                  </div>
                </div>

                {/* Bottom-Right Overlapping Photo */}
                <div className="absolute right-0 bottom-0 w-[46%] rounded-2xl overflow-hidden bg-stone-200 aspect-[4/3.6] border-[6px] border-[#FBF9F5] shadow-xl">
                  <img
                    src="/WhatsApp%20Image%202026-11-28%20at%2012.15.36%20PM%20(1).jpeg"
                    alt="Evening lantern at Moon Light The Farm Retreat"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right: Story Copy, 3 Feature Pills, and Rounded CTAs */}
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-px bg-red-700" />
                  <p className="text-xs uppercase tracking-[0.22em] text-red-700 font-bold">
                    About Us
                  </p>
                </div>
                <h2 className="font-sans text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
                  Where Nature, Privacy &amp; Good Food Come Together
                </h2>
                <p className="mt-4 text-stone-600 text-sm sm:text-base leading-relaxed">
                  {settings.aboutDescription}
                </p>
                <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
                  {settings.aboutSecondary}
                </p>

                {/* 3 Compact Feature Highlights */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {STORY_HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-2.5 rounded-xl bg-white border border-stone-200/75 px-3 py-2.5 shadow-2xs"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-xs font-semibold text-stone-800 leading-tight">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to="/menu"
                    className="inline-flex items-center gap-2 rounded-full bg-red-700 hover:bg-red-800 text-white text-sm font-semibold px-6 py-3 shadow-sm transition-colors"
                  >
                    Explore Full Menu
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-200 hover:border-red-300 bg-white text-stone-900 text-sm font-semibold px-6 py-3 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Why Families Love Moon Light (4 Clean Blush-White Cards) */}
        <section className="py-16 lg:py-20 bg-white border-y border-stone-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="flex items-center justify-center gap-3 mb-2">
                <span className="w-8 h-px bg-red-700/40" />
                <p className="text-[11px] uppercase tracking-[0.22em] text-red-700 font-bold">
                  Why Families Love Moon Light
                </p>
                <span className="w-8 h-px bg-red-700/40" />
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold text-stone-900">
                A Perfect Place for Every Occasion
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#FCF7F5] border border-red-100/90 p-6 text-center shadow-2xs transition hover:border-red-200 hover:shadow-md"
                  >
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-sans text-base font-bold text-stone-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Dark-Warm Exotic Cuisines Showcase Banner */}
        <section className="py-14 lg:py-16 bg-white">
          <div className="mx-auto max-w-[1520px] px-3 sm:px-5 lg:px-6">
            <div className="relative overflow-hidden rounded-2xl bg-[#1a0806] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/gal4.jpg';
                }}
                alt="Exotic cuisines at Moon Light The Farm Retreat"
                className="absolute inset-0 h-full w-full object-cover object-right opacity-75"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#1c0705] via-[#240a07]/90 to-black/20"
              />

              <div className="relative z-10 grid grid-cols-1 items-center gap-8 px-6 py-10 sm:px-10 md:grid-cols-12 md:py-12">
                <div className="md:col-span-6">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-px bg-red-500" />
                    <p className="text-[11px] uppercase tracking-[0.22em] text-amber-300/90 font-bold">
                      Our Collection
                    </p>
                  </div>
                  <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                    Let&apos;s Be Your Host for Exotic Cuisines
                  </h2>
                  <p className="mt-3 text-sm text-stone-300 leading-relaxed max-w-lg">
                    Every dish is prepared fresh to order &mdash; from street-style starters to royal curries, tandoor platters, and traditional sweets.
                  </p>

                  {/* Compact Cuisine Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {CUISINE_LIST.map((name) => (
                      <span
                        key={name}
                        className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-stone-100 backdrop-blur-xs"
                      >
                        {name}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to="/menu"
                      className="inline-flex items-center gap-2 rounded-full bg-red-700 hover:bg-red-600 text-white text-sm font-semibold px-6 py-2.5 shadow-sm transition-colors"
                    >
                      View Full Menu
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <span className="inline-flex items-center gap-1.5 text-xs text-stone-300">
                      <Truck className="w-4 h-4 text-amber-300" />
                      Prepaid delivery up to 10 km
                    </span>
                  </div>
                </div>
                <div className="hidden md:col-span-6 md:block" />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Soft Blush Closing Reservation Strip */}
        <section className="pb-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-red-50/75 border border-red-100 px-6 py-5 sm:px-8 sm:py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
              <div className="flex items-start sm:items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white border border-red-100 text-red-700 shadow-2xs">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-stone-900">
                    Ready to Plan a Family Dinner or Event?
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-stone-600">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-red-700" />
                      Ram Pur, Nayachak, Bihar 813222
                    </span>
                    <a
                      href={`tel:${settings.phone}`}
                      className="inline-flex items-center gap-1 font-semibold text-stone-800 hover:text-red-700"
                    >
                      <Phone className="w-3.5 h-3.5 text-red-700" />
                      {settings.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-red-700 hover:bg-red-800 text-white text-sm font-semibold px-6 py-2.5 shadow-sm transition-colors"
                >
                  Reserve Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
