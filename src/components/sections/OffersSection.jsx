import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Check, ArrowRight } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export default function OffersSection() {
  const { menuItems, settings, cart, addToCart, setCartOpen } = useRestaurant();

  const bestsellers = useMemo(() => {
    const inStock = menuItems.filter((item) => item.inStock);
    const featured = inStock.filter((item) => item.featured);
    return (featured.length >= 4 ? featured : inStock).slice(0, 4);
  }, [menuItems]);

  if (bestsellers.length === 0) return null;

  return (
    <section
      id="offers"
      className="py-20 lg:py-24 bg-[#FBF9F5] text-stone-900 border-b border-stone-200/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Warm Appetizing Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-px bg-red-700" />
              <p className="text-xs uppercase tracking-[0.22em] text-red-700 font-semibold">
                Guest Favourites
              </p>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
              Our <span className="text-red-700">Popular</span> Dishes
            </h2>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 hover:text-red-900 transition-colors"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4-Column Crisp White Dish Cards with Circular '+' WhatsApp Order Button */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((item) => {
            const inCart = cart.find((c) => c.id === item.id);

            return (
              <div
                key={item.id}
                className="group rounded-xl bg-white border border-stone-200 border-t-[3px] border-t-red-700 hover:border-red-400 overflow-hidden flex flex-col shadow-xs hover:shadow-lg transition-all duration-300"
              >
                <Link
                  to={`/menu/${item.id}`}
                  className="block relative h-48 overflow-hidden bg-stone-100"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-red-700 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    Bestseller
                  </span>
                </Link>

                <div className="p-5 flex-1 flex flex-col">
                  <Link
                    to={`/menu/${item.id}`}
                    className="font-sans text-base font-bold text-stone-900 hover:text-red-700 transition-colors"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-stone-600 mt-1.5 line-clamp-2 leading-relaxed flex-1">
                    {item.description}
                  </p>

                  <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-base font-bold text-red-700">
                      {settings.currency}
                      {item.price}/-
                    </span>

                    <div className="flex items-center gap-2">
                      {inCart && (
                        <button
                          type="button"
                          onClick={() => setCartOpen(true)}
                          className="cursor-pointer rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-bold text-red-700 hover:bg-red-100"
                        >
                          {inCart.qty} in cart
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        title="Add to order"
                        className="w-9 h-9 rounded-full bg-red-700 hover:bg-red-800 text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                      >
                        {inCart ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
