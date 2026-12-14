import React, { useState, useEffect } from 'react';
import api from '../api';
import FarmerLoader from '../components/FarmerLoader';
import { sadayaToast, sadayaConfirm } from '../components/SadayaNotify';

export default function BuyerOrdersPage({ onOpenPayment }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [confirmModalOrder, setConfirmModalOrder] = useState(null);
  const [detailOrder, setDetailOrder] = useState(null);
  const [confirming, setConfirming] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get('/buyer/orders');
      setOrders(res.data.data || []);
    } catch (err) {
      console.error('Gagal mengambil pesanan:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    if (!(await sadayaConfirm('Apakah Anda yakin ingin membatalkan pesanan ini?', { danger: true, confirmText: 'Ya, Batalkan' }))) return;
    try {
      const res = await api.post(`/orders/${orderId}/cancel`);
      sadayaToast.success(res.data.message);
      fetchOrders();
    } catch (err) {
      sadayaToast.error(err.response?.data?.message || 'Gagal membatalkan pesanan.');
    }
  };

  // UC-09: Konfirmasi Pesanan Diterima & Memicu UC-11 (Teruskan Dana)
  const handleConfirmReceived = async () => {
    if (!confirmModalOrder) return;
    setConfirming(true);
    try {
      const res = await api.post(`/orders/${confirmModalOrder.id}/confirm-received`);
      sadayaToast.success(res.data.message);
      setConfirmModalOrder(null);
      fetchOrders();
    } catch (err) {
      sadayaToast.error(err.response?.data?.message || 'Gagal konfirmasi pesanan.');
    } finally {
      setConfirming(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Menunggu Pembayaran':
        return <span className="status-badge status-menunggu">Menunggu Pembayaran</span>;
      case 'Dibayar':
        return <span className="status-badge status-dibayar">Dibayar (Dana Ditahan)</span>;
      case 'Diproses':
        return <span className="status-badge status-diproses">Diproses Penjual</span>;
      case 'Dikirim':
        return <span className="status-badge status-dikirim">Dalam Pengiriman</span>;
      case 'Selesai':
        return <span className="status-badge status-selesai">Selesai (Dana Diteruskan)</span>;
      case 'Dibatalkan':
        return <span className="status-badge status-batal">Dibatalkan</span>;
      default:
        return <span className="status-badge">{status}</span>;
    }
  };

  const getShortStatusBadge = (status) => {
    switch (status) {
      case 'Menunggu Pembayaran':
        return <span className="status-badge status-menunggu">Belum Bayar</span>;
      case 'Dibayar':
        return <span className="status-badge status-dibayar">Dibayar</span>;
      case 'Diproses':
        return <span className="status-badge status-diproses">Diproses</span>;
      case 'Dikirim':
        return <span className="status-badge status-dikirim">Dikirim</span>;
      case 'Selesai':
        return <span className="status-badge status-selesai">Selesai</span>;
      case 'Dibatalkan':
        return <span className="status-badge status-batal">Dibatalkan</span>;
      default:
        return <span className="status-badge">{status}</span>;
    }
  };

  const filteredOrders = filterStatus === 'Semua'
    ? orders
    : orders.filter((o) => o.status_pesanan === filterStatus);

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--wise-accent-positive)', marginBottom: '4px' }}>
            STATUS PESANAN &amp; PEMBAYARAN AMAN
          </div>
          <h2 className="wise-headline-md" style={{ color: 'var(--wise-text-primary)' }}>
            PESANAN SAYA.
          </h2>
          <p className="wise-body-md" style={{ fontSize: '16px', color: 'var(--wise-text-secondary)', marginTop: '4px' }}>
            Pantau pengiriman bahan pangan dan konfirmasi penerimaan barang untuk mencairkan dana otomatis ke petani.
          </p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={fetchOrders}>
          Segarkan Data
        </button>
      </div>

      {/* Tabs Filter Status */}
      <div className="tabs-header">
        {['Semua', 'Menunggu Pembayaran', 'Dibayar', 'Diproses', 'Dikirim', 'Selesai', 'Dibatalkan'].map((st) => (
          <button
            key={st}
            type="button"
            className={`tab-btn ${filterStatus === st ? 'active-tab' : ''}`}
            onClick={() => setFilterStatus(st)}
          >
            {st}
          </button>
        ))}
      </div>

      {loading ? (
        <FarmerLoader
          title="MEMUAT STATUS PESANAN..."
          subtitle="Memuat status perlindungan pembayaran & pelacakan pengiriman pesananmu..."
          badge="Sadaya Is On It!"
        />
      ) : filteredOrders.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: '#64748b', fontSize: '14px' }}>Belum ada pesanan dengan status "{filterStatus}".</p>
        </div>
      ) : (
        <>
          {/* Tampilan Desktop */}
          <div className="tx-desktop-only" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredOrders.map((order) => {
              const isHold = ['Dibayar', 'Diproses', 'Dikirim'].includes(order.status_pesanan);

              return (
                <div key={order.id} className="card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', borderBottom: '1px solid #e2e8f0', paddingBottom: '14px', marginBottom: '14px' }}>
                    <div>
                      <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '2px' }}>
                        Nomor Pesanan: <strong style={{ color: '#0f172a' }}>{order.nomor_pesanan}</strong>
                        <span style={{ margin: '0 8px' }}>•</span>
                        {new Date(order.tanggal_pesanan).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <div style={{ fontSize: '13px', color: '#334155', fontWeight: '600' }}>
                        Penjual: {order.seller?.nama_toko || order.seller?.name}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {getStatusBadge(order.status_pesanan)}
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ height: '30px', padding: '0 12px', fontSize: '12px' }}
                        onClick={() => setDetailOrder(order)}
                      >
                        Detail
                      </button>
                    </div>
                  </div>

                  <div className="order-item-grid">
                    <img
                      src={order.product?.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80'}
                      alt={order.product?.nama_produk}
                      style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80';
                      }}
                    />
                    <div>
                      <h4 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>
                        {order.product?.nama_produk}
                      </h4>
                      <div style={{ fontSize: '13px', color: '#64748b' }}>
                        {order.kuantitas} unit &times; Rp {Number(order.harga_satuan).toLocaleString('id-ID')}
                      </div>
                      <div style={{ fontSize: '12px', color: '#475569', marginTop: '4px' }}>
                        Alamat Tujuan: {order.alamat_tujuan}
                      </div>
                      {order.kurir && (
                        <div style={{ fontSize: '12px', color: '#0369a1', marginTop: '2px', fontWeight: '600' }}>
                          Ekspedisi: {order.kurir} (No. Resi: {order.nomor_resi})
                          {order.estimasi_sampai && (
                            <span style={{ color: '#64748b', marginLeft: '6px' }}>
                              • Estimasi Sampai: {new Date(order.estimasi_sampai).toLocaleDateString('id-ID')}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>Total Tagihan</div>
                      <div style={{ fontSize: '18px', fontWeight: '800', color: '#10b981', marginBottom: '10px' }}>
                        Rp {Number(order.total_bayar).toLocaleString('id-ID')}
                      </div>

                      {/* Tombol aksi sesuai state */}
                      {order.status_pesanan === 'Menunggu Pembayaran' && (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleCancelOrder(order.id)}
                          >
                            Batalkan
                          </button>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => onOpenPayment(order)}
                          >
                            Bayar Sekarang
                          </button>
                        </div>
                      )}

                      {order.status_pesanan === 'Dikirim' && (
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          style={{ background: '#059669' }}
                          onClick={() => setConfirmModalOrder(order)}
                        >
                          Konfirmasi Pesanan Diterima
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Banner Status Escrow */}
                  {isHold && (
                    <div style={{ marginTop: '14px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '8px 12px', fontSize: '12px', color: '#166534', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                      </span>
                      <span>
                        <strong>Status Dana: DITAHAN SISTEM (HOLD).</strong> Dana Anda aman tersimpan dan baru akan diteruskan ke penjual setelah Anda mengonfirmasi pesanan telah sampai dan sesuai.
                      </span>
                    </div>
                  )}

                  {order.status_pesanan === 'Selesai' && order.payout_record && (
                    <div style={{ marginTop: '14px', background: '#ecfdf5', border: '1px solid #6ee7b7', borderRadius: '8px', padding: '8px 12px', fontSize: '12px', color: '#065f46', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                      </span>
                      <span>
                        <strong>Transaksi Tuntas:</strong> Dana sebesar Rp {Number(order.payout_record.nominal).toLocaleString('id-ID')} telah sukses dicairkan ke rekening penjual ({order.payout_record.nama_bank} - {order.payout_record.nomor_rekening}).
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Tampilan Mobile: Daftar Transaksi Ringkas (Ketuk untuk Detail Pesanan) */}
          <div className="tx-mobile-only">
            {filteredOrders.map((order) => {
              const isHold = ['Dibayar', 'Diproses', 'Dikirim'].includes(order.status_pesanan);
              const shortDate = new Date(order.tanggal_pesanan).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              });

              return (
                <div key={order.id} className="tx-card" onClick={() => setDetailOrder(order)}>
                  <div className="tx-card-header">
                    <div className="tx-card-meta">
                      <span className="tx-card-icon">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                          <line x1="3" y1="6" x2="21" y2="6" />
                          <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="tx-card-type">Belanja</div>
                        <div className="tx-card-date">{shortDate}</div>
                      </div>
                    </div>
                    {getShortStatusBadge(order.status_pesanan)}
                  </div>

                  {isHold && (
                    <div className="tx-card-info-strip">
                      Dana aman ditahan sistem (Escrow) sampai barang diterima.
                      <span className="tx-card-info-link">Lihat Detail</span>
                    </div>
                  )}

                  {order.status_pesanan === 'Dibatalkan' && (
                    <div className="tx-card-info-strip">
                      Pesanan dibatalkan{order.alasan_pembatalan ? `: ${order.alasan_pembatalan}` : '.'}
                      <span className="tx-card-info-link">Lihat Detail</span>
                    </div>
                  )}

                  <div className="tx-card-body">
                    <img
                      src={order.product?.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80'}
                      alt={order.product?.nama_produk}
                      className="tx-card-thumb"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80';
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="tx-card-title">{order.product?.nama_produk}</div>
                      <div className="tx-card-sub">
                        {order.kuantitas} barang • {order.seller?.nama_toko || order.seller?.name}
                      </div>
                    </div>
                  </div>

                  <div className="tx-card-footer">
                    <div>
                      <div className="tx-card-total-label">Total Belanja</div>
                      <div className="tx-card-total-val">
                        Rp {Number(order.total_bayar).toLocaleString('id-ID')}
                      </div>
                    </div>
                    <div className="tx-card-actions" onClick={(e) => e.stopPropagation()}>
                      {order.status_pesanan === 'Menunggu Pembayaran' ? (
                        <>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                            onClick={() => setDetailOrder(order)}
                          >
                            Detail
                          </button>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            style={{ height: '32px', padding: '0 14px', fontSize: '12px' }}
                            onClick={() => onOpenPayment(order)}
                          >
                            Bayar
                          </button>
                        </>
                      ) : order.status_pesanan === 'Dikirim' ? (
                        <>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                            onClick={() => setDetailOrder(order)}
                          >
                            Detail
                          </button>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            style={{ height: '32px', padding: '0 14px', fontSize: '12px', background: '#059669' }}
                            onClick={() => setConfirmModalOrder(order)}
                          >
                            Diterima
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ height: '32px', padding: '0 14px', fontSize: '12px' }}
                          onClick={() => setDetailOrder(order)}
                        >
                          Lihat Detail
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Modal Detail Pesanan (Lengkap) */}
      {detailOrder && (
        <div className="modal-overlay" onClick={() => setDetailOrder(null)}>
          <div className="modal-content" style={{ maxWidth: '540px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Detail Pesanan</h3>
              <button className="modal-close" onClick={() => setDetailOrder(null)}>&times;</button>
            </div>

            {/* Status & Info Pesanan */}
            <div className="tx-detail-section">
              <div style={{ marginBottom: '12px' }}>
                {getStatusBadge(detailOrder.status_pesanan)}
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">No. Pesanan</span>
                <span className="tx-detail-value" style={{ fontWeight: 800 }}>{detailOrder.nomor_pesanan}</span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">Tanggal Pembelian</span>
                <span className="tx-detail-value">
                  {new Date(detailOrder.tanggal_pesanan).toLocaleDateString('id-ID', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })} WIB
                </span>
              </div>
            </div>

            {/* Detail Produk */}
            <div className="tx-detail-section">
              <div className="tx-detail-heading">
                <span>Detail Produk</span>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--wise-accent-positive)' }}>
                  {detailOrder.seller?.nama_toko || detailOrder.seller?.name}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <img
                  src={detailOrder.product?.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80'}
                  alt={detailOrder.product?.nama_produk}
                  className="tx-card-thumb"
                  style={{ width: '58px', height: '58px' }}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80';
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--wise-text-primary)', lineHeight: 1.35, marginBottom: '4px' }}>
                    {detailOrder.product?.nama_produk}
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--wise-text-secondary)' }}>
                    {detailOrder.kuantitas} &times; Rp {Number(detailOrder.harga_satuan).toLocaleString('id-ID')}
                  </div>
                </div>
              </div>
            </div>

            {/* Info Pengiriman */}
            <div className="tx-detail-section">
              <div className="tx-detail-heading">
                <span>Info Pengiriman</span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">Kurir</span>
                <span className="tx-detail-value">{detailOrder.kurir || 'Menunggu pengiriman penjual'}</span>
              </div>
              {detailOrder.nomor_resi && (
                <div className="tx-detail-row">
                  <span className="tx-detail-label">No. Resi</span>
                  <span className="tx-detail-value" style={{ color: '#0369a1', fontWeight: 800 }}>{detailOrder.nomor_resi}</span>
                </div>
              )}
              {detailOrder.estimasi_sampai && (
                <div className="tx-detail-row">
                  <span className="tx-detail-label">Estimasi Sampai</span>
                  <span className="tx-detail-value">
                    {new Date(detailOrder.estimasi_sampai).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              )}
              <div className="tx-detail-row">
                <span className="tx-detail-label">Alamat</span>
                <span className="tx-detail-value">{detailOrder.alamat_tujuan}</span>
              </div>
            </div>

            {/* Status Perlindungan Dana / Pencairan / Pembatalan */}
            {['Dibayar', 'Diproses', 'Dikirim'].includes(detailOrder.status_pesanan) && (
              <div className="tx-detail-section">
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '10px 12px', fontSize: '12px', color: '#166534', display: 'flex', alignItems: 'flex-start', gap: '8px', lineHeight: 1.45 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px' }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  <span>
                    <strong>Perlindungan Dana Sadaya (HOLD).</strong> Dana Anda aman tersimpan dan baru diteruskan ke penjual setelah Anda mengonfirmasi pesanan diterima.
                  </span>
                </div>
              </div>
            )}

            {detailOrder.status_pesanan === 'Selesai' && detailOrder.payout_record && (
              <div className="tx-detail-section">
                <div style={{ background: '#ecfdf5', border: '1px solid #6ee7b7', borderRadius: '12px', padding: '10px 12px', fontSize: '12px', color: '#065f46', lineHeight: 1.45 }}>
                  <strong>Transaksi Tuntas:</strong> Dana Rp {Number(detailOrder.payout_record.nominal).toLocaleString('id-ID')} telah dicairkan ke rekening penjual ({detailOrder.payout_record.nama_bank} - {detailOrder.payout_record.nomor_rekening}).
                </div>
              </div>
            )}

            {detailOrder.status_pesanan === 'Dibatalkan' && detailOrder.alasan_pembatalan && (
              <div className="tx-detail-section">
                <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '10px 12px', fontSize: '12px', color: '#991b1b', lineHeight: 1.45 }}>
                  <strong>Alasan Pembatalan:</strong> {detailOrder.alasan_pembatalan}
                </div>
              </div>
            )}

            {/* Rincian Pembayaran */}
            <div className="tx-detail-section">
              <div className="tx-detail-heading">
                <span>Rincian Pembayaran</span>
              </div>
              {detailOrder.payment?.metode_pembayaran && (
                <div className="tx-detail-row">
                  <span className="tx-detail-label">Metode Pembayaran</span>
                  <span className="tx-detail-value">{detailOrder.payment.metode_pembayaran}</span>
                </div>
              )}
              <div className="tx-detail-row">
                <span className="tx-detail-label">Subtotal Harga ({detailOrder.kuantitas} barang)</span>
                <span className="tx-detail-value">Rp {Number(detailOrder.total_bayar).toLocaleString('id-ID')}</span>
              </div>
              <div className="tx-detail-total-row">
                <span>Total Belanja</span>
                <span style={{ color: 'var(--wise-accent-positive)' }}>
                  Rp {Number(detailOrder.total_bayar).toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {/* Tombol Aksi Modal */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
              {detailOrder.status_pesanan === 'Menunggu Pembayaran' && (
                <>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={async () => {
                      const id = detailOrder.id;
                      setDetailOrder(null);
                      await handleCancelOrder(id);
                    }}
                  >
                    Batalkan
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      const ord = detailOrder;
                      setDetailOrder(null);
                      onOpenPayment(ord);
                    }}
                  >
                    Bayar Sekarang
                  </button>
                </>
              )}

              {detailOrder.status_pesanan === 'Dikirim' && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ background: '#059669' }}
                  onClick={() => {
                    const ord = detailOrder;
                    setDetailOrder(null);
                    setConfirmModalOrder(ord);
                  }}
                >
                  Konfirmasi Pesanan Diterima
                </button>
              )}

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setDetailOrder(null)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Dialog Konfirmasi Pesanan Diterima (UC-09 & UC-11) */}
      {confirmModalOrder && (
        <div className="modal-overlay" onClick={() => setConfirmModalOrder(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Konfirmasi Penerimaan Pesanan</h3>
              <button className="modal-close" onClick={() => setConfirmModalOrder(null)}>&times;</button>
            </div>

            <p style={{ fontSize: '13.5px', color: '#334155', marginBottom: '14px', lineHeight: '1.5' }}>
              Apakah bahan pangan <strong>"{confirmModalOrder.product?.nama_produk}"</strong> sebanyak <strong>{confirmModalOrder.kuantitas} unit</strong> telah Anda terima dalam kondisi segar dan sesuai?
            </p>

            <div className="escrow-banner">
              <div className="escrow-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <div className="escrow-text">
                <h4>Buka Pencairan Dana Penjual</h4>
                <p>
                  Dengan menekan konfirmasi ini, pesanan akan dinyatakan selesai dan dana sebesar <strong>Rp {Number(confirmModalOrder.total_bayar).toLocaleString('id-ID')}</strong> akan dibuka agar dapat dicairkan oleh penjual ({confirmModalOrder.seller?.nama_toko || confirmModalOrder.seller?.name}).
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmModalOrder(null)}
                disabled={confirming}
              >
                Belum Sesuai / Batal
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleConfirmReceived}
                disabled={confirming}
              >
                {confirming ? 'Mencairkan Dana...' : 'Ya, Pesanan Telah Diterima Sesuai'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
