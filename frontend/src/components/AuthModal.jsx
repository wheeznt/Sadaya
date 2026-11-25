import React, { useState } from 'react';
import api from '../api';

// Ikon Mata Standar (SVG) seperti web modern
function EyeIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block' }}
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block' }}
    >
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess, defaultTab = 'login' }) {
  const [isLoginTab, setIsLoginTab] = useState(defaultTab === 'login');
  const [role, setRole] = useState('pembeli');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [alamat, setAlamat] = useState('');
  // Seller specific
  const [namaToko, setNamaToko] = useState('');
  const [alamatToko, setAlamatToko] = useState('');
  const [nomorRekening, setNomorRekening] = useState('');
  const [namaBank, setNamaBank] = useState('BCA');

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await api.post('/login', { email, password });
      localStorage.setItem('sadaya_token', res.data.token);
      localStorage.setItem('sadaya_user', JSON.stringify(res.data.user));
      onAuthSuccess(res.data.user);
      onClose();
    } catch (err) {
      if (!err.response) {
        setErrorMsg('Tidak dapat terhubung ke server backend (port 8000). Pastikan backend Laravel sedang berjalan.');
      } else {
        setErrorMsg(err.response?.data?.message || 'Gagal login. Periksa email dan password.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const payload = {
        name,
        email,
        password,
        phone,
        role,
        alamat,
        ...(role === 'penjual' ? {
          nama_toko: namaToko,
          alamat_toko: alamatToko,
          nomor_rekening: nomorRekening,
          nama_bank: namaBank,
        } : {})
      };

      const res = await api.post('/register', payload);
      localStorage.setItem('sadaya_token', res.data.token);
      localStorage.setItem('sadaya_user', JSON.stringify(res.data.user));
      
      setSuccessMsg(res.data.message);
      setTimeout(() => {
        onAuthSuccess(res.data.user);
        onClose();
      }, 1000);
    } catch (err) {
      if (err.response?.data?.errors) {
        const firstErr = Object.values(err.response.data.errors)[0][0];
        setErrorMsg(firstErr);
      } else {
        setErrorMsg(err.response?.data?.message || 'Gagal registrasi. Cek kelengkapan data.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">
            {isLoginTab ? 'Masuk ke Akun Anda' : 'Registrasi Akun Baru'}
          </h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        <div className="tabs-header" style={{ marginBottom: '16px' }}>
          <button
            type="button"
            className={`tab-btn ${isLoginTab ? 'active-tab' : ''}`}
            onClick={() => { setIsLoginTab(true); setErrorMsg(''); setSuccessMsg(''); }}
          >
            Masuk (Login)
          </button>
          <button
            type="button"
            className={`tab-btn ${!isLoginTab ? 'active-tab' : ''}`}
            onClick={() => { setIsLoginTab(false); setErrorMsg(''); setSuccessMsg(''); }}
          >
            Daftar Akun Baru
          </button>
        </div>

        {errorMsg && (
          <div style={{ background: '#fee2e2', border: '1px solid #f87171', color: '#991b1b', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '14px' }}>
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div style={{ background: '#ecfdf5', border: '1px solid #6ee7b7', color: '#065f46', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '14px' }}>
            {successMsg}
          </div>
        )}

        {isLoginTab ? (
          /* FORM LOGIN */
          <form onSubmit={handleLogin}>
            {/* Quick Demo Fillers */}
            <div style={{
              background: '#F8FAF8',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '12px 14px',
              marginBottom: '18px',
            }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#475569', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Pilih Akun Demo (Otomatis Terisi):
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => { setEmail('pembeli@sadaya.id'); setPassword('password'); }}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #cbd5e1',
                    padding: '5px 12px',
                    borderRadius: '9999px',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Pembeli (pembeli@sadaya.id)
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail('tani_makmur@sadaya.id'); setPassword('password'); }}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #cbd5e1',
                    padding: '5px 12px',
                    borderRadius: '9999px',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Penjual (tani_makmur@sadaya.id)
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail('admin@sadaya.id'); setPassword('password'); }}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #cbd5e1',
                    padding: '5px 12px',
                    borderRadius: '9999px',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Admin (admin@sadaya.id)
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Pengguna</label>
              <input
                type="email"
                required
                className="form-control"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Kata Sandi</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="form-control"
                  placeholder="Minimal 6 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingRight: '42px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
                  aria-label={showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#64748b',
                    transition: 'color 0.15s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#0f172a'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#64748b'}
                >
                  {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }} disabled={loading}>
              {loading ? 'Sedang Memeriksa...' : 'Masuk Sekarang'}
            </button>
          </form>
        ) : (
          /* FORM REGISTER */
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label className="form-label">Pilih Peran Akun (SRS UC-01):</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <button
                  type="button"
                  className={`btn ${role === 'pembeli' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ fontSize: '13px', padding: '8px' }}
                  onClick={() => setRole('pembeli')}
                >
                  Pembeli Pangan
                </button>
                <button
                  type="button"
                  className={`btn ${role === 'penjual' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ fontSize: '13px', padding: '8px' }}
                  onClick={() => setRole('penjual')}
                >
                  Penjual / Petani
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Nama Lengkap</label>
              <input
                type="text"
                required
                className="form-control"
                placeholder="Nama Anda"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                required
                className="form-control"
                placeholder="email@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Kata Sandi</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="form-control"
                  placeholder="Minimal 6 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingRight: '42px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
                  aria-label={showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#64748b',
                    transition: 'color 0.15s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#0f172a'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#64748b'}
                >
                  {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Nomor WhatsApp / HP</label>
              <input
                type="text"
                className="form-control"
                placeholder="Contoh: 08123456789"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Alamat Lengkap</label>
              <textarea
                className="form-control"
                rows="2"
                placeholder="Alamat rumah / domisili"
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
              ></textarea>
            </div>

            {role === 'penjual' && (
              <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0', marginBottom: '16px' }}>
                <h4 style={{ fontSize: '13px', color: '#0f172a', marginBottom: '10px', fontWeight: '700' }}>
                  Informasi Toko Pangan & Rekening Pencairan
                </h4>
                <p style={{ fontSize: '11.5px', color: '#64748b', marginBottom: '12px' }}>
                  Catatan: Akun penjual baru akan berstatus <em>"Menunggu Verifikasi Admin"</em> sebelum dapat menambahkan produk (Aturan SRS).
                </p>

                <div className="form-group">
                  <label className="form-label">Nama Lapak / Toko Tani</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="Contoh: Toko Tani Sejahtera Cibiru"
                    value={namaToko}
                    onChange={(e) => setNamaToko(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Alamat Lapak / Kebun</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Alamat fisik lapak"
                    value={alamatToko}
                    onChange={(e) => setAlamatToko(e.target.value)}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div className="form-group">
                    <label className="form-label">Nama Bank</label>
                    <select
                      className="form-control"
                      value={namaBank}
                      onChange={(e) => setNamaBank(e.target.value)}
                    >
                      <option value="BCA">BCA</option>
                      <option value="Bank Mandiri">Bank Mandiri</option>
                      <option value="BRI">BRI</option>
                      <option value="BNI">BNI</option>
                      <option value="BSI">BSI</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Nomor Rekening</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      placeholder="Nomor rekening"
                      value={nomorRekening}
                      onChange={(e) => setNomorRekening(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }} disabled={loading}>
              {loading ? 'Mendaftarkan Akun...' : 'Daftar Akun Sekarang'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
