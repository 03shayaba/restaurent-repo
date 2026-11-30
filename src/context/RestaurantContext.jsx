import { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  INITIAL_SITE_SETTINGS,
  INITIAL_MENU_ITEMS,
  INITIAL_OFFERS,
  INITIAL_GALLERY,
  INITIAL_INQUIRIES,
} from '../data/initialData';

const RestaurantContext = createContext(null);

export function RestaurantProvider({ children }) {
  const [settings, setSettings] = useLocalStorage(
    'moonlight_settings_v4',
    INITIAL_SITE_SETTINGS
  );

  useEffect(() => {
    if (settings?.version !== INITIAL_SITE_SETTINGS.version) {
      setSettings(INITIAL_SITE_SETTINGS);
    }
  }, [settings, setSettings]);
  const [menuItems, setMenuItems] = useLocalStorage(
    'moonlight_menu_v6',
    INITIAL_MENU_ITEMS
  );

  useEffect(() => {
    if (menuItems.length < INITIAL_MENU_ITEMS.length) {
      setMenuItems(INITIAL_MENU_ITEMS);
    }
  }, [menuItems.length, setMenuItems]);
  const [offers, setOffers] = useLocalStorage(
    'moonlight_offers_v2',
    INITIAL_OFFERS
  );
  const [gallery, setGallery] = useLocalStorage(
    'moonlight_gallery_v3',
    INITIAL_GALLERY
  );

  useEffect(() => {
    if (gallery.length < INITIAL_GALLERY.length) {
      setGallery(INITIAL_GALLERY);
    }
  }, [gallery.length, setGallery]);
  const [inquiries, setInquiries] = useLocalStorage(
    'rw_inquiries_v1',
    INITIAL_INQUIRIES
  );
  const [isAdminAuthed, setIsAdminAuthed] = useLocalStorage(
    'rw_admin_auth_v1',
    false
  );

  // Settings
  const updateSettings = (updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  // Menu CRUD
  const addMenuItem = (item) => {
    const newItem = { ...item, id: `m_${Date.now()}` };
    setMenuItems((prev) => [newItem, ...prev]);
  };

  const updateMenuItem = (id, updates) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const deleteMenuItem = (id) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Offers CRUD
  const addOffer = (offer) => {
    const newOffer = { ...offer, id: `o_${Date.now()}` };
    setOffers((prev) => [newOffer, ...prev]);
  };

  const updateOffer = (id, updates) => {
    setOffers((prev) =>
      prev.map((offer) => (offer.id === id ? { ...offer, ...updates } : offer))
    );
  };

  const deleteOffer = (id) => {
    setOffers((prev) => prev.filter((offer) => offer.id !== id));
  };

  // Gallery CRUD
  const addGalleryItem = (item) => {
    const newItem = { ...item, id: `g_${Date.now()}` };
    setGallery((prev) => [newItem, ...prev]);
  };

  const deleteGalleryItem = (id) => {
    setGallery((prev) => prev.filter((item) => item.id !== id));
  };

  // Inquiries CRUD
  const addInquiry = (inquiry) => {
    const newInquiry = {
      ...inquiry,
      id: `inq_${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    setInquiries((prev) => [newInquiry, ...prev]);
  };

  const updateInquiryStatus = (id, status) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
  };

  const deleteInquiry = (id) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
  };

  // Reset all demo data
  const resetAllData = () => {
    setSettings(INITIAL_SITE_SETTINGS);
    setMenuItems(INITIAL_MENU_ITEMS);
    setOffers(INITIAL_OFFERS);
    setGallery(INITIAL_GALLERY);
    setInquiries(INITIAL_INQUIRIES);
  };

  return (
    <RestaurantContext.Provider
      value={{
        settings,
        updateSettings,
        menuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        offers,
        addOffer,
        updateOffer,
        deleteOffer,
        gallery,
        addGalleryItem,
        deleteGalleryItem,
        inquiries,
        addInquiry,
        updateInquiryStatus,
        deleteInquiry,
        isAdminAuthed,
        setIsAdminAuthed,
        resetAllData,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useRestaurant() {
  const ctx = useContext(RestaurantContext);
  if (!ctx) {
    throw new Error('useRestaurant must be used inside RestaurantProvider');
  }
  return ctx;
}

