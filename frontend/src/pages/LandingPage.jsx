import React, { useState } from 'react';

export default function LandingPage({
  onExploreCatalog,
  onOpenAuth,
  onSwitchUser,
  currentLocation,
  onOpenLocation,
}) {
  // State for interactive Hero Calculator & Journey
  const [calcQuantity, setCalcQuantity] = useState(5);
  const [calcProduct, setCalcProduct] = useState('telur');
  const [activeStep, setActiveStep] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const productPrices = {
    telur: { name: 'Telur Ayam Kampung (Cibiru)', price: 28000, distance: '1.2 km', seller: 'Peternakan Pak Rahmat' },
    beras: { name: 'Beras Pandanwangi Organik (Cileunyi)', price: 15500, distance: '3.4 km', seller: 'Kelompok Tani Makmur' },
    sayur: { name: 'Sayur Bayam Hidroponik (Ujungberung)', price: 8000, distance: '2.8 km', seller: 'Kebun Sayur Cibiru' },
  };

  const selectedProdInfo = productPrices[calcProduct] || productPrices.telur;
  const subtotal = selectedProdInfo.price * calcQuantity;
  const isGrosir = calcQuantity >= 10;
  const finalTotal = isGrosir ? subtotal * 0.95 : subtotal; // 5% grosir discount

  // Skenario Kasus SRS (Pak Dedi & Pak Rahmat)
  const journeySteps = [
    {
      num: '01',
      title: 'Deteksi Radius GPS (Haversine)',
      actor: 'Pak Dedi (Warga Cibiru)',
      desc: 'Koordinat pembeli dicocokkan dengan produsen lokal dalam radius 5 km. Menemukan Peternakan Pak Rahmat berjarak 1.2 km.',
      spec: 'UC-03 • FR-01',
      tag: 'Akurasi GPS',
    },
    {
      num: '02',
      title: 'Validasi Stok & Skala Pesanan',
      actor: 'Pak Dedi & Lapak Pak Rahmat',
      desc: 'Sistem memverifikasi ketersediaan stok seketika untuk mencegah overselling. Mendukung eceran maupun kuantitas grosir katering.',
      spec: 'UC-04 • FR-03',
      tag: 'Validasi Stok',
    },
    {
      num: '03',
      title: 'Pembayaran Ditahan (Escrow Hold)',
      actor: 'Sistem Escrow Terpadu',
      desc: 'Dana Rp 140.000 diamankan di rekening penampung Sadaya. Uang TIDAK langsung diteruskan ke penjual sebelum barang diverifikasi.',
      spec: 'UC-07 • FR-05',
      tag: 'Zero-Risk',
    },
    {
      num: '04',
      title: 'Pengiriman & Pemantauan SLA',
      actor: 'Pak Rahmat (Penjual Terverifikasi)',
      desc: 'Telur dikemas segar dan dikirimkan via kurir lokal dengan batas estimasi waktu pengiriman otomatis terpantau.',
      spec: 'UC-08 • FR-07',
      tag: 'Tracking SLA',
    },
    {
      num: '05',
      title: 'Konfirmasi Diterima & Auto-Payout',
      actor: 'Pak Dedi & Penjual',
      desc: 'Pak Dedi memeriksa pesanan lalu menekan tombol Konfirmasi. Sistem otomatis mencairkan saldo bersih ke rekening Pak Rahmat.',
      spec: 'UC-09 • FR-06',
      tag: 'Instant Payout',
    },
  ];

  const testimonials = [
    {
      author: 'Pak Rahmat Hidayat',
      role: 'Peternak Ayam Kampung, Cibiru',
      dist: '1.2 km dari Kampus UPI',
      quote: 'Sebelum ada Sadaya, telur saya dibeli tengkulak dengan harga murah sekali dan sering dihutang. Sekarang pembeli Cibiru langsung beli ke lapak, dan uangnya pasti masuk via Escrow setelah telur diterima.',
      metric: 'Pendapatan Bersih Naik 38%',
    },
    {
      author: 'Pak Dedi Supriadi',
      role: 'Kepala Keluarga, Warga Cibiru',
      dist: 'Radius < 2 km',
      quote: 'Saya tidak perlu ragu beli pangan segar dari tetangga peternak. Bayar via QRIS uangnya ditahan di rekening bersama dulu. Begitu telur saya terima dalam keadaan utuh dan segar, baru uangnya diteruskan.',
      metric: '100% Transaksi Tanpa Cemas',
    },
    {
      author: 'Ibu Hj. Siska Maryani',
      role: 'Pengusaha Katering, Cileunyi',
      dist: 'Radius 3.4 km',
      quote: 'Fitur grosir dengan minimum pembelian memudahkan usaha katering saya memesan beras dan sayuran puluhan kilogram langsung dari kelompok tani tanpa perantara. Kualitas terjamin dan ada perlindungan SLA pengiriman.',
      metric: 'Efisiensi Pengadaan 25%',
    },
    {
      author: 'Kang Asep Wahyudi',
      role: 'Petani Sayur Hidroponik, Ujungberung',
      dist: 'Radius 2.8 km',
      quote: 'Verifikasi lapak oleh admin membuat konsumen percaya. Begitu panen subuh, siang sayuran sudah laku dibeli warga sekitar. Ekosistem ini benar-benar memerdekakan petani lokal Bandung.',
      metric: 'Waktu Distribusi < 4 Jam',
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
          
          {/* Eyebrow Pill */}
          <div style={{ marginBottom: '24px' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(22, 51, 0, 0.08)',
              color: 'var(--wise-surface-forest)',
              padding: '6px 16px',
              borderRadius: '9999px',
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '0.02em',
            }}>
              <span>🏛️ PROYEK RPL UPI CIBIRU 2026</span>
              <span style={{
                background: 'var(--wise-surface-forest)',
                color: 'var(--wise-accent-lime)',
                padding: '2px 8px',
                borderRadius: '9999px',
                fontSize: '10px',
                fontWeight: 800,
              }}>
                SRS SPEC VERIFIED
              </span>
            </span>
          </div>

          {/* Hero Grid: Left Headline + Right Embedded Calculator */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '48px',
            alignItems: 'start',
            marginBottom: '48px',
          }}>
            
            {/* Left Column: 96px / 900 Ultra-Black Display Headline */}
            <div>
              <h1 className="wise-display-lg" style={{ color: 'var(--wise-text-primary)', marginBottom: '24px' }}>
                PANGAN LOKAL.<br />
                BEBAS TENGKULAK.
              </h1>

              <p style={{
                fontSize: 'clamp(17px, 1.8vw, 21px)',
                fontWeight: 500,
                lineHeight: 1.45,
                color: 'var(--wise-surface-forest)',
                maxWidth: '560px',
                marginBottom: '36px',
              }}>
                Beli bahan pangan segar langsung dari petani, peternak, dan nelayan terdekat di Bandung Raya.
                Dipasangkan otomatis lewat <strong>Radius GPS Haversine</strong> dan dijamin <strong>100% Rekening Bersama (Escrow)</strong>.
              </p>

              {/* Primary Hero CTA Pill */}
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="wise-btn-primary-hero"
                  onClick={onExploreCatalog}
                  style={{
                    background: 'var(--wise-surface-forest)',
                    color: 'var(--wise-accent-lime)',
                    height: '52px',
                    padding: '12px 28px',
                    fontSize: '16px',
                  }}
                >
                  <span>Mulai Belanja Pangan</span>
                  <span style={{ fontSize: '18px' }}>→</span>
                </button>

                <a
                  href="#skenario-srs"
                  className="wise-btn-glass"
                  style={{ height: '52px', padding: '12px 20px', textDecoration: 'none' }}
                >
                  Lihat Skenario Kasus SRS
                </a>
              </div>
            </div>

            {/* Right Column: Embedded Hero Calculator (Wise 5 Stacked Rows) */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '0px', // Flat 0px per Wise panel spec
              border: '1px solid rgba(22, 51, 0, 0.2)',
              boxShadow: 'none',
              overflow: 'hidden',
            }}>
              {/* Internal Green Data Band */}
              <div style={{
                background: 'var(--wise-surface-forest)',
                color: 'var(--wise-accent-lime)',
                padding: '14px 24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  Simulasi Transaksi & Proteksi Escrow
                </span>
                <span style={{ fontSize: '11px', background: 'rgba(159, 232, 112, 0.2)', padding: '2px 8px', borderRadius: '9999px' }}>
                  FR-01 • FR-05
                </span>
              </div>

              {/* Row 1: Lokasi Pembeli & Jarak */}
              <div style={{
                padding: '18px 24px',
                borderBottom: '1px solid var(--wise-border-hairline)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
              }}>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--wise-text-tertiary)', textTransform: 'uppercase', fontWeight: 600 }}>
                    Titik GPS Pembeli (Aktif)
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--wise-text-primary)' }}>
                    📍 {currentLocation.alamat || 'Kampus UPI di Cibiru (-6.9328, 107.7185)'}
                  </div>
                </div>
                <button
                  type="button"
                  className="wise-btn-glass"
                  onClick={onOpenLocation}
                  style={{ height: '32px', fontSize: '12px', padding: '4px 12px' }}
                >
                  Ubah Lokasi
                </button>
              </div>

              {/* Row 2: Pemilihan Komoditas Pangan */}
              <div style={{
                padding: '18px 24px',
                borderBottom: '1px solid var(--wise-border-hairline)',
              }}>
                <div style={{ fontSize: '11px', color: 'var(--wise-text-tertiary)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '8px' }}>
                  Pilih Hasil Panen Terdekat
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  {Object.entries(productPrices).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCalcProduct(key)}
                      style={{
                        padding: '8px',
                        border: calcProduct === key ? '2px solid var(--wise-surface-forest)' : '1px solid var(--wise-border-hairline)',
                        background: calcProduct === key ? 'var(--wise-surface-muted)' : '#FFFFFF',
                        borderRadius: '0px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--wise-text-primary)' }}>
                        {key === 'telur' ? '🥚 Telur' : key === 'beras' ? '🌾 Beras' : '🥬 Bayam'}
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--wise-accent-positive)', fontWeight: 600 }}>
                        {item.distance}
                      </div>
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: '10px', fontSize: '12px', color: 'var(--wise-text-secondary)' }}>
                  Penjual: <strong>{selectedProdInfo.seller}</strong> ({selectedProdInfo.distance})
                </div>
              </div>

              {/* Row 3: Kuantitas & Eceran vs Grosir Rate */}
              <div style={{
                padding: '18px 24px',
                borderBottom: '1px solid var(--wise-border-hairline)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--wise-text-tertiary)', textTransform: 'uppercase', fontWeight: 600 }}>
                    Kuantitas Pesanan
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                    <button
                      type="button"
                      onClick={() => setCalcQuantity(q => Math.max(1, q - 1))}
                      style={{
                        width: '28px',
                        height: '28px',
                        border: '1px solid var(--wise-border-hairline)',
                        background: '#FFFFFF',
                        cursor: 'pointer',
                        fontWeight: '700',
                      }}
                    >
                      -
                    </button>
                    <span style={{ fontSize: '16px', fontWeight: 800, minWidth: '40px', textAlign: 'center' }}>
                      {calcQuantity} kg
                    </span>
                    <button
                      type="button"
                      onClick={() => setCalcQuantity(q => q + 1)}
                      style={{
                        width: '28px',
                        height: '28px',
                        border: '1px solid var(--wise-border-hairline)',
                        background: '#FFFFFF',
                        cursor: 'pointer',
                        fontWeight: '700',
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{
                    display: 'inline-block',
                    padding: '2px 8px',
                    borderRadius: '9999px',
                    fontSize: '11px',
                    fontWeight: 700,
                    background: isGrosir ? 'var(--wise-accent-lime)' : 'var(--wise-surface-muted)',
                    color: 'var(--wise-surface-forest)',
                    marginBottom: '4px',
                  }}>
                    {isGrosir ? '🏷️ Diskon Grosir 5%' : '🛒 Tarif Eceran'}
                  </span>
                  <div style={{ fontSize: '18px', fontWeight: 900, color: 'var(--wise-text-primary)' }}>
                    Rp {finalTotal.toLocaleString('id-ID')}
                  </div>
                </div>
              </div>

              {/* Row 4: Escrow Hold & Arrival Guarantee */}
              <div style={{
                padding: '16px 24px',
                background: '#F9FCF8',
                borderBottom: '1px solid var(--wise-border-hairline)',
                fontSize: '12px',
                color: 'var(--wise-text-secondary)',
                lineHeight: 1.5,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--wise-accent-positive)', fontWeight: 700, marginBottom: '2px' }}>
                  <span>✓</span>
                  <span>100% Proteksi Dana Escrow Hold</span>
                </div>
                <div>
                  Uang ditahan di rekening penampung aman. Estimasi tiba hari ini via kurir lokal/self pick-up.
                </div>
              </div>

              {/* Row 5: Calculator Dark CTA Pill */}
              <div style={{ padding: '20px 24px' }}>
                <button
                  type="button"
                  onClick={onExploreCatalog}
                  style={{
                    width: '100%',
                    background: 'var(--wise-surface-forest)',
                    color: 'var(--wise-accent-lime)',
                    borderRadius: '9999px',
                    padding: '14px 20px',
                    fontSize: '15px',
                    fontWeight: 800,
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span>Buka Lapak Ini di Katalog</span>
                  <span>→</span>
                </button>
                <div style={{ textAlign: 'center', marginTop: '10px' }}>
                  <a
                    href="#skenario-srs"
                    style={{ fontSize: '12px', color: 'var(--wise-text-secondary)', textDecoration: 'underline' }}
                  >
                    Pelajari bagaimana pelepasan dana bekerja
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling Locality / District Rail on Lime */}
          <div style={{
            borderTop: '1px solid rgba(22, 51, 0, 0.15)',
            paddingTop: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            overflowX: 'auto',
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
            {['Cibiru (1.2 km)', 'Cileunyi (3.4 km)', 'Ujungberung (2.8 km)', 'Gedebage (4.1 km)', 'Lembang (18 km)', 'Pangalengan (35 km)'].map((loc, i) => (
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
                📍 {loc}
              </span>
            ))}
          </div>

          {/* 3-Up Icon+Text Row on Lime */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
            marginTop: '36px',
            paddingTop: '28px',
            borderTop: '1px solid rgba(22, 51, 0, 0.15)',
          }}>
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '24px' }}>🛰️</span>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--wise-surface-forest)', marginBottom: '4px' }}>
                  Haversine Radius Formula
                </h4>
                <p style={{ fontSize: '13px', color: 'rgba(22, 51, 0, 0.8)', lineHeight: 1.4 }}>
                  Menghitung jarak spasial GPS pembeli dan petani secara presisi untuk memangkas emisi dan ongkir.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '24px' }}>🔒</span>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--wise-surface-forest)', marginBottom: '4px' }}>
                  Zero-Risk Escrow Hold
                </h4>
                <p style={{ fontSize: '13px', color: 'rgba(22, 51, 0, 0.8)', lineHeight: 1.4 }}>
                  Dana pembayaran diamankan 100% sampai pembeli memverifikasi barang dalam kondisi prima.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '24px' }}>🌾</span>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--wise-surface-forest)', marginBottom: '4px' }}>
                  Kurasi Mitra & Tanpa Calo
                </h4>
                <p style={{ fontSize: '13px', color: 'rgba(22, 51, 0, 0.8)', lineHeight: 1.4 }}>
                  Setiap toko divalidasi Admin Sistem, menghasilkan margin keuntungan adil bagi petani lokal.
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
            Pilar Fungsional Perangkat Lunak
          </span>
          <h2 className="wise-headline-md" style={{ marginTop: '8px', color: 'var(--wise-text-primary)' }}>
            Dibangun Mengacu pada Kebutuhan SRS.
          </h2>
        </div>

        {/* 3 Equal Feature Cards in a Row (30px radius, hairline border) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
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
              🛰️
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '10px' }}>
              Filter Radius & Geolocation
            </h3>
            <p className="wise-body-dense" style={{ color: 'var(--wise-text-secondary)', marginBottom: '24px', flex: 1 }}>
              Sistem menyaring produk pangan berdasarkan radius kilometer dari koordinat GPS pembeli menggunakan algoritma Haversine.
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
              Uji Filter Jarak di Katalog →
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
              🔒
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '10px' }}>
              Rekening Bersama (Escrow)
            </h3>
            <p className="wise-body-dense" style={{ color: 'var(--wise-text-secondary)', marginBottom: '24px', flex: 1 }}>
              Dana pembayaran ditahan aman oleh sistem dan otomatis diteruskan ke rekening penjual saat pembeli konfirmasi pesanan tiba.
            </p>
            <div style={{ borderTop: '1px solid var(--wise-border-hairline)', paddingTop: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--wise-text-primary)', fontWeight: 600 }}>
                <span style={{ color: 'var(--wise-accent-positive)', fontWeight: 900 }}>✓</span>
                <span>Settlement otomatis tanpa intervensi manual</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSwitchUser('pembeli@sadaya.id')}
              className="wise-btn-glass"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Simulasikan Transaksi Escrow →
            </button>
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
              ⚖️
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
              onClick={() => onSwitchUser('tani_makmur@sadaya.id')}
              className="wise-btn-glass"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Lihat Dashboard Lapak Petani →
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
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
                  🛡️ Rekening Escrow Terkunci:
                </div>
                <div style={{ fontSize: '14px', color: '#F1F5F9', lineHeight: 1.5 }}>
                  Status: <strong>HOLD</strong> • Dana dilepas otomatis <em>(UC-09)</em> hanya bila pembeli menekan konfirmasi atau batas SLA terpenuhi.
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
                <span style={{ fontSize: '20px', background: 'var(--wise-surface-muted)', padding: '8px', borderRadius: '9999px' }}>🛡️</span>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 800 }}>Verifikasi Lapak Penjual oleh Admin</h4>
                  <p style={{ fontSize: '14px', color: 'var(--wise-text-secondary)', marginTop: '2px' }}>
                    Admin mengecek legalitas lokasi, kapasitas panen, dan nomor rekening petani binaan sebelum lapak aktif.
                  </p>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--wise-border-hairline)' }} />

              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '20px', background: 'var(--wise-surface-muted)', padding: '8px', borderRadius: '9999px' }}>⏱️</span>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 800 }}>Monitoring Keterlambatan SLA</h4>
                  <p style={{ fontSize: '14px', color: 'var(--wise-text-secondary)', marginTop: '2px' }}>
                    Sistem mendeteksi keterlambatan pengiriman secara berkala untuk melindungi hak pembeli (FR-07).
                  </p>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--wise-border-hairline)' }} />

              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '20px', background: 'var(--wise-surface-muted)', padding: '8px', borderRadius: '9999px' }}>⚡</span>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 800 }}>Pencairan Saldo Bersih Tanpa Potongan</h4>
                  <p style={{ fontSize: '14px', color: 'var(--wise-text-secondary)', marginTop: '2px' }}>
                    Petani menerima pembayaran penuh sesuai harga komoditas tanpa margin tengkulak.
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
          3. SKENARIO USER JOURNEY (KASUS NYATA SRS PAK DEDI)
          Wise layout: Asymmetric cards / step walkthrough
      ======================================================== */}
      <section id="skenario-srs" style={{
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
            Studi Kasus Skenario SRS
          </span>
          <h2 className="wise-headline-md" style={{ marginTop: '8px' }}>
            Simulasi Kasus Pak Dedi: Telur Segar Cibiru.
          </h2>
          <p className="wise-body-md" style={{ marginTop: '8px', maxWidth: '720px' }}>
            Ikuti perjalanan nyata bagaimana Pak Dedi membeli telur ayam kampung dari Pak Rahmat (jarak 1.2 km dari Kampus UPI)
            menggunakan alur spesifikasi fungsional Sadaya.
          </p>
        </div>

        {/* Stepper Navigation (Wise Pills) */}
        <div style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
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
              <span style={{ fontSize: '12px', color: 'var(--wise-text-tertiary)', fontWeight: 600 }}>
                {journeySteps[activeStep].spec}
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
                ← Tahap Sebelumnya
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
                Tahap Berikutnya →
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
              {activeStep === 0 ? '🛰️' : activeStep === 1 ? '🥚' : activeStep === 2 ? '🔒' : activeStep === 3 ? '🛵' : '💰'}
            </div>
            <div style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#FFFFFF', fontWeight: 700, marginBottom: '6px' }}>
              Status Alur SRS
            </div>
            <div style={{ fontSize: '20px', fontWeight: 900, color: 'var(--wise-accent-lime)' }}>
              {journeySteps[activeStep].tag} Berjalan Sempurna
            </div>
            <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.7)', marginTop: '8px', lineHeight: 1.4 }}>
              Dukungan pengujian langsung tersedia lewat switcher peran di banner atas.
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
              <h2 className="wise-headline-md" style={{ color: '#FFFFFF', marginTop: '8px' }}>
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
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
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
                    <span style={{ fontSize: '24px' }}>💬</span>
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
                    📈 {t.metric}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. 3 PERAN PENGGUNA (LIGHT BENTO)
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
            Akses Multi-Peran
          </span>
          <h2 className="wise-headline-md" style={{ marginTop: '8px' }}>
            Masuk Sesuai Kebutuhan Anda.
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
        }}>
          {/* Role 1: Pembeli */}
          <div className="wise-card-light" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '36px', marginBottom: '16px' }}>🛒</div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '8px' }}>
              Konsumen & Katering
            </h3>
            <p className="wise-body-dense" style={{ color: 'var(--wise-text-secondary)', marginBottom: '24px', flex: 1 }}>
              Beli pangan lokal segar berbasis GPS terdekat, pilih eceran atau grosir, dan nikmati proteksi rekening bersama.
            </p>
            <button
              type="button"
              onClick={() => onSwitchUser('pembeli@sadaya.id')}
              className="wise-btn-nav-cta"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Uji Coba Sebagai Pembeli →
            </button>
          </div>

          {/* Role 2: Penjual */}
          <div className="wise-card-light" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '36px', marginBottom: '16px' }}>🌾</div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '8px' }}>
              Petani, Peternak, Nelayan
            </h3>
            <p className="wise-body-dense" style={{ color: 'var(--wise-text-secondary)', marginBottom: '24px', flex: 1 }}>
              Kelola stok panen secara mandiri, tentukan batas minimum pesanan, dan dapatkan kepastian pencairan saldo penjualan.
            </p>
            <button
              type="button"
              onClick={() => onSwitchUser('tani_makmur@sadaya.id')}
              className="wise-btn-nav-cta"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Uji Coba Sebagai Penjual →
            </button>
          </div>

          {/* Role 3: Admin */}
          <div className="wise-card-light" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '36px', marginBottom: '16px' }}>👑</div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '8px' }}>
              Administrator Sistem
            </h3>
            <p className="wise-body-dense" style={{ color: 'var(--wise-text-secondary)', marginBottom: '24px', flex: 1 }}>
              Verifikasi kelayakan toko petani binaan, pantau transaksi escrow hold, dan tangani deteksi keterlambatan SLA pesanan.
            </p>
            <button
              type="button"
              onClick={() => onSwitchUser('admin@sadaya.id')}
              className="wise-btn-nav-cta"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Uji Coba Sebagai Admin →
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
          <h2 className="wise-headline-md" style={{ marginBottom: '16px' }}>
            Saatnya Memangkas Tengkulak Bersama Sadaya.
          </h2>
          <p className="wise-body-md" style={{ maxWidth: '640px', margin: '0 auto 36px' }}>
            Hubungkan dapur dan usaha katering Anda langsung dengan petani terdekat di Bandung Raya.
          </p>

          <button
            type="button"
            className="wise-btn-nav-large"
            onClick={onExploreCatalog}
          >
            <span>Buka Katalog Pangan Sekarang</span>
            <span>→</span>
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
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '40px',
            marginBottom: '48px',
          }}>
            {/* Wordmark Column */}
            <div>
              <div style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '28px',
                fontWeight: 900,
                letterSpacing: '-0.04em',
                lineHeight: '0.85',
                color: 'var(--wise-surface-forest)',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}>
                SADAYA
              </div>
              <p style={{ fontSize: '13px', color: 'var(--wise-text-secondary)', lineHeight: 1.5 }}>
                Sistem Marketplace Pangan Lokal Berbasis Radius Terdekat dan Rekening Bersama (Escrow Hold) Terintegrasi.
              </p>
            </div>

            {/* Column 1: Modul SRS */}
            <div>
              <div style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '16px', color: 'var(--wise-text-primary)' }}>
                Modul Fungsional
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--wise-text-secondary)' }}>
                <li>UC-01: Autentikasi Pengguna</li>
                <li>UC-03: Geolocation Radius Terdekat</li>
                <li>UC-04: Transaksi Grosir & Eceran</li>
                <li>UC-07: Rekening Bersama Escrow</li>
                <li>UC-09: Auto Payout & Settlement</li>
              </ul>
            </div>

            {/* Column 2: Peran Sistem */}
            <div>
              <div style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '16px', color: 'var(--wise-text-primary)' }}>
                Peran Pengguna
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--wise-text-secondary)' }}>
                <li>Lapak Petani & Peternak Binaan</li>
                <li>Konsumen Rumah Tangga</li>
                <li>Usaha Katering & Restoran</li>
                <li>Kurir Lokal & Self Pick-up</li>
                <li>Verifikator Admin Sistem</li>
              </ul>
            </div>

            {/* Column 3: Tim Pengembang */}
            <div>
              <div style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '16px', color: 'var(--wise-text-primary)' }}>
                Kelompok 4 (RPL-3B)
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--wise-text-secondary)' }}>
                <li>Aurel Arta Ghani</li>
                <li>Azka Athallah Asadul Usud</li>
                <li>Firzah Ghania Fairuza</li>
                <li>Najwa Aidatul Karomah</li>
                <li>Dosen: Dr. Eng. Munawir, M.T.</li>
              </ul>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--wise-border-hairline)', paddingTop: '28px' }}>
            {/* Legal / Regulatory Disclaimer in Times New Roman 13px */}
            <p className="wise-legal-text">
              Disclaimer Akademis: Sadaya dikembangkan untuk memenuhi tugas mata kuliah Perancangan dan Pemodelan Perangkat Lunak (PPPL),
              Program Studi Rekayasa Perangkat Lunak, Kampus UPI di Cibiru, Universitas Pendidikan Indonesia. Semua alur transaksi,
              formula radius Haversine, penahanan dana escrow, dan simulasi multi-aktor tunduk pada batasan dokumen SRS Kelompok 4 (2026).
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
