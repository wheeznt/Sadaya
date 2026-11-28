import React, { useState, useEffect, useRef } from 'react';
import api from '../api';

export default function PaymentModal({ order, isOpen, onClose, onPaymentSuccess }) {
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [statusState, setStatusState] = useState('pending'); // 'pending' | 'processing' | 'paid' | 'failed'
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const timeoutTriggeredRef = useRef(false);

  useEffect(() => {
    if (isOpen && order) {
      setSecondsLeft(30);
      setStatusState('pending');
      setErrorMsg('');
      setCopied(false);
      timeoutTriggeredRef.current = false;
    }
  }, [isOpen, order?.id]);

  // Countdown 30 detik Payment Gateway
  useEffect(() => {
    if (!isOpen || !order || statusState !== 'pending') return;

    if (secondsLeft <= 0) {
      if (!timeoutTriggeredRef.current) {
        timeoutTriggeredRef.current = true;
        handleTimeoutFail();
      }
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, order?.id, statusState, secondsLeft]);

  if (!isOpen || !order) return null;

  const payment = order.payment;
  const total = Number(order.total_bayar) || 0;
  const metode = payment?.metode_pembayaran || 'Transfer Bank BCA';
  const isQRIS = metode.toUpperCase().includes('QRIS');
  const vaNumber = `88019${String(order.id).padStart(4, '0')}1284`;

  // Skenario Utama: Pembayaran Dikonfirmasi Berhasil
  const handleConfirmPayment = async () => {
    if (statusState !== 'pending' || secondsLeft <= 0) return;
    setStatusState('processing');
    setErrorMsg('');
    try {
      const res = await api.post(`/orders/${order.id}/pay`);
      setStatusState('paid');
      setTimeout(() => {
        onPaymentSuccess(res.data.data.order);
        onClose();
      }, 1200);
    } catch (err) {
      setStatusState('pending');
      setErrorMsg(err.response?.data?.message || 'Gagal memproses pembayaran.');
    }
  };

  // Exception Flow Otomatis: Waktu 30 detik habis -> Pembayaran Gagal
  const handleTimeoutFail = async () => {
    setStatusState('processing');
    setErrorMsg('');
    try {
      const res = await api.post(`/orders/${order.id}/simulate-fail`);
      setStatusState('failed');
      setErrorMsg(res.data?.message || 'Batas waktu pembayaran 30 detik telah habis. Pesanan dibatalkan otomatis.');
      if (res.data?.data) {
        // Simpan data order terbaru agar siap di-refresh saat modal ditutup
        order._failedUpdated = res.data.data;
      }
    } catch (err) {
      setStatusState('failed');
      setErrorMsg('Batas waktu pembayaran habis. Transaksi gagal dan dibatalkan.');
    }
  };

  const handleCopyVA = () => {
    navigator.clipboard?.writeText(vaNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const progressPct = Math.round((secondsLeft / 30) * 100);
  const isUrgent = secondsLeft <= 10;

  return (
    <div className="modal-overlay" onClick={statusState === 'processing' ? undefined : onClose}>
      <div className="modal-content" style={{ maxWidth: '500px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header" style={{ marginBottom: '12px' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--wise-accent-positive)' }}>
              SADAYA PAY GATEWAY
            </div>
            <h3 className="modal-title" style={{ marginTop: '2px' }}>Simulasi Payment Gateway</h3>
          </div>
          {statusState !== 'processing' && (
            <button
              className="modal-close"
              onClick={() => {
                if (statusState === 'failed' && order._failedUpdated) {
                  onPaymentSuccess(order._failedUpdated);
                }
                onClose();
              }}
            >
              &times;
            </button>
          )}
        </div>

        {/* Live Countdown Banner */}
        {statusState === 'pending' && (
          <div style={{
            background: isUrgent ? '#FEF2F2' : '#F0FBF0',
            border: `1px solid ${isUrgent ? '#FECACA' : 'rgba(22, 51, 0, 0.16)'}`,
            borderRadius: '16px',
            padding: '14px 16px',
            marginBottom: '16px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12.5px', fontWeight: 700, color: isUrgent ? '#B91C1C' : 'var(--wise-surface-forest)' }}>
                Selesaikan Pembayaran Dalam
              </span>
              <span style={{
                fontSize: '16px',
                fontWeight: 900,
                fontVariantNumeric: 'tabular-nums',
                color: isUrgent ? '#DC2626' : 'var(--wise-surface-forest)',
                background: '#FFFFFF',
                padding: '3px 12px',
                borderRadius: '9999px',
                border: `1px solid ${isUrgent ? '#FCA5A5' : 'rgba(22, 51, 0, 0.2)'}`,
              }}>
                00:{String(secondsLeft).padStart(2, '0')}
              </span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'rgba(0,0,0,0.08)', borderRadius: '9999px', overflow: 'hidden' }}>
              <div style={{
                width: `${progressPct}%`,
                height: '100%',
                background: isUrgent ? '#DC2626' : 'var(--wise-surface-forest)',
                transition: 'width 0.95s linear',
              }} />
            </div>
          </div>
        )}

        {/* Paid Success State */}
        {statusState === 'paid' && (
          <div style={{
            background: '#ECFDF5',
            border: '1px solid #6EE7B7',
            borderRadius: '16px',
            padding: '22px',
            textAlign: 'center',
            marginBottom: '16px',
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '9999px',
              background: '#059669',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '10px',
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#065F46' }}>
              Pembayaran Berhasil Dikonfirmasi!
            </div>
            <div style={{ fontSize: '13px', color: '#047857', marginTop: '4px' }}>
              Pesanan Anda segera diteruskan ke penjual. Mengalihkan ke Pesanan Saya...
            </div>
          </div>
        )}

        {/* Timeout Failed State */}
        {statusState === 'failed' && (
          <div style={{
            background: '#FEF2F2',
            border: '1px solid #FECACA',
            borderRadius: '16px',
            padding: '22px',
            textAlign: 'center',
            marginBottom: '16px',
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '9999px',
              background: '#DC2626',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '10px',
              fontSize: '22px',
              fontWeight: 900,
            }}>
              !
            </div>
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#991B1B' }}>
              Pembayaran Gagal (Waktu Habis)
            </div>
            <div style={{ fontSize: '13px', color: '#B91C1C', marginTop: '6px', lineHeight: 1.5 }}>
              {errorMsg}
            </div>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '16px' }}
              onClick={() => {
                onPaymentSuccess(order._failedUpdated || order);
                onClose();
              }}
            >
              Tutup &amp; Lihat Daftar Pesanan
            </button>
          </div>
        )}

        {/* Order & Total Summary */}
        <div style={{ background: '#FFFFFF', padding: '18px 20px', borderRadius: '16px', border: '1px solid var(--wise-border-hairline)', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '13px', color: 'var(--wise-text-secondary)' }}>Nomor Pesanan</span>
            <strong style={{ fontSize: '13px', color: 'var(--wise-text-primary)' }}>{order.nomor_pesanan}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '13px', color: 'var(--wise-text-secondary)' }}>Produk</span>
            <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--wise-text-primary)' }}>{order.product?.nama_produk} ({order.kuantitas} unit)</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '13px', color: 'var(--wise-text-secondary)' }}>Metode</span>
            <strong style={{ fontSize: '13px', color: 'var(--wise-surface-forest)' }}>{metode}</strong>
          </div>
          <div style={{ borderTop: '1px solid var(--wise-border-hairline)', paddingTop: '12px', marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--wise-text-primary)' }}>Total Tagihan</span>
            <span style={{ fontSize: '22px', fontWeight: '900', color: 'var(--wise-text-primary)' }}>
              Rp {total.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {/* Gateway Payment Details (QRIS or Virtual Account) */}
        {statusState === 'pending' && (
          <div style={{ background: '#F8FAF8', border: '1px solid var(--wise-border-hairline)', borderRadius: '16px', padding: '16px', marginBottom: '16px' }}>
            {isQRIS ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--wise-text-secondary)', marginBottom: '10px' }}>
                  Scan QRIS untuk Membayar
                </div>
                <div style={{
                  display: 'inline-block',
                  background: '#FFFFFF',
                  padding: '12px',
                  borderRadius: '14px',
                  border: '1px solid var(--wise-border-hairline)',
                  marginBottom: '8px',
                }}>
                  <svg width="128" height="128" viewBox="0 0 24 24" fill="none" stroke="#0E0F0C" strokeWidth="1.6">
                    <rect x="3" y="3" width="6" height="6" />
                    <rect x="15" y="3" width="6" height="6" />
                    <rect x="3" y="15" width="6" height="6" />
                    <path d="M12 3v3M12 9v3M3 12h3M9 12h6M18 12h3M12 15v6M15 15h3v3M18 21h3M15 21h1" />
                  </svg>
                </div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--wise-surface-forest)' }}>
                  SADAYA PANGAN LOKAL • NMID: ID1029384756
                </div>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--wise-text-secondary)', marginBottom: '6px' }}>
                  Nomor Virtual Account ({metode})
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', background: '#FFFFFF', padding: '10px 14px', borderRadius: '12px', border: '1px solid var(--wise-border-hairline)' }}>
                  <span style={{ fontSize: '17px', fontWeight: 900, letterSpacing: '0.04em', color: 'var(--wise-text-primary)' }}>
                    {vaNumber}
                  </span>
                  <button
                    type="button"
                    className="wise-btn-glass"
                    onClick={handleCopyVA}
                    style={{ height: '30px', padding: '0 12px', fontSize: '12px' }}
                  >
                    {copied ? 'Tersalin' : 'Salin'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {errorMsg && statusState !== 'failed' && (
          <div style={{ background: '#fee2e2', color: '#991b1b', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '12px' }}>
            {errorMsg}
          </div>
        )}

        {(statusState === 'pending' || statusState === 'processing') && (
          <button
            type="button"
            className="btn btn-primary btn-lg"
            style={{ width: '100%' }}
            onClick={handleConfirmPayment}
            disabled={statusState === 'processing' || secondsLeft <= 0}
          >
            {statusState === 'processing' ? 'Memverifikasi Pembayaran...' : 'Konfirmasi / Cek Status Pembayaran'}
          </button>
        )}
      </div>
    </div>
  );
}
