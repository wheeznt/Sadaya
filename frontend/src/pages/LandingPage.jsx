import React, { useState } from 'react';

export default function LandingPage({
  onExploreCatalog,
  onOpenAuth,
  onSwitchUser,
  currentLocation,
  onOpenLocation,
}) {
  const [activeStep, setActiveStep] = useState(0);

  const scenarioSteps = [
    {
      step: '1. Deteksi Lokasi & Radius',
      actor: 'Pak Dedi (Pembeli di Cibiru)',
      icon: '🛰️',
      title: 'Pencarian Berbasis Radius Terdekat (Formula Haversine)',
      desc: 'Pak Dedi membuka aplikasi Sadaya di Cibiru. Sistem otomatis mendeteksi koordinat GPS dan memfilter petani terdekat dalam radius 5 km.',
      highlight: 'Jarak ke peternak: 1.2 km (Ongkir minim, telur tetap segar tanpa waktu simpan lama di distributor).',
      spec: 'UC-03 & FR-01: Filter Jarak Geolocation',
    },
    {
      step: '2. Pemilihan Produk & Skala Pesanan',
      actor: 'Pak Dedi & Lapak Pak Rahmat',
      icon: '🥚',
      title: 'Validasi Stok, Eceran vs Grosir',
      desc: 'Pak Dedi memilih Telur Ayam Kampung dari Peternakan Pak Rahmat. Membeli 5 kg (melebihi minimum order 1 kg) dengan harga langsung produsen Rp 28.000/kg.',
      highlight: 'Sistem memvalidasi ketersediaan stok seketika untuk mencegah overselling.',
      spec: 'UC-04 & FR-03: Manajemen & Validasi Pesanan',
    },
    {
      step: '3. Pembayaran Aman ke Rekening Bersama',
      actor: 'Sistem Escrow Sadaya',
      icon: '🔒',
      title: 'Escrow Hold (Dana Diamankan)',
      desc: 'Pak Dedi menyelesaikan pembayaran QRIS/Transfer Rp 140.000. Uang TIDAK langsung masuk ke penjual, melainkan ditahan di rekening penampung (Escrow).',
      highlight: 'Zero-Risk Payment: Uang pembeli aman 100% jika terjadi gagal kirim.',
      spec: 'UC-07 & FR-05: Mekanisme Escrow Hold',
    },
    {
      step: '4. Pengemasan & Pengiriman',
      actor: 'Pak Rahmat (Penjual Terverifikasi)',
      icon: '🛵',
      title: 'Penyiapan & Pelacakan SLA Pengiriman',
      desc: 'Pak Rahmat menerima notifikasi pesanan masuk, menyiapkan telur berkualitas, dan memilih metode pengiriman kurir lokal / self pick-up dengan estimasi tiba hari ini.',
      highlight: 'Sistem memantau SLA pengiriman secara real-time untuk mencegah keterlambatan.',
      spec: 'UC-08 & FR-07: Monitoring SLA Pengiriman',
    },
    {
      step: '5. Konfirmasi & Pencairan Otomatis',
      actor: 'Pak Dedi & Penjual',
      icon: '💰',
      title: 'Konfirmasi Diterima & Automated Payout',
      desc: 'Telur tiba dalam kondisi segar. Pak Dedi menekan tombol "Konfirmasi Diterima". Sistem otomatis melepas dana escrow ke saldo rekening Pak Rahmat.',
      highlight: 'Transaksi selesai secara adil, transparan, dan tanpa pemotongan tengkulak.',
      spec: 'UC-09 & FR-06: Pelepasan Dana & Settlement',
    },
  ];

  return (
    <div className="landing-container" style={{ paddingBottom: '60px' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #064e3b 0%, #065f46 50%, #047857 100%)',
        borderRadius: '24px',
        padding: '56px 36px',
        color: 'white',
        boxShadow: '0 20px 40px -15px rgba(6, 78, 59, 0.5)',
        marginBottom: '48px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative background shapes */}
        <div style={{
          position: 'absolute',
          top: '-60px',
          right: '-60px',
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, rgba(16, 185, 129, 0) 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(8px)',
            padding: '6px 16px',
            borderRadius: '999px',
            fontSize: '13px',
            fontWeight: '600',
            marginBottom: '20px',
            border: '1px solid rgba(255, 255, 255, 0.25)',
          }}>
            <span>🏛️ Proyek Rekayasa Perangkat Lunak UPI Cibiru 2026</span>
            <span style={{ background: '#10b981', padding: '2px 8px', borderRadius: '12px', fontSize: '11px' }}>SRS Verified</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(28px, 4vw, 44px)',
            fontWeight: '800',
            lineHeight: 1.25,
            letterSpacing: '-0.02em',
            marginBottom: '20px',
          }}>
            Pangan Segar Langsung dari Petani Lokal, Lebih Dekat & 100% Aman dengan Escrow
          </h1>

          <p style={{
            fontSize: 'clamp(15px, 2vw, 18px)',
            color: '#d1fae5',
            lineHeight: 1.6,
            marginBottom: '32px',
            maxWidth: '720px',
            margin: '0 auto 32px',
          }}>
            <strong>Sadaya</strong> memangkas rantai distribusi tengkulak dengan menghubungkan konsumen di Bandung Raya
            langsung ke petani, peternak, dan nelayan binaan terdekat berbasis radius koordinat GPS (Haversine Formula)
            didukung rekening bersama (Escrow Hold) bebas risiko.
          </p>

          {/* Action CTAs */}
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={onExploreCatalog}
              style={{
                background: '#10b981',
                color: 'white',
                border: 'none',
                padding: '14px 28px',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 10px 20px -5px rgba(16, 185, 129, 0.5)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = '#059669'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = '#10b981'; }}
            >
              <span>🌾 Jelajahi Katalog Pangan</span>
              <span>→</span>
            </button>

            <a
              href="#skenario-demo"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                color: 'white',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                padding: '14px 24px',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backdropFilter: 'blur(6px)',
              }}
            >
              <span>📖 Skenario Kasus Pak Dedi</span>
            </a>
          </div>

          {/* Live location badge */}
          <div style={{
            marginTop: '32px',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            fontSize: '13px',
            color: '#a7f3d0',
            flexWrap: 'wrap',
          }}>
            <span>📍 Titik Uji Pembeli Saat Ini:</span>
            <span style={{
              background: 'rgba(0, 0, 0, 0.25)',
              padding: '4px 12px',
              borderRadius: '8px',
              color: 'white',
              fontWeight: '600',
            }}>
              {currentLocation?.alamat || 'Kampus UPI di Cibiru (-6.9328, 107.7185)'}
            </span>
            <button
              type="button"
              onClick={onOpenLocation}
              style={{
                background: 'transparent',
                border: '1px solid #10b981',
                color: '#6ee7b7',
                padding: '3px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: '600',
              }}
            >
              Ubah Titik GPS
            </button>
          </div>
        </div>
      </section>

      {/* Problem vs Solution Comparison Section */}
      <section style={{ marginBottom: '56px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span style={{
            color: '#059669',
            fontWeight: '700',
            fontSize: '13px',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>
            Latar Belakang & Masalah Riil
          </span>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginTop: '6px' }}>
            Mengapa Ekosistem Pangan Butuh Sadaya?
          </h2>
          <p style={{ color: '#64748b', fontSize: '15px', maxWidth: '680px', margin: '8px auto 0' }}>
            Berdasarkan analisis dokumen SRS, sistem pangan konvensional memiliki kelemahan kritis yang merugikan produsen dan pembeli.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
        }}>
          {/* Card Masalah Tradisional */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '28px',
            border: '1px solid #fee2e2',
            boxShadow: '0 4px 6px -1px rgba(239, 68, 68, 0.05)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{
                background: '#fee2e2',
                color: '#ef4444',
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
              }}>
                ⚠️
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#991b1b' }}>Rantai Pasok Konvensional</h3>
                <span style={{ fontSize: '12px', color: '#dc2626' }}>Masalah Utama di Lapangan</span>
              </div>
            </div>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14px', color: '#475569' }}>
              <li style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#ef4444', fontWeight: 'bold' }}>✕</span>
                <div>
                  <strong>Monopoli Tengkulak:</strong> Petani ditekan menjual dengan harga rendah karena keterbatasan akses langsung ke pasar konsumen.
                </div>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#ef4444', fontWeight: 'bold' }}>✕</span>
                <div>
                  <strong>Tanpa Transparansi Lokasi:</strong> Pembeli tidak mengetahui keberadaan hasil panen segar di sekitar tempat tinggalnya.
                </div>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#ef4444', fontWeight: 'bold' }}>✕</span>
                <div>
                  <strong>Risiko Transaksi Tinggi:</strong> Rawan penipuan saat transaksi langsung via media sosial tanpa ada penjamin pembayaran (Escrow).
                </div>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#ef4444', fontWeight: 'bold' }}>✕</span>
                <div>
                  <strong>Ketidakpastian Skala Pesanan:</strong> Ketiadaan sistem validasi pesanan eceran vs grosir serta stok yang sering tidak akurat.
                </div>
              </li>
            </ul>
          </div>

          {/* Card Solusi Sadaya */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '28px',
            border: '2px solid #10b981',
            boxShadow: '0 10px 25px -5px rgba(16, 185, 129, 0.1)',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute',
              top: '-12px',
              right: '24px',
              background: '#10b981',
              color: 'white',
              fontSize: '11px',
              fontWeight: '700',
              padding: '3px 10px',
              borderRadius: '999px',
              letterSpacing: '0.04em',
            }}>
              SOLUSI SADAYA
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{
                background: '#ecfdf5',
                color: '#059669',
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
              }}>
                ✨
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#065f46' }}>Ekosistem Sadaya PanganHub</h3>
                <span style={{ fontSize: '12px', color: '#059669' }}>Marketplace Adil & Berkelanjutan</span>
              </div>
            </div>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14px', color: '#334155' }}>
              <li style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓</span>
                <div>
                  <strong>Harga Adil & Langsung:</strong> Menghilangkan perantara sehingga petani menerima keuntungan maksimal dan konsumen mendapat harga wajar.
                </div>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓</span>
                <div>
                  <strong>Radius Terdekat (Haversine):</strong> Rekomendasi produk berbasis jarak aktual real-time (Cibiru, Ujungberung, Cileunyi, Lembang, dll).
                </div>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓</span>
                <div>
                  <strong>Escrow Hold 100% Aman:</strong> Dana pembeli ditahan aman dan hanya dicairkan otomatis setelah pembeli menerima barang.
                </div>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓</span>
                <div>
                  <strong>Fleksibilitas Eceran & Grosir:</strong> Mendukung pembelian skala dapur hingga katering besar dengan validasi batas pesanan (Min. Order).
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4 Pilar Fitur Utama (Sesuai FR & Use Case SRS) */}
      <section style={{ marginBottom: '56px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span style={{
            color: '#059669',
            fontWeight: '700',
            fontSize: '13px',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>
            Fitur Inti Perangkat Lunak
          </span>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginTop: '6px' }}>
            Kepatuhan Spesifikasi Kebutuhan (SRS)
          </h2>
          <p style={{ color: '#64748b', fontSize: '15px', maxWidth: '650px', margin: '8px auto 0' }}>
            Setiap modul dirancang dan diimplementasikan secara terstruktur mengacu pada Use Case UC-01 s.d. UC-15 dan Kebutuhan Fungsional FR-01 s.d. FR-11.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
        }}>
          {/* Pilar 1 */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e2e8f0',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{
              fontSize: '28px',
              background: '#ecfdf5',
              width: '52px',
              height: '52px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}>
              🛰️
            </div>
            <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
              Smart Radius & Geolocation
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, flex: 1, marginBottom: '16px' }}>
              Menghitung jarak akurat antara pembeli dan petani lokal menggunakan Formula Haversine dengan akurasi koordinat GPS.
            </p>
            <div style={{
              background: '#f1f5f9',
              padding: '6px 10px',
              borderRadius: '8px',
              fontSize: '11px',
              color: '#475569',
              fontWeight: '600',
            }}>
              🔖 UC-03 • FR-01 & FR-02
            </div>
          </div>

          {/* Pilar 2 */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e2e8f0',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{
              fontSize: '28px',
              background: '#eff6ff',
              width: '52px',
              height: '52px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}>
              🔒
            </div>
            <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
              Rekening Bersama (Escrow)
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, flex: 1, marginBottom: '16px' }}>
              Sistem escrow otomatis menahan dana pembayaran saat checkout, dan mencairkan otomatis ke penjual setelah ada konfirmasi penerimaan barang.
            </p>
            <div style={{
              background: '#f1f5f9',
              padding: '6px 10px',
              borderRadius: '8px',
              fontSize: '11px',
              color: '#475569',
              fontWeight: '600',
            }}>
              🔖 UC-07, UC-08 • FR-05 & FR-06
            </div>
          </div>

          {/* Pilar 3 */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e2e8f0',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{
              fontSize: '28px',
              background: '#fef3c7',
              width: '52px',
              height: '52px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}>
              📦
            </div>
            <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
              Validasi Stok & Grosir
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, flex: 1, marginBottom: '16px' }}>
              Penjual bebas menetapkan batas minimum pesanan (eceran vs grosir). Sistem memvalidasi stok otomatis untuk mencegah pesanan kosong.
            </p>
            <div style={{
              background: '#f1f5f9',
              padding: '6px 10px',
              borderRadius: '8px',
              fontSize: '11px',
              color: '#475569',
              fontWeight: '600',
            }}>
              🔖 UC-04 • FR-03 & FR-04
            </div>
          </div>

          {/* Pilar 4 */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e2e8f0',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{
              fontSize: '28px',
              background: '#f3e8ff',
              width: '52px',
              height: '52px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}>
              🛡️
            </div>
            <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
              Verifikasi & SLA Tracking
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, flex: 1, marginBottom: '16px' }}>
              Lapak penjual diverifikasi langsung oleh Admin Sistem. Pelacakan keterlambatan pengiriman mendeteksi risiko pesanan secara proaktif.
            </p>
            <div style={{
              background: '#f1f5f9',
              padding: '6px 10px',
              borderRadius: '8px',
              fontSize: '11px',
              color: '#475569',
              fontWeight: '600',
            }}>
              🔖 UC-11, UC-12 • FR-07 & FR-08
            </div>
          </div>
        </div>
      </section>

      {/* Skenario Nyata & Interaktif: Kasus Pak Dedi & Pak Rahmat */}
      <section id="skenario-demo" style={{
        background: 'white',
        borderRadius: '24px',
        padding: '36px',
        border: '1px solid #e2e8f0',
        boxShadow: 'var(--shadow)',
        marginBottom: '56px',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <span style={{
            color: '#059669',
            fontWeight: '700',
            fontSize: '13px',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>
            User Journey SRS
          </span>
          <h2 style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a', marginTop: '4px' }}>
            Simulasi Kasus Nyata: Pembelian Telur Segar di Cibiru
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px', maxWidth: '680px', margin: '6px auto 0' }}>
            Berikut adalah alur nyata dari skenario use case dokumen SRS (Aktor: Pak Dedi sebagai Pembeli dan Pak Rahmat sebagai Peternak Lokal di Cibiru).
          </p>
        </div>

        {/* Stepper Tabs */}
        <div style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '8px',
          marginBottom: '24px',
          borderBottom: '1px solid #e2e8f0',
        }}>
          {scenarioSteps.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveStep(idx)}
              style={{
                background: activeStep === idx ? '#10b981' : '#f8fafc',
                color: activeStep === idx ? 'white' : '#64748b',
                border: activeStep === idx ? '1px solid #10b981' : '1px solid #e2e8f0',
                padding: '10px 16px',
                borderRadius: '10px',
                fontSize: '13px',
                fontWeight: activeStep === idx ? '700' : '600',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease',
              }}
            >
              {s.icon} {s.step}
            </button>
          ))}
        </div>

        {/* Active Step Card */}
        <div style={{
          background: '#f8fafc',
          borderRadius: '16px',
          padding: '28px',
          border: '1px solid #e2e8f0',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          alignItems: 'center',
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ecfdf5',
              color: '#065f46',
              padding: '4px 12px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: '700',
              marginBottom: '12px',
            }}>
              <span>👤 Aktor:</span>
              <span>{scenarioSteps[activeStep].actor}</span>
            </div>

            <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', marginBottom: '10px' }}>
              {scenarioSteps[activeStep].title}
            </h3>

            <p style={{ fontSize: '15px', color: '#475569', lineHeight: 1.6, marginBottom: '16px' }}>
              {scenarioSteps[activeStep].desc}
            </p>

            <div style={{
              background: '#fff',
              borderLeft: '4px solid #10b981',
              padding: '12px 16px',
              borderRadius: '0 8px 8px 0',
              fontSize: '13px',
              color: '#1e293b',
              marginBottom: '16px',
              boxShadow: 'var(--shadow-sm)',
            }}>
              <strong>💡 Nilai Tambah:</strong> {scenarioSteps[activeStep].highlight}
            </div>

            <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>
              {scenarioSteps[activeStep].spec}
            </span>
          </div>

          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e2e8f0',
            textAlign: 'center',
            boxShadow: 'var(--shadow-sm)',
          }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>
              {scenarioSteps[activeStep].icon}
            </div>
            <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>
              Tahap {activeStep + 1} dari {scenarioSteps.length}
            </h4>
            <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 16px' }}>
              Klik tombol di bawah untuk melihat langkah selanjutnya
            </p>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              <button
                type="button"
                disabled={activeStep === 0}
                onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                style={{
                  background: activeStep === 0 ? '#f1f5f9' : '#e2e8f0',
                  color: activeStep === 0 ? '#94a3b8' : '#334155',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  cursor: activeStep === 0 ? 'not-allowed' : 'pointer',
                  fontWeight: '600',
                  fontSize: '13px',
                }}
              >
                ← Sebelumnya
              </button>
              <button
                type="button"
                disabled={activeStep === scenarioSteps.length - 1}
                onClick={() => setActiveStep(prev => Math.min(scenarioSteps.length - 1, prev + 1))}
                style={{
                  background: activeStep === scenarioSteps.length - 1 ? '#f1f5f9' : '#10b981',
                  color: activeStep === scenarioSteps.length - 1 ? '#94a3b8' : 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  cursor: activeStep === scenarioSteps.length - 1 ? 'not-allowed' : 'pointer',
                  fontWeight: '600',
                  fontSize: '13px',
                }}
              >
                Selanjutnya →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Peran Pengguna (Ekosistem Sadaya) */}
      <section style={{ marginBottom: '56px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span style={{
            color: '#059669',
            fontWeight: '700',
            fontSize: '13px',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>
            3 Aktor Terintegrasi
          </span>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginTop: '6px' }}>
            Siapa Saja yang Menggunakan Sadaya?
          </h2>
          <p style={{ color: '#64748b', fontSize: '15px', maxWidth: '650px', margin: '8px auto 0' }}>
            Aplikasi menyediakan antarmuka khusus dengan hak akses berbeda untuk setiap aktor sistem.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {/* Card Pembeli */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '28px',
            border: '1px solid #e2e8f0',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>🛒</div>
            <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '6px' }}>
              Pembeli (Masyarakat & Katering)
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, flex: 1, marginBottom: '20px' }}>
              Konsumen rumah tangga maupun pemilik usaha katering yang membutuhkan bahan pangan segar dengan kepastian lokasi terdekat dan proteksi escrow.
            </p>
            <button
              type="button"
              onClick={() => onSwitchUser('pembeli@sadaya.id')}
              style={{
                background: '#ecfdf5',
                color: '#065f46',
                border: '1px solid #a7f3d0',
                padding: '10px 16px',
                borderRadius: '8px',
                fontWeight: '700',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              Demo Sebagai Pembeli →
            </button>
          </div>

          {/* Card Penjual */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '28px',
            border: '1px solid #e2e8f0',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>🌾</div>
            <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '6px' }}>
              Penjual (Petani, Peternak, Nelayan)
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, flex: 1, marginBottom: '20px' }}>
              Produsen pangan lokal yang menjual hasil buminya langsung ke masyarakat dengan penetapan harga mandiri, kontrol stok, dan pembayaran terjamin.
            </p>
            <button
              type="button"
              onClick={() => onSwitchUser('tani_makmur@sadaya.id')}
              style={{
                background: '#fef3c7',
                color: '#92400e',
                border: '1px solid #fde68a',
                padding: '10px 16px',
                borderRadius: '8px',
                fontWeight: '700',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              Demo Sebagai Penjual →
            </button>
          </div>

          {/* Card Admin */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '28px',
            border: '1px solid #e2e8f0',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>👑</div>
            <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '6px' }}>
              Administrator Sistem
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, flex: 1, marginBottom: '20px' }}>
              Menjamin keamanan ekosistem dengan memvalidasi kelayakan toko penjual, mengawasi transaksi escrow, dan memantau pesanan yang terlambat.
            </p>
            <button
              type="button"
              onClick={() => onSwitchUser('admin@sadaya.id')}
              style={{
                background: '#f1f5f9',
                color: '#334155',
                border: '1px solid #cbd5e1',
                padding: '10px 16px',
                borderRadius: '8px',
                fontWeight: '700',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              Demo Sebagai Admin →
            </button>
          </div>
        </div>
      </section>

      {/* Tim Pengembang & Identitas Akademis */}
      <section style={{
        background: '#f8fafc',
        borderRadius: '20px',
        padding: '32px 28px',
        border: '1px solid #e2e8f0',
        marginBottom: '48px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>
              Kelompok 4 • Perancangan dan Pemodelan Perangkat Lunak
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>
              Program Studi Rekayasa Perangkat Lunak — Kampus UPI di Cibiru 2026 • Dosen Pengampu: Dr. Eng. Munawir, M.T.
            </p>
          </div>
          <div style={{
            background: '#ecfdf5',
            color: '#065f46',
            fontWeight: '700',
            padding: '6px 14px',
            borderRadius: '8px',
            fontSize: '12px',
          }}>
            Kelas RPL-3B
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px',
        }}>
          {[
            { name: 'Aurel Arta Ghani', role: 'Requirement & System Analyst' },
            { name: 'Azka Athallah Asadul Usud', role: 'Fullstack & Architecture Lead' },
            { name: 'Firzah Ghania Fairuza', role: 'UI/UX & Escrow Flow Design' },
            { name: 'Najwa Aidatul Karomah', role: 'Database & QA Verification' },
          ].map((m, idx) => (
            <div key={idx} style={{
              background: 'white',
              padding: '12px 16px',
              borderRadius: '10px',
              border: '1px solid #e2e8f0',
            }}>
              <div style={{ fontWeight: '700', fontSize: '14px', color: '#0f172a' }}>{m.name}</div>
              <div style={{ fontSize: '11px', color: '#059669', fontWeight: '600' }}>{m.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action Banner */}
      <section style={{
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        borderRadius: '20px',
        padding: '36px',
        textAlign: 'center',
        color: 'white',
        boxShadow: '0 12px 24px -6px rgba(16, 185, 129, 0.4)',
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }}>
          Siap Mencoba Transaksi Pangan Lokal Berbasis Radius?
        </h2>
        <p style={{ fontSize: '14px', color: '#d1fae5', maxWidth: '580px', margin: '0 auto 24px' }}>
          Jelajahi sayuran, beras, daging, dan telur segar dari mitra tani Bandung Timur sekarang juga.
        </p>
        <button
          type="button"
          onClick={onExploreCatalog}
          style={{
            background: 'white',
            color: '#065f46',
            border: 'none',
            padding: '12px 28px',
            borderRadius: '10px',
            fontWeight: '800',
            fontSize: '15px',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          }}
        >
          Masuk ke Katalog Pangan Sekarang →
        </button>
      </section>
    </div>
  );
}
