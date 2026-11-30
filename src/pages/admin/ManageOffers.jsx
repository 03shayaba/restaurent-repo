import { useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

const EMPTY_OFFER = {
  title: '',
  subtitle: '',
  badge: '20% OFF',
  promoCode: '',
  validUntil: '',
  description: '',
  image:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  active: true,
};

export default function ManageOffers() {
  const { offers, addOffer, updateOffer, deleteOffer } = useRestaurant();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_OFFER);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_OFFER);
    setModalOpen(true);
  };

  const openEdit = (offer) => {
    setEditingId(offer.id);
    setForm(offer);
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      updateOffer(editingId, form);
    } else {
      addOffer(form);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-stone-900">
            Special Offers
          </h1>
          <p className="text-sm text-stone-500">
            Create promotional combos, discount codes, and seasonal campaigns.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold px-5 py-2.5 cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          New Offer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="rounded-2xl bg-white border border-stone-200 overflow-hidden shadow-sm flex flex-col"
          >
            <div className="relative h-40 bg-stone-200">
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-amber-500 text-stone-950 font-bold text-xs px-3 py-1">
                {offer.badge}
              </span>
              <button
                type="button"
                onClick={() => updateOffer(offer.id, { active: !offer.active })}
                className={`absolute top-3 right-3 rounded-full text-xs font-semibold px-3 py-1 cursor-pointer ${
                  offer.active
                    ? 'bg-emerald-600 text-white'
                    : 'bg-stone-800 text-stone-200'
                }`}
              >
                {offer.active ? 'Active' : 'Paused'}
              </button>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <span className="text-xs text-amber-700 font-semibold">
                {offer.validUntil}
              </span>
              <h3 className="font-display text-lg font-semibold text-stone-900 mt-0.5">
                {offer.title}
              </h3>
              <p className="text-xs text-stone-500 mt-1">{offer.subtitle}</p>
              <p className="text-xs text-stone-600 mt-2 flex-1">
                {offer.description}
              </p>

              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs font-mono bg-stone-100 px-2.5 py-1 rounded-lg text-stone-700">
                  {offer.promoCode || 'NO CODE'}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(offer)}
                    className="p-2 rounded-lg text-stone-600 hover:bg-stone-100 cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteOffer(offer.id)}
                    className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-xl font-semibold text-stone-900">
                {editingId ? 'Edit Offer' : 'Create Offer'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                  Offer Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={form.subtitle}
                    onChange={(e) =>
                      setForm({ ...form, subtitle: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                    Badge Text
                  </label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) =>
                      setForm({ ...form, badge: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                    Promo Code
                  </label>
                  <input
                    type="text"
                    value={form.promoCode}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        promoCode: e.target.value.toUpperCase(),
                      })
                    }
                    className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                    Validity
                  </label>
                  <input
                    type="text"
                    value={form.validUntil}
                    onChange={(e) =>
                      setForm({ ...form, validUntil: e.target.value })
                    }
                    placeholder="e.g. Fri – Sun"
                    className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                  Image URL
                </label>
                <input
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-stone-200 text-sm font-medium text-stone-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 cursor-pointer"
                >
                  {editingId ? 'Save Offer' : 'Create Offer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

