import React, { useState, useRef, useEffect } from 'react';

const VIEW_SIZE = 280;
const OUTPUT_SIZE = 300;

export default function AvatarCropModal({ isOpen, imageSrc, onClose, onConfirm }) {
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

  const baseScale = imgObj ? VIEW_SIZE / Math.min(imgObj.width, imgObj.height) : 1;
  const currentScale = baseScale * zoom;
  const renderedWidth = imgObj ? imgObj.width * currentScale : VIEW_SIZE;
  const renderedHeight = imgObj ? imgObj.height * currentScale : VIEW_SIZE;

  const clampOffset = (nx, ny, targetZoom = zoom) => {
    if (!imgObj) return { x: 0, y: 0 };
    const s = baseScale * targetZoom;
    const rw = imgObj.width * s;
    const rh = imgObj.height * s;
    const maxX = Math.max(0, (rw - VIEW_SIZE) / 2);
    const maxY = Math.max(0, (rh - VIEW_SIZE) / 2);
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
    canvas.width = OUTPUT_SIZE;
    canvas.height = OUTPUT_SIZE;
    const ctx = canvas.getContext('2d');

    const ratio = OUTPUT_SIZE / VIEW_SIZE;
    const rw = renderedWidth * ratio;
    const rh = renderedHeight * ratio;
    const dx = (OUTPUT_SIZE - rw) / 2 + offset.x * ratio;
    const dy = (OUTPUT_SIZE - rh) / 2 + offset.y * ratio;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
    ctx.drawImage(imgObj, dx, dy, rw, rh);

    const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.88);
    onConfirm(croppedDataUrl);
  };

  return (
    <div
      className="modal-overlay"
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
        style={{ maxWidth: '440px', padding: '28px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header" style={{ marginBottom: '12px' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--wise-accent-positive)' }}>
              EDITOR FOTO PROFIL
            </div>
            <h3 className="modal-title" style={{ marginTop: '2px' }}>
              Sesuaikan &amp; Crop Lingkaran
            </h3>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--wise-text-secondary)', marginBottom: '18px', lineHeight: 1.4 }}>
          Geser gambar untuk memposisikan wajah atau objek di tengah lingkaran, lalu atur perbesaran (zoom).
        </p>

        {/* Interactive Circular Crop Viewport */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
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
              width: `${VIEW_SIZE}px`,
              height: `${VIEW_SIZE}px`,
              overflow: 'hidden',
              background: '#0E0F0C',
              borderRadius: '16px',
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none',
              touchAction: 'none',
              border: '1px solid var(--wise-border-hairline)',
            }}
          >
            {imgObj && (
              <img
                src={imageSrc}
                alt="Crop preview"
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

            {/* Circular Cutout Overlay Mask */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '9999px',
                boxShadow: '0 0 0 9999px rgba(14, 15, 12, 0.58)',
                border: '2px solid var(--wise-accent-lime)',
                pointerEvents: 'none',
              }}
            />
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
            Batal
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleConfirm}
            style={{ height: '42px', padding: '0 24px' }}
          >
            Terapkan Foto
          </button>
        </div>
      </div>
    </div>
  );
}
