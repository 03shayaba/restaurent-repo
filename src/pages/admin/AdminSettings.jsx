import { useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export default function AdminSettings() {
  const { settings, updateSettings } = useRestaurant();
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-stone-900">
          Website &amp; Brand Settings
        </h1>
        <p className="text-sm text-stone-500">
          Update restaurant identity, WhatsApp number, address, and hero/about content live.
        </p>
      </div>

      {saved && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-2.5 text-emerald-800 text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Settings saved and applied to the live website!
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white border border-stone-200 p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
              Restaurant Name
            </label>
            <input
              type="text"
              value={form.restaurantName}
              onChange={(e) =>
                setForm({ ...form, restaurantName: e.target.value })
              }
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
              Tagline
            </label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
              WhatsApp Number (digits)
            </label>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) =>
                setForm({ ...form, whatsappNumber: e.target.value })
              }
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
              Display Phone
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
              Currency Symbol
            </label>
            <input
              type="text"
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
              Street Address
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
            Hero Background Video URL (MP4)
          </label>
          <input
            type="text"
            value={form.heroVideo || ''}
            onChange={(e) => setForm({ ...form, heroVideo: e.target.value })}
            placeholder="/videos/hero.mp4 or https://..."
            className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
            Hero Headline
          </label>
          <input
            type="text"
            value={form.heroTitle}
            onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
            className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
            Hero Subtitle
          </label>
          <textarea
            rows={2}
            value={form.heroSubtitle}
            onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
            className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
            About Us Story
          </label>
          <textarea
            rows={3}
            value={form.aboutDescription}
            onChange={(e) =>
              setForm({ ...form, aboutDescription: e.target.value })
            }
            className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold px-7 py-3 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Save Website Settings
          </button>
        </div>
      </form>
    </div>
  );
}

