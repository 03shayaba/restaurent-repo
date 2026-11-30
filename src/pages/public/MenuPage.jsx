import { useState, useMemo } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import WhatsAppFloat from '../../components/common/WhatsAppFloat';
import { useRestaurant } from '../../context/RestaurantContext';
import { MENU_CATEGORIES } from '../../data/initialData';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function MenuPage() {
  const { menuItems, settings } = useRestaurant();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [search, setSearch] = useState('');

  const categories = ['All', ...MENU_CATEGORIES];

  const groupedSections = useMemo(() => {
    const activeCats =
      selectedCategory === 'All' ? MENU_CATEGORIES : [selectedCategory];

    return activeCats
      .map((cat) => {
        const items = menuItems.filter((item) => {
          if (!item.inStock || item.category !== cat) return false;
          if (vegOnly && !item.isVeg) return false;
          if (search.trim()) {
            const q = search.toLowerCase();
            return (
              item.name.toLowerCase().includes(q) ||
              item.description.toLowerCase().includes(q)
            );
          }
          return true;
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [menuItems, selectedCategory, vegOnly, search]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5]">
      <Navbar />

      {/* Page Banner */}
      <section className="relative pt-32 pb-20 bg-stone-950 text-white text-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80"
          alt="Menu Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/75" />

        <div className="relative z-10 max-w-3xl mx-auto px-5">
          <div className="flex items-center justify-center gap-3 mb-2.5">
            <span className="w-8 h-px bg-red-500" />
            <p className="text-xs uppercase tracking-[0.24em] text-red-400 font-semibold">
              {settings.restaurantName}
            </p>
            <span className="w-8 h-px bg-red-500" />
          </div>
          <h1 className="font-sans text-4xl sm:text-5xl font-bold">
            Our Full Menu
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-200">
            Indian, Chinese, Mughlai, Tandooris &amp; Sweets — freshly prepared to order.
          </p>
        </div>

        {/* Organic Torn-Edge Bottom Divider */}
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

      <main className="flex-1 py-12 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        {/* Elevated Filter Bar */}
        <div className="bg-white border border-stone-200/90 rounded-2xl p-4 sm:p-5 shadow-xs mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-red-700 text-white shadow-xs'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search any dish..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-stone-200 bg-[#FBF9F5] text-sm focus:outline-none focus:border-red-700"
              />
            </div>

            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                vegOnly
                  ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                  : 'bg-white border-stone-200 text-stone-700 hover:border-stone-400'
              }`}
            >
              <span className="w-2.5 h-2.5 border border-emerald-600 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              </span>
              Pure Veg
            </button>
          </div>
        </div>

        {/* Dish Cards with Images */}
        {groupedSections.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-stone-200 text-stone-500 text-sm">
            No dishes match your filter.
          </div>
        ) : (
          <div className="space-y-14">
            {groupedSections.map(({ category, items }) => (
              <section key={category}>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-7 rounded-full bg-red-700" />
                    <h2 className="font-sans text-2xl sm:text-3xl font-bold text-stone-900">
                      {category}
                    </h2>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-red-50 text-red-700">
                    {items.length} Dishes
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {items.map((item) => {
                    const orderUrl = buildWhatsAppUrl(
                      settings.whatsappNumber,
                      `Hi ${settings.restaurantName}, I'd like to order: ${item.name} (${settings.currency}${item.price}/-).`
                    );

                    return (
                      <article
                        key={item.id}
                        className="group bg-white border border-stone-200/90 hover:border-red-300 rounded-xl p-4 flex items-center gap-4 shadow-xs hover:shadow-md transition-all duration-200"
                      >
                        {/* Dish Image */}
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden bg-stone-100 shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>

                        {/* Dish Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-3.5 h-3.5 border flex items-center justify-center shrink-0 ${
                                  item.isVeg
                                    ? 'border-emerald-700'
                                    : 'border-rose-700'
                                }`}
                                title={item.isVeg ? 'Pure Veg' : 'Non-Veg'}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    item.isVeg ? 'bg-emerald-700' : 'bg-rose-700'
                                  }`}
                                />
                              </span>
                              <h3 className="font-sans font-bold text-stone-900 text-base truncate">
                                {item.name}
                              </h3>
                            </div>

                            <span className="font-sans font-bold text-red-700 text-base shrink-0">
                              {settings.currency}
                              {item.price}/-
                            </span>
                          </div>

                          <p className="text-xs sm:text-sm text-stone-500 mt-1.5 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>

                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-[11px] uppercase tracking-wider text-stone-400 font-medium">
                              {item.isVeg ? 'Veg' : 'Non-Veg'}
                            </span>
                            <a
                              href={orderUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 px-3.5 py-1.5 rounded-md transition-colors"
                            >
                              Order
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        <p className="mt-12 text-xs text-stone-500 text-center">
          Home delivery available on all foods on a prepaid basis up to 10 kilometres from the venue (terms &amp; conditions apply).
        </p>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
