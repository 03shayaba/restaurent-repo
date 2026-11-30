import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { RestaurantProvider } from './context/RestaurantContext';
import HomePage from './pages/public/HomePage';
import CartDrawer from './components/common/CartDrawer';

const AboutPage = lazy(() => import('./pages/public/AboutPage'));
const MenuPage = lazy(() => import('./pages/public/MenuPage'));
const DishDetailPage = lazy(() => import('./pages/public/DishDetailPage'));
const OffersPage = lazy(() => import('./pages/public/OffersPage'));
const GalleryPage = lazy(() => import('./pages/public/GalleryPage'));
const LocationPage = lazy(() => import('./pages/public/LocationPage'));
const ContactPage = lazy(() => import('./pages/public/ContactPage'));

const AdminLayout = lazy(() => import('./components/layout/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ManageMenu = lazy(() => import('./pages/admin/ManageMenu'));
const ManageOffers = lazy(() => import('./pages/admin/ManageOffers'));
const ManageGallery = lazy(() => import('./pages/admin/ManageGallery'));
const ManageInquiries = lazy(() => import('./pages/admin/ManageInquiries'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FBF9F5] text-sm font-medium text-stone-500">
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <RestaurantProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/menu/:id" element={<DishDetailPage />} />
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
        </Suspense>
        <CartDrawer />
      </BrowserRouter>
    </RestaurantProvider>
  );
}
