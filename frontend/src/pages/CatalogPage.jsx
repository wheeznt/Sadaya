import React, { useState, useEffect } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';
import FarmerLoader from '../components/FarmerLoader';
import WiseSelect from '../components/WiseSelect';

export default function CatalogPage({ currentLocation, onSelectProduct }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [radiusFilter, setRadiusFilter] = useState(''); // Empty = all distance
  const [sortBy, setSortBy] = useState('terdekat');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, current_page: 1, last_page: 1 });
  const PER_PAGE = 12;

  const sortLabels = {
    terdekat: 'jarak terdekat',
    termurah: 'harga termurah',
    termahal: 'harga termahal',
    terbaru: 'produk terbaru',
  };

  const categories = [
    'Semua',
    'Beras & Biji-bijian',
    'Sayuran',
    'Buah-buahan',
    'Daging & Telur',
    'Bumbu & Rempah',
  ];

  const fetchProducts = async (targetPage = currentPage) => {
    setLoading(true);
    try {
      const params = {
        sort: sortBy,
        page: targetPage,
        per_page: PER_PAGE,
      };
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
      setPagination({
        total: res.data.total ?? (res.data.data || []).length,
        current_page: res.data.current_page ?? 1,
        last_page: res.data.last_page ?? 1,
      });
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
    fetchProducts(1);
  }, [selectedCategory, radiusFilter, sortBy, currentLocation]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchProducts(1);
  };

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > pagination.last_page || nextPage === currentPage) return;
    setCurrentPage(nextPage);
    fetchProducts(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
      {/* Wise Hero Header */}
      <div className="catalog-hero" style={{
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
            <span>PANEN SEGAR NUSANTARA</span>
            <span>•</span>
            <span>LOKASI TERDEKAT</span>
          </div>

          <h1 className="wise-headline-md" style={{ marginBottom: '14px', color: 'var(--wise-text-primary)' }}>
            KATALOG PANGAN SEGAR.
          </h1>

          <p className="wise-body-md" style={{ fontSize: '18px', color: 'var(--wise-text-secondary)', lineHeight: 1.5 }}>
            Temukan bahan pangan segar berkualitas langsung dari petani, peternak, dan nelayan di seluruh Indonesia.
            Belanja harian maupun stok katering lebih tenang dengan <strong>jaminan pembayaran aman</strong>.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar Controls (Wise 30px Card, Pill Controls) */}
      <div className="card catalog-filter-card" style={{ marginBottom: '32px', padding: '24px 28px' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <div style={{ flex: '1 1 280px', position: 'relative' }}>
            <span style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--wise-text-tertiary)',
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            </span>
            <input
              type="text"
              className="form-control"
              style={{ paddingLeft: '44px' }}
              placeholder="Cari nama komoditas pangan (contoh: beras, cabai, telur)..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>

          <div className="catalog-filter-radius">
            <WiseSelect
              value={radiusFilter}
              onChange={(val) => setRadiusFilter(val)}
              title="Filter Jarak Terdekat"
              menuMinWidth="240px"
              options={[
                { value: '', label: 'Semua Jarak Radius' },
                { value: '5', label: 'Radius ≤ 5 km (Terdekat)' },
                { value: '10', label: 'Radius ≤ 10 km' },
                { value: '25', label: 'Radius ≤ 25 km' },
              ]}
            />
          </div>

          <div className="catalog-filter-radius">
            <WiseSelect
              value={sortBy}
              onChange={(val) => setSortBy(val)}
              title="Urutkan Produk"
              menuMinWidth="210px"
              options={[
                { value: 'terdekat', label: 'Urutkan: Terdekat' },
                { value: 'termurah', label: 'Harga: Termurah' },
                { value: 'termahal', label: 'Harga: Termahal' },
                { value: 'terbaru', label: 'Produk: Terbaru' },
              ]}
            />
          </div>
          <button type="submit" className="btn btn-primary catalog-filter-submit" style={{ height: '42px', padding: '0 24px' }}>
            Cari Produk
          </button>
        </form>

        {/* Category Pills (Wise Pill Rail with Smooth Hover, Scale & Shine Animation) */}
        <div className="category-pill-rail">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Hasil Produk */}
      {loading ? (
        <FarmerLoader
          title="MEMUAT KATALOG PANGAN..."
          subtitle="Mencari produk pangan terdekat dari lokasimu & mengecek ketersediaan stok..."
          badge="Sadaya Is On It!"
        />
      ) : products.length === 0 ? (
        /* Exception Flow UC-04: Produk Tidak Ditemukan */
        <div className="card" style={{ textAlign: 'center', padding: '48px 20px' }}>
          <div style={{ marginBottom: '12px' }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /><line x1="8" y1="11" x2="14" y2="11" /></svg>
          </div>
          <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '6px' }}>
            Produk tidak ditemukan
          </h3>
          <p style={{ fontSize: '13px', color: '#64748b', maxWidth: '420px', margin: '0 auto 16px' }}>
            Tidak ada produk yang cocok dengan pencarian "<strong>{keyword || selectedCategory}</strong>" pada radius yang dipilih. Cobalah memperluas radius jarak atau gunakan kata kunci lain.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => { setKeyword(''); setSelectedCategory('Semua'); setRadiusFilter(''); setSortBy('terdekat'); setCurrentPage(1); }}
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '13.5px', color: '#475569', fontWeight: '600' }}>
              Menampilkan {products.length} dari {pagination.total} produk pangan lokal (diurutkan berdasarkan {sortLabels[sortBy] || 'jarak terdekat'})
            </span>
            {pagination.last_page > 1 && (
              <span style={{ fontSize: '12.5px', color: '#64748b', fontWeight: '600' }}>
                Halaman {pagination.current_page} dari {pagination.last_page}
              </span>
            )}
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

          {pagination.last_page > 1 && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '10px',
              marginTop: '32px',
              flexWrap: 'wrap',
            }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={pagination.current_page <= 1}
                onClick={() => handlePageChange(pagination.current_page - 1)}
                style={{ opacity: pagination.current_page <= 1 ? 0.45 : 1 }}
              >
                ← Sebelumnya
              </button>

              {Array.from({ length: pagination.last_page }, (_, idx) => idx + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  style={{
                    minWidth: '38px',
                    height: '38px',
                    borderRadius: '9999px',
                    border: pageNum === pagination.current_page ? 'none' : '1px solid var(--wise-border-hairline)',
                    background: pageNum === pagination.current_page ? 'var(--wise-surface-forest)' : '#FFFFFF',
                    color: pageNum === pagination.current_page ? 'var(--wise-accent-lime)' : 'var(--wise-text-primary)',
                    fontWeight: 800,
                    fontSize: '13px',
                    cursor: 'pointer',
                  }}
                >
                  {pageNum}
                </button>
              ))}

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={pagination.current_page >= pagination.last_page}
                onClick={() => handlePageChange(pagination.current_page + 1)}
                style={{ opacity: pagination.current_page >= pagination.last_page ? 0.45 : 1 }}
              >
                Berikutnya →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
