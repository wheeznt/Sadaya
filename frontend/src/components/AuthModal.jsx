import React, { useState, useEffect } from 'react';
import api from '../api';
import WiseSelect from './WiseSelect';
import SearchableSelect from './SearchableSelect';
import { INDONESIA_REGIONS } from '../data/indonesiaRegions';

const COUNTRY_CODES = [
  { code: 'ID', name: 'Indonesia', dial: '+62', min: 9, max: 13, placeholder: '81234567890' },
  { code: 'MY', name: 'Malaysia', dial: '+60', min: 8, max: 11, placeholder: '123456789' },
  { code: 'SG', name: 'Singapura', dial: '+65', min: 8, max: 8, placeholder: '81234567' },
  { code: 'TH', name: 'Thailand', dial: '+66', min: 8, max: 10, placeholder: '812345678' },
  { code: 'PH', name: 'Filipina', dial: '+63', min: 9, max: 11, placeholder: '9171234567' },
  { code: 'US', name: 'Amerika Serikat', dial: '+1', min: 10, max: 10, placeholder: '4155550132' },
  { code: 'GB', name: 'Inggris', dial: '+44', min: 9, max: 11, placeholder: '7911123456' },
  { code: 'JP', name: 'Jepang', dial: '+81', min: 9, max: 11, placeholder: '9012345678' },
  { code: 'AU', name: 'Australia', dial: '+61', min: 8, max: 10, placeholder: '412345678' },
];

// Ikon Mata Standar (SVG)
function EyeIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
      <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.05 21.22 7.21 24 12 24Z" />
      <path fill="#FBBC05" d="M5.02 14.03c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.17H1.01C.37 7.45 0 8.89 0 10.42s.37 2.97 1.01 4.25l4.01-3.14Z" />
      <path fill="#EA4335" d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.78 1.01 6.83l4.01 3.14c.98-2.95 3.73-5.22 6.98-5.22Z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
    </svg>
  );
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess, defaultTab = 'login', defaultRole = 'pembeli' }) {
  const [isLoginTab, setIsLoginTab] = useState(defaultTab === 'login');
  const [role, setRole] = useState(defaultRole);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Social OAuth continuation state
  const [socialProvider, setSocialProvider] = useState(null); // 'google' | 'apple' | 'facebook' | null
  const [socialEmail, setSocialEmail] = useState('');
  const [socialName, setSocialName] = useState('');
  const [socialAuthEnabled, setSocialAuthEnabled] = useState(true);

  // Forgot Password state (2-step)
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotStep, setForgotStep] = useState(1); // 1 = input email, 2 = input OTP + new password
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirm, setNewPasswordConfirm] = useState('');
  const [demoResetCode, setDemoResetCode] = useState('');

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [countryCode, setCountryCode] = useState('+62');
  const [phone, setPhone] = useState('');
  const [labelAlamat, setLabelAlamat] = useState('Rumah');
  const [kotaKabupaten, setKotaKabupaten] = useState('');
  const [kecamatan, setKecamatan] = useState('');
  const [kodePos, setKodePos] = useState('');
  const [alamat, setAlamat] = useState('');
  // Seller specific
  const [namaToko, setNamaToko] = useState('');
  const [alamatToko, setAlamatToko] = useState('');
  const [nomorRekening, setNomorRekening] = useState('');
  const [namaBank, setNamaBank] = useState('BCA');

  const selectedCountry = COUNTRY_CODES.find((c) => c.dial === countryCode) || COUNTRY_CODES[0];
  const selectedRegionObj = INDONESIA_REGIONS.find((r) => r.name === kotaKabupaten);
  const kecamatanList = selectedRegionObj ? selectedRegionObj.kecamatan : [];

  const resetForms = () => {
    setName('');
    setEmail('');
    setPassword('');
    setCountryCode('+62');
    setPhone('');
    setLabelAlamat('Rumah');
    setKotaKabupaten('');
    setKecamatan('');
    setKodePos('');
    setAlamat('');
    setNamaToko('');
    setAlamatToko('');
    setNomorRekening('');
    setNamaBank('BCA');
    setShowPassword(false);
    setErrorMsg('');
    setSuccessMsg('');
    setSocialProvider(null);
    setSocialEmail('');
    setSocialName('');
    setForgotMode(false);
    setForgotStep(1);
    setForgotEmail('');
    setResetToken('');
    setNewPassword('');
    setNewPasswordConfirm('');
    setDemoResetCode('');
  };

  useEffect(() => {
    if (isOpen) {
      resetForms();
      setRole(defaultRole || 'pembeli');
      setIsLoginTab(defaultTab === 'login');
    }
  }, [isOpen, defaultRole, defaultTab]);

  // Login sosial dimatikan di environment publik (mock tanpa verifikasi token),
  // jadi tombolnya disembunyikan sesuai flags dari backend.
  useEffect(() => {
    let active = true;
    api.get('/features')
      .then((res) => {
        if (active) setSocialAuthEnabled(res.data?.features?.social_auth !== false);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  if (!isOpen) return null;

  const handleClose = () => {
    resetForms();
    onClose();
  };

  const handleTabSwitch = (toLogin) => {
    resetForms();
    setIsLoginTab(toLogin);
    if (!toLogin) {
      // Utamakan register sebagai pembeli (user) terlebih dahulu
      setRole(defaultRole === 'penjual' ? 'penjual' : 'pembeli');
    }
  };

  const handlePhoneChange = (e) => {
    let digits = e.target.value.replace(/\D/g, '');
    if (countryCode === '+62' && digits.startsWith('0')) {
      digits = digits.replace(/^0+/, '');
    }
    if (digits.length > selectedCountry.max) {
      digits = digits.slice(0, selectedCountry.max);
    }
    setPhone(digits);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await api.post('/login', { email, password });
      localStorage.setItem('sadaya_token', res.data.token);
      localStorage.setItem('sadaya_user', JSON.stringify(res.data.user));
      resetForms();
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
    setErrorMsg('');
    setSuccessMsg('');

    // Validasi nomor telepon sesuai negara
    if (phone.length < selectedCountry.min || phone.length > selectedCountry.max) {
      setErrorMsg(
        `Nomor telepon untuk ${selectedCountry.name} (${selectedCountry.dial}) harus terdiri dari ${selectedCountry.min === selectedCountry.max ? selectedCountry.min : `${selectedCountry.min}–${selectedCountry.max}`} digit angka.`
      );
      return;
    }

    if (!kotaKabupaten || !kecamatan) {
      setErrorMsg('Silakan pilih Kota / Kabupaten dan Kecamatan Anda.');
      return;
    }

    if (kodePos && kodePos.length !== 5) {
      setErrorMsg('Kode pos harus terdiri dari 5 digit angka.');
      return;
    }

    setLoading(true);
    try {
      const fullPhone = `${selectedCountry.dial}${phone}`;
      const payload = {
        name,
        email,
        password,
        phone: fullPhone,
        role,
        label_alamat: labelAlamat.trim() || 'Rumah',
        kota_kabupaten: kotaKabupaten,
        kecamatan,
        kode_pos: kodePos || null,
        alamat,
        latitude: selectedRegionObj ? selectedRegionObj.lat : null,
        longitude: selectedRegionObj ? selectedRegionObj.lng : null,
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
        const createdUser = res.data.user;
        resetForms();
        onAuthSuccess(createdUser);
        onClose();
      }, 900);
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

  const handleSocialSubmit = async (e) => {
    e.preventDefault();
    if (!socialProvider) return;
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await api.post('/auth/social', {
        provider: socialProvider,
        email: socialEmail.trim(),
        name: socialName.trim(),
        role: isLoginTab ? 'pembeli' : role,
      });

      localStorage.setItem('sadaya_token', res.data.token);
      localStorage.setItem('sadaya_user', JSON.stringify(res.data.user));
      const authedUser = res.data.user;
      resetForms();
      onAuthSuccess(authedUser);
      onClose();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || `Gagal melanjutkan dengan ${socialProvider}.`);
    } finally {
      setLoading(false);
    }
  };

  const openSocialPrompt = (provider) => {
    setErrorMsg('');
    setSuccessMsg('');
    setSocialProvider(provider);
    setSocialEmail('');
    setSocialName('');
  };

  const handleForgotRequest = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);
    try {
      const res = await api.post('/forgot-password', { email: forgotEmail });
      setSuccessMsg(res.data.message || 'Kode reset 6 digit berhasil dibuat.');
      if (res.data.reset_code) {
        setDemoResetCode(res.data.reset_code);
        setResetToken(res.data.reset_code);
      }
      setForgotStep(2);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Gagal memproses permintaan reset kata sandi.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (newPassword !== newPasswordConfirm) {
      setErrorMsg('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }
    setLoading(true);
    try {
      const res = await api.post('/reset-password', {
        email: forgotEmail,
        token: resetToken.trim(),
        password: newPassword,
        password_confirmation: newPasswordConfirm,
      });
      setForgotMode(false);
      setForgotStep(1);
      setIsLoginTab(true);
      setEmail(forgotEmail);
      setPassword('');
      setDemoResetCode('');
      setSuccessMsg(res.data.message || 'Kata sandi berhasil diperbarui! Silakan login.');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Gagal mengatur ulang kata sandi.');
    } finally {
      setLoading(false);
    }
  };

  const providerLabel = socialProvider === 'google' ? 'Google' : socialProvider === 'apple' ? 'Apple' : 'Facebook';

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">
            {forgotMode
              ? 'Atur Ulang Kata Sandi'
              : socialProvider
                ? `Lanjutkan dengan ${providerLabel}`
                : isLoginTab
                  ? (role === 'penjual' ? 'Masuk Sebagai Penjual' : 'Masuk ke Akun Anda')
                  : (role === 'penjual' ? 'Daftar Sebagai Penjual' : 'Registrasi Akun Baru')}
          </h3>
          <button className="modal-close" onClick={handleClose}>&times;</button>
        </div>

        {!socialProvider && !forgotMode && (
          <div className="tabs-header" style={{ marginBottom: '16px' }}>
            <button
              type="button"
              className={`tab-btn ${isLoginTab ? 'active-tab' : ''}`}
              onClick={() => handleTabSwitch(true)}
            >
              Masuk (Login)
            </button>
            <button
              type="button"
              className={`tab-btn ${!isLoginTab ? 'active-tab' : ''}`}
              onClick={() => handleTabSwitch(false)}
            >
              Daftar Akun Baru
            </button>
          </div>
        )}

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

        {forgotMode ? (
          forgotStep === 1 ? (
            <form onSubmit={handleForgotRequest}>
              <p style={{ fontSize: '13.5px', color: 'var(--wise-text-secondary)', marginBottom: '16px', lineHeight: 1.55 }}>
                Masukkan alamat email akun Sadaya Anda untuk mendapatkan kode verifikasi 6 digit guna mengatur ulang kata sandi.
              </p>
              <div className="form-group">
                <label className="form-label">Email Terdaftar</label>
                <input
                  type="email"
                  required
                  className="form-control"
                  placeholder="nama@email.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '6px' }} disabled={loading}>
                {loading ? 'Memproses...' : 'Kirim Kode Reset'}
              </button>
              <button
                type="button"
                onClick={() => { setForgotMode(false); setErrorMsg(''); setSuccessMsg(''); }}
                style={{ width: '100%', marginTop: '10px', background: 'transparent', border: 'none', color: 'var(--wise-text-secondary)', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
              >
                ← Kembali ke Halaman Masuk
              </button>
            </form>
          ) : (
            <form onSubmit={handleResetPassword}>
              {demoResetCode && (
                <div style={{ background: '#F4FAF0', border: '1px solid rgba(22,51,0,0.18)', borderRadius: '12px', padding: '12px 14px', marginBottom: '14px', fontSize: '13px', color: '#163300' }}>
                  Kode verifikasi Anda: <strong style={{ fontSize: '16px', letterSpacing: '0.12em' }}>{demoResetCode}</strong>
                </div>
              )}
              <div className="form-group">
                <label className="form-label">Kode Verifikasi (6 Digit)</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  className="form-control"
                  placeholder="Masukkan 6 digit kode"
                  value={resetToken}
                  onChange={(e) => setResetToken(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Kata Sandi Baru</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  className="form-control"
                  placeholder="Minimal 6 karakter"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Konfirmasi Kata Sandi Baru</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  className="form-control"
                  placeholder="Ulangi kata sandi baru"
                  value={newPasswordConfirm}
                  onChange={(e) => setNewPasswordConfirm(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '6px' }} disabled={loading}>
                {loading ? 'Menyimpan...' : 'Simpan Kata Sandi Baru'}
              </button>
              <button
                type="button"
                onClick={() => { setForgotStep(1); setErrorMsg(''); setSuccessMsg(''); }}
                style={{ width: '100%', marginTop: '10px', background: 'transparent', border: 'none', color: 'var(--wise-text-secondary)', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
              >
                ← Ganti Email
              </button>
            </form>
          )
        ) : socialProvider ? (
          /* OAUTH PROVIDER CONTINUE FORM */
          <form onSubmit={handleSocialSubmit}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '14px',
              background: '#F8FAF8',
              border: '1px solid var(--wise-border-hairline)',
              marginBottom: '18px',
            }}>
              {socialProvider === 'google' && <GoogleIcon />}
              {socialProvider === 'apple' && <AppleIcon />}
              {socialProvider === 'facebook' && <FacebookIcon />}
              <div style={{ fontSize: '13px', color: 'var(--wise-text-secondary)', lineHeight: 1.4 }}>
                Masukkan akun <strong>{providerLabel}</strong> Anda untuk masuk atau mendaftar otomatis ke Sadaya.
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Nama Lengkap ({providerLabel})</label>
              <input
                type="text"
                required
                className="form-control"
                placeholder="Nama sesuai akun"
                value={socialName}
                onChange={(e) => setSocialName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email {providerLabel}</label>
              <input
                type="email"
                required
                className="form-control"
                placeholder={socialProvider === 'google' ? 'nama@gmail.com' : 'email@domain.com'}
                value={socialEmail}
                onChange={(e) => setSocialEmail(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
              <button
                type="button"
                className="wise-btn-glass"
                onClick={() => { setSocialProvider(null); setErrorMsg(''); }}
                style={{ height: '42px', padding: '0 18px' }}
              >
                Kembali
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ flex: 1, height: '42px' }}
                disabled={loading}
              >
                {loading ? 'Memproses...' : `Lanjutkan dengan ${providerLabel}`}
              </button>
            </div>
          </form>
        ) : isLoginTab ? (
          /* FORM LOGIN */
          <>
            <form onSubmit={handleLogin}>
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

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px', marginTop: '-4px' }}>
                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(true);
                    setForgotStep(1);
                    setForgotEmail(email || '');
                    setErrorMsg('');
                    setSuccessMsg('');
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--wise-accent-positive)',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  Lupa Kata Sandi?
                </button>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '4px' }} disabled={loading}>
                {loading ? 'Sedang Memeriksa...' : 'Masuk Sekarang'}
              </button>
            </form>

            {/* Social Login Divider & Buttons */}
            {socialAuthEnabled && (
            <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '20px 0 14px' }}>
              <div style={{ flex: 1, height: '1px', background: 'var(--wise-border-hairline)' }} />
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--wise-text-tertiary)' }}>
                atau masuk dengan
              </span>
              <div style={{ flex: 1, height: '1px', background: 'var(--wise-border-hairline)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              <button
                type="button"
                className="wise-btn-glass"
                onClick={() => openSocialPrompt('google')}
                style={{ height: '42px', justifyContent: 'center', gap: '8px', fontSize: '13px', fontWeight: 700 }}
              >
                <GoogleIcon />
                <span>Google</span>
              </button>
              <button
                type="button"
                className="wise-btn-glass"
                onClick={() => openSocialPrompt('apple')}
                style={{ height: '42px', justifyContent: 'center', gap: '8px', fontSize: '13px', fontWeight: 700 }}
              >
                <AppleIcon />
                <span>Apple</span>
              </button>
              <button
                type="button"
                className="wise-btn-glass"
                onClick={() => openSocialPrompt('facebook')}
                style={{ height: '42px', justifyContent: 'center', gap: '8px', fontSize: '13px', fontWeight: 700 }}
              >
                <FacebookIcon />
                <span>Facebook</span>
              </button>
            </div>
            </>
            )}
          </>
        ) : (
          /* FORM REGISTER (Utamakan Pembeli/User, Penjual via link bawah) */
          <>
            {role === 'penjual' && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#F0FBF0',
                border: '1px solid rgba(22, 51, 0, 0.15)',
                padding: '8px 14px',
                borderRadius: '12px',
                marginBottom: '14px',
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--wise-surface-forest)',
              }}>
                <span>Mode Pendaftaran: Akun Penjual</span>
                <button
                  type="button"
                  onClick={() => setRole('pembeli')}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--wise-accent-positive)',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  Batal
                </button>
              </div>
            )}

            <form onSubmit={handleRegister}>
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
                    minLength={6}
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

              {/* Nomor Telepon Profesional: Pilih Negara + Angka Valid */}
              <div className="form-group">
                <label className="form-label">Nomor WhatsApp / HP</label>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <WiseSelect
                    value={countryCode}
                    onChange={(val) => {
                      setCountryCode(val);
                      setPhone('');
                    }}
                    options={COUNTRY_CODES.map((c) => ({
                      value: c.dial,
                      triggerLabel: `${c.code} (${c.dial})`,
                      label: `${c.name} (${c.dial})`,
                    }))}
                    style={{ width: '138px', flexShrink: 0 }}
                    menuMinWidth="230px"
                    ariaLabel="Pilih kode negara"
                  />
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    className="form-control"
                    placeholder={selectedCountry.placeholder}
                    value={phone}
                    onChange={handlePhoneChange}
                    style={{ flex: 1 }}
                  />
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--wise-text-tertiary)', marginTop: '4px' }}>
                  Masukkan {selectedCountry.min === selectedCountry.max ? selectedCountry.min : `${selectedCountry.min}–${selectedCountry.max}`} digit angka tanpa awalan 0 ({selectedCountry.name}).
                </div>
              </div>

              <div style={{ background: '#F8FAF8', padding: '14px', borderRadius: '14px', border: '1px solid var(--wise-border-hairline)', marginBottom: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--wise-surface-forest)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Alamat Pengiriman Utama
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Label Alamat</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Contoh: Rumah, Kantor, Kos"
                      value={labelAlamat}
                      onChange={(e) => setLabelAlamat(e.target.value)}
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Kode Pos</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={5}
                      required
                      className="form-control"
                      placeholder="Contoh: 10340"
                      value={kodePos}
                      onChange={(e) => setKodePos(e.target.value.replace(/\D/g, '').slice(0, 5))}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Kota / Kabupaten</label>
                    <SearchableSelect
                      value={kotaKabupaten}
                      onChange={(val) => {
                        setKotaKabupaten(val);
                        setKecamatan('');
                      }}
                      options={INDONESIA_REGIONS.map((r) => r.name)}
                      placeholder="Pilih Kota / Kab."
                      searchPlaceholder="Cari kota atau kabupaten..."
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Kecamatan</label>
                    <SearchableSelect
                      value={kecamatan}
                      onChange={(val) => setKecamatan(val)}
                      options={kecamatanList}
                      placeholder={kotaKabupaten ? 'Pilih Kecamatan' : 'Pilih kota dulu'}
                      searchPlaceholder="Cari kecamatan..."
                      disabled={!kotaKabupaten}
                      allowCustom
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Detail Alamat Lengkap</label>
                  <textarea
                    required
                    className="form-control"
                    rows="2"
                    placeholder="Nama jalan, nomor rumah, RT/RW, atau patokan"
                    value={alamat}
                    onChange={(e) => setAlamat(e.target.value)}
                  ></textarea>
                </div>
              </div>

              {role === 'penjual' && (
                <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '14px', border: '1px solid #e2e8f0', marginBottom: '16px' }}>
                  <h4 style={{ fontSize: '13px', color: '#0f172a', marginBottom: '6px', fontWeight: '700' }}>
                    Informasi Toko &amp; Rekening Pencairan Penjual
                  </h4>
                  <p style={{ fontSize: '11.5px', color: '#64748b', marginBottom: '12px' }}>
                    Catatan: Akun penjual baru akan melalui verifikasi singkat oleh tim Sadaya sebelum produk dapat tayang di katalog.
                  </p>

                  <div className="form-group">
                    <label className="form-label">Nama Toko Penjual</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      placeholder="Contoh: Toko Pangan Sejahtera Nusantara"
                      value={namaToko}
                      onChange={(e) => setNamaToko(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Alamat Toko</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Alamat fisik toko"
                      value={alamatToko}
                      onChange={(e) => setAlamatToko(e.target.value)}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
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
                        inputMode="numeric"
                        required
                        className="form-control"
                        placeholder="Nomor rekening"
                        value={nomorRekening}
                        onChange={(e) => setNomorRekening(e.target.value.replace(/\D/g, ''))}
                      />
                    </div>
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }} disabled={loading}>
                {loading ? 'Mendaftarkan Akun...' : role === 'penjual' ? 'Daftar sebagai Penjual' : 'Daftar Akun Sekarang'}
              </button>
            </form>

            {/* Social Register Divider & Buttons */}
            {socialAuthEnabled && (
            <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '18px 0 14px' }}>
              <div style={{ flex: 1, height: '1px', background: 'var(--wise-border-hairline)' }} />
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--wise-text-tertiary)' }}>
                atau daftar dengan
              </span>
              <div style={{ flex: 1, height: '1px', background: 'var(--wise-border-hairline)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px' }}>
              <button
                type="button"
                className="wise-btn-glass"
                onClick={() => openSocialPrompt('google')}
                style={{ height: '40px', justifyContent: 'center', gap: '8px', fontSize: '13px', fontWeight: 700 }}
              >
                <GoogleIcon />
                <span>Google</span>
              </button>
              <button
                type="button"
                className="wise-btn-glass"
                onClick={() => openSocialPrompt('apple')}
                style={{ height: '40px', justifyContent: 'center', gap: '8px', fontSize: '13px', fontWeight: 700 }}
              >
                <AppleIcon />
                <span>Apple</span>
              </button>
              <button
                type="button"
                className="wise-btn-glass"
                onClick={() => openSocialPrompt('facebook')}
                style={{ height: '40px', justifyContent: 'center', gap: '8px', fontSize: '13px', fontWeight: 700 }}
              >
                <FacebookIcon />
                <span>Facebook</span>
              </button>
            </div>
            </>
            )}

            {/* Footer Link: Daftar sebagai Penjual / Pembeli */}
            <div style={{
              textAlign: 'center',
              fontSize: '13px',
              color: 'var(--wise-text-secondary)',
              paddingTop: '12px',
              borderTop: '1px solid var(--wise-border-hairline)',
            }}>
              {role === 'pembeli' ? (
                <>
                  Ingin berjualan di Sadaya?{' '}
                  <button
                    type="button"
                    onClick={() => { setRole('penjual'); setErrorMsg(''); }}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      color: 'var(--wise-surface-forest)',
                      fontWeight: 800,
                      fontSize: '13px',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                    }}
                  >
                    Daftar sebagai Penjual
                  </button>
                </>
              ) : (
                <>
                  Ingin berbelanja sebagai pembeli?{' '}
                  <button
                    type="button"
                    onClick={() => { setRole('pembeli'); setErrorMsg(''); }}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      color: 'var(--wise-surface-forest)',
                      fontWeight: 800,
                      fontSize: '13px',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                    }}
                  >
                    Daftar sebagai Pembeli
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
