import React, { useState, useRef, useEffect } from 'react';

const VIEW_W = 340;
const VIEW_H = 190;
const OUTPUT_W = 720;
const OUTPUT_H = 402;

export default function ProductImageCropModal({
  isOpen,
  imageSrc,
  queueInfo,
  onClose,
  onConfirm,
}) {
  const [imgObj, setImgObj] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, ox: 0, oy: 0 });

  useEffect(() => {
    if (!isOpen || !imageSrc) {
      setImgObj(null);
      return;
    }
    const img = new Image();
    img.onload = () => {
      setImgObj(img);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
    };
    img.src = imageSrc;
  }, [isOpen, imageSrc]);

  if (!isOpen || !imageSrc) return null;

  // Base scale so image covers the entire banner viewport (cover behavior)
  const baseScale = imgObj
    ? Math.max(VIEW_W / imgObj.width, VIEW_H / imgObj.height)
    : 1;
  const currentScale = baseScale * zoom;
  const renderedWidth = imgObj ? imgObj.width * currentScale : VIEW_W;
  const renderedHeight = imgObj ? imgObj.height * currentScale : VIEW_H;

  const clampOffset = (nx, ny, targetZoom = zoom) => {
    if (!imgObj) return { x: 0, y: 0 };
    const s = baseScale * targetZoom;
    const rw = imgObj.width * s;
    const rh = imgObj.height * s;
    const maxX = Math.max(0, (rw - VIEW_W) / 2);
    const maxY = Math.max(0, (rh - VIEW_H) / 2);
    return {
      x: Math.min(maxX, Math.max(-maxX, nx)),
      y: Math.min(maxY, Math.max(-maxY, ny)),
    };
  };

  const handlePointerDown = (clientX, clientY) => {
    setIsDragging(true);
    dragStartRef.current = {
      x: clientX,
      y: clientY,
      ox: offset.x,
      oy: offset.y,
    };
  };

  const handlePointerMove = (clientX, clientY) => {
    if (!isDragging) return;
    const dx = clientX - dragStartRef.current.x;
    const dy = clientY - dragStartRef.current.y;
    setOffset(clampOffset(dragStartRef.current.ox + dx, dragStartRef.current.oy + dy));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleZoomChange = (newZoom) => {
    const clampedZoom = Math.min(3, Math.max(1, newZoom));
    setZoom(clampedZoom);
    setOffset((prev) => clampOffset(prev.x, prev.y, clampedZoom));
  };

  const handleConfirm = () => {
    if (!imgObj) return;
    const canvas = document.createElement('canvas');
    canvas.width = OUTPUT_W;
    canvas.height = OUTPUT_H;
    const ctx = canvas.getContext('2d');

    const ratio = OUTPUT_W / VIEW_W;
    const rw = renderedWidth * ratio;
    const rh = renderedHeight * ratio;
    const dx = (OUTPUT_W - rw) / 2 + offset.x * ratio;
    const dy = (OUTPUT_H - rh) / 2 + offset.y * ratio;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, OUTPUT_W, OUTPUT_H);
    ctx.drawImage(imgObj, dx, dy, rw, rh);

    const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
    onConfirm(croppedDataUrl);
  };

  return (
    <div
      className="modal-overlay"
      style={{ zIndex: 1100 }}
      onClick={onClose}
      onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
      onMouseUp={handlePointerUp}
      onTouchMove={(e) => {
        if (e.touches[0]) handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={handlePointerUp}
    >
      <div
        className="modal-content"
        style={{ maxWidth: '460px', padding: '28px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header" style={{ marginBottom: '12px' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--wise-accent-positive)' }}>
              CROP BANNER PRODUK {queueInfo ? `• ${queueInfo}` : ''}
            </div>
            <h3 className="modal-title" style={{ marginTop: '2px' }}>
              Sesuaikan Posisi Gambar
            </h3>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--wise-text-secondary)', marginBottom: '18px', lineHeight: 1.4 }}>
          Geser dan atur zoom gambar agar pas dengan bingkai banner katalog produk Sadaya.
        </p>

        {/* Interactive Banner Crop Viewport */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '18px' }}>
          <div
            onMouseDown={(e) => {
              e.preventDefault();
              handlePointerDown(e.clientX, e.clientY);
            }}
            onTouchStart={(e) => {
              if (e.touches[0]) handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
            }}
            style={{
              position: 'relative',
              width: `${VIEW_W}px`,
              height: `${VIEW_H}px`,
              overflow: 'hidden',
              background: '#0E0F0C',
              borderRadius: '18px',
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none',
              touchAction: 'none',
              border: '2px solid var(--wise-surface-forest)',
              boxShadow: '0 10px 25px -8px rgba(22, 51, 0, 0.25)',
            }}
          >
            {imgObj && (
              <img
                src={imageSrc}
                alt="Crop banner preview"
                draggable={false}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: `${renderedWidth}px`,
                  height: `${renderedHeight}px`,
                  maxWidth: 'none',
                  maxHeight: 'none',
                  transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Subtle rule-of-thirds guide grid */}
            <div style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              border: '1px solid rgba(159, 232, 112, 0.45)',
              borderRadius: '16px',
            }} />
          </div>
        </div>

        {/* Zoom Controls */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: '#F6F8F6',
          padding: '12px 16px',
          borderRadius: '14px',
          border: '1px solid var(--wise-border-hairline)',
          marginBottom: '22px',
        }}>
          <button
            type="button"
            onClick={() => handleZoomChange(zoom - 0.15)}
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '9999px',
              border: '1px solid var(--wise-border-hairline)',
              background: '#FFFFFF',
              fontWeight: 800,
              cursor: 'pointer',
              flexShrink: 0,
            }}
            title="Perkecil"
          >
            -
          </button>

          <input
            type="range"
            min="1"
            max="3"
            step="0.02"
            value={zoom}
            onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
            style={{ flex: 1, accentColor: 'var(--wise-surface-forest)', cursor: 'pointer' }}
          />

          <button
            type="button"
            onClick={() => handleZoomChange(zoom + 0.15)}
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '9999px',
              border: '1px solid var(--wise-border-hairline)',
              background: '#FFFFFF',
              fontWeight: 800,
              cursor: 'pointer',
              flexShrink: 0,
            }}
            title="Perbesar"
          >
            +
          </button>

          <span style={{ fontSize: '12px', fontWeight: 700, minWidth: '42px', textAlign: 'right', color: 'var(--wise-text-secondary)' }}>
            {Math.round(zoom * 100)}%
          </span>
        </div>

        {/* Modal Actions */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="wise-btn-glass"
            onClick={onClose}
            style={{ height: '42px', padding: '0 20px' }}
          >
            Lewati / Batal
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleConfirm}
            style={{ height: '42px', padding: '0 24px' }}
          >
            Terapkan Gambar
          </button>
        </div>
      </div>
    </div>
  );
}
