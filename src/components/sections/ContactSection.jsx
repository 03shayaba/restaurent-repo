import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  User,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function ContactSection() {
  const { settings, addInquiry } = useRestaurant();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    guests: '2 Guests',
    date: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    addInquiry(form);
    setSubmitted(true);
    setForm({ name: '', phone: '', guests: '2 Guests', date: '', message: '' });
    setTimeout(() => setSubmitted(false), 4500);
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.name}! I would like to book a table / inquire about an event.${
      form.name ? ` Name: ${form.name}.` : ''
    }${form.guests ? ` Guests: ${form.guests}.` : ''}${form.date ? ` Date: ${form.date}.` : ''}`
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#FBF9F5] py-16 md:py-24"
    >
      {/* Subtle decorative rose glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-28 h-80 w-80 rounded-full bg-red-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-amber-100/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-red-700/35" />
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              Reservations &amp; Events
            </span>
            <span className="h-px w-10 bg-red-700/35" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Plan Your Visit
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Book a family table under the mango trees, or reserve our orchard venue for
            Birthdays, Anniversaries &amp; Destination Marriages.
          </p>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Photo + Floating Badges */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-red-100/75 via-rose-50/60 to-amber-50/40"
            />
            <div className="relative overflow-hidden rounded-2xl border border-stone-200/70 bg-white shadow-lg">
              <img
                src="/visit-dining.jpg"
                alt="Warm red-accented dining table at Moon Light The Farm Retreat"
                className="h-[300px] w-full object-cover sm:h-[380px] lg:h-[430px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            </div>

            {/* Top-Left Floating Badge */}
            <div className="absolute left-3 top-4 flex items-center gap-3 rounded-xl border border-stone-100 bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-sm sm:-left-4 sm:top-6">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-700">
                <Calendar className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-900 sm:text-sm">
                  Book Your Table
                </p>
                <p className="text-[11px] text-stone-500">In Just a Few Clicks</p>
              </div>
            </div>

            {/* Bottom-Left Floating Badge */}
            <div className="absolute bottom-4 left-3 flex items-center gap-3 rounded-xl border border-stone-100 bg-white/95 px-4 py-2.5 shadow-md backdrop-blur-sm sm:-left-4 sm:bottom-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-700">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-bold leading-tight text-stone-900">
                  4.8 &#9733;
                </p>
                <p className="text-xs text-stone-500">Happy Guests</p>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated White Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-lg shadow-stone-200/60 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900">
                    Request Received!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-stone-600">
                    Thank you for reaching out. Our team at {settings.name} will confirm
                    your booking shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-stone-800">
                        <User className="h-3.5 w-3.5 text-red-700" />
                        Full Name <span className="text-red-700">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-400 transition focus:border-red-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-700/15"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-stone-800">
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                        Phone / WhatsApp <span className="text-red-700">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-400 transition focus:border-red-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-700/15"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-stone-800">
                        <Users className="h-3.5 w-3.5 text-red-700" />
                        Guests / Booking Type
                      </label>
                      <select
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition focus:border-red-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-700/15"
                      >
                        <option value="2 Guests">2 Guests</option>
                        <option value="4 Guests">4 Guests</option>
                        <option value="6–10 Guests (Family)">6–10 Guests (Family)</option>
                        <option value="Birthday / Anniversary">
                          Birthday / Anniversary
                        </option>
                        <option value="Destination Marriage / Event">
                          Destination Marriage / Event
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-stone-800">
                        <Calendar className="h-3.5 w-3.5 text-red-700" />
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 transition focus:border-red-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-700/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-stone-800">
                      <MessageSquare className="h-3.5 w-3.5 text-red-700" />
                      Notes or Special Requests
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Celebration details, seating preference, or dietary notes..."
                      className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-400 transition focus:border-red-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-700/15"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-red-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-red-800"
                    >
                      <Calendar className="h-4 w-4" />
                      Send Request
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <a
                      href={quickWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-200 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition hover:border-stone-300 hover:bg-stone-50"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-600" />
                      Chat on WhatsApp
                    </a>
                  </div>

                  {/* Direct Contact Info */}
                  {(settings.phone || settings.email) && (
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-stone-100 pt-4 text-xs text-stone-500">
                      {settings.phone && (
                        <a
                          href={`tel:${settings.phone}`}
                          className="inline-flex items-center gap-1.5 transition hover:text-red-700"
                        >
                          <Phone className="h-3.5 w-3.5 text-red-700" />
                          {settings.phone}
                        </a>
                      )}
                      {settings.email && (
                        <a
                          href={`mailto:${settings.email}`}
                          className="inline-flex items-center gap-1.5 transition hover:text-red-700"
                        >
                          <Mail className="h-3.5 w-3.5 text-red-700" />
                          {settings.email}
                        </a>
                      )}
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
