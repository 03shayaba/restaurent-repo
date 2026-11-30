import { useState } from 'react';
import { Plus, Pencil, Trash2, Search, X } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { MENU_CATEGORIES } from '../../data/initialData';
import { formatPrice } from '../../utils/whatsapp';

const EMPTY_FORM = {
  name: '',
  category: MENU_CATEGORIES[0],
  price: '',
  description: '',
  image:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
  tag: '',
  isVeg: false,
  featured: true,
  inStock: true,
};

export default function ManageMenu() {
  const { menuItems, settings, addMenuItem, updateMenuItem, deleteMenuItem } =
    useRestaurant();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({ ...item, price: String(item.price) });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price) || 0 };
    if (editingId) {
      updateMenuItem(editingId, payload);
    } else {
      addMenuItem(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-stone-900">
            Manage Menu
          </h1>
          <p className="text-sm text-stone-500">
            Add, edit, or toggle availability of dishes shown on your website.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold px-5 py-2.5 cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          Add New Dish
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search menu items..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:border-amber-500"
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-white border border-stone-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500 bg-stone-50">
              <th className="py-3.5 px-5">Dish</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Price</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-sm">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-stone-50/70">
                <td className="py-3.5 px-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-xl object-cover bg-stone-200 shrink-0"
                    />
                    <div>
                      <div className="font-semibold text-stone-900">
                        {item.name}
                      </div>
                      <div className="text-xs text-stone-500 line-clamp-1 max-w-xs">
                        {item.description}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-stone-600">{item.category}</td>
                <td className="py-3.5 px-4 font-semibold text-stone-900">
                  {formatPrice(item.price, settings.currency)}
                </td>
                <td className="py-3.5 px-4">
                  <button
                    type="button"
                    onClick={() =>
                      updateMenuItem(item.id, { inStock: !item.inStock })
                    }
                    className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                      item.inStock
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    {item.inStock ? 'Available' : 'Hidden'}
                  </button>
                </td>
                <td className="py-3.5 px-5 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="p-2 rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
                      aria-label="Edit dish"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMenuItem(item.id)}
                      className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                      aria-label="Delete dish"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-xl font-semibold text-stone-900">
                {editingId ? 'Edit Dish' : 'Add New Dish'}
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
                  Dish Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                  >
                    {MENU_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                    Price ({settings.currency}) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                    Badge / Tag
                  </label>
                  <input
                    type="text"
                    value={form.tag}
                    onChange={(e) => setForm({ ...form, tag: e.target.value })}
                    placeholder="e.g. Chef Special"
                    className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-sm text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isVeg}
                      onChange={(e) =>
                        setForm({ ...form, isVeg: e.target.checked })
                      }
                      className="rounded border-stone-300"
                    />
                    Vegetarian Dish
                  </label>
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
                  {editingId ? 'Save Changes' : 'Add Dish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

