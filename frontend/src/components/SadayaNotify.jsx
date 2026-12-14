import React, { useState, useEffect } from 'react';
import sadayaLogo from '../assets/sadaya-logo.png';

// Simple pub-sub event bus so any component/page can trigger Sadaya toast or confirm without prop-drilling
const toastListeners = new Set();
const confirmListeners = new Set();

function inferType(message = '') {
  const m = String(message).toLowerCase();
  if (m.startsWith('gagal') || m.includes('tidak valid') || m.includes('ditolak') || m.includes('error') || m.includes('tidak mendukung')) {
    return 'error';
  }
  if (m.startsWith('silakan') || m.startsWith('perhatian') || m.includes('menunggu')) {
    return 'info';
  }
  return 'success';
}

export const sadayaToast = {
  show(message, type) {
    const resolvedType = type || inferType(message);
    const item = {
      id: Date.now() + Math.random(),
      message: String(message || ''),
      type: resolvedType,
    };
    toastListeners.forEach((fn) => fn(item));
  },
  success(message) {
    this.show(message, 'success');
  },
  error(message) {
    this.show(message, 'error');
  },
  info(message) {
    this.show(message, 'info');
  },
};

export function sadayaConfirm(message, options = {}) {
  return new Promise((resolve) => {
    const payload = {
      title: options.title || 'Konfirmasi Sadaya',
      message: String(message || ''),
      confirmText: options.confirmText || 'Ya, Lanjutkan',
      cancelText: options.cancelText || 'Batal',
      danger: Boolean(options.danger),
      resolve,
    };
    confirmListeners.forEach((fn) => fn(payload));
  });
}

const TYPE_META = {
  success: {
    label: 'SADAYA • BERHASIL',
    accentBg: 'var(--wise-surface-forest, #163300)',
    accentColor: 'var(--wise-accent-lime, #9FE870)',
    barColor: '#163300',
    borderColor: 'rgba(22, 51, 0, 0.16)',
  },
  error: {
    label: 'SADAYA • PERHATIAN',
    accentBg: '#FEF2F2',
    accentColor: '#DC2626',
    barColor: '#DC2626',
    borderColor: 'rgba(220, 38, 38, 0.22)',
  },
  info: {
    label: 'SADAYA • INFO',
    accentBg: '#ECF9F9',
    accentColor: '#008026',
    barColor: '#008026',
    borderColor: 'rgba(0, 128, 38, 0.18)',
  },
};

export default function SadayaNotifyHost() {
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);

  useEffect(() => {
    const onToast = (item) => {
      setToasts((prev) => [...prev.slice(-3), item]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== item.id));
      }, 4200);
    };
    const onConfirm = (payload) => {
      setConfirmState(payload);
    };

    toastListeners.add(onToast);
    confirmListeners.add(onConfirm);
    return () => {
      toastListeners.delete(onToast);
      confirmListeners.delete(onConfirm);
    };
  }, []);

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleConfirmChoice = (answer) => {
    if (confirmState?.resolve) {
      confirmState.resolve(answer);
    }
    setConfirmState(null);
  };

  return (
    <>
      {/* Floating Sadaya Toast Stack */}
      <div className="sadaya-toast-stack" role="status" aria-live="polite">
        {toasts.map((t) => {
          const meta = TYPE_META[t.type] || TYPE_META.success;
          return (
            <div
              key={t.id}
              className="sadaya-toast-card"
              style={{ borderColor: meta.borderColor }}
            >
              <div
                className="sadaya-toast-icon"
                style={{ background: meta.accentBg, color: meta.accentColor }}
              >
                {t.type === 'success' && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
                {t.type === 'error' && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                )}
                {t.type === 'info' && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="sadaya-toast-eyebrow">{meta.label}</div>
                <div className="sadaya-toast-message">{t.message}</div>
              </div>

              <button
                type="button"
                className="sadaya-toast-close"
                onClick={() => dismissToast(t.id)}
                aria-label="Tutup notifikasi"
              >
                &times;
              </button>

              <div
                className="sadaya-toast-progress"
                style={{ background: meta.barColor }}
              />
            </div>
          );
        })}
      </div>

      {/* Custom Sadaya Confirm Dialog */}
      {confirmState && (
        <div
          className="modal-overlay"
          style={{ zIndex: 10000 }}
          onClick={() => handleConfirmChoice(false)}
        >
          <div
            className="modal-content sadaya-confirm-card"
            style={{ maxWidth: '420px', padding: '24px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
              <img
                src={sadayaLogo}
                alt="Sadaya"
                style={{ height: '38px', width: 'auto', borderRadius: '10px', objectFit: 'contain' }}
              />
              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 800, letterSpacing: '0.06em', color: 'var(--wise-accent-positive)', textTransform: 'uppercase' }}>
                  SADAYA • KONFIRMASI
                </div>
                <h3 style={{ fontSize: '17px', fontWeight: 900, color: 'var(--wise-text-primary)', margin: 0 }}>
                  {confirmState.title}
                </h3>
              </div>
            </div>

            <p style={{ fontSize: '14px', color: 'var(--wise-text-secondary)', lineHeight: 1.55, marginBottom: '22px' }}>
              {confirmState.message}
            </p>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleConfirmChoice(false)}
              >
                {confirmState.cancelText}
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={confirmState.danger ? { background: '#DC2626', color: '#FFFFFF', borderColor: '#DC2626' } : undefined}
                onClick={() => handleConfirmChoice(true)}
              >
                {confirmState.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
