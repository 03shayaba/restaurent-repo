import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export default function AboutSection() {
  const { settings } = useRestaurant();

  return (
    <section id="about" className="py-20 lg:py-24 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Casa Mesa-Inspired 3-Column Editorial Split: Photo | Story | Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Orchard Photo */}
          <div className="lg:col-span-4 rounded-xl overflow-hidden bg-stone-200 aspect-[4/4.6] shadow-md border-b-4 border-red-700">
            <img
              src="/aboutus.png"
              alt={settings.restaurantName}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Center Story */}
          <div className="lg:col-span-4 text-left lg:px-2">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-red-700" />
              <p className="text-xs uppercase tracking-[0.22em] text-red-700 font-semibold">
                About Us
              </p>
            </div>

            <h2 className="font-sans text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
              Rooted in <span className="text-red-700">Nature</span> &amp; Warm Hospitality
            </h2>

            <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed">
              {settings.aboutDescription}
            </p>
            <p className="mt-3 text-sm text-stone-600 leading-relaxed">
              {settings.aboutSecondary}
            </p>

            <div className="mt-7">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white text-xs uppercase tracking-[0.16em] font-semibold px-6 py-3.5 rounded-md transition-colors"
              >
                Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Evening Photo */}
          <div className="lg:col-span-4 rounded-xl overflow-hidden bg-stone-200 aspect-[4/4.6] shadow-md border-b-4 border-red-700">
            <img
              src="/WhatsApp%20Image%202026-11-28%20at%2012.15.36%20PM%20(1).jpeg"
              alt="Moon Light The Farm Retreat evening ambience"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
