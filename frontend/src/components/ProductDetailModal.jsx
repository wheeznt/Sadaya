import React, { useState } from 'react';
import api from '../api';
import WiseSelect from './WiseSelect';

export default function ProductDetailModal({ product, isOpen, onClose, user, onOrderSuccess, onOpenAuth }) {
  if (!isOpen || !product) return null;

  const [qty, setQty] = useState(product.minimum_pembelian || 1);
  const [alamatTujuan, setAlamatTujuan] = useState(user?.alamat || 'Jl. Menteng Raya No. 18, Jakarta Pusat');
  const [metodePembayaran, setMetodePembayaran] = useState('Transfer Bank BCA');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [loading, setLoading] = useState(false);

  const galleryImages = Array.from(
    new Set(
      [
        product.foto,
        ...(Array.isArray(product.galeri_gambar) ? product.galeri_gambar : []),
      ].filter(Boolean)
    )
  );
  const mainPhoto = galleryImages[activePhotoIdx] || product.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80';
  const [errorMsg, setErrorMsg] = useState('');

  const minBeli = product.minimum_pembelian || 1;
  const stok = product.stok || 0;
  const harga = Number(product.harga) || 0;
  const total = qty * harga;

  // Validasi interaktif (UC-07)
  const isTooLow = qty < minBeli;
  const isTooHigh = qty > stok;
  const isValid = !isTooLow && !isTooHigh && qty > 0;

  const handleQtyChange = (val) => {
    const num = parseInt(val, 10);
    setQty(isNaN(num) ? 0 : num);
    setErrorMsg('');
  };

  const handleOrder = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!user) {
      alert('Silakan login terlebih dahulu untuk membuat pesanan.');
      onOpenAuth();
      return;
    }

    if (!['pembeli', 'penjual'].includes(user.role)) {
      setErrorMsg('Hanya akun Pembeli atau Penjual yang dapat melakukan pemesanan.');
      return;
    }

    if (product.penjual_id === user.id) {
      setErrorMsg('Anda tidak dapat membeli produk dari lapak Anda sendiri.');
      return;
    }

    // Exception UC-07: Validasi Stok & Minimum Pembelian
    if (qty < minBeli) {
      setErrorMsg(`Jumlah pesanan (${qty}) kurang dari batas minimum pembelian penjual (${minBeli}).`);
      return;
    }

    if (qty > stok) {
      setErrorMsg(`Jumlah pesanan (${qty}) melebihi stok yang tersedia (${stok}).`);
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/orders', {
        produk_id: product.id,
        kuantitas: qty,
        alamat_tujuan: alamatTujuan,
        metode_pembayaran: metodePembayaran,
      });

      onOrderSuccess(res.data.data.order);
      onClose();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Gagal membuat pesanan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '620px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Detail & Pemesanan Produk Pangan</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', gap: '18px', marginBottom: '16px', alignItems: 'start' }}>
          <div>
            <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--wise-border-hairline)', background: '#f8fafc' }}>
              <img
                src={mainPhoto}
                alt={product.nama_produk}
                style={{ width: '100%', height: '132px', objectFit: 'cover', display: 'block' }}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80';
                }}
              />
              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setActivePhotoIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)}
                    aria-label="Foto sebelumnya"
                    style={{
                      position: 'absolute',
                      left: '6px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '26px',
                      height: '26px',
                      borderRadius: '9999px',
                      border: 'none',
                      background: 'rgba(14, 15, 12, 0.65)',
                      color: '#FFFFFF',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      fontWeight: 700,
                    }}
                  >
                    &lsaquo;
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePhotoIdx((prev) => (prev + 1) % galleryImages.length)}
                    aria-label="Foto berikutnya"
                    style={{
                      position: 'absolute',
                      right: '6px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '26px',
                      height: '26px',
                      borderRadius: '9999px',
                      border: 'none',
                      background: 'rgba(14, 15, 12, 0.65)',
                      color: '#FFFFFF',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      fontWeight: 700,
                    }}
                  >
                    &rsaquo;
                  </button>
                  <span style={{
                    position: 'absolute',
                    bottom: '6px',
                    right: '8px',
                    background: 'rgba(14, 15, 12, 0.72)',
                    color: '#FFFFFF',
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '9999px',
                  }}>
                    {activePhotoIdx + 1} / {galleryImages.length}
                  </span>
                </>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginTop: '8px' }}>
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    style={{
                      height: '36px',
                      padding: 0,
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: activePhotoIdx === idx ? '2px solid var(--wise-surface-forest)' : '1px solid var(--wise-border-hairline)',
                      opacity: activePhotoIdx === idx ? 1 : 0.68,
                      cursor: 'pointer',
                      background: '#fff',
                      transition: 'opacity 0.15s ease, border-color 0.15s ease',
                    }}
                  >
                    <img src={imgUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div>
            <h4 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>{product.nama_produk}</h4>
            <div style={{ fontSize: '13px', color: '#10b981', fontWeight: '700', marginTop: '2px' }}>
              Rp {harga.toLocaleString('id-ID')} / satuan
            </div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
              Toko: <strong>{product.seller?.nama_toko || product.seller?.name}</strong>
            </div>
            {product.jarak_km !== null && (
              <div style={{ fontSize: '12px', color: '#0369a1', marginTop: '2px', fontWeight: '600' }}>
                Jarak dari Anda: {product.jarak_km} km
              </div>
            )}
            <div style={{ fontSize: '12px', color: '#475569', marginTop: '6px' }}>
              {product.seller?.alamat_toko}
            </div>
          </div>
        </div>

        <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', fontSize: '13px', color: '#334155', marginBottom: '16px' }}>
          <strong>Deskripsi:</strong> {product.deskripsi || 'Bahan pangan berkualitas langsung dari kelompok tani.'}
        </div>

        <div className="escrow-banner">
          <div className="escrow-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div className="escrow-text">
            <h4>Belanja Tenang di Sadaya</h4>
            <p>
              Pembayaranmu kami jaga dengan aman. Penjual baru akan menerima uangnya setelah kamu memastikan pesanan tiba dalam kondisi segar dan sesuai.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div style={{ background: '#fee2e2', border: '1px solid #f87171', color: '#991b1b', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '14px' }}>
            ⚠ <strong>Validasi Gagal:</strong> {errorMsg}
          </div>
        )}

        {/* Form Pesan Produk (UC-06, UC-07) */}
        <form onSubmit={handleOrder}>
          <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '16px', marginBottom: '16px' }}>
            <h5 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px', color: '#0f172a' }}>
              Atur Kuantitas & Validasi Pembelian
            </h5>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div>
                <label className="form-label">Jumlah Pembelian</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleQtyChange(Math.max(1, qty - 1))}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    className="form-control"
                    style={{ textAlign: 'center', fontWeight: '700' }}
                    value={qty}
                    onChange={(e) => handleQtyChange(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleQtyChange(qty + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="form-label">Ketentuan Penjual</label>
                <div style={{ fontSize: '12px', lineHeight: '1.6', color: '#475569' }}>
                  <div>• Batas Minimum: <strong>{minBeli} satuan</strong></div>
                  <div>• Sisa Stok Tersedia: <strong>{stok} satuan</strong></div>
                </div>
              </div>
            </div>

            {/* Error badge spesifik UC-07 */}
            {isTooLow && (
              <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: '600', marginTop: '4px' }}>
                Jumlah kurang dari batas minimum pembelian ({minBeli}).
              </div>
            )}
            {isTooHigh && (
              <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: '600', marginTop: '4px' }}>
                Jumlah melebihi stok yang tersedia ({stok}).
              </div>
            )}

            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '10px', marginTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Kalkulasi Total Bayar:</span>
              <span style={{ fontSize: '18px', fontWeight: '800', color: '#10b981' }}>
                Rp {total.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Metode Pembayaran (Payment Gateway)</label>
            <WiseSelect
              value={metodePembayaran}
              onChange={(val) => setMetodePembayaran(val)}
              options={[
                { value: 'Transfer Bank BCA', label: 'Transfer Bank BCA' },
                { value: 'Mandiri Virtual Account', label: 'Mandiri Virtual Account' },
                { value: 'BRI Virtual Account', label: 'BRI Virtual Account' },
                { value: 'QRIS', label: 'QRIS (Gopay / OVO / ShopeePay / Dana)' },
              ]}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Alamat Pengiriman</label>
            <textarea
              className="form-control"
              rows="2"
              required
              value={alamatTujuan}
              onChange={(e) => setAlamatTujuan(e.target.value)}
              placeholder="Alamat lengkap penerima pesanan"
            ></textarea>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Tutup</button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !isValid}
            >
              {loading ? 'Memproses Pesanan...' : 'Konfirmasi & Lanjut Pembayaran'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
