import React, { useState } from 'react';

export default function LocationModal({ isOpen, onClose, currentLocation, onUpdateLocation }) {
  const [alamat, setAlamat] = useState(currentLocation.alamat || '');
  const [lat, setLat] = useState(currentLocation.lat || -6.175392);
  const [lng, setLng] = useState(currentLocation.lng || 106.827153);
  const [detecting, setDetecting] = useState(false);

  if (!isOpen) return null;

  // Deteksi lokasi via browser Geolocation API
  const handleDetectGPS = () => {
    if (!navigator.geolocation) {
      alert('Browser Anda tidak mendukung Geolocation.');
      return;
    }
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude);
        setLng(pos.coords.longitude);
        setAlamat('Lokasi Terdeteksi Otomatis (GPS Aktif)');
        setDetecting(false);
      },
      (err) => {
        alert('Gagal mendeteksi GPS. Silakan masukkan koordinat atau alamat secara manual.');
        setDetecting(false);
      },
      { timeout: 10000 }
    );
  };

  // Preset kota-kota di Indonesia
  const presets = [
    { name: 'Jakarta Pusat', lat: -6.175392, lng: 106.827153, alamat: 'Jakarta Pusat, DKI Jakarta' },
    { name: 'Bandung', lat: -6.917464, lng: 107.619123, alamat: 'Kota Bandung, Jawa Barat' },
    { name: 'Yogyakarta', lat: -7.795580, lng: 110.369490, alamat: 'Sleman & Kota Yogyakarta, DIY' },
    { name: 'Malang / Surabaya', lat: -7.867100, lng: 112.523900, alamat: 'Batu & Malang, Jawa Timur' },
    { name: 'Medan / Berastagi', lat: 3.195000, lng: 98.508000, alamat: 'Berastagi & Medan, Sumatera Utara' },
    { name: 'Bali', lat: -8.368000, lng: 115.131000, alamat: 'Tabanan & Denpasar, Bali' },
    { name: 'Makassar', lat: -5.147665, lng: 119.432732, alamat: 'Kota Makassar, Sulawesi Selatan' },
  ];

  const handleApplyPreset = (p) => {
    setLat(p.lat);
    setLng(p.lng);
    setAlamat(p.alamat);
  };

  const handleSave = () => {
    onUpdateLocation({
      alamat: alamat || 'Lokasi Kustom Pembeli',
      lat: parseFloat(lat),
      lng: parseFloat(lng),
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Pengaturan Lokasi</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>
          Sadaya menggunakan lokasi Anda untuk menampilkan dan mengurutkan produk pangan terdekat. Jika GPS tidak aktif, Anda dapat memilih area preset atau memasukkan koordinat secara manual.
        </p>

        <div style={{ marginBottom: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleDetectGPS}
            disabled={detecting}
          >
            {detecting ? 'Mendeteksi...' : 'Deteksi GPS Perangkat Saya'}
          </button>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label className="form-label" style={{ fontSize: '12px' }}>Pilih Kota / Wilayah:</label>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {presets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                className="chip-btn"
                style={{ fontSize: '12px', padding: '5px 10px' }}
                onClick={() => handleApplyPreset(p)}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Nama Alamat / Wilayah</label>
          <input
            type="text"
            className="form-control"
            value={alamat}
            onChange={(e) => setAlamat(e.target.value)}
            placeholder="Contoh: Jakarta Selatan, Bandung, Surabaya"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div className="form-group">
            <label className="form-label">Latitude</label>
            <input
              type="number"
              step="any"
              className="form-control"
              value={lat}
              onChange={(e) => setLat(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Longitude</label>
            <input
              type="number"
              step="any"
              className="form-control"
              value={lng}
              onChange={(e) => setLng(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>Batal</button>
          <button type="button" className="btn btn-primary" onClick={handleSave}>Simpan Lokasi</button>
        </div>
      </div>
    </div>
  );
}
