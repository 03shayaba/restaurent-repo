import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Flame,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import WhatsAppFloat from '../../components/common/WhatsAppFloat';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function DishDetailPage() {
  const { id } = useParams();
  const { menuItems, settings, cart, addToCart, updateCartQty, setCartOpen } =
    useRestaurant();

  const item = menuItems.find((m) => m.id === id);

  const relatedItems = useMemo(() => {
    if (!item) return [];
    return menuItems
      .filter((m) => m.inStock && m.category === item.category && m.id !== item.id)
      .slice(0, 4);
  }, [menuItems, item]);

  const pairingItems = useMemo(() => {
    if (!item) return [];
    return menuItems
      .filter(
        (m) =>
          m.inStock &&
          m.id !== item.id &&
          m.category !== item.category &&
          (m.featured || m.category === 'Sweets' || m.category === 'Indian Breads')
      )
      .slice(0, 4);
  }, [menuItems, item]);

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FBF9F5]">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center px-5 py-36 text-center">
          <h1 className="font-sans text-3xl font-bold text-stone-900">
            Dish Not Found
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            This dish may have been removed or is currently unavailable.
          </p>
          <Link
            to="/menu"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-red-700 px-6 py-3 text-sm font-semibold text-white hover:bg-red-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Full Menu
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const inCart = cart.find((c) => c.id === item.id);
  const directWhatsAppUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.restaurantName}! I'd like to order: ${item.name} (${settings.currency}${item.price}/-).`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5]">
      <Navbar />

      {/* Exact Navbar-Height Backdrop so Fixed White-Text Navbar Stays Crisp */}
      <div className="h-[68px] bg-[#240907]" aria-hidden="true" />

      {/* Clean Light Breadcrumb Bar */}
      <div className="border-b border-stone-200/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
            <Link to="/" className="hover:text-red-700 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/menu" className="hover:text-red-700 transition-colors">
              Menu
            </Link>
            <span>/</span>
            <span className="text-stone-700 font-medium">{item.category}</span>
            <span>/</span>
            <span className="text-red-700 font-semibold">{item.name}</span>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 self-start sm:self-auto text-xs font-semibold text-red-700 hover:text-red-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Menu
          </Link>
        </div>
      </div>

      <main className="flex-1 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Open 2-Column Editorial Product Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Large Photo with Soft Rose Backdrop */}
            <div className="relative lg:col-span-6">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-red-100/75 via-rose-50/60 to-amber-50/40"
              />
              <div className="relative overflow-hidden rounded-2xl border border-stone-200/70 bg-white shadow-lg aspect-[4/3]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-stone-900 shadow-sm backdrop-blur-xs">
                    <span
                      className={`flex h-3 w-3 items-center justify-center border ${
                        item.isVeg ? 'border-emerald-700' : 'border-rose-700'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.isVeg ? 'bg-emerald-700' : 'bg-rose-700'
                        }`}
                      />
                    </span>
                    {item.isVeg ? 'Pure Veg' : 'Non-Veg'}
                  </span>

                  {item.featured && (
                    <span className="rounded-full bg-red-700 px-3.5 py-1 text-xs font-bold text-white shadow-sm">
                      Bestseller
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Clean Typography, Highlights & Order Controls */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-8 h-px bg-red-700" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-700">
                  {item.category}
                </span>
              </div>

              <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900">
                {item.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="font-sans text-3xl font-extrabold text-red-700">
                  {settings.currency}
                  {item.price}/-
                </span>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {item.inStock ? 'Available Today' : 'Currently Unavailable'}
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-stone-600">
                {item.description}
              </p>

              {/* Service Highlights */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex items-center gap-2.5 rounded-2xl bg-white border border-stone-200/80 px-4 py-3 shadow-2xs">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700">
                    <Flame className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-stone-800">
                    Freshly Cooked
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl bg-white border border-stone-200/80 px-4 py-3 shadow-2xs">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700">
                    <Clock className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-stone-800">
                    Dine-In &amp; Takeaway
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl bg-white border border-stone-200/80 px-4 py-3 shadow-2xs">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700">
                    <Truck className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-stone-800">
                    Delivery (10 km)
                  </span>
                </div>
              </div>

              {/* Cart & WhatsApp Action Row */}
              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                {inCart ? (
                  <div className="flex items-center justify-between gap-3 rounded-full border border-red-200 bg-red-50 px-4 py-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, -1)}
                        aria-label="Decrease quantity"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-red-700 shadow-2xs hover:bg-red-700 hover:text-white transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-[24px] text-center text-sm font-bold text-red-900">
                        {inCart.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, 1)}
                        aria-label="Increase quantity"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-red-700 shadow-2xs hover:bg-red-700 hover:text-white transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCartOpen(true)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-red-700 px-4 py-1.5 text-xs font-bold text-white hover:bg-red-800"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      View Cart
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-red-700 hover:bg-red-800 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    Add to Order
                  </button>
                )}

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-200 hover:border-emerald-500 bg-white px-6 py-3.5 text-sm font-semibold text-stone-800 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Order on WhatsApp
                </a>
              </div>

              <p className="mt-5 text-xs text-stone-500">
                Prepaid home delivery available up to 10 km from Moon Light The Farm Retreat (T&amp;C apply).
              </p>
            </div>
          </div>

          {/* Related Dishes */}
          {relatedItems.length > 0 && (
            <section className="mt-16 pt-12 border-t border-stone-200/80">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-red-700 font-bold">
                    More in {item.category}
                  </p>
                  <h2 className="mt-1 font-sans text-2xl sm:text-3xl font-bold text-stone-900">
                    You May Also Like
                  </h2>
                </div>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-50 transition-colors"
                >
                  Full Menu
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {relatedItems.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/menu/${rel.id}`}
                    className="group rounded-2xl bg-white border border-stone-200/80 overflow-hidden shadow-2xs hover:shadow-lg hover:border-red-200 transition-all"
                  >
                    <div className="h-44 overflow-hidden bg-stone-100">
                      <img
                        src={rel.image}
                        alt={rel.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-sans text-sm font-bold text-stone-900 group-hover:text-red-700 transition-colors leading-snug">
                          {rel.name}
                        </h3>
                        <span className="shrink-0 text-sm font-bold text-red-700">
                          {settings.currency}
                          {rel.price}/-
                        </span>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs text-stone-500">
                        {rel.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Pair It With (Quick Add-Ons) */}
          {pairingItems.length > 0 && (
            <section className="mt-14 pt-12 border-t border-stone-200/80">
              <div className="mb-7">
                <p className="text-xs uppercase tracking-[0.2em] text-red-700 font-bold">
                  Complete Your Meal
                </p>
                <h2 className="mt-1 font-sans text-2xl sm:text-3xl font-bold text-stone-900">
                  Pair It With
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {pairingItems.map((pair) => {
                  const pairInCart = cart.find((c) => c.id === pair.id);
                  return (
                    <div
                      key={pair.id}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-white border border-stone-200/80 p-3.5 shadow-2xs hover:border-red-200 transition-all"
                    >
                      <Link
                        to={`/menu/${pair.id}`}
                        className="flex items-center gap-3 min-w-0 flex-1"
                      >
                        <img
                          src={pair.image}
                          alt={pair.name}
                          loading="lazy"
                          className="h-14 w-14 shrink-0 rounded-xl object-cover bg-stone-100"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-stone-900 hover:text-red-700">
                            {pair.name}
                          </p>
                          <p className="text-xs font-bold text-red-700">
                            {settings.currency}
                            {pair.price}/-
                          </p>
                        </div>
                      </Link>

                      {pairInCart ? (
                        <div className="flex items-center gap-1 rounded-full bg-red-50 border border-red-200 px-2 py-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => updateCartQty(pair.id, -1)}
                            aria-label="Decrease pairing quantity"
                            className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-white text-red-700 text-xs font-bold"
                          >
                            -
                          </button>
                          <span className="min-w-[14px] text-center text-xs font-bold text-red-900">
                            {pairInCart.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(pair.id, 1)}
                            aria-label="Increase pairing quantity"
                            className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-white text-red-700 text-xs font-bold"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addToCart(pair)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-red-700 hover:bg-red-800 px-3 py-1.5 text-xs font-semibold text-white shrink-0 transition-colors"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Group / Family Order Strip */}
          <div className="mt-14 rounded-2xl bg-red-50/80 border border-red-100 px-6 py-6 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-red-700 font-bold">
                Family Gatherings &amp; Parties
              </p>
              <h3 className="mt-1 font-sans text-lg sm:text-xl font-bold text-stone-900">
                Ordering for a Birthday, Family Dinner, or Group?
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-stone-600">
                Message us directly for custom platter quantities, orchard table bookings, or prepaid bulk delivery.
              </p>
            </div>
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-red-700 hover:bg-red-800 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Inquire on WhatsApp
            </a>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
