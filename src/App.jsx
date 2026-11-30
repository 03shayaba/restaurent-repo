import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { RestaurantProvider } from './context/RestaurantContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import MenuPage from './pages/public/MenuPage';
import OffersPage from './pages/public/OffersPage';
import GalleryPage from './pages/public/GalleryPage';
import LocationPage from './pages/public/LocationPage';
import ContactPage from './pages/public/ContactPage';
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageMenu from './pages/admin/ManageMenu';
import ManageOffers from './pages/admin/ManageOffers';
import ManageGallery from './pages/admin/ManageGallery';
import ManageInquiries from './pages/admin/ManageInquiries';
import AdminSettings from './pages/admin/AdminSettings';

export default function App() {
  return (
    <RestaurantProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="menu" element={<ManageMenu />} />
            <Route path="offers" element={<ManageOffers />} />
            <Route path="gallery" element={<ManageGallery />} />
            <Route path="inquiries" element={<ManageInquiries />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </RestaurantProvider>
  );
}
