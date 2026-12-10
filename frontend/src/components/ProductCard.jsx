import React from 'react';

export default function ProductCard({ product, onSelect }) {
  const isNearby = product.jarak_km !== null && product.jarak_km <= 5.0;

  return (
    <div
      className="wise-card-light product-card"
      onClick={() => onSelect(product)}
      style={{
        padding: '0',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '30px',
        border: '1px solid var(--wise-border-hairline)',
        background: '#FFFFFF',
        cursor: 'pointer',
      }}
    >
      {/* Product Image & Floating Distance Pill Only (No Collision) */}
      <div className="product-img-wrapper" style={{ height: '180px', position: 'relative' }}>
        <img
          src={product.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80'}
          alt={product.nama_produk}
          className="product-img"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80';
          }}
        />

        {product.jarak_km !== null && (
          <div
            className="product-card-distance"
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              background: isNearby ? 'var(--wise-surface-forest)' : '#0E0F0C',
              color: isNearby ? 'var(--wise-accent-lime)' : '#FFFFFF',
              borderRadius: '9999px',
              padding: '4px 12px',
              fontSize: '11px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              letterSpacing: '0.02em',
            }}
          >
            <span>{product.jarak_km} km</span>
            {isNearby && <span className="product-card-nearby-label" style={{ color: 'var(--wise-accent-lime)', fontWeight: 800 }}>• Terdekat</span>}
          </div>
        )}
      </div>

      <div className="product-body" style={{ padding: '20px 22px 18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Category as Eyebrow Label (Wise Typography Spec) */}
        <div className="product-card-category" style={{
          fontSize: '11px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: 'var(--wise-text-tertiary)',
          marginBottom: '6px',
        }}>
          {product.kategori}
        </div>

        <h3
          className="product-card-title"
          style={{
            fontSize: '17px',
            fontWeight: 800,
            color: 'var(--wise-text-primary)',
            marginBottom: '6px',
            lineHeight: 1.3,
          }}
        >
          {product.nama_produk}
        </h3>

        <div className="product-card-seller" style={{ fontSize: '12.5px', color: 'var(--wise-text-secondary)', marginBottom: '14px' }}>
          Toko: <strong>{product.seller?.nama_toko || product.seller?.name || 'Lapak Pangan'}</strong>
        </div>

        <div className="product-card-badges" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
          <span
            style={{
              borderRadius: '9999px',
              padding: '3px 10px',
              fontSize: '11px',
              fontWeight: 600,
              background: 'var(--wise-surface-muted)',
              color: 'var(--wise-text-primary)',
              border: '1px solid rgba(14, 15, 12, 0.08)',
            }}
          >
            {product.minimum_pembelian > 1 ? `Min. ${product.minimum_pembelian} kg (Grosir)` : 'Eceran (Min 1)'}
          </span>
          <span
            style={{
              borderRadius: '9999px',
              padding: '3px 10px',
              fontSize: '11px',
              fontWeight: 600,
              background: '#F0FBF0',
              color: 'var(--wise-accent-positive)',
              border: '1px solid rgba(0, 128, 38, 0.15)',
            }}
          >
            Stok: {product.stok}
          </span>
        </div>

        <div className="product-card-footer" style={{ marginTop: 'auto', paddingTop: '14px', borderTop: '1px solid var(--wise-border-hairline)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <div style={{ minWidth: 0 }}>
            <div className="product-card-price-label" style={{ fontSize: '11px', color: 'var(--wise-text-tertiary)', textTransform: 'uppercase', fontWeight: 600 }}>
              Harga Satuan
            </div>
            <div className="product-card-price" style={{ fontSize: '18px', fontWeight: 900, color: 'var(--wise-text-primary)' }}>
              Rp {Number(product.harga).toLocaleString('id-ID')}
            </div>
          </div>

          <button
            type="button"
            className="wise-btn-nav-cta product-card-btn"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(product);
            }}
            style={{ height: '36px', padding: '6px 18px', fontSize: '13px', flexShrink: 0 }}
          >
            Pesan
          </button>
        </div>
      </div>
    </div>
  );
}
