import React, { useState, useRef, useEffect } from 'react';

export default function WiseSelect({
  value,
  onChange,
  options = [],
  placeholder = 'Pilih opsi...',
  style = {},
  menuMinWidth,
  title,
  ariaLabel,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (optValue) => {
    onChange(optValue);
    setIsOpen(false);
  };

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', width: '100%', ...style }}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        title={title}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        className="form-control"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          textAlign: 'left',
          cursor: 'pointer',
          paddingRight: '14px',
          borderColor: isOpen ? 'var(--wise-surface-forest)' : undefined,
          boxShadow: isOpen ? '0 0 0 4px rgba(159, 232, 112, 0.35)' : undefined,
        }}
      >
        <span style={{
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          fontWeight: selectedOption ? 600 : 400,
          color: selectedOption ? 'var(--wise-text-primary)' : 'var(--wise-text-tertiary)',
        }}>
          {selectedOption ? (selectedOption.triggerLabel || selectedOption.label) : placeholder}
        </span>

        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            flexShrink: 0,
            color: 'var(--wise-surface-forest)',
            transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="wise-select-menu"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            minWidth: menuMinWidth || '100%',
            maxWidth: 'calc(100vw - 32px)',
            width: menuMinWidth ? 'max-content' : '100%',
            maxWidth: '320px',
            maxHeight: '240px',
            overflowY: 'auto',
            background: '#FFFFFF',
            borderRadius: '20px',
            border: '1px solid rgba(22, 51, 0, 0.16)',
            boxShadow: '0 18px 40px -10px rgba(22, 51, 0, 0.18)',
            padding: '6px',
            zIndex: 300,
          }}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => handleSelect(opt.value)}
                className={`wise-select-option ${isSelected ? 'selected' : ''}`}
              >
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {opt.label}
                </span>
                {isSelected && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: 0 }}
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
