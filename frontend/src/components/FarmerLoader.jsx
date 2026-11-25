import React from 'react';

/**
 * FarmerLoader Component
 * Hyper-speed character loader with geometric shapes, animated trailing wind lines,
 * moving background fazers, and an authentic Indonesian/Asian conical farmer hat (topi caping).
 * Perfectly centered and sharp presentation.
 */
export default function FarmerLoader({
  title = 'MEMUAT DATA PANGAN...',
  subtitle = 'Menghitung jarak terdekat via Radius Haversine GPS & memeriksa ketersediaan stok petani',
  badge = 'Sadaya Is On It!',
  fullScreen = false,
  minHeight = '340px',
}) {
  return (
    <div
      className={`farmer-loader-container ${fullScreen ? 'fullscreen' : ''}`}
      style={{ minHeight: fullScreen ? '100vh' : minHeight }}
    >
      {/* Background Long Fazers (Moving Horizontal Speed Lines) */}
      <div className="farmer-longfazers">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Centered Top Badge */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        margin: '0 auto 18px auto',
        background: 'rgba(22, 51, 0, 0.06)',
        border: '1px solid var(--wise-border-hairline)',
        borderRadius: '9999px',
        padding: '6px 18px',
        fontSize: '12px',
        fontWeight: 800,
        letterSpacing: '0.02em',
        color: 'var(--wise-surface-forest, #163300)',
        zIndex: 5,
      }}>
        <span style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: '#10B981',
          boxShadow: '0 0 8px #10B981',
          display: 'inline-block',
        }}></span>
        <span>{badge}</span>
      </div>

      {/* Dead-Center Character Loader Stage */}
      <div className="farmer-loader-stage">
        <div className="farmer-loader-box">
          <div className="farmer-loader">
            {/* Back Line & 4 Micro Wind Fazers */}
            <span className="body-line">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </span>

            {/* Geometric Body & Head */}
            <div className="farmer-base">
              <span></span>
              <div className="farmer-face"></div>

              {/* Topi Petani / Caping Tradisional Kerucut dengan Aksen Lime & Tali Dagu */}
              <div className="farmer-caping"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Dead-Center Text Content (Pin-Sharp & Crisp) */}
      <div style={{
        textAlign: 'center',
        width: '100%',
        maxWidth: '520px',
        margin: '12px auto 0 auto',
        zIndex: 10,
      }}>
        <div className="farmer-loader-title">
          {title}
        </div>
        <p
          style={{
            fontSize: '13.5px',
            fontWeight: 500,
            color: 'var(--wise-text-secondary, #475569)',
            textAlign: 'center',
            maxWidth: '440px',
            margin: '0 auto',
            lineHeight: 1.5,
          }}
        >
          {subtitle}
        </p>

        {/* Centered Animated Progress Bar */}
        <div
          style={{
            width: '200px',
            height: '4px',
            background: 'rgba(14, 15, 12, 0.08)',
            borderRadius: '9999px',
            margin: '18px auto 0 auto',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <div
            className="farmer-progress-bar"
            style={{
              height: '100%',
              width: '45%',
              background: 'var(--wise-surface-forest, #163300)',
              borderRadius: '9999px',
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}
