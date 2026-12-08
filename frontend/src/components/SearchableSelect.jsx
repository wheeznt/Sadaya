import React, { useState, useRef, useEffect } from 'react';

export default function SearchableSelect({
  value,
  onChange,
  options = [], // array of string or { value, label }
  placeholder = 'Pilih...',
  searchPlaceholder = 'Cari...',
  allowCustom = false,
  disabled = false,
  style = {},
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  const normalized = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );

  const filtered = normalized.filter((opt) =>
    opt.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const selectedObj = normalized.find((o) => o.value === value);
  const displayLabel = selectedObj ? selectedObj.label : value || placeholder;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const handlePick = (val) => {
    onChange(val);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', ...style }}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((p) => !p)}
        className="form-control"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          textAlign: 'left',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.6 : 1,
          paddingRight: '14px',
          borderColor: isOpen ? 'var(--wise-surface-forest)' : undefined,
          boxShadow: isOpen ? '0 0 0 4px rgba(159, 232, 112, 0.35)' : undefined,
        }}
      >
        <span style={{
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          fontWeight: value ? 600 : 400,
          color: value ? 'var(--wise-text-primary)' : 'var(--wise-text-tertiary)',
        }}>
          {displayLabel}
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
            width: '100%',
            minWidth: 'min(220px, calc(100vw - 32px))',
            maxWidth: 'calc(100vw - 32px)',
            background: '#FFFFFF',
            borderRadius: '20px',
            border: '1px solid rgba(22, 51, 0, 0.16)',
            boxShadow: '0 18px 40px -10px rgba(22, 51, 0, 0.18)',
            padding: '8px',
            zIndex: 350,
          }}
        >
          {/* Search Input Inside Dropdown */}
          <div style={{ marginBottom: '6px', position: 'relative' }}>
            <input
              ref={searchInputRef}
              type="text"
              className="form-control"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                height: '36px',
                padding: '6px 14px',
                fontSize: '13px',
                background: '#F6F8F6',
              }}
            />
          </div>

          <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
            {filtered.length === 0 ? (
              <div style={{ padding: '10px 12px', fontSize: '12.5px', color: 'var(--wise-text-tertiary)', textAlign: 'center' }}>
                Tidak ditemukan.
                {allowCustom && query.trim() && (
                  <button
                    type="button"
                    onClick={() => handlePick(query.trim())}
                    className="wise-btn-glass"
                    style={{ marginTop: '8px', width: '100%', justifyContent: 'center', height: '32px', fontSize: '12px' }}
                  >
                    Gunakan "{query.trim()}"
                  </button>
                )}
              </div>
            ) : (
              filtered.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handlePick(opt.value)}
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
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
