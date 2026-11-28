import React, { useState, useRef } from 'react';
import api from '../api';
import AvatarCropModal from '../components/AvatarCropModal';
import WiseSelect from '../components/WiseSelect';

export default function ProfilePage({ user, onUserUpdated }) {
  const [name, setName] = useState(user?.name || '');
  const [profilePicture, setProfilePicture] = useState(user?.profile_picture || '');
  const [cropSource, setCropSource] = useState('');
  const [isCropOpen, setIsCropOpen] = useState(false);
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [alamat, setAlamat] = useState(user?.alamat || '');
  const [latitude, setLatitude] = useState(user?.latitude || '');
  const [longitude, setLongitude] = useState(user?.longitude || '');
  const [catatanAlamat, setCatatanAlamat] = useState(user?.catatan_alamat || '');
  // Penjual
  const [namaToko, setNamaToko] = useState(user?.nama_toko || '');
  const [alamatToko, setAlamatToko] = useState(user?.alamat_toko || '');
  const [nomorRekening, setNomorRekening] = useState(user?.nomor_rekening || '');
  const [namaBank, setNamaBank] = useState(user?.nama_bank || 'BCA');
  // Password
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const fileInputRef = useRef(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMsg({ type: 'error', text: 'File harus berupa gambar (JPG, PNG, WEBP).' });
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setCropSource(event.target.result);
      setIsCropOpen(true);
      setMsg({ type: '', text: '' });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: '', text: '' });

    try {
      const payload = {
        name,
        profile_picture: profilePicture || null,
        email,
        phone,
        alamat,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        catatan_alamat: catatanAlamat,
        ...(user?.role === 'penjual' ? {
          nama_toko: namaToko,
          alamat_toko: alamatToko,
          nomor_rekening: nomorRekening,
          nama_bank: namaBank,
        } : {}),
        ...(password ? { password } : {})
      };

      const res = await api.put('/user/profile', payload);
      setMsg({ type: 'success', text: res.data.message });
      localStorage.setItem('sadaya_user', JSON.stringify(res.data.user));
      onUserUpdated(res.data.user);
      setPassword('');
    } catch (err) {
      setMsg({
        type: 'error',
        text: err.response?.data?.message || 'Gagal memperbarui profil akun.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto' }}>
      <div className="card" style={{ padding: '36px 32px' }}>
        <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--wise-accent-positive)', marginBottom: '4px' }}>
          PENGATURAN IDENTITAS PENGGUNA
        </div>
        <h2 className="wise-headline-md" style={{ fontSize: '28px', color: 'var(--wise-text-primary)', marginBottom: '6px' }}>
          PROFIL AKUN SAYA.
        </h2>
        <p className="wise-body-md" style={{ fontSize: '14px', color: 'var(--wise-text-secondary)', marginBottom: '24px' }}>
          {user?.role === 'penjual'
            ? 'Atur informasi kontak, alamat koordinat peta, nomor rekening pencairan, dan kata sandi akun Anda.'
            : 'Atur informasi kontak, alamat pengiriman, koordinat peta, dan kata sandi akun Anda.'}
        </p>

        {msg.text && (
          <div style={{
            background: msg.type === 'success' ? '#ecfdf5' : '#fee2e2',
            border: `1px solid ${msg.type === 'success' ? '#6ee7b7' : '#f87171'}`,
            color: msg.type === 'success' ? '#065f46' : '#991b1b',
            padding: '12px 14px',
            borderRadius: '8px',
            fontSize: '13px',
            marginBottom: '18px',
          }}>
            {msg.type === 'success' ? '' : '⚠ '} {msg.text}
          </div>
        )}

        <form onSubmit={handleUpdate}>
          {/* Pengaturan Foto Profil */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            padding: '20px',
            background: '#F9FCF8',
            borderRadius: '16px',
            border: '1px solid var(--wise-border-hairline)',
            marginBottom: '24px',
            flexWrap: 'wrap',
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '9999px',
              overflow: 'hidden',
              background: 'var(--wise-surface-muted)',
              color: 'var(--wise-surface-forest)',
              border: '2px solid var(--wise-border-hairline)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              {profilePicture ? (
                <img
                  src={profilePicture}
                  alt="Foto Profil"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              ) : (
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              )}
            </div>

            <div style={{ flex: 1, minWidth: '200px' }}>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--wise-text-primary)', marginBottom: '4px' }}>
                Foto Profil Akun
              </div>
              <div style={{ fontSize: '12px', color: 'var(--wise-text-secondary)', marginBottom: '12px', lineHeight: 1.4 }}>
                Format JPG, PNG, atau WEBP. Gambar otomatis dipotong persegi dan dikompresi ringan.
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  style={{ display: 'none' }}
                />
                <button
                  type="button"
                  className="wise-btn-glass"
                  onClick={() => fileInputRef.current?.click()}
                  style={{ height: '36px', fontSize: '13px', padding: '0 16px' }}
                >
                  {profilePicture ? 'Ganti Foto Profil' : 'Unggah Foto Profil'}
                </button>
                {profilePicture && (
                  <button
                    type="button"
                    onClick={() => {
                      setProfilePicture('');
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    style={{
                      height: '36px',
                      padding: '0 14px',
                      borderRadius: '9999px',
                      border: '1px solid #fecaca',
                      background: '#fef2f2',
                      color: '#b91c1c',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Hapus Foto
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Peran Akun</label>
            <input
              type="text"
              disabled
              className="form-control"
              style={{ background: '#f1f5f9', fontWeight: '700' }}
              value={user?.role?.toUpperCase()}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Nama Lengkap</label>
              <input
                type="text"
                required
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Akun (Login)</label>
              <input
                type="email"
                required
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Nomor Telepon / WhatsApp</label>
            <input
              type="text"
              className="form-control"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Alamat Lengkap</label>
            <textarea
              className="form-control"
              rows="2"
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
            ></textarea>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Latitude Lokasi</label>
              <input
                type="number"
                step="any"
                className="form-control"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Longitude Lokasi</label>
              <input
                type="number"
                step="any"
                className="form-control"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
              />
            </div>
          </div>

          {user?.role === 'penjual' && (
            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0', margin: '20px 0' }}>
              <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px' }}>
                Pengaturan Lapak &amp; Rekening Pencairan Penjual
              </h4>

              <div className="form-group">
                <label className="form-label">Nama Toko / Lapak</label>
                <input
                  type="text"
                  className="form-control"
                  value={namaToko}
                  onChange={(e) => setNamaToko(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Alamat Lapak / Kebun</label>
                <input
                  type="text"
                  className="form-control"
                  value={alamatToko}
                  onChange={(e) => setAlamatToko(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Nama Bank</label>
                  <WiseSelect
                    value={namaBank}
                    onChange={(val) => setNamaBank(val)}
                    options={[
                      { value: 'BCA', label: 'BCA' },
                      { value: 'Bank Mandiri', label: 'Bank Mandiri' },
                      { value: 'BRI', label: 'BRI' },
                      { value: 'BNI', label: 'BNI' },
                      { value: 'BSI', label: 'BSI' },
                    ]}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Nomor Rekening</label>
                  <input
                    type="text"
                    className="form-control"
                    value={nomorRekening}
                    onChange={(e) => setNomorRekening(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="form-group" style={{ marginTop: '16px' }}>
            <label className="form-label">Ganti Kata Sandi (Kosongkan jika tidak diubah)</label>
            <input
              type="password"
              className="form-control"
              placeholder="Masukkan password baru minimal 6 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
            disabled={loading}
          >
            {loading ? 'Menyimpan Perubahan...' : 'Simpan Perubahan Akun'}
          </button>
        </form>
      </div>

      <AvatarCropModal
        isOpen={isCropOpen}
        imageSrc={cropSource}
        onClose={() => {
          setIsCropOpen(false);
          setCropSource('');
        }}
        onConfirm={(croppedDataUrl) => {
          setProfilePicture(croppedDataUrl);
          setIsCropOpen(false);
          setCropSource('');
          setMsg({ type: '', text: '' });
        }}
      />
    </div>
  );
}
