import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cake,
  Check,
  CheckCircle2,
  Copy,
  Heart,
  MessageCircle,
  Sparkles,
  Tag,
  Truck,
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import WhatsAppFloat from '../../components/common/WhatsAppFloat';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const EVENT_PACKAGES = [
  {
    icon: Cake,
    tag: 'Birthdays',
    image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=900&q=80',
    title: 'Birthday Celebrations',
    desc: 'Private mango-orchard lawn seating, custom multi-cuisine menu, and dedicated space for kids & family games.',
    highlights: ['Private Orchard Lawn', 'Custom Kids & Family Menu', 'Decor Friendly'],
  },
  {
    icon: Heart,
    tag: 'Anniversaries',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
    title: 'Anniversary Dinners',
    desc: 'Warm evening lights, quiet orchard privacy, and curated Indian, Mughlai & Tandoori platters for couples and families.',
    highlights: ['Warm Evening Ambience', 'Curated Multi-Course Dining', 'Private Table Setup'],
  },
  {
    icon: Sparkles,
    tag: 'Weddings',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80',
    title: 'Destination Marriages',
    desc: 'Sprawling 100+ tree orchard venue ideal for intimate haldi, mehendi, reception dinners, and family gatherings.',
    highlights: ['100+ Tree Spacious Venue', 'Haldi, Mehendi & Receptions', 'Full Catering Support'],
  },
];

export default function OffersPage() {
  const { offers, settings } = useRestaurant();
  const [copiedId, setCopiedId] = useState(null);

  const activeOffers = offers.filter((o) => o.active);

  const handleCopy = (id, code) => {
    navigator.clipboard?.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const deliveryUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hi ${settings.restaurantName}, I'd like to place a prepaid home delivery order (within 10 km).`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5]">
      <Navbar />

      {/* 1. Warm Crimson Hero Banner (No heavy black, no jagged divider) */}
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
            Special Offers &amp; Packages
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-200 max-w-xl mx-auto leading-relaxed">
            Family dining deals, celebration packages, and prepaid home delivery offers &mdash; updated live from our Admin Panel.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* 2. Dynamic Offers Grid */}
        <section className="py-16 lg:py-20 bg-[#FBF9F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="flex items-center justify-center gap-3 mb-2">
                <span className="w-8 h-px bg-red-700/40" />
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-red-700 font-bold">
                  <Tag className="w-3.5 h-3.5" />
                  Current Deals
                </span>
                <span className="w-8 h-px bg-red-700/40" />
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold text-stone-900">
                Dining &amp; Seasonal Offers
              </h2>
            </div>

            {activeOffers.length === 0 ? (
              <div className="text-center py-14 bg-white rounded-2xl border border-dashed border-stone-200 text-stone-500 text-sm">
                No active offers right now. Check back soon or add one in the Admin Panel!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activeOffers.map((offer) => {
                  const claimUrl = buildWhatsAppUrl(
                    settings.whatsappNumber,
                    `Hi ${settings.restaurantName}, I'd like to claim "${offer.title}" (Code: ${offer.promoCode || 'N/A'}).`
                  );

                  return (
                    <div
                      key={offer.id}
                      className="group rounded-2xl bg-white border border-stone-200/80 overflow-hidden flex flex-col shadow-xs hover:shadow-lg hover:border-red-200 transition-all duration-300"
                    >
                      <div className="relative h-56 overflow-hidden bg-stone-100">
                        <img
                          src={offer.image}
                          alt={offer.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                        <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-red-700 text-white text-xs font-bold tracking-wide shadow-sm">
                          {offer.badge}
                        </span>
                        <span className="absolute bottom-3 left-4 text-[11px] uppercase tracking-wider text-white/95 font-medium">
                          {offer.validUntil}
                        </span>
                      </div>

                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="font-sans text-xl font-bold text-stone-900">
                          {offer.title}
                        </h3>
                        <p className="text-sm text-stone-600 mt-2 leading-relaxed flex-1">
                          {offer.description}
                        </p>

                        <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                          {offer.promoCode ? (
                            <button
                              type="button"
                              onClick={() => handleCopy(offer.id, offer.promoCode)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 hover:bg-red-100 border border-red-200/70 text-xs font-mono font-semibold text-red-800 cursor-pointer transition-colors"
                            >
                              {offer.promoCode}
                              {copiedId === offer.id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5 text-red-700" />
                              )}
                            </button>
                          ) : (
                            <span />
                          )}

                          <a
                            href={claimUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-red-700 hover:text-red-800 transition-colors"
                          >
                            Claim Now
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 3. Celebration & Event Packages (Soft Blush-White Cards) */}
        <section className="py-16 lg:py-20 bg-white border-y border-stone-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="flex items-center justify-center gap-3 mb-2">
                <span className="w-8 h-px bg-red-700/40" />
                <p className="text-[11px] uppercase tracking-[0.22em] text-red-700 font-bold">
                  Group &amp; Venue Packages
                </p>
                <span className="w-8 h-px bg-red-700/40" />
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold text-stone-900">
                Make Every Celebration <span className="text-red-700">Unforgettable</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {EVENT_PACKAGES.map((pkg) => {
                const Icon = pkg.icon;
                const pkgUrl = buildWhatsAppUrl(
                  settings.whatsappNumber,
                  `Hi ${settings.restaurantName}, I'd like to know about your ${pkg.title} package.`
                );

                return (
                  <div
                    key={pkg.title}
                    className="group rounded-2xl bg-white border border-stone-200/80 overflow-hidden flex flex-col justify-between shadow-xs transition-all duration-300 hover:border-red-200 hover:shadow-xl hover:-translate-y-1"
                  >
                    <div>
                      <div className="relative h-48 overflow-hidden bg-stone-100">
                        <img
                          src={pkg.image}
                          alt={pkg.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-700 shadow-xs backdrop-blur-xs">
                          {pkg.tag}
                        </span>
                        <span className="absolute bottom-3 right-4 w-10 h-10 rounded-xl bg-red-700 text-white flex items-center justify-center shadow-md">
                          <Icon className="w-5 h-5" />
                        </span>
                      </div>

                      <div className="p-6">
                        <h3 className="font-sans text-xl font-bold text-stone-900">
                          {pkg.title}
                        </h3>
                        <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                          {pkg.desc}
                        </p>

                        <ul className="mt-4 space-y-2 border-t border-stone-100 pt-4">
                          {pkg.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-xs font-medium text-stone-700"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-red-700 shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <a
                        href={pkgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-50 hover:bg-red-700 text-red-700 hover:text-white border border-red-200/80 hover:border-red-700 px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        Inquire for Package
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Soft Blush Prepaid Home Delivery Strip (No black background) */}
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-red-50/75 border border-red-100 px-6 py-6 sm:px-8 sm:py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-red-100 text-red-700 flex items-center justify-center shrink-0 shadow-2xs">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-red-700 font-bold">
                    Home Delivery (Up to 10 km)
                  </p>
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-stone-900 mt-1">
                    Order Fresh Dishes Straight to Your Home
                  </h3>
                  <p className="text-sm text-stone-600 mt-1.5">
                    Moon Light home delivers all available foods on a prepaid basis up to 10 kilometres from the venue (terms &amp; conditions apply).
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={deliveryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-700 hover:bg-red-800 text-white text-sm font-semibold px-6 py-2.5 shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp
                </a>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 hover:border-red-300 bg-white text-stone-800 text-sm font-semibold px-5 py-2.5 transition-colors"
                >
                  View Menu
                  <ArrowRight className="w-3.5 h-3.5" />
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
