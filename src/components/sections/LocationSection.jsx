import { ArrowRight, MapPin, Phone, Truck } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export default function LocationSection() {
  const { settings } = useRestaurant();

  return (
    <section
      id="location"
      className="relative overflow-hidden border-t border-stone-200/70 bg-white py-16 text-stone-900 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-red-700/35" />
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
              <MapPin className="h-3.5 w-3.5" />
              Our Location
            </span>
            <span className="h-px w-10 bg-red-700/35" />
          </div>
          <h2 className="font-sans text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Visit Moon Light The Farm Retreat
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Find us at our peaceful mango orchard retreat and experience the perfect
            blend of nature, food, and relaxation.
          </p>
        </div>

        {/* 2-Column Location Cards + Map */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Column: 3 Stacked Info Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {/* Highlighted Primary Location Card */}
            <a
              href={settings.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-red-200/80 bg-red-50/85 p-5 shadow-xs transition hover:border-red-300 hover:bg-red-50"
            >
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
                <div>
                  <p className="text-sm font-bold text-stone-900 sm:text-base">
                    {settings.address}
                  </p>
                  <p className="mt-1 text-xs text-stone-600">
                    Open Hours: 10:00 AM – 10:30 PM (Daily)
                  </p>
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-700 text-white shadow-xs transition group-hover:bg-red-800">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            {/* Call & Reservations Card */}
            <a
              href={`tel:${settings.phone}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-xs transition hover:border-red-200 hover:shadow-sm"
            >
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
                <div>
                  <p className="text-sm font-bold text-stone-900 sm:text-base">
                    Call for Reservations
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    {settings.phone} &bull; Family Dining &amp; Events
                  </p>
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-red-200 bg-white text-red-700 transition group-hover:border-red-700 group-hover:bg-red-700 group-hover:text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            {/* Home Delivery Card */}
            <a
              href="#contact"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-xs transition hover:border-red-200 hover:shadow-sm"
            >
              <div className="flex items-start gap-3.5">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
                <div>
                  <p className="text-sm font-bold text-stone-900 sm:text-base">
                    Home Delivery Available
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    Prepaid orders up to 10 km (T&amp;C)
                  </p>
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-red-200 bg-white text-red-700 transition group-hover:border-red-700 group-hover:bg-red-700 group-hover:text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          </div>

          {/* Right Column: Embedded Google Map */}
          <div className="min-h-[300px] overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-md lg:col-span-7">
            <iframe
              title="Moon Light The Farm Retreat Location"
              src="https://maps.google.com/maps?q=Moon+Light+The+Farm+Retreat,+Ram+Pur,+Nayachak,+Bihar+813222&z=15&output=embed"
              className="h-full min-h-[300px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

      </div>

      {/* Near-Full-Width Dark-Warm CTA Banner */}
      <div className="mx-auto mt-10 max-w-[1520px] px-3 sm:px-5 lg:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-[#1a0907] shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/visit-dining.jpg';
            }}
            alt="Signature grilled feast at Moon Light The Farm Retreat"
            className="absolute inset-0 h-full w-full object-cover object-left opacity-70"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1a0706]/95 via-[#240907]/85 to-[#1a0706]/60 md:bg-gradient-to-r md:from-black/25 md:via-[#240907]/90 md:to-[#1a0706]"
          />

          <div className="relative grid grid-cols-1 items-center gap-6 px-6 py-10 sm:px-10 md:grid-cols-12 md:py-12">
            <div className="hidden md:col-span-5 md:block" />
            <div className="md:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-300/90">
                Book Your Table Today &mdash;
              </p>
              <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Experience the Magic
              </h3>
              <p className="mt-2 text-sm text-stone-300 sm:text-base">
                Good food, great mood &mdash; only at Moon Light The Farm Retreat.
              </p>
              <div className="mt-5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-red-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-600"
                >
                  Reserve Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
