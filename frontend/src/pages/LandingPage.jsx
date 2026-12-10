import React, { useState } from 'react';
import sadayaLogo from '../assets/sadaya-logo.png';

export default function LandingPage({
  onExploreCatalog,
  onOpenAuth,
  onSwitchUser,
  currentLocation,
  onOpenLocation,
}) {
  // State for interactive Journey & Testimonials
  const [activeStep, setActiveStep] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  // Alur Cara Kerja Sadaya
  const journeySteps = [
    {
      num: '01',
      title: 'Deteksi Lokasi Terdekat Otomatis',
      actor: 'Pembeli & Produsen Lokal',
      desc: 'Lokasi kamu langsung dicocokkan dengan petani dan peternak terdekat agar pengiriman lebih cepat, segar, dan hemat ongkir.',
      tag: 'Lokasi Akurat',
    },
    {
      num: '02',
      title: 'Pilih Eceran atau Harga Grosir',
      actor: 'Rumah Tangga & Bisnis Katering',
      desc: 'Cek stok panen secara langsung. Bebas pilih belanja eceran harian untuk dapur rumah atau partai grosir untuk usaha kuliner dan katering.',
      tag: 'Stok Real-Time',
    },
    {
      num: '03',
      title: 'Pembayaran Aman & Terlindungi',
      actor: 'Sistem Perlindungan Pembayaran Sadaya',
      desc: 'Uang pembayaranmu kami jaga dengan aman. Penjual baru bisa mencairkan dana setelah kamu memastikan pesanan tiba dengan baik.',
      tag: 'Jaminan Aman',
    },
    {
      num: '04',
      title: 'Pengiriman Segar & Terpantau',
      actor: 'Mitra Tani Terverifikasi',
      desc: 'Hasil panen dikemas segar dan dikirim lewat kurir pilihan dengan estimasi waktu tiba yang jelas langsung di aplikasi.',
      tag: 'Pengiriman Terjaga',
    },
    {
      num: '05',
      title: 'Konfirmasi Tiba & Pencairan Dana',
      actor: 'Pembeli & Mitra Tani',
      desc: 'Setelah kamu mengecek kesegaran pesanan dan menekan tombol Konfirmasi, saldo otomatis terbuka untuk dicairkan oleh penjual.',
      tag: 'Pencairan Mudah',
    },
  ];

  const testimonials = [
    {
      author: 'Pak Rahmat Hidayat',
      role: 'Peternak Ayam Kampung, Jawa Barat',
      dist: 'Mitra Sejak 2026',
      quote: 'Dulu hasil ternak sering dihargai terlalu murah sebelum sampai ke pembeli. Sekarang pelanggan rumah tangga dan katering bisa langsung beli ke lapak saya, dan pembayarannya pasti aman.',
      metric: 'Pendapatan Bersih Naik 38%',
    },
    {
      author: 'Kak Nadia Larasati',
      role: 'Ibu Rumah Tangga, Jakarta Selatan',
      dist: 'Pengguna Aktif',
      quote: 'Belanja sayur dan lauk segar sekarang tinggal buka Sadaya. Bayarnya tenang karena uang kita dijaga dulu sampai barang beneran sampai rumah dalam kondisi segar.',
      metric: '100% Belanja Tanpa Cemas',
    },
    {
      author: 'Ibu Hj. Siska Maryani',
      role: 'Pemilik Usaha Katering, Yogyakarta',
      dist: 'Pelanggan Grosir',
      quote: 'Fitur harga grosirnya sangat membantu usaha katering saya pesan beras dan bumbu puluhan kilo langsung dari petani. Kualitasnya terjaga dan pengirimannya selalu terpantau.',
      metric: 'Hemat Biaya Dapur 25%',
    },
    {
      author: 'Mas Raka Pratama',
      role: 'Pemilik Kedai & Kuliner, Malang',
      dist: 'Pelanggan Katering',
      quote: 'Bahan baku yang masuk dapur jadi jauh lebih segar karena langsung dari petani terdekat. Nggak perlu repot nego ke banyak tempat lagi.',
      metric: 'Waktu Pengadaan < 4 Jam',
    },
  ];

  return (
    <div style={{ background: '#FFFFFF', color: 'var(--wise-text-primary)', overflowX: 'hidden' }}>
      {/* ========================================================
          1. HERO SECTION (Solid Lime Plane #9FE870)
          Wise rules: Solid lime plane carrying 96px/900 condensed headline,
          dark body sentence, pill CTA, and embedded calculator card.
      ======================================================== */}
      <section style={{
        background: 'var(--wise-surface-hero)',
        color: 'var(--wise-surface-forest)',
        padding: '72px 24px 60px',
        borderBottom: '1px solid var(--wise-border-hairline)',
      }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto' }}>

          {/* Eyebrow Row */}
          <div style={{ marginBottom: '28px' }}>
            <span className="hero-eyebrow-pill" style={{
              display: 'inline-flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              background: 'rgba(22, 51, 0, 0.08)',
              color: 'var(--wise-surface-forest)',
              padding: '6px 16px',
              borderRadius: '9999px',
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '0.02em',
              maxWidth: '100%',
            }}>
              <span>PASAR PANGAN SEGAR NUSANTARA</span>
              <span style={{
                background: 'var(--wise-surface-forest)',
                color: 'var(--wise-accent-lime)',
                padding: '2px 10px',
                borderRadius: '9999px',
                fontSize: '10px',
                fontWeight: 800,
                whiteSpace: 'nowrap',
              }}>
                SELURUH INDONESIA
              </span>
            </span>
          </div>

          {/* Hero Content: Bold Display Headline & Intro */}
          <div style={{ marginBottom: '44px' }}>
            <h1 className="wise-display-lg" style={{ color: 'var(--wise-text-primary)', marginBottom: '28px', maxWidth: '1280px' }}>
              PANEN SEGAR.<br />
              LANGSUNG KE DAPURMU.
            </h1>

            <p style={{
              fontSize: 'clamp(18px, 2.2vw, 24px)',
              fontWeight: 500,
              lineHeight: 1.45,
              color: 'var(--wise-surface-forest)',
              maxWidth: '820px',
              marginBottom: '36px',
            }}>
              Belanja sayur, beras, buah, dan lauk segar langsung dari petani, peternak, dan nelayan di seluruh Indonesia.
              Otomatis menemukan <strong>produsen terdekat</strong> dengan <strong>pembayaran yang aman dan terlindungi</strong>.
            </p>

            {/* Primary Hero Actions */}
            <div className="hero-cta-group" style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="wise-btn-primary-hero"
                onClick={onExploreCatalog}
                style={{
                  background: 'var(--wise-surface-forest)',
                  color: 'var(--wise-accent-lime)',
                  minHeight: '54px',
                  padding: '14px 32px',
                  fontSize: '16px',
                  fontWeight: 800,
                }}
              >
                <span>Mulai Belanja Pangan</span>
              </button>

              <a
                href="#cara-kerja"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('cara-kerja')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="wise-btn-glass"
                style={{
                  minHeight: '54px',
                  padding: '14px 24px',
                  fontSize: '15px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(255, 255, 255, 0.45)',
                  border: '1px solid rgba(22, 51, 0, 0.2)',
                }}
              >
                Pelajari Cara Kerja
              </a>

              <button
                type="button"
                onClick={onOpenLocation}
                className="wise-btn-glass hero-location-btn"
                style={{
                  minHeight: '54px',
                  padding: '12px 20px',
                  fontSize: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: 'rgba(255, 255, 255, 0.35)',
                  border: '1px solid rgba(22, 51, 0, 0.2)',
                  cursor: 'pointer',
                  maxWidth: '100%',
                }}
                title={currentLocation.alamat || 'Ganti Titik Koordinat GPS Pembeli'}
              >
                <svg style={{ flexShrink: 0 }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {(() => {
                    const raw = currentLocation.alamat || 'Jakarta Pusat, DKI Jakarta';
                    if (raw.includes(' — ')) return raw.split(' — ')[0].trim();
                    if (raw.includes(',')) return raw.split(',')[0].trim();
                    return raw;
                  })()}
                </span>
                <span style={{ fontSize: '11.5px', textDecoration: 'underline', opacity: 0.85, flexShrink: 0 }}>(Ubah Lokasi)</span>
              </button>
            </div>
          </div>

          {/* Hero Value Metric Pillars (Wise flat data panels) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
            gap: '16px',
            marginBottom: '44px',
          }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.45)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(22, 51, 0, 0.15)',
              padding: '20px 24px',
              borderRadius: '0px',
            }}>
              <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--wise-surface-forest)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                Langsung
              </div>
              <div style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--wise-surface-forest)', margin: '8px 0 4px', letterSpacing: '0.04em' }}>
                Dari Sumbernya
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(22, 51, 0, 0.75)', lineHeight: 1.4 }}>
                Harga jujur langsung dari kebun &amp; peternakan, lebih hemat untuk dapur maupun usaha katering.
              </div>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.45)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(22, 51, 0, 0.15)',
              padding: '20px 24px',
              borderRadius: '0px',
            }}>
              <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--wise-surface-forest)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                Terdekat
              </div>
              <div style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--wise-surface-forest)', margin: '8px 0 4px', letterSpacing: '0.04em' }}>
                Deteksi Lokasi Otomatis
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(22, 51, 0, 0.75)', lineHeight: 1.4 }}>
                Tampilkan hasil panen paling dekat dari alamatmu agar pengiriman makin cepat &amp; segar.
              </div>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.45)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(22, 51, 0, 0.15)',
              padding: '20px 24px',
              borderRadius: '0px',
            }}>
              <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--wise-surface-forest)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                100% Aman
              </div>
              <div style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--wise-surface-forest)', margin: '8px 0 4px', letterSpacing: '0.04em' }}>
                Jaminan Dana Terlindungi
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(22, 51, 0, 0.75)', lineHeight: 1.4 }}>
                Pembayaranmu kami jaga dan baru diteruskan ke penjual setelah pesanan tiba dalam kondisi baik.
              </div>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.45)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(22, 51, 0, 0.15)',
              padding: '20px 24px',
              borderRadius: '0px',
            }}>
              <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--wise-surface-forest)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                &lt; 4 Jam
              </div>
              <div style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--wise-surface-forest)', margin: '8px 0 4px', letterSpacing: '0.04em' }}>
                Panen ke Meja
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(22, 51, 0, 0.75)', lineHeight: 1.4 }}>
                Komoditas segar dikirim di hari yang sama agar kualitas nutrisi dan rasa tetap terjaga.
              </div>
            </div>
          </div>

          {/* Scrolling Locality / District Rail on Lime */}
          <div className="no-scrollbar" style={{
            borderTop: '1px solid rgba(22, 51, 0, 0.15)',
            paddingTop: '24px',
            paddingBottom: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
          }}>
            <span style={{
              fontSize: '12px',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--wise-surface-forest)',
              whiteSpace: 'nowrap',
            }}>
              Wilayah Terhubung:
            </span>
            {['Jabodetabek', 'Bandung & Jabar', 'Jogja & Jateng', 'Surabaya & Malang', 'Medan & Sumut', 'Bali', 'Makassar & Sulsel'].map((loc, i) => (
              <span
                key={i}
                style={{
                  background: 'rgba(22, 51, 0, 0.08)',
                  color: 'var(--wise-surface-forest)',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  fontSize: '12px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                }}
              >
                {loc}
              </span>
            ))}
          </div>

          {/* 3-Up Icon+Text Row on Lime */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '24px',
            marginTop: '36px',
            paddingTop: '28px',
            borderTop: '1px solid rgba(22, 51, 0, 0.15)',
          }}>
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '24px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
              </span>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--wise-surface-forest)', marginBottom: '4px' }}>
                  Pencarian Lokasi Terdekat
                </h4>
                <p style={{ fontSize: '13px', color: 'rgba(22, 51, 0, 0.8)', lineHeight: 1.4 }}>
                  Otomatis mencarikan petani dan peternak paling dekat dari lokasimu agar pengiriman lebih hemat &amp; cepat.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '24px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              </span>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--wise-surface-forest)', marginBottom: '4px' }}>
                  Belanja Tanpa Rasa Cemas
                </h4>
                <p style={{ fontSize: '13px', color: 'rgba(22, 51, 0, 0.8)', lineHeight: 1.4 }}>
                  Pembayaranmu dijaga sistem dan baru diteruskan ke penjual setelah barang kamu terima dengan baik.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '24px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
              </span>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--wise-surface-forest)', marginBottom: '4px' }}>
                  Mitra Terkurasi &amp; Terpercaya
                </h4>
                <p style={{ fontSize: '13px', color: 'rgba(22, 51, 0, 0.8)', lineHeight: 1.4 }}>
                  Setiap toko melalui proses verifikasi agar kualitas panen, kesegaran, dan timbangan selalu terjamin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. BODY: WHITE / OFF-WHITE DOMINANT
          Wise rules: Deliberately retreat to near-monochrome white/gray
          Section gap 88px, section padding 60px. Hairline borders only!
      ======================================================== */}

      {/* Feature Triptych (Light 3-Up Cards, 30px Radius) */}
      <section style={{
        maxWidth: '1440px',
        margin: '88px auto',
        padding: '0 24px',
      }}>
        <div style={{ marginBottom: '40px' }}>
          <span style={{
            fontSize: '12px',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--wise-accent-positive)',
          }}>
            Mengapa Memilih Sadaya
          </span>
          <h2 className="wise-headline-md" style={{ marginTop: '8px', color: 'var(--wise-text-primary)' }}>
            Pangan Segar Langsung dari Petani, Aman dan Transparan.
          </h2>
          <p className="wise-body-md" style={{ marginTop: '12px', maxWidth: '720px', fontSize: '17px' }}>
            Sadaya menghubungkan Anda dengan produsen pangan lokal terdekat melalui pencocokan lokasi akurat dan perlindungan transaksi rekening bersama.
          </p>
        </div>

        {/* 3 Equal Feature Cards in a Row (30px radius, hairline border) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '30px',
        }}>

          {/* Card 1: Smart Geolocation */}
          <div className="wise-card-light" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{
              background: 'var(--wise-surface-muted)',
              borderRadius: '20px',
              padding: '28px',
              textAlign: 'center',
              fontSize: '44px',
              marginBottom: '24px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--wise-surface-forest)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
              </div>
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '10px' }}>
              Filter Radius & Geolocation
            </h3>
            <p className="wise-body-dense" style={{ color: 'var(--wise-text-secondary)', marginBottom: '24px', flex: 1 }}>
              Sistem otomatis menyaring bahan pangan berdasarkan jarak terdekat dari lokasi kamu agar ongkir hemat dan kualitas tetap segar.
            </p>
            <div style={{ borderTop: '1px solid var(--wise-border-hairline)', paddingTop: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--wise-text-primary)', fontWeight: 600 }}>
                <span style={{ color: 'var(--wise-accent-positive)', fontWeight: 900 }}>✓</span>
                <span>Pencarian otomatis &lt; 5 km hingga 25 km</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onExploreCatalog}
              className="wise-btn-glass"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Jelajahi Produk Terdekat
            </button>
          </div>

          {/* Card 2: Escrow Hold */}
          <div className="wise-card-light" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{
              background: '#F0FBF0',
              borderRadius: '20px',
              padding: '28px',
              textAlign: 'center',
              fontSize: '44px',
              marginBottom: '24px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              </div>
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '10px' }}>
              Jaminan Pembayaran Aman
            </h3>
            <p className="wise-body-dense" style={{ color: 'var(--wise-text-secondary)', marginBottom: '24px', flex: 1 }}>
              Uang pembayaranmu kami jaga dengan aman dan baru diteruskan ke rekening penjual saat kamu sudah mengonfirmasi pesanan tiba.
            </p>
            <div style={{ borderTop: '1px solid var(--wise-border-hairline)', paddingTop: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--wise-text-primary)', fontWeight: 600 }}>
                <span style={{ color: 'var(--wise-accent-positive)', fontWeight: 900 }}>✓</span>
                <span>Belanja tenang tanpa khawatir barang tak sampai</span>
              </div>
            </div>
            <a
              href="#cara-kerja"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('cara-kerja')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="wise-btn-glass"
              style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }}
            >
              Pelajari Jaminan Aman
            </a>
          </div>

          {/* Card 3: Validasi Stok & Grosir */}
          <div className="wise-card-light" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{
              background: '#FFFBEB',
              borderRadius: '20px',
              padding: '28px',
              textAlign: 'center',
              fontSize: '44px',
              marginBottom: '24px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
              </div>
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '10px' }}>
              Fleksibilitas Eceran & Grosir
            </h3>
            <p className="wise-body-dense" style={{ color: 'var(--wise-text-secondary)', marginBottom: '24px', flex: 1 }}>
              Petani dapat menetapkan batas minimum pesanan (MOQ) dan diskon kuantitas untuk melayani rumah tangga maupun usaha katering.
            </p>
            <div style={{ borderTop: '1px solid var(--wise-border-hairline)', paddingTop: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--wise-text-primary)', fontWeight: 600 }}>
                <span style={{ color: 'var(--wise-accent-positive)', fontWeight: 900 }}>✓</span>
                <span>Pengecekan stok seketika anti-overselling</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenAuth}
              className="wise-btn-glass"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Daftar Sebagai Mitra Tani
            </button>
          </div>
        </div>
      </section>

      {/* Trust & Security Module: Alternating Media-Left + Copy-Right */}
      <section style={{
        background: '#F8FAF8',
        borderTop: '1px solid var(--wise-border-hairline)',
        borderBottom: '1px solid var(--wise-border-hairline)',
        padding: '88px 24px',
      }}>
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
          gap: '56px',
          alignItems: 'center',
        }}>

          {/* Media Graphic with Floating Lime Pill Badge Overlapping Corner */}
          <div style={{ position: 'relative' }}>
            <div style={{
              background: 'var(--wise-surface-forest)',
              color: 'white',
              borderRadius: '30px',
              padding: '48px 36px',
              border: '1px solid var(--wise-border-hairline)',
              minHeight: '360px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--wise-accent-lime)', textTransform: 'uppercase', fontWeight: 800 }}>
                  ALGORITMA & KEAMANAN
                </span>
                <h3 style={{ fontSize: '28px', fontWeight: 900, lineHeight: 1.1, marginTop: '8px', color: '#FFFFFF' }}>
                  Perlindungan Dana & Verifikasi Dua Arah
                </h3>
              </div>

              <div style={{
                background: 'rgba(255, 255, 255, 0.08)',
                padding: '20px',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.15)',
              }}>
                <div style={{ fontSize: '13px', color: '#A3E635', fontWeight: 700, marginBottom: '6px' }}>
                  Perlindungan Dana Pembeli:
                </div>
                <div style={{ fontSize: '14px', color: '#F1F5F9', lineHeight: 1.5 }}>
                  Status: <strong>TERJAGA</strong> • Dana baru bisa dicairkan penjual setelah kamu mengonfirmasi pesanan tiba dalam kondisi segar.
                </div>
              </div>
            </div>

            {/* Floating Lime Pill Badge Overlapping Corner */}
            <div style={{
              position: 'absolute',
              top: '-16px',
              right: '24px',
              background: 'var(--wise-surface-hero)',
              color: 'var(--wise-surface-forest)',
              padding: '8px 20px',
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '13px',
              boxShadow: 'none',
              border: '1px solid rgba(22, 51, 0, 0.2)',
            }}>
              ✓ 100% Zero-Risk Payout
            </div>
          </div>

          {/* Text Right Band */}
          <div>
            <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--wise-accent-positive)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Transparansi Mutlak
            </span>
            <h2 className="wise-headline-md" style={{ marginTop: '8px', marginBottom: '20px' }}>
              Menghilangkan Keraguan Transaksi Pangan.
            </h2>
            <p className="wise-body-md" style={{ marginBottom: '32px' }}>
              Sadaya menepis kekhawatiran terbesar konsumen (barang tidak dikirim) dan produsen (gagal bayar)
              dengan arsitektur rekening bersama otomatis.
            </p>

            {/* Divider-separated list of three icon+heading+body rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', background: 'var(--wise-surface-muted)', borderRadius: '9999px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                </span>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 800 }}>Verifikasi Lapak Penjual oleh Admin</h4>
                  <p style={{ fontSize: '14px', color: 'var(--wise-text-secondary)', marginTop: '2px' }}>
                    Admin mengecek legalitas lokasi, kapasitas panen, dan nomor rekening petani binaan sebelum lapak aktif.
                  </p>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--wise-border-hairline)' }} />

              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', background: 'var(--wise-surface-muted)', borderRadius: '9999px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                </span>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 800 }}>Pemantauan Pengiriman Tepat Waktu</h4>
                  <p style={{ fontSize: '14px', color: 'var(--wise-text-secondary)', marginTop: '2px' }}>
                    Sistem memantau estimasi pengiriman secara berkala agar bahan pangan tiba segar dan tepat waktu.
                  </p>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--wise-border-hairline)' }} />

              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', background: 'var(--wise-surface-muted)', borderRadius: '9999px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                </span>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 800 }}>Pencairan Saldo Bersih Tanpa Potongan</h4>
                  <p style={{ fontSize: '14px', color: 'var(--wise-text-secondary)', marginTop: '2px' }}>
                    Penjual menerima pembayaran penuh sesuai harga produk sehingga lebih adil dan menguntungkan semua pihak.
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '36px' }}>
              <button
                type="button"
                className="wise-btn-primary-hero"
                onClick={onExploreCatalog}
                style={{
                  background: 'var(--wise-surface-hero)',
                  color: 'var(--wise-surface-forest)',
                }}
              >
                Jelajahi Petani Terverifikasi
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. CARA KERJA PLATFORM SADAYA
          Wise layout: Asymmetric cards / step walkthrough
      ======================================================== */}
      <section id="cara-kerja" style={{
        maxWidth: '1440px',
        margin: '88px auto',
        padding: '0 24px',
      }}>
        <div style={{ marginBottom: '36px' }}>
          <span style={{
            fontSize: '12px',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--wise-accent-positive)',
          }}>
            Cara Kerja Platform
          </span>
          <h2 className="wise-headline-md" style={{ marginTop: '8px' }}>
            Dari Kebun ke Meja Anda dalam 5 Langkah.
          </h2>
          <p className="wise-body-md" style={{ marginTop: '8px', maxWidth: '720px' }}>
            Nikmati pengalaman berbelanja bahan pangan lokal yang mudah, segar, dan dilindungi penuh oleh sistem rekening bersama.
          </p>
        </div>

        {/* Stepper Navigation (Wise Pills) */}
        <div className="no-scrollbar" style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          paddingBottom: '12px',
          marginBottom: '28px',
          borderBottom: '1px solid var(--wise-border-hairline)',
        }}>
          {journeySteps.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveStep(idx)}
              style={{
                borderRadius: '9999px',
                padding: '8px 18px',
                fontSize: '13px',
                fontWeight: activeStep === idx ? 800 : 600,
                border: activeStep === idx ? '1px solid var(--wise-surface-forest)' : '1px solid var(--wise-border-hairline)',
                background: activeStep === idx ? 'var(--wise-surface-forest)' : '#FFFFFF',
                color: activeStep === idx ? 'var(--wise-accent-lime)' : 'var(--wise-text-primary)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s cubic-bezier(0.8, 0.05, 0.2, 0.95)',
              }}
            >
              {s.num}. {s.title}
            </button>
          ))}
        </div>

        {/* Active Journey Stage Card (0px radius panel per Wise surface rule) */}
        <div style={{
          background: '#FFFFFF',
          border: '1px solid var(--wise-border-hairline)',
          borderRadius: '0px',
          padding: '40px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '40px',
          alignItems: 'center',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span style={{
                background: 'var(--wise-surface-muted)',
                color: 'var(--wise-text-primary)',
                padding: '4px 12px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 800,
              }}>
                TAHAP {journeySteps[activeStep].num}
              </span>
              <span style={{
                background: 'rgba(159, 232, 112, 0.3)',
                color: 'var(--wise-surface-forest)',
                padding: '4px 12px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 700,
              }}>
                {journeySteps[activeStep].tag}
              </span>
            </div>

            <h3 style={{ fontSize: '32px', fontWeight: 900, lineHeight: 1.1, marginBottom: '16px' }}>
              {journeySteps[activeStep].title}
            </h3>

            <p style={{ fontSize: '18px', color: 'var(--wise-text-secondary)', lineHeight: 1.5, marginBottom: '24px' }}>
              {journeySteps[activeStep].desc}
            </p>

            <div style={{
              background: '#F8FAF8',
              borderLeft: '4px solid var(--wise-accent-positive)',
              padding: '16px 20px',
              fontSize: '14px',
              color: 'var(--wise-text-primary)',
              marginBottom: '24px',
            }}>
              <strong>Aktor Terlibat:</strong> {journeySteps[activeStep].actor}
            </div>

            {/* Stepper Controls */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                type="button"
                disabled={activeStep === 0}
                onClick={() => setActiveStep(p => Math.max(0, p - 1))}
                className="wise-btn-glass"
                style={{ opacity: activeStep === 0 ? 0.5 : 1, cursor: activeStep === 0 ? 'not-allowed' : 'pointer' }}
              >
                Tahap Sebelumnya
              </button>
              <button
                type="button"
                disabled={activeStep === journeySteps.length - 1}
                onClick={() => setActiveStep(p => Math.min(journeySteps.length - 1, p + 1))}
                style={{
                  background: activeStep === journeySteps.length - 1 ? '#E2E8F0' : 'var(--wise-surface-forest)',
                  color: activeStep === journeySteps.length - 1 ? '#94A3B8' : 'var(--wise-accent-lime)',
                  borderRadius: '9999px',
                  padding: '8px 20px',
                  fontSize: '14px',
                  fontWeight: 700,
                  border: 'none',
                  cursor: activeStep === journeySteps.length - 1 ? 'not-allowed' : 'pointer',
                }}
              >
                Tahap Berikutnya
              </button>
            </div>
          </div>

          {/* Visual State Representation */}
          <div style={{
            background: 'var(--wise-surface-forest)',
            color: 'var(--wise-accent-lime)',
            borderRadius: '0px',
            padding: '36px',
            textAlign: 'center',
            border: '1px solid rgba(22, 51, 0, 0.2)',
          }}>
            <div style={{ fontSize: '56px', marginBottom: '16px' }}>
              {activeStep === 0 ? (
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--wise-accent-lime)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
              ) : activeStep === 1 ? (
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--wise-accent-lime)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><circle cx="6" cy="17" r="2" /><circle cx="18" cy="17" r="2" /></svg>
              ) : activeStep === 2 ? (
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--wise-accent-lime)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              ) : activeStep === 3 ? (
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--wise-accent-lime)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
              ) : (
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--wise-accent-lime)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
              )}
            </div>
            <div style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#FFFFFF', fontWeight: 700, marginBottom: '6px' }}>
              Jaminan Sistem Sadaya
            </div>
            <div style={{ fontSize: '20px', fontWeight: 900, color: 'var(--wise-accent-lime)' }}>
              {journeySteps[activeStep].tag} Terjamin
            </div>
            <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.7)', marginTop: '8px', lineHeight: 1.4 }}>
              Terintegrasi otomatis dari pencarian lokasi terdekat hingga pencairan dana aman ke mitra tani.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. FULL-BLEED DARK-FOREST TESTIMONIAL CAROUSEL
          Wise rules: Deep-forest background #163300, lime text #9FE870,
          0px radius, 3 visible cards + peek edge crop signaling scroll,
          paired round arrow controls (dimmed vs lime).
      ======================================================== */}
      <section style={{
        background: 'var(--wise-surface-forest)',
        color: 'var(--wise-accent-lime)',
        padding: '88px 0',
        borderTop: '1px solid var(--wise-border-hairline)',
        borderBottom: '1px solid var(--wise-border-hairline)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 24px' }}>

          {/* Header & Paired Round Prev/Next Arrow Controls */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '48px',
            flexWrap: 'wrap',
            gap: '24px',
          }}>
            <div>
              <span style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--wise-accent-lime)' }}>
                Dampak Nyata Lapangan
              </span>
              <h2 className="wise-headline-md wise-headline-dark" style={{ marginTop: '8px' }}>
                Suara Petani & Pembeli Lokal Bandung.
              </h2>
            </div>

            {/* Paired Round Prev/Next Controls (One dimmed, one active lime) */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                type="button"
                onClick={() => setActiveTestimonialIdx(i => Math.max(0, i - 1))}
                disabled={activeTestimonialIdx === 0}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(159, 232, 112, 0.3)',
                  background: activeTestimonialIdx === 0 ? 'rgba(255, 255, 255, 0.08)' : 'rgba(159, 232, 112, 0.2)',
                  color: activeTestimonialIdx === 0 ? 'rgba(255, 255, 255, 0.3)' : 'var(--wise-accent-lime)',
                  cursor: activeTestimonialIdx === 0 ? 'not-allowed' : 'pointer',
                  fontSize: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => setActiveTestimonialIdx(i => Math.min(testimonials.length - 1, i + 1))}
                disabled={activeTestimonialIdx === testimonials.length - 1}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '9999px',
                  border: 'none',
                  background: activeTestimonialIdx === testimonials.length - 1 ? 'rgba(255, 255, 255, 0.08)' : 'var(--wise-accent-lime)',
                  color: activeTestimonialIdx === testimonials.length - 1 ? 'rgba(255, 255, 255, 0.3)' : 'var(--wise-surface-forest)',
                  cursor: activeTestimonialIdx === testimonials.length - 1 ? 'not-allowed' : 'pointer',
                  fontSize: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                }}
              >
                →
              </button>
            </div>
          </div>

          {/* Testimonial Cards Row (0px radius, hairline border, signaling edge peek) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '24px',
          }}>
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(159, 232, 112, 0.2)',
                  borderRadius: '0px', // Flat 0px per Wise testimonial spec
                  padding: '36px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: 'rgba(14, 15, 12, 0.12) 0px 0px 0px 1px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                    </span>
                    <span style={{
                      background: 'rgba(159, 232, 112, 0.15)',
                      color: 'var(--wise-accent-lime)',
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      fontSize: '11px',
                      fontWeight: 700,
                    }}>
                      {t.dist}
                    </span>
                  </div>

                  <p style={{
                    fontSize: '17px',
                    lineHeight: 1.5,
                    color: '#FFFFFF',
                    fontStyle: 'normal',
                    marginBottom: '24px',
                  }}>
                    "{t.quote}"
                  </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(159, 232, 112, 0.2)', paddingTop: '16px' }}>
                  <div style={{ fontSize: '15px', fontWeight: 800, color: 'var(--wise-accent-lime)' }}>
                    {t.author}
                  </div>
                  <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.7)', marginTop: '2px' }}>
                    {t.role}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--wise-accent-positive)', fontWeight: 700, marginTop: '8px' }}>
                    + {t.metric}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. 2 PERAN PENGGUNA (PEMBELI & PETANI)
          Wise rules: 30px card radius, hairline borders, pill buttons
      ======================================================== */}
      <section style={{
        maxWidth: '1440px',
        margin: '88px auto',
        padding: '0 24px',
      }}>
        <div style={{ marginBottom: '36px' }}>
          <span style={{
            fontSize: '12px',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--wise-accent-positive)',
          }}>
            Akses Akun Sadaya
          </span>
          <h2 className="wise-headline-md" style={{ marginTop: '8px' }}>
            Masuk Sesuai Kebutuhan Anda.
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '24px',
        }}>
          {/* Role 1: Pembeli */}
          <div className="wise-card-light" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '16px' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--wise-surface-forest)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '8px' }}>
              Konsumen &amp; Pembeli
            </h3>
            <p className="wise-body-dense" style={{ color: 'var(--wise-text-secondary)', marginBottom: '24px', flex: 1 }}>
              Beli pangan lokal segar berbasis GPS terdekat, pilih eceran atau grosir, dan nikmati proteksi rekening bersama.
            </p>
            <button
              type="button"
              onClick={() => onOpenAuth('pembeli')}
              className="wise-btn-nav-cta"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Masuk Sebagai Pembeli
            </button>
          </div>

          {/* Role 2: Petani / Penjual */}
          <div className="wise-card-light" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '16px' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--wise-surface-forest)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '8px' }}>
              Petani, Peternak &amp; Nelayan
            </h3>
            <p className="wise-body-dense" style={{ color: 'var(--wise-text-secondary)', marginBottom: '24px', flex: 1 }}>
              Kelola stok panen secara mandiri, tentukan batas minimum pesanan, dan dapatkan kepastian pencairan saldo penjualan.
            </p>
            <button
              type="button"
              onClick={() => onOpenAuth('penjual')}
              className="wise-btn-nav-cta"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Masuk Sebagai Petani
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. STANDALONE PROMOTIONAL STRIP (Nav-Large CTA Pill)
          Wise rules: button-nav-large, 72px tall, deep forest fill,
          lime text, 9999px radius.
      ======================================================== */}
      <section style={{
        maxWidth: '1440px',
        margin: '0 auto 88px',
        padding: '0 24px',
      }}>
        <div style={{
          background: 'var(--wise-surface-muted)',
          borderRadius: '30px',
          padding: '60px 40px',
          textAlign: 'center',
          border: '1px solid var(--wise-border-hairline)',
        }}>
          <h2 className="wise-headline-md" style={{ margin: '0 auto 16px', textAlign: 'center' }}>
            Saatnya Belanja Bahan Segar Lebih Hemat Bersama Sadaya.
          </h2>
          <p className="wise-body-md" style={{ maxWidth: '640px', margin: '0 auto 36px' }}>
            Hubungkan dapur rumah tangga dan usaha kateringmu langsung dengan petani terbaik di seluruh Indonesia.
          </p>

          <button
            type="button"
            className="wise-btn-nav-large"
            onClick={onExploreCatalog}
          >
            <span>Buka Katalog Pangan Sekarang</span>
          </button>
        </div>
      </section>

      {/* ========================================================
          7. FOOTER (Wise Spec: rgba(22, 51, 0, 0.08) tinted background)
          Multi-column links, wordmark, legal text in Times New Roman 13px
      ======================================================== */}
      <footer style={{
        background: 'rgba(22, 51, 0, 0.05)',
        borderTop: '1px solid var(--wise-border-hairline)',
        padding: '64px 24px 48px',
      }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '48px',
            marginBottom: '44px',
          }}>
            {/* Left: Wordmark & Deskripsi */}
            <div style={{ flex: '1 1 260px', maxWidth: '480px', width: '100%' }}>
              <img
                src={sadayaLogo}
                alt="Sadaya — Sadayana ayaa..!!"
                style={{
                  height: '58px',
                  width: 'auto',
                  borderRadius: '14px',
                  display: 'block',
                  objectFit: 'contain',
                  marginBottom: '14px',
                }}
              />
              <p style={{ fontSize: '14px', color: 'var(--wise-text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
                Platform Pasar Pangan Segar Nusantara yang menghubungkan petani lokal langsung dengan rumah tangga dan bisnis kuliner di seluruh Indonesia.
              </p>
              <span style={{
                display: 'inline-block',
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--wise-surface-forest)',
                background: 'rgba(22, 51, 0, 0.08)',
                padding: '6px 14px',
                borderRadius: '9999px',
              }}>
                Kampus UPI di Cibiru
              </span>
            </div>

            {/* Right: Tim Pengembang */}
            <div style={{ minWidth: 0, maxWidth: '520px', flex: '1 1 260px', width: '100%' }}>
              <div style={{
                fontSize: '12px',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '14px',
                color: 'var(--wise-surface-forest)',
              }}>
                Kelompok 4 (RPL-3B)
              </div>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '10px 24px',
                fontSize: '13.5px',
                color: 'var(--wise-text-secondary)',
              }}>
                <li>Aurel Arta Ghani</li>
                <li>Azka Athallah Asadul Usud</li>
                <li>Firzah Ghania Fairuza</li>
                <li>Najwa Aidatul Karomah</li>
              </ul>
              <div style={{
                marginTop: '16px',
                paddingTop: '12px',
                borderTop: '1px solid var(--wise-border-hairline)',
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--wise-text-primary)',
              }}>
                Dosen Pengampu: Dr. Eng. Munawir, M.T.
              </div>
            </div>
          </div>

          <div style={{
            borderTop: '1px solid var(--wise-border-hairline)',
            paddingTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '16px',
          }}>
            <p className="wise-legal-text" style={{ maxWidth: '920px', lineHeight: 1.6, margin: 0 }}>
              Disclaimer Akademis: Sadaya dikembangkan untuk memenuhi tugas mata kuliah Perancangan dan Pemodelan Perangkat Lunak (PPPL),
              Program Studi Rekayasa Perangkat Lunak, Kampus UPI di Cibiru, Universitas Pendidikan Indonesia. Semua alur transaksi,
              formula radius Haversine, penahanan dana escrow, dan simulasi multi-aktor tunduk pada batasan dokumen SRS Kelompok 4 (2026).
            </p>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--wise-text-tertiary)', whiteSpace: 'nowrap' }}>
              &copy; 2026 Sadaya
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
