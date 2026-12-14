import React, { useState, useRef, useEffect } from 'react';
import api from '../api';
import AvatarCropModal from '../components/AvatarCropModal';
import WiseSelect from '../components/WiseSelect';
import { sadayaToast, sadayaConfirm } from '../components/SadayaNotify';
import SearchableSelect from '../components/SearchableSelect';
import { INDONESIA_REGIONS } from '../data/indonesiaRegions';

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

  // Daftar Alamat Tersimpan (Lihat Alamat)
  const [addresses, setAddresses] = useState(Array.isArray(user?.addresses) ? user.addresses : []);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [addrForm, setAddrForm] = useState({
    label: 'Rumah',
    kota_kabupaten: '',
    kecamatan: '',
    kode_pos: '',
    alamat_lengkap: '',
    is_default: false,
  });
  const [addrLoading, setAddrLoading] = useState(false);
  const [addrError, setAddrError] = useState('');

  // Upgrade Pembeli -> Penjual (Buka Lapak dengan 1 akun yang sama)
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [upgradeForm, setUpgradeForm] = useState({
    nama_toko: '',
    alamat_toko: user?.alamat || '',
    nama_bank: 'BCA',
    nomor_rekening: '',
  });
  const [upgradeLoading, setUpgradeLoading] = useState(false);
  const [upgradeError, setUpgradeError] = useState('');

  const handleUpgradeToSeller = async (e) => {
    e.preventDefault();
    setUpgradeError('');
    setUpgradeLoading(true);
    try {
      const res = await api.post('/user/upgrade-seller', upgradeForm);
      syncUpdatedUser(res.data.user);
      setIsUpgradeModalOpen(false);
      setMsg({ type: 'success', text: res.data.message || 'Lapak berhasil didaftarkan!' });
    } catch (err) {
      setUpgradeError(err.response?.data?.message || 'Gagal mendaftarkan lapak penjual.');
    } finally {
      setUpgradeLoading(false);
    }
  };

  const fetchAddresses = async () => {
    try {
      const res = await api.get('/user/addresses');
      setAddresses(res.data.data || []);
    } catch (err) {
      // ignore
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const syncUpdatedUser = (updatedUser) => {
    if (!updatedUser) return;
    localStorage.setItem('sadaya_user', JSON.stringify(updatedUser));
    setAddresses(Array.isArray(updatedUser.addresses) ? updatedUser.addresses : []);
    setAlamat(updatedUser.alamat || '');
    setLatitude(updatedUser.latitude || '');
    setLongitude(updatedUser.longitude || '');
    onUserUpdated(updatedUser);
  };

  const openAddAddressModal = () => {
    setEditingAddress(null);
    setAddrForm({
      label: addresses.length === 0 ? 'Rumah' : '',
      kota_kabupaten: '',
      kecamatan: '',
      kode_pos: '',
      alamat_lengkap: '',
      is_default: addresses.length === 0,
    });
    setAddrError('');
    setIsAddressModalOpen(true);
  };

  const openEditAddressModal = (addr) => {
    setEditingAddress(addr);
    setAddrForm({
      label: addr.label || 'Rumah',
      kota_kabupaten: addr.kota_kabupaten || '',
      kecamatan: addr.kecamatan || '',
      kode_pos: addr.kode_pos || '',
      alamat_lengkap: addr.alamat_lengkap || '',
      is_default: Boolean(addr.is_default),
    });
    setAddrError('');
    setIsAddressModalOpen(true);
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    setAddrError('');

    if (!addrForm.label.trim()) {
      setAddrError('Nama / label alamat wajib diisi (contoh: Rumah, Kantor).');
      return;
    }
    if (!addrForm.kota_kabupaten || !addrForm.kecamatan) {
      setAddrError('Silakan pilih Kota / Kabupaten dan Kecamatan.');
      return;
    }
    if (addrForm.kode_pos && addrForm.kode_pos.length !== 5) {
      setAddrError('Kode pos harus terdiri dari 5 digit angka.');
      return;
    }

    const regionObj = INDONESIA_REGIONS.find((r) => r.name === addrForm.kota_kabupaten);
    const payload = {
      label: addrForm.label.trim(),
      kota_kabupaten: addrForm.kota_kabupaten,
      kecamatan: addrForm.kecamatan,
      kode_pos: addrForm.kode_pos || null,
      alamat_lengkap: addrForm.alamat_lengkap.trim(),
      latitude: regionObj ? regionObj.lat : null,
      longitude: regionObj ? regionObj.lng : null,
      is_default: addrForm.is_default,
    };

    setAddrLoading(true);
    try {
      let res;
      if (editingAddress) {
        res = await api.put(`/user/addresses/${editingAddress.id}`, payload);
      } else {
        res = await api.post('/user/addresses', payload);
      }
      if (res.data.user) {
        syncUpdatedUser(res.data.user);
      } else {
        await fetchAddresses();
      }
      setIsAddressModalOpen(false);
    } catch (err) {
      setAddrError(err.response?.data?.message || 'Gagal menyimpan alamat.');
    } finally {
      setAddrLoading(false);
    }
  };

  const handleSetDefaultAddress = async (addrId) => {
    try {
      const res = await api.post(`/user/addresses/${addrId}/default`);
      if (res.data.user) {
        syncUpdatedUser(res.data.user);
      }
    } catch (err) {
      sadayaToast.error(err.response?.data?.message || 'Gagal mengubah alamat utama.');
    }
  };

  const handleDeleteAddress = async (addrId) => {
    if (!(await sadayaConfirm('Hapus alamat ini dari daftar alamat tersimpan?', { danger: true, confirmText: 'Ya, Hapus' }))) return;
    try {
      const res = await api.delete(`/user/addresses/${addrId}`);
      if (res.data.user) {
        syncUpdatedUser(res.data.user);
      }
    } catch (err) {
      sadayaToast.error(err.response?.data?.message || 'Gagal menghapus alamat.');
    }
  };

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

          <div className="responsive-grid-2" style={{ gap: '12px' }}>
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

          <div className="responsive-grid-2" style={{ gap: '12px' }}>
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

              <div className="responsive-grid-2" style={{ gap: '12px' }}>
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

      {/* PANEL LIHAT & KELOLA ALAMAT TERSIMPAN */}
      <div className="card" style={{ padding: '32px', marginTop: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--wise-accent-positive)', marginBottom: '4px' }}>
              BUKU ALAMAT PENGIRIMAN
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--wise-text-primary)' }}>
              Lihat Alamat Tersimpan ({addresses.length})
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--wise-text-secondary)', marginTop: '2px' }}>
              Kelola alamat pengiriman Anda. Alamat berlabel <strong>Utama</strong> otomatis dipakai sebagai lokasi katalog terdekat.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={openAddAddressModal}
          >
            + Tambah Alamat Baru
          </button>
        </div>

        {addresses.length === 0 ? (
          <div style={{ background: '#F8FAF8', border: '1px solid var(--wise-border-hairline)', borderRadius: '16px', padding: '24px', textAlign: 'center', color: 'var(--wise-text-secondary)', fontSize: '13.5px' }}>
            Belum ada alamat tersimpan. Klik <strong>+ Tambah Alamat Baru</strong> untuk menyimpan alamat pengiriman Anda.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {addresses.map((addr) => (
              <div
                key={addr.id}
                style={{
                  padding: '16px 18px',
                  borderRadius: '16px',
                  border: addr.is_default ? '2px solid var(--wise-surface-forest)' : '1px solid var(--wise-border-hairline)',
                  background: addr.is_default ? '#F9FCF8' : '#FFFFFF',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '14px',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: 1, minWidth: '220px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '15px', fontWeight: 800, color: 'var(--wise-text-primary)' }}>
                      {addr.label}
                    </span>
                    {addr.is_default && (
                      <span style={{
                        fontSize: '10.5px',
                        fontWeight: 800,
                        background: 'var(--wise-surface-forest)',
                        color: 'var(--wise-accent-lime)',
                        padding: '2px 10px',
                        borderRadius: '9999px',
                      }}>
                        UTAMA
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '13.5px', color: 'var(--wise-text-primary)', lineHeight: 1.45 }}>
                    {addr.alamat_lengkap}
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--wise-text-secondary)', marginTop: '3px' }}>
                    Kec. {addr.kecamatan}, {addr.kota_kabupaten} {addr.kode_pos ? `(${addr.kode_pos})` : ''}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  {!addr.is_default && (
                    <button
                      type="button"
                      className="wise-btn-glass"
                      style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                      onClick={() => handleSetDefaultAddress(addr.id)}
                    >
                      Jadikan Utama
                    </button>
                  )}
                  <button
                    type="button"
                    className="wise-btn-glass"
                    style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                    onClick={() => openEditAddressModal(addr)}
                  >
                    Edit / Rename
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteAddress(addr.id)}
                    style={{
                      height: '32px',
                      padding: '0 12px',
                      borderRadius: '9999px',
                      border: '1px solid #fecaca',
                      background: '#fef2f2',
                      color: '#b91c1c',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Fitur Buka Lapak untuk Pembeli (1 Akun Bisa Beli & Jual) */}
      {user?.role === 'pembeli' && (
        <div className="card" style={{
          marginTop: '24px',
          background: 'linear-gradient(135deg, #F4FAF0 0%, #ECF9F9 100%)',
          border: '1px solid rgba(22, 51, 0, 0.16)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <div style={{ flex: '1 1 300px' }}>
            <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--wise-accent-positive)', marginBottom: '4px' }}>
              SATU AKUN UNTUK BELANJA &amp; BERJUALAN
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 900, color: 'var(--wise-text-primary)', marginBottom: '6px' }}>
              Ingin Menjual Hasil Panen di Sadaya?
            </h3>
            <p style={{ fontSize: '13.5px', color: 'var(--wise-text-secondary)', lineHeight: 1.55 }}>
              Aktifkan lapak penjual langsung menggunakan email yang sama. Anda tetap bisa berbelanja kebutuhan pangan sambil mengelola lapak jualan sendiri.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setUpgradeForm({
                nama_toko: '',
                alamat_toko: user?.alamat || '',
                nama_bank: 'BCA',
                nomor_rekening: '',
              });
              setUpgradeError('');
              setIsUpgradeModalOpen(true);
            }}
          >
            + Buka Lapak Penjual
          </button>
        </div>
      )}

      {/* Modal Buka Lapak Penjual */}
      {isUpgradeModalOpen && (
        <div className="modal-overlay" onClick={() => setIsUpgradeModalOpen(false)}>
          <div className="modal-content" style={{ maxWidth: '520px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Buka Lapak Penjual Sadaya</h3>
              <button type="button" className="modal-close" onClick={() => setIsUpgradeModalOpen(false)}>&times;</button>
            </div>

            {upgradeError && (
              <div style={{ background: '#fee2e2', border: '1px solid #f87171', color: '#991b1b', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '14px' }}>
                {upgradeError}
              </div>
            )}

            <p style={{ fontSize: '13px', color: 'var(--wise-text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
              Lengkapi data lapak Anda. Setelah dikirim, tim Admin Sadaya akan memverifikasi lapak Anda sebelum produk dapat tayang di katalog.
            </p>

            <form onSubmit={handleUpgradeToSeller}>
              <div className="form-group">
                <label className="form-label">Nama Toko / Lapak</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  placeholder="Contoh: Kebun Segar Cibiru"
                  value={upgradeForm.nama_toko}
                  onChange={(e) => setUpgradeForm((f) => ({ ...f, nama_toko: e.target.value }))}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Alamat Toko / Kebun</label>
                <textarea
                  rows="2"
                  required
                  className="form-control"
                  placeholder="Alamat lengkap lokasi panen / pengiriman toko"
                  value={upgradeForm.alamat_toko}
                  onChange={(e) => setUpgradeForm((f) => ({ ...f, alamat_toko: e.target.value }))}
                />
              </div>

              <div className="responsive-grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Nama Bank Pencairan</label>
                  <select
                    className="form-control"
                    value={upgradeForm.nama_bank}
                    onChange={(e) => setUpgradeForm((f) => ({ ...f, nama_bank: e.target.value }))}
                  >
                    <option value="BCA">BCA</option>
                    <option value="BRI">BRI</option>
                    <option value="BNI">BNI</option>
                    <option value="Mandiri">Bank Mandiri</option>
                    <option value="BSI">BSI</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Nomor Rekening</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="Nomor rekening aktif"
                    value={upgradeForm.nomor_rekening}
                    onChange={(e) => setUpgradeForm((f) => ({ ...f, nomor_rekening: e.target.value }))}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsUpgradeModalOpen(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={upgradeLoading}>
                  {upgradeLoading ? 'Mendaftarkan...' : 'Aktifkan Lapak Penjual'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tambah / Edit Alamat */}
      {isAddressModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddressModalOpen(false)}>
          <div className="modal-content" style={{ maxWidth: '520px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {editingAddress ? 'Ubah / Rename Alamat' : 'Tambah Alamat Baru'}
              </h3>
              <button type="button" className="modal-close" onClick={() => setIsAddressModalOpen(false)}>&times;</button>
            </div>

            {addrError && (
              <div style={{ background: '#fee2e2', border: '1px solid #f87171', color: '#991b1b', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '14px' }}>
                {addrError}
              </div>
            )}

            <form onSubmit={handleSaveAddress}>
              <div className="responsive-grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Nama / Label Alamat</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="Rumah, Kantor, Katering..."
                    value={addrForm.label}
                    onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Kode Pos</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    required
                    className="form-control"
                    placeholder="5 digit angka"
                    value={addrForm.kode_pos}
                    onChange={(e) => setAddrForm({ ...addrForm, kode_pos: e.target.value.replace(/\D/g, '').slice(0, 5) })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Kota / Kabupaten</label>
                  <SearchableSelect
                    value={addrForm.kota_kabupaten}
                    onChange={(val) => setAddrForm({ ...addrForm, kota_kabupaten: val, kecamatan: '' })}
                    options={INDONESIA_REGIONS.map((r) => r.name)}
                    placeholder="Pilih Kota / Kab."
                    searchPlaceholder="Cari kota atau kabupaten..."
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Kecamatan</label>
                  <SearchableSelect
                    value={addrForm.kecamatan}
                    onChange={(val) => setAddrForm({ ...addrForm, kecamatan: val })}
                    options={(INDONESIA_REGIONS.find((r) => r.name === addrForm.kota_kabupaten)?.kecamatan) || []}
                    placeholder={addrForm.kota_kabupaten ? 'Pilih Kecamatan' : 'Pilih kota dulu'}
                    searchPlaceholder="Cari kecamatan..."
                    disabled={!addrForm.kota_kabupaten}
                    allowCustom
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Detail Alamat Lengkap</label>
                <textarea
                  required
                  className="form-control"
                  rows="2"
                  placeholder="Nama jalan, nomor rumah, RT/RW, atau patokan"
                  value={addrForm.alamat_lengkap}
                  onChange={(e) => setAddrForm({ ...addrForm, alamat_lengkap: e.target.value })}
                ></textarea>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, color: 'var(--wise-text-primary)', marginBottom: '18px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={addrForm.is_default}
                  onChange={(e) => setAddrForm({ ...addrForm, is_default: e.target.checked })}
                />
                <span>Jadikan sebagai alamat utama (default pengiriman)</span>
              </label>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsAddressModalOpen(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={addrLoading}>
                  {addrLoading ? 'Menyimpan...' : 'Simpan Alamat'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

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
