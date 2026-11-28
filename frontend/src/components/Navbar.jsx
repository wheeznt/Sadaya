import React from 'react';
import api from '../api';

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
  return (
    <>
      {/* Top Banner: Glass Utility & Quick Role Switcher */}
      <div style={{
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '12px', color: 'var(--wise-text-secondary)', fontWeight: '600' }}>
              Titik GPS:
            </span>
            <button
              type="button"
              className="wise-btn-glass"
              style={{ height: '30px', padding: '4px 12px', fontSize: '12px' }}
              onClick={onOpenLocation}
              title="Klik untuk ubah lokasi GPS atau manual"
            >
              <span>{currentLocation.alamat || 'Kampus UPI di Cibiru'}</span>
              <span style={{ color: 'var(--wise-accent-positive)', fontWeight: '700' }}>[Ubah]</span>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: '700', color: 'var(--wise-text-tertiary)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Uji Cepat Peran:
            </span>
            <button
              type="button"
              onClick={() => onSwitchUser('pembeli@sadaya.id')}
              style={{
                borderRadius: '9999px',
                padding: '4px 12px',
                fontSize: '11.5px',
                fontWeight: '700',
                cursor: 'pointer',
                border: '1px solid var(--wise-border-hairline)',
                background: user?.email === 'pembeli@sadaya.id' ? 'var(--wise-surface-forest)' : '#FFFFFF',
                color: user?.email === 'pembeli@sadaya.id' ? 'var(--wise-accent-lime)' : 'var(--wise-text-primary)',
              }}
            >
              Pembeli
            </button>
            <button
              type="button"
              onClick={() => onSwitchUser('tani_makmur@sadaya.id')}
              style={{
                borderRadius: '9999px',
                padding: '4px 12px',
                fontSize: '11.5px',
                fontWeight: '700',
                cursor: 'pointer',
                border: '1px solid var(--wise-border-hairline)',
                background: user?.email === 'tani_makmur@sadaya.id' ? 'var(--wise-surface-forest)' : '#FFFFFF',
                color: user?.email === 'tani_makmur@sadaya.id' ? 'var(--wise-accent-lime)' : 'var(--wise-text-primary)',
              }}
            >
              Penjual Aktif
            </button>
            <button
              type="button"
              onClick={() => onSwitchUser('admin@sadaya.id')}
              style={{
                borderRadius: '9999px',
                padding: '4px 12px',
                fontSize: '11.5px',
                fontWeight: '700',
                cursor: 'pointer',
                border: '1px solid var(--wise-border-hairline)',
                background: user?.email === 'admin@sadaya.id' ? 'var(--wise-surface-forest)' : '#FFFFFF',
                color: user?.email === 'admin@sadaya.id' ? 'var(--wise-accent-lime)' : 'var(--wise-text-primary)',
              }}
            >
              Admin
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar (Wise 76px Height, Hairline Border) */}
      <header style={{
        height: '76px',
        background: '#FFFFFF',
        borderBottom: '1px solid var(--wise-border-hairline)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
      }}>
        <div style={{
          maxWidth: '1440px',
          width: '100%',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}>
          {/* Wise Condensed Brand Lockup */}
          <div
            onClick={() => {
              if (!user) {
                setActiveTab('landing');
              } else if (user.role === 'admin') {
                setActiveTab('admin_dashboard');
              } else if (user.role === 'penjual') {
                setActiveTab('seller_dashboard');
              } else {
                setActiveTab('catalog'); // Beranda pembeli = Katalog Pangan
              }
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              textDecoration: 'none',
            }}
            title={user ? 'Kembali ke Beranda' : 'Tentang Sadaya'}
          >
            <div style={{
              background: 'var(--wise-surface-hero)',
              color: 'var(--wise-surface-forest)',
              width: '40px',
              height: '40px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: '900',
              border: '1px solid rgba(22, 51, 0, 0.1)',
            }}>
              S
            </div>
            <div>
              <span style={{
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
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}>
                Marketplace Pangan Lokal
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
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
      </header>
    </>
  );
}
