import { useState } from 'react';
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function CartDrawer() {
  const {
    settings,
    cart,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    clearCart,
    cartCount,
    cartTotal,
  } = useRestaurant();
  const [note, setNote] = useState('');

  if (cartCount === 0 && !cartOpen) return null;

  const orderLines = cart
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name} x ${item.qty} = ${settings.currency}${item.price * item.qty}/-`
    )
    .join('\n');

  const whatsappMessage = `Hello ${settings.restaurantName}! I would like to place an order:\n\n${orderLines}\n\nTotal: ${settings.currency}${cartTotal}/-${
    note.trim() ? `\nNote / Address: ${note.trim()}` : ''
  }`;

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    whatsappMessage
  );

  return (
    <>
      {/* Floating Cart Button (Bottom-Left so it never overlaps WhatsAppFloat) */}
      {cartCount > 0 && !cartOpen && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="fixed bottom-5 left-5 z-40 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-red-700 px-4 py-3 text-white shadow-lg shadow-red-900/30 ring-2 ring-white transition-all hover:scale-105 hover:bg-red-800"
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="text-xs font-bold tracking-wide">
            {cartCount} {cartCount === 1 ? 'Item' : 'Items'} &bull;{' '}
            {settings.currency}
            {cartTotal}/-
          </span>
        </button>
      )}

      {/* Slide-Over Cart Drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-[#FBF9F5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stone-200 bg-white px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-700">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-sans text-base font-bold text-stone-900">
                    Your Order
                  </h2>
                  <p className="text-xs text-stone-500">
                    {cartCount} {cartCount === 1 ? 'dish' : 'dishes'} selected
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-stone-500 hover:bg-stone-100 hover:text-stone-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
                  Your order list is empty. Add dishes from the menu to order on
                  WhatsApp.
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl border border-stone-200/80 bg-white p-3 shadow-2xs"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover bg-stone-100"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-stone-900">
                        {item.name}
                      </p>
                      <p className="text-xs font-semibold text-red-700">
                        {settings.currency}
                        {item.price}/-
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, -1)}
                        aria-label="Decrease quantity"
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-stone-700 hover:bg-white"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-[18px] text-center text-xs font-bold text-stone-900">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, 1)}
                        aria-label="Increase quantity"
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-stone-700 hover:bg-white"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                      className="cursor-pointer p-1 text-stone-400 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}

              {cart.length > 0 && (
                <div className="pt-2">
                  <label className="mb-1.5 block text-xs font-semibold text-stone-700">
                    Delivery Address or Table Note (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g., Prepaid delivery near Kahalgaon / Dine-in at 7 PM"
                    className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs text-stone-900 placeholder-stone-400 focus:border-red-700 focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-stone-200 bg-white p-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-stone-600">Subtotal</span>
                  <span className="text-lg font-bold text-stone-900">
                    {settings.currency}
                    {cartTotal}/-
                  </span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Order on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full cursor-pointer text-center text-xs font-medium text-stone-400 hover:text-red-700"
                >
                  Clear Order List
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

