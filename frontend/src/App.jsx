import React, { useState, useEffect } from 'react';
import api from './api';
import Navbar from './components/Navbar';
import LocationModal from './components/LocationModal';
import AuthModal from './components/AuthModal';
import ProductDetailModal from './components/ProductDetailModal';
import PaymentModal from './components/PaymentModal';
import SadayaNotifyHost from './components/SadayaNotify';

import CatalogPage from './pages/CatalogPage';
import BuyerOrdersPage from './pages/BuyerOrdersPage';
import SellerDashboardPage from './pages/SellerDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ProfilePage from './pages/ProfilePage';
import LandingPage from './pages/LandingPage';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('sadaya_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Helper untuk mengambil lokasi default dari alamat user yang tersimpan/terdaftar
  const getLocationFromUser = (u) => {
    if (!u) return null;
    const defaultAddr = Array.isArray(u.addresses)
      ? (u.addresses.find((a) => a.is_default) || u.addresses[0])
      : null;

    if (defaultAddr && defaultAddr.latitude && defaultAddr.longitude) {
      return {
        lat: defaultAddr.latitude,
        lng: defaultAddr.longitude,
        alamat: `${defaultAddr.label ? defaultAddr.label + ' — ' : ''}Kec. ${defaultAddr.kecamatan}, ${defaultAddr.kota_kabupaten}`,
      };
    }
    if (u.latitude && u.longitude) {
      return {
        lat: u.latitude,
        lng: u.longitude,
        alamat: u.alamat || 'Lokasi Tersimpan',
      };
    }
    return null;
  };

  // Lokasi Pembeli Default: pakai alamat user jika sudah login, atau Jakarta Pusat
  const [currentLocation, setCurrentLocation] = useState(() => {
    const saved = localStorage.getItem('sadaya_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const userLoc = getLocationFromUser(parsed);
        if (userLoc) return userLoc;
      } catch (e) {
        // ignore
      }
    }
    return {
      lat: -6.175392,
      lng: 106.827153,
      alamat: 'Jakarta Pusat, DKI Jakarta',
    };
  });

  // Beranda awal: jika belum login, buka 'landing' (deskripsi & perkenalan aplikasi).
  // Jika sudah login, beranda langsung buka 'catalog' (Katalog Pangan seperti Shopee/Tokped).
  const [activeTab, setActiveTab] = useState(() => {
    const saved = localStorage.getItem('sadaya_user');
    if (saved) {
      try {
        const u = JSON.parse(saved);
        if (u.role === 'admin') return 'admin_dashboard';
        if (u.role === 'penjual') return 'seller_dashboard';
        return 'catalog'; // Beranda pembeli = Katalog Pangan
      } catch (e) {
        return 'landing';
      }
    }
    return 'landing';
  });

  // Modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authDefaultRole, setAuthDefaultRole] = useState('pembeli');
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [payingOrder, setPayingOrder] = useState(null);

  const openAuthModal = (role = 'pembeli') => {
    setAuthDefaultRole(typeof role === 'string' ? role : 'pembeli');
    setIsAuthModalOpen(true);
  };

  // Quick switch akun untuk kemudahan pengujian sistem & presentasi dosen
  const handleSwitchUser = async (email, redirect = true) => {
    try {
      const res = await api.post('/login', {
        email,
        password: 'password',
      });
      localStorage.setItem('sadaya_token', res.data.token);
      localStorage.setItem('sadaya_user', JSON.stringify(res.data.user));
      setUser(res.data.user);

      // Arahkan tab sesuai peran jika redirect diaktifkan
      if (redirect) {
        if (res.data.user.role === 'admin') {
          setActiveTab('admin_dashboard');
        } else if (res.data.user.role === 'penjual') {
          setActiveTab('seller_dashboard');
        } else {
          setActiveTab('catalog'); // Beranda pembeli = Katalog Pangan
        }
      }
    } catch (err) {
      console.error('Gagal switch user demo:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post('/logout');
    } catch (err) {
      // ignore
    }
    localStorage.removeItem('sadaya_token');
    localStorage.removeItem('sadaya_user');
    setUser(null);
    setActiveTab('landing'); // Setelah logout, arahkan kembali ke Landing Page perkenalan
  };

  const handleOrderSuccess = (newOrder) => {
    // Buka modal simulasi pembayaran otomatis
    setPayingOrder(newOrder);
  };

  const handlePaymentSuccess = (updatedOrder) => {
    // Alihkan ke halaman pesanan pembeli
    setActiveTab('buyer_orders');
  };

  // Global body scroll-lock saat ada modal (.modal-overlay) yang terbuka (fix iOS Safari & Android background scroll)
  useEffect(() => {
    let locked = false;
    let savedScrollY = 0;

    const syncModalScrollLock = () => {
      const hasModal = Boolean(document.querySelector('.modal-overlay'));
      if (hasModal && !locked) {
        locked = true;
        savedScrollY = window.scrollY || window.pageYOffset || 0;
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.top = `-${savedScrollY}px`;
        document.body.style.left = '0';
        document.body.style.right = '0';
        document.body.style.width = '100%';
      } else if (!hasModal && locked) {
        locked = false;
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.width = '';
        window.scrollTo({ top: savedScrollY, behavior: 'instant' });
      }
    };

    syncModalScrollLock();
    const observer = new MutationObserver(syncModalScrollLock);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      if (locked) {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.width = '';
      }
    };
  }, []);

  return (
    <div className="app-container">
      {/* Navbar Utama */}
      <Navbar
        user={user}
        currentLocation={currentLocation}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={() => openAuthModal('pembeli')}
        onOpenLocation={() => setIsLocationModalOpen(true)}
        onSwitchUser={handleSwitchUser}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className={activeTab === 'landing' ? 'main-content-landing' : 'main-content'}>
        {activeTab === 'landing' && (
          <LandingPage
            onExploreCatalog={() => setActiveTab('catalog')}
            onOpenAuth={openAuthModal}
            onSwitchUser={handleSwitchUser}
            currentLocation={currentLocation}
            onOpenLocation={() => setIsLocationModalOpen(true)}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogPage
            currentLocation={currentLocation}
            onSelectProduct={(prod) => setSelectedProduct(prod)}
          />
        )}

        {activeTab === 'buyer_orders' && (
          <BuyerOrdersPage
            onOpenPayment={(ord) => setPayingOrder(ord)}
          />
        )}

        {activeTab === 'seller_dashboard' && (
          <SellerDashboardPage
            user={user}
          />
        )}

        {activeTab === 'admin_dashboard' && (
          <AdminDashboardPage />
        )}

        {activeTab === 'profile' && (
          <ProfilePage
            user={user}
            onUserUpdated={(u) => {
              setUser(u);
              const loc = getLocationFromUser(u);
              if (loc) setCurrentLocation(loc);
            }}
          />
        )}
      </main>

      {/* Footer (Khusus non-landing tabs) */}
      {activeTab !== 'landing' && (
        <footer style={{
          background: 'white',
          borderTop: '1px solid var(--wise-border-hairline)',
          padding: '24px 16px',
          textAlign: 'center',
          fontSize: '13px',
          color: 'var(--wise-text-secondary)',
          marginTop: 'auto',
        }}>
          <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
            <strong>Sadaya — Pasar Pangan Segar Nusantara</strong>
            <p style={{ marginTop: '4px' }}>
              &copy; 2026 Sadaya. Belanja bahan pangan segar langsung dari petani di seluruh Indonesia.
            </p>
          </div>
        </footer>
      )}

      {/* MODALS */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        currentLocation={currentLocation}
        user={user}
        onUpdateLocation={(loc) => setCurrentLocation(loc)}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        defaultRole={authDefaultRole}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={(u) => {
          setUser(u);
          const loc = getLocationFromUser(u);
          if (loc) setCurrentLocation(loc);
          if (u.role === 'admin') setActiveTab('admin_dashboard');
          else if (u.role === 'penjual') setActiveTab('seller_dashboard');
          else setActiveTab('catalog');
        }}
      />

      <ProductDetailModal
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        user={user}
        onOrderSuccess={handleOrderSuccess}
        onOpenAuth={() => openAuthModal('pembeli')}
      />

      <PaymentModal
        order={payingOrder}
        isOpen={Boolean(payingOrder)}
        onClose={() => setPayingOrder(null)}
        onPaymentSuccess={handlePaymentSuccess}
      />

      <SadayaNotifyHost />
    </div>
  );
}
