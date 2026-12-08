import React, { useState } from 'react';
import api from '../api';
import sadayaLogo from '../assets/sadaya-logo.png';

export default function Navbar({
  user,
  currentLocation,
  activeTab,
  setActiveTab,
  onOpenAuth,
  onOpenLocation,
  onSwitchUser,
  onLogout,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const displayLocation = (() => {
    const raw = currentLocation?.alamat || 'Jakarta Pusat, DKI Jakarta';
    if (raw.includes(' — ')) {
      return raw.split(' — ')[0].trim();
    }
    return raw;
  })();

  return (
    <>
      {/* Top Banner: Glass Utility & Quick Role Switcher */}
      <div className="top-utility-bar" style={{
        background: '#F6F8F6',
        borderBottom: '1px solid var(--wise-border-hairline)',
        fontSize: '12px',
        padding: '8px 16px',
      }}>
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', maxWidth: '100%' }}>
            <span className="top-location-label" style={{ fontSize: '12px', color: 'var(--wise-text-secondary)', fontWeight: '600' }}>
              Lokasi Pengiriman:
            </span>
            <button
              type="button"
              className="wise-btn-glass top-location-btn"
              style={{ height: '30px', padding: '4px 12px', fontSize: '12px', maxWidth: '100%' }}
              onClick={onOpenLocation}
              title={currentLocation?.alamat || 'Klik untuk ubah lokasi GPS atau manual'}
            >
              <span className="top-location-text">{displayLocation}</span>
              <span style={{ color: 'var(--wise-accent-positive)', fontWeight: '700', flexShrink: 0 }}>[Ubah]</span>
            </button>
          </div>

          <div className="top-utility-tagline" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: 'var(--wise-text-secondary)', fontWeight: '600' }}>
            <span>Segar Langsung dari Kebun &amp; Peternak</span>
            <span style={{ opacity: 0.4 }}>•</span>
            <span style={{ color: 'var(--wise-accent-positive)', fontWeight: '700' }}>100% Pembayaran Terlindungi</span>
          </div>
        </div>
      </div>

      {/* Main Navbar (Wise 76px Height, Hairline Border) */}
      <header className="main-navbar" style={{
        minHeight: '76px',
        background: '#FFFFFF',
        borderBottom: '1px solid var(--wise-border-hairline)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}>
        <div className="main-navbar-inner" style={{
          maxWidth: '1440px',
          width: '100%',
          margin: '0 auto',
          padding: '10px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}>
          {/* Wise Condensed Brand Lockup */}
          <div
            className="navbar-brand"
            onClick={() => {
              if (!user) {
                handleNavClick('landing');
              } else if (user.role === 'admin') {
                handleNavClick('admin_dashboard');
              } else if (user.role === 'penjual') {
                handleNavClick('seller_dashboard');
              } else {
                handleNavClick('catalog'); // Beranda pembeli = Katalog Pangan
              }
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              textDecoration: 'none',
              flexShrink: 0,
            }}
            title={user ? 'Kembali ke Beranda' : 'Tentang Sadaya'}
          >
            <img
              src={sadayaLogo}
              alt="Sadaya — Sadayana aya..!!"
              className="navbar-logo-img"
              style={{
                height: '50px',
                width: 'auto',
                borderRadius: '12px',
                display: 'block',
                objectFit: 'contain',
              }}
            />
            <div>
              <span className="navbar-brand-title" style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: '24px',
                fontWeight: 900,
                lineHeight: '0.85',
                letterSpacing: '-0.04em',
                color: 'var(--wise-text-primary)',
                textTransform: 'uppercase',
                display: 'block',
              }}>
                SADAYA
              </span>
              <span style={{
                fontSize: '11px',
                fontWeight: 600,
                color: 'var(--wise-text-secondary)',
                letterSpacing: '0.02em',
              }}>
                Sadayana aya..!!
              </span>
            </div>
          </div>

          {/* Mobile Quick Actions (Avatar + Hamburger) */}
          <div className="navbar-mobile-actions">
            {user && (
              <button
                type="button"
                onClick={() => handleNavClick('profile')}
                title={`${user.name} (${user.role}) — Buka Profil`}
                aria-label="Profil Pengguna"
                style={{
                  width: '38px',
                  height: '38px',
                  padding: 0,
                  borderRadius: '9999px',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--wise-surface-muted)',
                  color: 'var(--wise-surface-forest)',
                  border: activeTab === 'profile'
                    ? '2px solid var(--wise-surface-forest)'
                    : '1px solid var(--wise-border-hairline)',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                {user.profile_picture ? (
                  <img
                    src={user.profile_picture}
                    alt={user.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                )}
              </button>
            )}
            <button
              type="button"
              className="navbar-hamburger"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup Menu' : 'Buka Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>

          {/* Desktop Navigation Items */}
          <nav className="navbar-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {!user ? (
              /* MENU UNTUK PENGUNJUNG YANG BELUM LOGIN (GUEST) */
              <>
                <button
                  type="button"
                  onClick={() => setActiveTab('landing')}
                  style={{
                    borderRadius: '9999px',
                    padding: '8px 18px',
                    fontSize: '14px',
                    fontWeight: '600',
                    border: 'none',
                    background: activeTab === 'landing' ? 'rgba(62, 59, 7, 0.08)' : 'transparent',
                    color: 'var(--wise-text-primary)',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s ease',
                  }}
                >
                  Tentang Sadaya
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('catalog')}
                  style={{
                    borderRadius: '9999px',
                    padding: '8px 18px',
                    fontSize: '14px',
                    fontWeight: '600',
                    border: 'none',
                    background: activeTab === 'catalog' ? 'rgba(62, 59, 7, 0.08)' : 'transparent',
                    color: 'var(--wise-text-primary)',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s ease',
                  }}
                >
                  Katalog Pangan
                </button>

                <button
                  type="button"
                  className="wise-btn-nav-cta"
                  onClick={onOpenAuth}
                  style={{ marginLeft: '6px' }}
                >
                  Masuk / Daftar
                </button>
              </>
            ) : (
              /* MENU UNTUK PENGGUNA YANG SUDAH LOGIN */
              <>
                {/* Menu Pembeli: Beranda langsung ke Katalog Pangan seperti Shopee/Tokped */}
                {user.role === 'pembeli' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveTab('catalog')}
                      style={{
                        borderRadius: '9999px',
                        padding: '8px 18px',
                        fontSize: '14px',
                        fontWeight: '700',
                        border: 'none',
                        background: activeTab === 'catalog' ? 'rgba(62, 59, 7, 0.08)' : 'transparent',
                        color: 'var(--wise-text-primary)',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s ease',
                      }}
                    >
                      Beranda
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('buyer_orders')}
                      style={{
                        borderRadius: '9999px',
                        padding: '8px 18px',
                        fontSize: '14px',
                        fontWeight: '600',
                        border: 'none',
                        background: activeTab === 'buyer_orders' ? 'rgba(62, 59, 7, 0.08)' : 'transparent',
                        color: 'var(--wise-text-primary)',
                        cursor: 'pointer',
                      }}
                    >
                      Pesanan Saya
                    </button>
                  </>
                )}

                {/* Menu Penjual */}
                {user.role === 'penjual' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveTab('seller_dashboard')}
                      style={{
                        borderRadius: '9999px',
                        padding: '8px 18px',
                        fontSize: '14px',
                        fontWeight: '700',
                        border: 'none',
                        background: activeTab === 'seller_dashboard' ? 'rgba(62, 59, 7, 0.08)' : 'transparent',
                        color: 'var(--wise-text-primary)',
                        cursor: 'pointer',
                      }}
                    >
                      Kelola Lapak
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('catalog')}
                      style={{
                        borderRadius: '9999px',
                        padding: '8px 18px',
                        fontSize: '14px',
                        fontWeight: '600',
                        border: 'none',
                        background: activeTab === 'catalog' ? 'rgba(62, 59, 7, 0.08)' : 'transparent',
                        color: 'var(--wise-text-primary)',
                        cursor: 'pointer',
                      }}
                    >
                      Beranda Belanja
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('buyer_orders')}
                      style={{
                        borderRadius: '9999px',
                        padding: '8px 18px',
                        fontSize: '14px',
                        fontWeight: '600',
                        border: 'none',
                        background: activeTab === 'buyer_orders' ? 'rgba(62, 59, 7, 0.08)' : 'transparent',
                        color: 'var(--wise-text-primary)',
                        cursor: 'pointer',
                      }}
                    >
                      Pesanan Saya
                    </button>
                  </>
                )}

                {/* Menu Admin */}
                {user.role === 'admin' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveTab('admin_dashboard')}
                      style={{
                        borderRadius: '9999px',
                        padding: '8px 18px',
                        fontSize: '14px',
                        fontWeight: '700',
                        border: 'none',
                        background: activeTab === 'admin_dashboard' ? 'rgba(62, 59, 7, 0.08)' : 'transparent',
                        color: 'var(--wise-text-primary)',
                        cursor: 'pointer',
                      }}
                    >
                      Admin Panel
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('catalog')}
                      style={{
                        borderRadius: '9999px',
                        padding: '8px 18px',
                        fontSize: '14px',
                        fontWeight: '600',
                        border: 'none',
                        background: activeTab === 'catalog' ? 'rgba(62, 59, 7, 0.08)' : 'transparent',
                        color: 'var(--wise-text-primary)',
                        cursor: 'pointer',
                      }}
                    >
                      Katalog Pangan
                    </button>
                  </>
                )}

                {/* Menu Informasi / Landing Page (bisa dibuka kapan saja) */}
                <button
                  type="button"
                  onClick={() => setActiveTab('landing')}
                  style={{
                    borderRadius: '9999px',
                    padding: '8px 14px',
                    fontSize: '13px',
                    fontWeight: '500',
                    border: 'none',
                    background: activeTab === 'landing' ? 'rgba(62, 59, 7, 0.08)' : 'transparent',
                    color: 'var(--wise-text-secondary)',
                    cursor: 'pointer',
                  }}
                  title="Lihat Perkenalan, Deskripsi & Alur Sistem Sadaya"
                >
                  Tentang Sadaya
                </button>

                {/* User Avatar & Tombol Keluar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '6px' }}>
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    title={`${user.name} (${user.role}) — Buka Profil`}
                    aria-label="Profil Pengguna"
                    style={{
                      width: '40px',
                      height: '40px',
                      padding: 0,
                      borderRadius: '9999px',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'var(--wise-surface-muted)',
                      color: 'var(--wise-surface-forest)',
                      border: activeTab === 'profile'
                        ? '2px solid var(--wise-surface-forest)'
                        : '1px solid var(--wise-border-hairline)',
                      cursor: 'pointer',
                      flexShrink: 0,
                      transition: 'transform 0.2s ease, border-color 0.2s ease',
                    }}
                  >
                    {user.profile_picture ? (
                      <img
                        src={user.profile_picture}
                        alt={user.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                        }}
                      />
                    ) : (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    style={{
                      borderRadius: '9999px',
                      padding: '8px 14px',
                      fontSize: '13px',
                      fontWeight: '600',
                      border: '1px solid var(--wise-border-hairline)',
                      background: '#FFFFFF',
                      color: 'var(--wise-text-secondary)',
                      cursor: 'pointer',
                    }}
                  >
                    Keluar
                  </button>
                </div>
              </>
            )}
          </nav>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="navbar-mobile-drawer">
            {!user ? (
              <>
                <button
                  type="button"
                  className={`mobile-nav-item ${activeTab === 'landing' ? 'active' : ''}`}
                  onClick={() => handleNavClick('landing')}
                >
                  Tentang Sadaya
                </button>
                <button
                  type="button"
                  className={`mobile-nav-item ${activeTab === 'catalog' ? 'active' : ''}`}
                  onClick={() => handleNavClick('catalog')}
                >
                  Katalog Pangan
                </button>
                <button
                  type="button"
                  className="wise-btn-nav-cta"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth();
                  }}
                  style={{ width: '100%', justifyContent: 'center', marginTop: '6px' }}
                >
                  Masuk / Daftar
                </button>
              </>
            ) : (
              <>
                {user.role === 'pembeli' && (
                  <>
                    <button
                      type="button"
                      className={`mobile-nav-item ${activeTab === 'catalog' ? 'active' : ''}`}
                      onClick={() => handleNavClick('catalog')}
                    >
                      Beranda
                    </button>
                    <button
                      type="button"
                      className={`mobile-nav-item ${activeTab === 'buyer_orders' ? 'active' : ''}`}
                      onClick={() => handleNavClick('buyer_orders')}
                    >
                      Pesanan Saya
                    </button>
                  </>
                )}

                {user.role === 'penjual' && (
                  <>
                    <button
                      type="button"
                      className={`mobile-nav-item ${activeTab === 'seller_dashboard' ? 'active' : ''}`}
                      onClick={() => handleNavClick('seller_dashboard')}
                    >
                      Kelola Lapak
                    </button>
                    <button
                      type="button"
                      className={`mobile-nav-item ${activeTab === 'catalog' ? 'active' : ''}`}
                      onClick={() => handleNavClick('catalog')}
                    >
                      Beranda Belanja
                    </button>
                    <button
                      type="button"
                      className={`mobile-nav-item ${activeTab === 'buyer_orders' ? 'active' : ''}`}
                      onClick={() => handleNavClick('buyer_orders')}
                    >
                      Pesanan Saya
                    </button>
                  </>
                )}

                {user.role === 'admin' && (
                  <>
                    <button
                      type="button"
                      className={`mobile-nav-item ${activeTab === 'admin_dashboard' ? 'active' : ''}`}
                      onClick={() => handleNavClick('admin_dashboard')}
                    >
                      Admin Panel
                    </button>
                    <button
                      type="button"
                      className={`mobile-nav-item ${activeTab === 'catalog' ? 'active' : ''}`}
                      onClick={() => handleNavClick('catalog')}
                    >
                      Katalog Pangan
                    </button>
                  </>
                )}

                <button
                  type="button"
                  className={`mobile-nav-item ${activeTab === 'landing' ? 'active' : ''}`}
                  onClick={() => handleNavClick('landing')}
                >
                  Tentang Sadaya
                </button>
                <button
                  type="button"
                  className={`mobile-nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                  onClick={() => handleNavClick('profile')}
                >
                  Profil ({user.name})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  style={{
                    width: '100%',
                    marginTop: '6px',
                    borderRadius: '9999px',
                    padding: '10px 16px',
                    fontSize: '14px',
                    fontWeight: '700',
                    border: '1px solid var(--wise-border-hairline)',
                    background: '#FFFFFF',
                    color: '#dc2626',
                    cursor: 'pointer',
                  }}
                >
                  Keluar
                </button>
              </>
            )}
          </div>
        )}
      </header>
    </>
  );
}
