import React, { useState, useEffect } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';

export default function CatalogPage({ currentLocation, onSelectProduct }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [radiusFilter, setRadiusFilter] = useState(''); // Empty = all distance

  const categories = [
    'Semua',
    'Beras & Biji-bijian',
    'Sayuran',
    'Buah-buahan',
    'Daging & Telur',
    'Bumbu & Rempah',
  ];

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (keyword.trim()) params.keyword = keyword.trim();
      if (selectedCategory !== 'Semua') params.category = selectedCategory;
      if (currentLocation.lat && currentLocation.lng) {
        params.lat = currentLocation.lat;
        params.lng = currentLocation.lng;
      }
      if (radiusFilter) {
        params.radius = radiusFilter;
      }

      const res = await api.get('/products', { params });
      setProducts(res.data.data || []);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, radiusFilter, currentLocation]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
      {/* Wise Hero Header */}
      <div style={{
        background: 'var(--wise-surface-muted)',
        borderRadius: '30px',
        padding: '48px 36px',
        marginBottom: '36px',
        border: '1px solid var(--wise-border-hairline)',
      }}>
        <div style={{ maxWidth: '720px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'var(--wise-surface-forest)',
            color: 'var(--wise-accent-lime)',
            padding: '4px 14px',
            borderRadius: '9999px',
            fontSize: '11px',
            fontWeight: 800,
            marginBottom: '16px',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}>
            <span>📍 PANGAN LOKAL BANDUNG TIMUR</span>
            <span>•</span>
            <span>HAVERSINE RADIUS</span>
          </div>

          <h1 className="wise-headline-md" style={{ marginBottom: '14px', color: 'var(--wise-text-primary)' }}>
            KATALOG PANGAN SEGAR.
          </h1>

          <p className="wise-body-md" style={{ fontSize: '18px', color: 'var(--wise-text-secondary)', lineHeight: 1.5 }}>
            Dapatkan hasil bumi terbaik langsung dari petani binaan di sekitar Anda.
            Setiap transaksi dilindungi sistem <strong>Rekening Bersama (Escrow Hold)</strong> bebas calo.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar Controls (Wise 30px Card, Pill Controls) */}
      <div className="card" style={{ marginBottom: '32px', padding: '24px 28px' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <div style={{ flex: '1 1 280px', position: 'relative' }}>
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Cari nama komoditas pangan (contoh: beras, cabai, telur)..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>

          <div style={{ width: '200px' }}>
            <select
              className="form-control"
              value={radiusFilter}
              onChange={(e) => setRadiusFilter(e.target.value)}
              title="Filter Jarak Terdekat (UC-03)"
            >
              <option value="">Semua Jarak Radius</option>
              <option value="5">Radius ≤ 5 km (Terdekat)</option>
              <option value="10">Radius ≤ 10 km</option>
              <option value="25">Radius ≤ 25 km</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ height: '42px', padding: '0 24px' }}>
            Cari Produk
          </button>
        </form>

        {/* Category Pills (Wise Pill Rail) */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              style={{
                borderRadius: '9999px',
                padding: '6px 16px',
                fontSize: '13px',
                fontWeight: selectedCategory === cat ? 800 : 600,
                border: selectedCategory === cat ? '1px solid var(--wise-surface-forest)' : '1px solid var(--wise-border-hairline)',
                background: selectedCategory === cat ? 'var(--wise-surface-forest)' : 'rgba(62, 59, 7, 0.05)',
                color: selectedCategory === cat ? 'var(--wise-accent-lime)' : 'var(--wise-text-primary)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s cubic-bezier(0.8, 0.05, 0.2, 0.95)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Hasil Produk */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#64748b' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>⏳</div>
          <p>Memuat katalog produk pangan terdekat...</p>
        </div>
      ) : products.length === 0 ? (
        /* Exception Flow UC-04: Produk Tidak Ditemukan */
        <div className="card" style={{ textAlign: 'center', padding: '48px 20px' }}>
          <div style={{ fontSize: '42px', marginBottom: '12px' }}>🌾❌</div>
          <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '6px' }}>
            Produk tidak ditemukan
          </h3>
          <p style={{ fontSize: '13px', color: '#64748b', maxWidth: '420px', margin: '0 auto 16px' }}>
            Tidak ada produk yang cocok dengan pencarian "<strong>{keyword || selectedCategory}</strong>" pada radius yang dipilih. Cobalah memperluas radius jarak atau gunakan kata kunci lain.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => { setKeyword(''); setSelectedCategory('Semua'); setRadiusFilter(''); }}
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ fontSize: '13.5px', color: '#475569', fontWeight: '600' }}>
              Menampilkan {products.length} produk pangan lokal (diurutkan berdasarkan jarak terdekat)
            </span>
          </div>

          <div className="grid-products">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
