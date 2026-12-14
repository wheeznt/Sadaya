import React, { useState, useEffect } from 'react';
import { INDONESIA_REGIONS, findNearestRegion } from '../data/indonesiaRegions';
import SearchableSelect from './SearchableSelect';
import { sadayaToast } from './SadayaNotify';

export default function LocationModal({ isOpen, onClose, currentLocation, user, onUpdateLocation }) {
  const [selectedKota, setSelectedKota] = useState('');
  const [selectedKecamatan, setSelectedKecamatan] = useState('');
  const [alamat, setAlamat] = useState(currentLocation.alamat || '');
  const [lat, setLat] = useState(currentLocation.lat || -6.175392);
  const [lng, setLng] = useState(currentLocation.lng || 106.827153);
  const [detecting, setDetecting] = useState(false);
  const [gpsMessage, setGpsMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setAlamat(currentLocation.alamat || '');
      setLat(currentLocation.lat || -6.175392);
      setLng(currentLocation.lng || 106.827153);
      setGpsMessage('');
    }
  }, [isOpen, currentLocation]);

  if (!isOpen) return null;

  const kotaObj = INDONESIA_REGIONS.find((r) => r.name === selectedKota);
  const kecamatanOptions = kotaObj ? kotaObj.kecamatan : [];

  const handleKotaChange = (kotaName) => {
    setSelectedKota(kotaName);
    setSelectedKecamatan('');
    const found = INDONESIA_REGIONS.find((r) => r.name === kotaName);
    if (found) {
      setLat(found.lat);
      setLng(found.lng);
      setAlamat(found.name);
    }
  };

  const handleKecamatanChange = (kecName) => {
    setSelectedKecamatan(kecName);
    if (selectedKota) {
      setAlamat(`Kec. ${kecName}, ${selectedKota}`);
    }
  };

  // Deteksi GPS + Reverse Geocoding agar menampilkan nama Kota/Kabupaten & Kecamatan asli
  const handleDetectGPS = () => {
    if (!navigator.geolocation) {
      sadayaToast.error('Browser Anda tidak mendukung fitur deteksi lokasi GPS.');
      return;
    }
    setDetecting(true);
    setGpsMessage('');

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const detectedLat = pos.coords.latitude;
        const detectedLng = pos.coords.longitude;
        setLat(detectedLat);
        setLng(detectedLng);

        let resolvedLabel = '';
        try {
          const resp = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${detectedLat}&lon=${detectedLng}&accept-language=id`
          );
          if (resp.ok) {
            const data = await resp.json();
            const addr = data.address || {};
            const kec = addr.suburb || addr.city_district || addr.district || addr.village || '';
            const kota = addr.city || addr.county || addr.town || addr.regency || addr.state_district || '';
            const prov = addr.state || '';
            const parts = [kec ? `Kec. ${kec}` : '', kota, prov].filter(Boolean);
            if (parts.length > 0) {
              resolvedLabel = parts.join(', ');
            }
          }
        } catch (err) {
          // Fallback ke dataset lokal jika offline / timeout
        }

        if (!resolvedLabel) {
          const nearest = findNearestRegion(detectedLat, detectedLng);
          resolvedLabel = nearest.name;
          setSelectedKota(nearest.name);
        }

        setAlamat(resolvedLabel);
        setGpsMessage(`Lokasi GPS terdeteksi: ${resolvedLabel}`);
        setDetecting(false);
      },
      () => {
        sadayaToast.error('Gagal mendeteksi GPS perangkat. Silakan pilih Kota/Kabupaten & Kecamatan secara manual.');
        setDetecting(false);
      },
      { timeout: 10000 }
    );
  };

  const handleApplySavedAddress = (addr) => {
    const formatted = `${addr.label} — Kec. ${addr.kecamatan}, ${addr.kota_kabupaten}`;
    onUpdateLocation({
      alamat: formatted,
      lat: parseFloat(addr.latitude || lat),
      lng: parseFloat(addr.longitude || lng),
    });
    onClose();
  };

  const handleSave = () => {
    onUpdateLocation({
      alamat: alamat || 'Lokasi Pengiriman',
      lat: parseFloat(lat),
      lng: parseFloat(lng),
    });
    onClose();
  };

  const savedAddresses = Array.isArray(user?.addresses) ? user.addresses : [];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '540px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Pengaturan Lokasi Pengiriman</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--wise-text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
          Sadaya menyesuaikan katalog pangan terdekat berdasarkan lokasi yang Anda pilih di seluruh Indonesia.
        </p>

        {/* Alamat Tersimpan dari Profil Akun */}
        {savedAddresses.length > 0 && (
          <div style={{
            background: '#F8FAF8',
            border: '1px solid var(--wise-border-hairline)',
            borderRadius: '16px',
            padding: '14px',
            marginBottom: '16px',
          }}>
            <div style={{ fontSize: '11.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--wise-surface-forest)', marginBottom: '8px' }}>
              Alamat Tersimpan Saya
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {savedAddresses.map((addr) => (
                <button
                  key={addr.id}
                  type="button"
                  onClick={() => handleApplySavedAddress(addr)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    textAlign: 'left',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid var(--wise-border-hairline)',
                    background: '#FFFFFF',
                    cursor: 'pointer',
                    gap: '10px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--wise-text-primary)' }}>
                      {addr.label} {addr.is_default && <span style={{ fontSize: '10px', background: 'var(--wise-accent-lime)', color: 'var(--wise-surface-forest)', padding: '2px 8px', borderRadius: '9999px', marginLeft: '4px' }}>Utama</span>}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--wise-text-secondary)', marginTop: '2px' }}>
                      {addr.alamat_lengkap}, Kec. {addr.kecamatan}, {addr.kota_kabupaten}
                    </div>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--wise-accent-positive)', flexShrink: 0 }}>
                    Pakai
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tombol Deteksi GPS */}
        <div style={{ marginBottom: '16px' }}>
          <button
            type="button"
            className="wise-btn-glass"
            onClick={handleDetectGPS}
            disabled={detecting}
            style={{ width: '100%', justifyContent: 'center', height: '42px', fontWeight: 700 }}
          >
            {detecting ? 'Mendeteksi Lokasi GPS...' : 'Deteksi GPS Perangkat Saya'}
          </button>
          {gpsMessage && (
            <div style={{ fontSize: '12px', color: 'var(--wise-accent-positive)', fontWeight: 600, marginTop: '6px' }}>
              {gpsMessage}
            </div>
          )}
        </div>

        {/* Pilih Kota/Kabupaten & Kecamatan Indonesia (Bisa Di-Search) */}
        <div className="responsive-grid-2" style={{ gap: '12px', marginBottom: '14px' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Kota / Kabupaten</label>
            <SearchableSelect
              value={selectedKota}
              onChange={handleKotaChange}
              options={INDONESIA_REGIONS.map((r) => r.name)}
              placeholder="Pilih Kota / Kab."
              searchPlaceholder="Cari kota atau kabupaten..."
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Kecamatan</label>
            <SearchableSelect
              value={selectedKecamatan}
              onChange={handleKecamatanChange}
              options={kecamatanOptions}
              placeholder={selectedKota ? 'Pilih Kecamatan' : 'Pilih kota dulu'}
              searchPlaceholder="Cari kecamatan..."
              disabled={!selectedKota}
              allowCustom
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Alamat / Wilayah Terpilih</label>
          <input
            type="text"
            className="form-control"
            value={alamat}
            onChange={(e) => setAlamat(e.target.value)}
            placeholder="Contoh: Kec. Menteng, Kota Jakarta Pusat"
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>Batal</button>
          <button type="button" className="btn btn-primary" onClick={handleSave}>Terapkan Lokasi</button>
        </div>
      </div>
    </div>
  );
}
