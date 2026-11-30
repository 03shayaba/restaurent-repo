import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: 'MANGO ORCHARD • 100+ TREES',
    title: 'THE LANGUAGE OF EXOTIC CUISINES',
    subtitle: "Let's be your host for Indian, Chinese, Mughlai, Tandooris & Sweets.",
    ctaLabel: 'See Menu',
    ctaHref: '#menu',
    bgImage:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 2,
    eyebrow: 'FAMILIES & KIDS • AMPLE PRIVACY',
    title: 'ORCHARD DINING & FARM RETREAT',
    subtitle: 'Set inside a serene mango orchard extending a pleasant natural environment.',
    ctaLabel: 'Explore Retreat',
    ctaHref: '#about',
    bgImage: '/WhatsApp%20Image%202026-11-28%20at%2012.15.38%20PM.jpeg',
  },
  {
    id: 3,
    eyebrow: 'BIRTHDAYS • ANNIVERSARIES • WEDDINGS',
    title: 'CELEBRATE UNDER THE MOONLIGHT',
    subtitle: 'Dedicated celebration spaces & prepaid home delivery up to 10 km.',
    ctaLabel: 'Book on WhatsApp',
    ctaHref: 'whatsapp',
    bgImage:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1920&q=80',
  },
];

export default function HeroSection() {
  const { settings } = useRestaurant();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setActive((prev) => (prev + 1) % HERO_SLIDES.length);

  const safeIndex = active % HERO_SLIDES.length;
  const slide = HERO_SLIDES[safeIndex] || HERO_SLIDES[0];

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.restaurantName}, I would like to book a table or inquire about an event.`
  );

  return (
    <section
      id="home"
      className="relative min-h-[580px] h-[92vh] sm:h-screen sm:min-h-[640px] max-h-[920px] flex items-center justify-center overflow-hidden bg-stone-900 text-white select-none"
    >
      {/* Bright, Appetizing Full-Color Food & Orchard Slides */}
      {HERO_SLIDES.map((s, idx) => (
        <img
          key={s.id}
          src={s.bgImage}
          alt={s.title}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ease-out ${
            idx === safeIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        />
      ))}

      {/* Warm Crimson-Tinted Scrim (Vibrant & Appetizing) */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-950/40 via-black/30 to-red-950/50" />

      {/* Left / Right Carousel Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-red-700 text-white items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-red-700 text-white items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Centered Typography */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-14 text-center pt-14 sm:pt-12">
        <span className="inline-block px-3.5 py-1.5 rounded-full bg-red-700/90 text-white text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.24em] font-semibold mb-4 sm:mb-5 shadow-md">
          {slide.eyebrow}
        </span>

        <h1 className="font-sans text-2xl sm:text-5xl lg:text-[54px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.12em] leading-[1.18] sm:leading-[1.15] text-white drop-shadow-md">
          {slide.title}
        </h1>

        <div className="w-16 h-[3px] bg-red-600 mx-auto my-5 sm:my-6" />

        <p className="font-sans text-sm sm:text-xl text-white/95 max-w-2xl mx-auto leading-relaxed drop-shadow">
          {slide.subtitle}
        </p>

        <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          {slide.ctaHref === 'whatsapp' ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white text-xs uppercase tracking-[0.18em] font-semibold px-7 sm:px-8 py-3.5 sm:py-4 rounded-md shadow-xl transition-colors"
            >
              {slide.ctaLabel}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : (
            <a
              href={slide.ctaHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white text-xs uppercase tracking-[0.18em] font-semibold px-7 sm:px-8 py-3.5 sm:py-4 rounded-md shadow-xl transition-colors"
            >
              {slide.ctaLabel}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/75 hover:border-white bg-black/25 hover:bg-black/45 text-white text-xs uppercase tracking-[0.18em] font-semibold px-7 py-3.5 sm:py-4 rounded-md backdrop-blur-sm transition-colors"
          >
            Book a Table
          </a>
        </div>
      </div>

      {/* Bottom Pagination Dots */}
      <div className="absolute bottom-11 inset-x-0 z-20 flex items-center justify-center gap-2.5">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
              idx === safeIndex
                ? 'bg-red-600 scale-125'
                : 'border border-white/80 bg-transparent hover:border-white'
            }`}
          />
        ))}
      </div>

      {/* Organic Torn-Edge Bottom Divider (matches AboutSection #FBF9F5) */}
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
  );
}
