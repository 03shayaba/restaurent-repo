import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Camera, Play, Search, X } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { GALLERY_VIDEOS } from '../../data/initialData';

const HOME_GALLERY_IDS = ['g17', 'g4', 'g5', 'g6', 'g7', 'g13', 'g14'];

export default function GallerySection() {
  const { gallery } = useRestaurant();
  const [lightbox, setLightbox] = useState(null);

  const previewItems = HOME_GALLERY_IDS.map((id) =>
    gallery.find((item) => item.id === id)
  ).filter(Boolean);
  const featuredItem = previewItems[0];
  const gridItems = previewItems.slice(1, 7);
  const previewVideos = GALLERY_VIDEOS.slice(0, 3);

  return (
    <section id="gallery" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header with Top-Right View All Button */}
        <div className="relative mb-12 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-red-700/35" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200/80 bg-red-50/60 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
              <Camera className="h-3.5 w-3.5" />
              Gallery
            </span>
            <span className="h-px w-10 bg-red-700/35" />
          </div>
          <h2 className="font-sans text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Life Around the <span className="text-red-700">Orchard</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-stone-500 sm:text-base">
            A glimpse of our restaurant, ambience, and special moments.
          </p>

          <div className="mt-5 flex justify-center lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-5 py-2 text-xs font-semibold text-red-700 shadow-xs transition hover:border-red-300 hover:bg-red-50"
            >
              View All Photos
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Bento Mosaic Grid: 1 Tall Featured Card Left + 6 Cards (3x2) Right */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[175px_175px]">
          {featuredItem && (
            <button
              type="button"
              onClick={() => setLightbox({ type: 'image', ...featuredItem })}
              className="group relative h-[280px] cursor-pointer overflow-hidden rounded-2xl bg-stone-200 text-left shadow-sm focus:outline-none sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:h-full"
            >
              <img
                src={featuredItem.image}
                alt={featuredItem.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-xs transition group-hover:bg-red-700 group-hover:border-red-700">
                <Search className="h-3.5 w-3.5" />
              </span>
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    {featuredItem.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-300">
                    {featuredItem.category}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-xs transition group-hover:bg-red-700 group-hover:border-red-700">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          )}

          {gridItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightbox({ type: 'image', ...item })}
              className="group relative h-[190px] cursor-pointer overflow-hidden rounded-2xl bg-stone-200 text-left shadow-xs focus:outline-none lg:h-full"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-xs font-semibold drop-shadow">{item.title}</span>
                <span className="rounded-full bg-black/50 px-2 py-0.5 text-[10px] backdrop-blur-xs">
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Featured Videos Strip */}
        <div className="mt-14 border-t border-stone-200/80 pt-10">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-sans text-lg font-bold text-stone-900">
              Retreat Video Moments
            </h3>
            <Link
              to="/gallery"
              className="text-xs font-semibold uppercase tracking-wider text-red-700 hover:text-red-900"
            >
              Watch all {GALLERY_VIDEOS.length} videos &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {previewVideos.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setLightbox({ type: 'video', ...vid })}
                className="group relative aspect-video cursor-pointer overflow-hidden rounded-2xl bg-stone-900 text-left shadow-sm"
              >
                <video
                  src={vid.src}
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/45">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-700/95 text-white shadow-lg transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <span className="font-semibold drop-shadow">{vid.title}</span>
                  <span className="rounded bg-black/60 px-2 py-0.5 text-[10px] uppercase">
                    Video
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 rounded-full bg-red-700 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm transition-colors hover:bg-red-800"
          >
            View Full Gallery
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Image / Video Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#FBF9F5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            {lightbox.type === 'video' ? (
              <video
                src={lightbox.src}
                controls
                autoPlay
                playsInline
                className="max-h-[75vh] w-full bg-black"
              />
            ) : (
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="max-h-[75vh] w-full bg-stone-950 object-contain"
              />
            )}
            <div className="flex items-center justify-between px-5 py-3.5 text-sm">
              <span className="font-medium text-stone-900">{lightbox.title}</span>
              <span className="text-xs text-stone-500">{lightbox.category}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
