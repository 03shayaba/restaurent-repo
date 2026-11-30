import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl, formatPrice } from '../../utils/whatsapp';

export default function MenuSection() {
  const { menuItems, settings } = useRestaurant();

  const showcaseItems = useMemo(() => {
    const inStock = menuItems.filter((item) => item.inStock);
    const featured = inStock.filter((item) => item.featured);
    return (featured.length >= 5 ? featured : inStock).slice(0, 5);
  }, [menuItems]);

  return (
    <section
      id="menu"
      className="relative py-24 lg:py-28 bg-stone-950 text-white overflow-hidden"
    >
      {/* Dark Food Background with Gradient + Subtle Blur so Menu Circles Pop */}
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80"
        alt="Exotic Cuisines Background"
        className="absolute inset-0 w-full h-full object-cover object-center blur-[2px] scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black/90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(127,29,29,0.22)_0%,transparent_70%)]" />

      {/* Organic Torn-Edge Top Divider (matches AboutSection #FBF9F5) */}
      <div className="pointer-events-none absolute top-0 inset-x-0 z-10 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 36"
          preserveAspectRatio="none"
          className="w-full h-5 sm:h-7 block"
          fill="#FBF9F5"
        >
          <path d="M0,0 L1440,0 L1440,14 C1390,22 1350,8 1300,18 C1245,28 1200,10 1140,16 C1080,22 1030,6 970,19 C910,30 860,11 800,17 C740,23 690,7 630,18 C575,28 520,10 465,16 C405,22 355,6 295,19 C235,30 185,11 125,17 C75,23 35,9 0,18 Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Decorative Heading */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-10 h-px bg-red-500/70" />
            <span className="font-display italic text-lg sm:text-xl text-red-400">
              Delicious
            </span>
            <span className="w-10 h-px bg-red-500/70" />
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-wider text-white">
            The Menu
          </h2>
        </div>

        {/* 5-Column Circular Dish Showcase */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-8 lg:gap-6 items-start">
          {showcaseItems.map((item) => {
            const orderUrl = buildWhatsAppUrl(
              settings.whatsappNumber,
              `Hi ${settings.restaurantName}, I'd like to order: ${item.name} (${formatPrice(
                item.price,
                settings.currency
              )}).`
            );

            return (
              <a
                key={item.id}
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center text-center"
              >
                {/* Circular Dish Image with Highlighted Red Ring */}
                <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 rounded-full p-1 border-4 border-red-600 group-hover:border-red-400 group-hover:scale-105 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.75)] bg-stone-900 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>

                {/* Small Ornamental Divider */}
                <div className="mt-5 mb-2.5 flex items-center justify-center gap-1.5">
                  <span className="w-4 h-px bg-red-500/80" />
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span className="w-4 h-px bg-red-500/80" />
                </div>

                {/* Dish Title */}
                <h3 className="font-sans text-base sm:text-lg font-bold uppercase tracking-wide text-white group-hover:text-red-400 transition-colors leading-snug">
                  {item.name}
                </h3>

                {/* Clear Readable Description */}
                <p className="mt-2 text-sm text-stone-200 line-clamp-2 max-w-[220px] leading-relaxed">
                  {item.description}
                </p>

                {/* Price */}
                <span className="mt-3 text-xl font-extrabold text-red-400">
                  {formatPrice(item.price, settings.currency)}
                </span>
              </a>
            );
          })}
        </div>

        {/* Bottom Note & Full Menu Link */}
        <div className="mt-14 text-center space-y-4">
          <Link
            to="/menu"
            className="inline-block text-xs uppercase tracking-[0.18em] font-semibold px-7 py-3 rounded-md bg-red-700 hover:bg-red-600 text-white transition-colors"
          >
            View Full Menu
          </Link>
          <p className="text-xs text-stone-400">
            Home delivery available on all foods on a prepaid basis up to 10 kilometres from the venue (terms &amp; conditions apply).
          </p>
        </div>
      </div>

      {/* Organic Torn-Edge Bottom Divider (matches Popular Dishes #FBF9F5) */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 z-10 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 36"
          preserveAspectRatio="none"
          className="w-full h-5 sm:h-7 block"
          fill="#FBF9F5"
        >
          <path d="M0,36 L1440,36 L1440,18 C1390,10 1350,24 1300,14 C1245,5 1200,22 1140,16 C1080,10 1030,26 970,13 C910,3 860,21 800,15 C740,9 690,25 630,14 C575,5 520,22 465,16 C405,10 355,26 295,13 C235,3 185,21 125,15 C75,9 35,23 0,14 Z" />
        </svg>
      </div>
    </section>
  );
}
