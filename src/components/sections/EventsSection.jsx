import { ArrowRight, Cake, CheckCircle2, Heart, Sparkles } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const CELEBRATIONS = [
  {
    icon: Cake,
    tag: 'Birthdays',
    image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=900&q=80',
    title: 'Birthday Celebrations',
    desc: 'Private mango-orchard lawn seating, custom multi-cuisine menu, and dedicated space for kids & family.',
    highlights: ['Private Orchard Lawn', 'Custom Family Menu', 'Decor Friendly'],
  },
  {
    icon: Heart,
    tag: 'Anniversaries',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
    title: 'Anniversary Dinners',
    desc: 'Warm evening lights, quiet orchard privacy, and curated Indian, Mughlai & Tandoori platters.',
    highlights: ['Warm Evening Lights', 'Curated Dining', 'Private Table Setup'],
  },
  {
    icon: Sparkles,
    tag: 'Weddings',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80',
    title: 'Destination Marriages',
    desc: 'Sprawling 100+ tree orchard venue ideal for haldi, mehendi, reception dinners, and family gatherings.',
    highlights: ['100+ Tree Venue', 'Haldi & Mehendi', 'Full Catering'],
  },
];

export default function EventsSection() {
  const { settings } = useRestaurant();

  return (
    <section id="events" className="border-t border-stone-200/70 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-2 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-red-700/40" />
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-red-700">
              Celebrations &amp; Events
            </p>
            <span className="h-px w-8 bg-red-700/40" />
          </div>
          <h2 className="font-sans text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Make Every Celebration <span className="text-red-700">Unforgettable</span>
          </h2>
          <p className="mt-3 text-sm text-stone-600 sm:text-base">
            From intimate birthday dinners to destination weddings, turn every family gathering into a cherished memory amidst 100+ mango trees.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CELEBRATIONS.map((pkg) => {
            const Icon = pkg.icon;
            const pkgUrl = buildWhatsAppUrl(
              settings.whatsappNumber,
              `Hello ${settings.restaurantName}! I'd like to inquire about ${pkg.title}.`
            );

            return (
              <div
                key={pkg.title}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/80 bg-[#FBF9F5] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-stone-100">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-700 shadow-xs">
                      {pkg.tag}
                    </span>
                    <span className="absolute bottom-3 right-4 flex h-10 w-10 items-center justify-center rounded-xl bg-red-700 text-white shadow-md">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="font-sans text-xl font-bold text-stone-900">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {pkg.desc}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-stone-200/70 pt-4">
                      {pkg.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-stone-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-red-700" />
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
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-red-200/80 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-red-700 transition-colors hover:border-red-700 hover:bg-red-700 hover:text-white"
                  >
                    Inquire on WhatsApp
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

