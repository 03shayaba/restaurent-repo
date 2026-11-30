import { useState } from 'react';
import { Plus, Trash2, Upload, X } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export default function ManageGallery() {
  const { gallery, addGalleryItem, deleteGalleryItem } = useRestaurant();
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Food');
  const [image, setImage] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim() || !image.trim()) return;
    addGalleryItem({ title, category, image });
    setTitle('');
    setCategory('Food');
    setImage('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-stone-900">
            Manage Gallery
          </h1>
          <p className="text-sm text-stone-500">
            Upload food photography, ambience shots, and event highlights.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold px-5 py-2.5 cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          Add Photo
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-white border border-stone-200 overflow-hidden shadow-sm group"
          >
            <div className="relative h-52 bg-stone-200">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => deleteGalleryItem(item.id)}
                aria-label="Delete photo"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-stone-950/75 text-white hover:bg-rose-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-stone-900 text-sm">
                  {item.title}
                </h3>
                <span className="text-xs text-amber-700 font-medium">
                  {item.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-xl font-semibold text-stone-900">
                Add Gallery Photo
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                  Photo Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Wood-Fired Pizza Oven"
                  className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm"
                >
                  <option value="Food">Food</option>
                  <option value="Ambience">Ambience</option>
                  <option value="Events">Events</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
                  Image URL or Upload *
                </label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="Paste image URL..."
                  className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm mb-2"
                />
                <label className="inline-flex items-center gap-2 rounded-xl border border-dashed border-stone-300 px-4 py-2.5 text-xs font-medium text-stone-700 hover:bg-stone-50 cursor-pointer w-full justify-center">
                  <Upload className="w-4 h-4 text-amber-600" />
                  Or choose image file from device
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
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
                  Add Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

