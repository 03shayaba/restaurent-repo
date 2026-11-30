import { useState } from 'react';
import { X, Play } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import WhatsAppFloat from '../../components/common/WhatsAppFloat';
import { useRestaurant } from '../../context/RestaurantContext';
import { GALLERY_VIDEOS } from '../../data/initialData';

export default function GalleryPage() {
  const { gallery, settings } = useRestaurant();
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const categories = ['All', 'Food', 'Ambience', 'Events', 'Videos'];

  const showVideos = filter === 'Videos' || filter === 'All';
  const filteredPhotos =
    filter === 'Videos'
      ? []
      : filter === 'All'
      ? gallery
      : gallery.filter((g) => g.category === filter);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5]">
      <Navbar />

      {/* Warm Crimson Banner */}
      <section className="relative pt-36 pb-20 bg-[#240907] text-white text-center overflow-hidden">
        <img
          src="/visit-dining.jpg"
          alt={settings.restaurantName}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#290907]/75 via-[#1f0706]/60 to-[#290907]/85" />

        <div className="relative z-10 max-w-3xl mx-auto px-5">
          <div className="flex items-center justify-center gap-3 mb-2.5">
            <span className="w-8 h-px bg-red-400" />
            <p className="text-xs uppercase tracking-[0.24em] text-red-300 font-semibold">
              {settings.restaurantName}
            </p>
            <span className="w-8 h-px bg-red-400" />
          </div>
          <h1 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight">
            Photos &amp; Videos
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-200">
            Explore {gallery.length} photos and {GALLERY_VIDEOS.length} video moments from our mango orchard, dining lawns, and celebrations.
          </p>
        </div>
      </section>

      <main className="flex-1 py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Category Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-red-700 text-white shadow-xs'
                  : 'bg-white border border-stone-200 text-stone-700 hover:border-red-300 hover:text-red-700'
              }`}
            >
              {cat}
              {cat === 'Videos' ? ` (${GALLERY_VIDEOS.length})` : ''}
            </button>
          ))}
        </div>

        {/* Photos Grid */}
        {filteredPhotos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightbox({ type: 'image', ...item })}
                className="group text-left focus:outline-none cursor-pointer"
              >
                <div className="rounded-xl overflow-hidden bg-stone-200 aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between">
                  <h3 className="text-sm font-medium text-stone-900">
                    {item.title}
                  </h3>
                  <span className="text-xs text-stone-400">{item.category}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Videos Grid */}
        {showVideos && (
          <div className={filteredPhotos.length > 0 ? 'mt-16 pt-12 border-t border-stone-200' : ''}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-sans text-2xl font-bold text-stone-900">
                Retreat Videos ({GALLERY_VIDEOS.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY_VIDEOS.map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setLightbox({ type: 'video', ...vid })}
                  className="group text-left focus:outline-none cursor-pointer"
                >
                  <div className="relative rounded-xl overflow-hidden bg-stone-900 aspect-video shadow-xs">
                    <video
                      src={vid.src}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-red-700 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-stone-900">
                      {vid.title}
                    </h3>
                    <span className="text-xs text-red-700 font-medium">
                      {vid.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Lightbox Modal (Photo or Video) */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FBF9F5] rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-md bg-black/60 text-white hover:bg-black flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            {lightbox.type === 'video' ? (
              <video
                src={lightbox.src}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[75vh] bg-black"
              />
            ) : (
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full max-h-[75vh] object-contain bg-stone-950"
              />
            )}
            <div className="px-5 py-3.5 flex items-center justify-between text-sm">
              <span className="font-medium text-stone-900">{lightbox.title}</span>
              <span className="text-xs text-stone-500">{lightbox.category}</span>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
