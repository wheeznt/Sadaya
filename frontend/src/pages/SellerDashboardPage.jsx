import React, { useState, useEffect, useRef } from 'react';
import api from '../api';
import WiseSelect from '../components/WiseSelect';
import ProductImageCropModal from '../components/ProductImageCropModal';
import { sadayaToast, sadayaConfirm } from '../components/SadayaNotify';

export default function SellerDashboardPage({ user, onUserUpdated }) {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('products'); // 'products', 'orders', 'payouts'
  const [loading, setLoading] = useState(true);

  // Modal Tambah/Edit Produk
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    nama_produk: '',
    kategori: 'Beras & Biji-bijian',
    harga: '',
    stok: '',
    minimum_pembelian: '1',
    deskripsi: '',
    foto: '',
    galeri_gambar: [],
    status_aktif: true,
  });
  const [productError, setProductError] = useState('');
  const [savingProduct, setSavingProduct] = useState(false);
  const [cropQueue, setCropQueue] = useState([]);
  const [cropTotalCount, setCropTotalCount] = useState(0);
  const fileInputRef = useRef(null);

  // Modal Kirim Pesanan (Resi & Estimasi Auto-Generated)
  const [shippingOrder, setShippingOrder] = useState(null);
  const [kurir, setKurir] = useState('J&T Express');
  const [nomorResi, setNomorResi] = useState('');
  const [estimasiHari, setEstimasiHari] = useState('2');
  const [shippingLoading, setShippingLoading] = useState(false);

  // Modal Tolak Pesanan
  const [rejectingOrder, setRejectingOrder] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectLoading, setRejectLoading] = useState(false);

  // Modal Detail Pesanan Masuk & Detail Pencairan Dana (Mobile & Desktop)
  const [detailSellerOrder, setDetailSellerOrder] = useState(null);
  const [detailPayoutOrder, setDetailPayoutOrder] = useState(null);

  const generateShippingDetails = (selectedKurir) => {
    const prefix = selectedKurir === 'Gosend / GrabExpress'
      ? 'GSN-'
      : selectedKurir === 'SiCepat'
        ? 'SCP-'
        : 'JNT-';
    const est = selectedKurir === 'Gosend / GrabExpress' ? '1' : '2';
    setNomorResi(prefix + Math.floor(100000 + Math.random() * 900000));
    setEstimasiHari(est);
  };

  const isVerified = user?.status_verifikasi === 'Terverifikasi';

  // Template cepat produk pangan untuk mempermudah listing
  const quickTemplates = [
    {
      nama_produk: 'Beras Rojolele Delanggu Super',
      kategori: 'Beras & Biji-bijian',
      harga: 14500,
      stok: 300,
      minimum_pembelian: 5,
      deskripsi: 'Beras lokal wangi, pulen alami, panen baru langsung dari petani.',
      foto: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80',
    },
    {
      nama_produk: 'Cabai Rawit Merah Domba',
      kategori: 'Bumbu & Rempah',
      harga: 42000,
      stok: 60,
      minimum_pembelian: 1,
      deskripsi: 'Cabai rawit merah segar super pedas, petik pagi hari tanpa pestisida kimia berlebih.',
      foto: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=600&auto=format&fit=crop&q=80',
    },
    {
      nama_produk: 'Telur Ayam Kampung Asli',
      kategori: 'Daging & Telur',
      harga: 35000,
      stok: 100,
      minimum_pembelian: 1,
      deskripsi: 'Telur ayam kampung segar dari peternakan umbaran bebas (free-range).',
      foto: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600&auto=format&fit=crop&q=80',
    },
    {
      nama_produk: 'Sayur Bayam Hijau Organik',
      kategori: 'Sayuran',
      harga: 6000,
      stok: 80,
      minimum_pembelian: 2,
      deskripsi: 'Bayam segar hidroponik bebas ulat dan pestisida, kaya zat besi.',
      foto: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop&q=80',
    },
    {
      nama_produk: 'Bawang Merah Brebes Super',
      kategori: 'Bumbu & Rempah',
      harga: 32000,
      stok: 150,
      minimum_pembelian: 3,
      deskripsi: 'Bawang merah Brebes umbi padat, kering jemur sempurna, aroma wangi gurih.',
      foto: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&auto=format&fit=crop&q=80',
    },
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prodRes, ordRes] = await Promise.all([
        api.get('/seller/products'),
        api.get('/seller/orders'),
      ]);
      setProducts(prodRes.data.data || []);
      setOrders(ordRes.data.data || []);
    } catch (err) {
      console.error('Gagal mengambil data lapak:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const openAddProductModal = () => {
    setEditingProduct(null);
    setFormData({
      nama_produk: '',
      kategori: 'Beras & Biji-bijian',
      harga: '',
      stok: '',
      minimum_pembelian: '1',
      deskripsi: '',
      foto: '',
      galeri_gambar: [],
      status_aktif: true,
    });
    setCropQueue([]);
    setCropTotalCount(0);
    setProductError('');
    setIsProductModalOpen(true);
  };

  const applyTemplate = (tpl) => {
    setFormData({
      nama_produk: tpl.nama_produk,
      kategori: tpl.kategori,
      harga: String(tpl.harga),
      stok: String(tpl.stok),
      minimum_pembelian: String(tpl.minimum_pembelian),
      deskripsi: tpl.deskripsi,
      foto: tpl.foto,
      galeri_gambar: tpl.foto ? [tpl.foto] : [],
      status_aktif: true,
    });
  };

  const openEditProductModal = (prod) => {
    const existingGallery = Array.isArray(prod.galeri_gambar) && prod.galeri_gambar.length > 0
      ? prod.galeri_gambar
      : (prod.foto ? [prod.foto] : []);
    setEditingProduct(prod);
    setFormData({
      nama_produk: prod.nama_produk,
      kategori: prod.kategori,
      harga: String(prod.harga),
      stok: String(prod.stok),
      minimum_pembelian: String(prod.minimum_pembelian),
      deskripsi: prod.deskripsi || '',
      foto: prod.foto || '',
      galeri_gambar: existingGallery,
      status_aktif: Boolean(prod.status_aktif),
    });
    setCropQueue([]);
    setCropTotalCount(0);
    setProductError('');
    setIsProductModalOpen(true);
  };

  const handleUploadProductImages = (e) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/'));
    e.target.value = '';
    if (files.length === 0) return;

    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (ev) => resolve(ev.target.result);
            reader.readAsDataURL(file);
          })
      )
    ).then((dataUrls) => {
      setCropQueue(dataUrls);
      setCropTotalCount(dataUrls.length);
    });
  };

  const handleCropConfirm = (croppedDataUrl) => {
    setFormData((prev) => {
      const nextGallery = [...(prev.galeri_gambar || []), croppedDataUrl];
      return {
        ...prev,
        galeri_gambar: nextGallery,
        foto: prev.foto || nextGallery[0] || '',
      };
    });
    setCropQueue((prev) => prev.slice(1));
  };

  const handleCropSkip = () => {
    setCropQueue((prev) => prev.slice(1));
  };

  const handleRemoveImage = (idxToRemove) => {
    setFormData((prev) => {
      const nextGallery = (prev.galeri_gambar || []).filter((_, idx) => idx !== idxToRemove);
      return {
        ...prev,
        galeri_gambar: nextGallery,
        foto: nextGallery[0] || '',
      };
    });
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setProductError('');

    // Validasi form lengkap (Exception Flow UC-10)
    if (!formData.nama_produk.trim()) {
      setProductError('Nama produk wajib diisi.');
      return;
    }
    if (!formData.harga || parseFloat(formData.harga) <= 0) {
      setProductError('Harga produk harus lebih dari 0.');
      return;
    }
    if (formData.stok === '' || parseInt(formData.stok, 10) < 0) {
      setProductError('Stok produk wajib diisi angka valid (minimal 0).');
      return;
    }
    if (!formData.minimum_pembelian || parseInt(formData.minimum_pembelian, 10) < 1) {
      setProductError('Batas minimum pembelian minimal 1.');
      return;
    }

    setSavingProduct(true);
    try {
      const galleryList = formData.galeri_gambar || [];
      const payload = {
        nama_produk: formData.nama_produk.trim(),
        kategori: formData.kategori,
        harga: parseFloat(formData.harga),
        stok: parseInt(formData.stok, 10),
        minimum_pembelian: parseInt(formData.minimum_pembelian, 10),
        deskripsi: formData.deskripsi.trim() || null,
        foto: galleryList[0] || formData.foto.trim() || null,
        galeri_gambar: galleryList,
        status_aktif: formData.status_aktif,
      };

      if (editingProduct) {
        await api.put(`/seller/products/${editingProduct.id}`, payload);
        sadayaToast.success('Produk berhasil diperbarui.');
      } else {
        await api.post('/seller/products', payload);
        sadayaToast.success('Produk pangan baru berhasil didaftarkan ke lapak Anda.');
      }
      setIsProductModalOpen(false);
      fetchData();
    } catch (err) {
      setProductError(err.response?.data?.message || 'Gagal menyimpan produk.');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!(await sadayaConfirm('Hapus produk ini dari lapak Anda?', { danger: true, confirmText: 'Ya, Hapus' }))) return;
    try {
      await api.delete(`/seller/products/${id}`);
      fetchData();
    } catch (err) {
      sadayaToast.error(err.response?.data?.message || 'Gagal menghapus produk.');
    }
  };

  // Mulai Proses Pesanan ('Menunggu Pembayaran' / 'Dibayar' -> 'Diproses')
  const handleProcessOrder = async (orderId) => {
    try {
      const res = await api.post(`/seller/orders/${orderId}/process`);
      sadayaToast.success(res.data.message);
      fetchData();
    } catch (err) {
      sadayaToast.error(err.response?.data?.message || 'Gagal memproses pesanan.');
    }
  };

  const handleRejectOrder = async (e) => {
    e.preventDefault();
    if (!rejectingOrder) return;
    setRejectLoading(true);
    try {
      const res = await api.post(`/seller/orders/${rejectingOrder.id}/reject`, {
        alasan: rejectReason.trim() || 'Pesanan ditolak oleh penjual',
      });
      sadayaToast.success(res.data.message);
      setRejectingOrder(null);
      setRejectReason('');
      fetchData();
    } catch (err) {
      sadayaToast.error(err.response?.data?.message || 'Gagal menolak pesanan.');
    } finally {
      setRejectLoading(false);
    }
  };

  // Kirim Pesanan ('Diproses' -> 'Dikirim')
  const handleShipOrder = async (e) => {
    e.preventDefault();
    if (!shippingOrder) return;

    setShippingLoading(true);
    try {
      const res = await api.post(`/seller/orders/${shippingOrder.id}/ship`, {
        kurir,
        nomor_resi: nomorResi || undefined,
        estimasi_hari: parseInt(estimasiHari, 10),
      });
      sadayaToast.success(res.data.message);
      setShippingOrder(null);
      fetchData();
    } catch (err) {
      sadayaToast.error(err.response?.data?.message || 'Gagal mengirim pesanan.');
    } finally {
      setShippingLoading(false);
    }
  };

  const [withdrawingId, setWithdrawingId] = useState(null);
  const [withdrawingAll, setWithdrawingAll] = useState(false);

  const handleWithdrawOrder = async (orderId) => {
    setWithdrawingId(orderId);
    try {
      const res = await api.post(`/seller/orders/${orderId}/withdraw`);
      sadayaToast.success(res.data.message);
      fetchData();
    } catch (err) {
      sadayaToast.error(err.response?.data?.message || 'Gagal mencairkan dana.');
    } finally {
      setWithdrawingId(null);
    }
  };

  const handleWithdrawAll = async () => {
    if (!(await sadayaConfirm(`Cairkan seluruh saldo siap cair sebesar Rp ${totalSiapDicairkan.toLocaleString('id-ID')} ke rekening ${user?.nama_bank || 'BCA'} (${user?.nomor_rekening || '-'})?`, { confirmText: 'Ya, Cairkan' }))) {
      return;
    }
    setWithdrawingAll(true);
    try {
      const res = await api.post('/seller/payouts/withdraw-all');
      sadayaToast.success(res.data.message);
      fetchData();
    } catch (err) {
      sadayaToast.error(err.response?.data?.message || 'Gagal mencairkan seluruh dana.');
    } finally {
      setWithdrawingAll(false);
    }
  };

  // Hitung akumulasi dana: Ditahan (Escrow Hold), Siap Dicairkan (Pembeli sudah konfirmasi sampai), dan Sudah Dicairkan
  const isOrderWithdrawn = (o) => o.payment?.status_dana === 'Terkirim' || Boolean(o.payout_record || o.payoutRecord);

  const pendingOrders = orders.filter((o) => ['Dibayar', 'Diproses', 'Dikirim'].includes(o.status_pesanan));
  const totalDanaTertahan = pendingOrders.reduce((sum, o) => sum + Number(o.total_bayar), 0);

  const readyToWithdrawOrders = orders.filter((o) => o.status_pesanan === 'Selesai' && !isOrderWithdrawn(o));
  const totalSiapDicairkan = readyToWithdrawOrders.reduce((sum, o) => sum + Number(o.total_bayar), 0);

  const withdrawnOrders = orders.filter((o) => o.status_pesanan === 'Selesai' && isOrderWithdrawn(o));
  const totalDanaDiterima = withdrawnOrders.reduce((sum, o) => sum + Number(o.total_bayar), 0);

  const payoutEligibleList = orders.filter((o) => ['Dibayar', 'Diproses', 'Dikirim', 'Selesai'].includes(o.status_pesanan));

  return (
    <div>
      {/* Banner Peringatan Verifikasi Admin (FR-01, FR-02) */}
      {!isVerified && (
        <div style={{
          background: '#fffbeb',
          border: '1px solid #fde68a',
          borderRadius: '12px',
          padding: '16px 20px',
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ fontSize: '28px' }}>⏳</div>
            <div>
              <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#92400e' }}>
                Status Akun Penjual: Menunggu Verifikasi
              </h4>
              <p style={{ fontSize: '13px', color: '#b45309', marginTop: '2px' }}>
                Lapak baru perlu melalui proses verifikasi terlebih dahulu oleh tim Sadaya sebelum produk Anda dapat tampil di katalog.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Profil Lapak Header (Wise Style) */}
      <div className="card" style={{ marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--wise-accent-positive)', fontWeight: '800', letterSpacing: '0.06em', marginBottom: '4px' }}>
            LAPAK PETANI & PRODUSEN MITRA
          </div>
          <h2 className="wise-headline-md" style={{ color: 'var(--wise-text-primary)', marginBottom: '4px' }}>
            {user?.nama_toko || 'Toko Tani Lokal'}
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--wise-text-secondary)' }}>
            Pemilik: <strong>{user?.name}</strong> • Rekening Pencairan: <strong>{user?.nama_bank || 'BCA'} ({user?.nomor_rekening || '-'})</strong>
          </p>
        </div>

        <div className="seller-balance-strip">
          <div className="seller-balance-item">
            <div style={{ fontSize: '11px', color: 'var(--wise-text-tertiary)', fontWeight: '700', textTransform: 'uppercase' }}>SIAP DICAIRKAN</div>
            <div style={{ fontSize: '20px', fontWeight: '900', color: 'var(--wise-accent-positive)' }}>
              Rp {totalSiapDicairkan.toLocaleString('id-ID')}
            </div>
          </div>
          <div className="seller-balance-item">
            <div style={{ fontSize: '11px', color: 'var(--wise-text-tertiary)', fontWeight: '700', textTransform: 'uppercase' }}>DANA DITAHAN</div>
            <div style={{ fontSize: '20px', fontWeight: '900', color: 'var(--wise-surface-forest)' }}>
              Rp {totalDanaTertahan.toLocaleString('id-ID')}
            </div>
          </div>
          <div className="seller-balance-item">
            <div style={{ fontSize: '11px', color: 'var(--wise-text-tertiary)', fontWeight: '700', textTransform: 'uppercase' }}>SUDAH DICAIRKAN</div>
            <div style={{ fontSize: '20px', fontWeight: '900', color: '#0f172a' }}>
              Rp {totalDanaDiterima.toLocaleString('id-ID')}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="tabs-header">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'products' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Katalog Produk Lapak ({products.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'orders' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Pesanan Masuk ({orders.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'payouts' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('payouts')}
        >
          Pencairan Dana {readyToWithdrawOrders.length > 0 ? `(${readyToWithdrawOrders.length} Siap Cair)` : ''}
        </button>
      </div>

      {/* TAB 1: MANAJEMEN PRODUK (UC-10) */}
      {activeTab === 'products' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
            <span style={{ fontSize: '13px', color: '#64748b' }}>
              {isVerified
                ? 'Kelola stok, harga, dan batas minimum pembelian grosir/eceran.'
                : 'Penambahan produk akan tersedia otomatis setelah akun penjual Anda terverifikasi.'}
            </span>
            {isVerified && (
              <button
                type="button"
                className="btn btn-primary seller-add-product-btn"
                onClick={openAddProductModal}
              >
                Tambah / Listing Produk Baru
              </button>
            )}
          </div>

          {products.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '48px 20px' }}>
              {!isVerified ? (
                <>
                  <div style={{ fontSize: '36px', marginBottom: '10px' }}>⏳</div>
                  <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '6px', color: '#92400e' }}>
                    Akun Penjual Masih Dalam Proses Verifikasi
                  </h4>
                  <p style={{ color: '#64748b', fontSize: '13.5px', maxWidth: '480px', margin: '0 auto', lineHeight: 1.6 }}>
                    Anda belum dapat menambahkan atau memasarkan produk baru saat ini.
                    Fitur tambah produk akan terbuka secara otomatis setelah akun penjual Anda diverifikasi oleh tim Admin Sadaya.
                  </p>
                </>
              ) : (
                <>
                  <div style={{ marginBottom: '10px' }}>
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                  </div>
                  <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '6px' }}>Belum ada produk di lapak Anda</h4>
                  <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '16px' }}>
                    Mulai pasarkan produk pangan lokal Anda (beras, sayur, cabai, telur, rempah) ke pembeli sekitar.
                  </p>
                  <button type="button" className="btn btn-primary btn-sm" onClick={openAddProductModal}>
                    Tambah Produk Pertama Sekarang
                  </button>
                </>
              )}
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="table-responsive card seller-products-desktop" style={{ padding: 0 }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Produk</th>
                      <th>Kategori</th>
                      <th>Harga Satuan</th>
                      <th>Stok</th>
                      <th>Min. Pembelian</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img
                              src={p.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&auto=format&fit=crop&q=80'}
                              alt={p.nama_produk}
                              style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
                            />
                            <div>
                              <span style={{ fontWeight: '700', color: '#0f172a', display: 'block' }}>{p.nama_produk}</span>
                              <span style={{ fontSize: '11px', color: '#64748b' }}>{p.deskripsi ? p.deskripsi.substring(0, 45) + '...' : '-'}</span>
                            </div>
                          </div>
                        </td>
                        <td>{p.kategori}</td>
                        <td style={{ fontWeight: '700', color: '#10b981' }}>
                          Rp {Number(p.harga).toLocaleString('id-ID')}
                        </td>
                        <td>
                          <strong style={{ color: p.stok < 10 ? '#dc2626' : '#0f172a' }}>{p.stok}</strong>
                        </td>
                        <td>{p.minimum_pembelian} unit</td>
                        <td>
                          <span className={`status-badge ${p.status_aktif ? 'status-selesai' : 'status-batal'}`}>
                            {p.status_aktif ? 'Aktif Tayang' : 'Nonaktif'}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => openEditProductModal(p)}
                            >
                              Ubah
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDeleteProduct(p.id)}
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View (Zero Horizontal Cutoff) */}
              <div className="seller-products-mobile">
                {products.map((p) => (
                  <div key={p.id} className="card" style={{ padding: '14px', borderRadius: '20px' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                      <img
                        src={p.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=160&auto=format&fit=crop&q=80'}
                        alt={p.nama_produk}
                        style={{ width: '72px', height: '72px', objectFit: 'cover', borderRadius: '14px', flexShrink: 0 }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '4px' }}>
                          <span style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--wise-text-tertiary)' }}>
                            {p.kategori}
                          </span>
                          <span className={`status-badge ${p.status_aktif ? 'status-selesai' : 'status-batal'}`} style={{ fontSize: '10px', padding: '2px 8px' }}>
                            {p.status_aktif ? 'Aktif' : 'Nonaktif'}
                          </span>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: '15px', color: 'var(--wise-text-primary)', lineHeight: 1.3, marginBottom: '4px' }}>
                          {p.nama_produk}
                        </div>
                        <div style={{ fontWeight: 900, fontSize: '15px', color: 'var(--wise-accent-positive)' }}>
                          Rp {Number(p.harga).toLocaleString('id-ID')}
                        </div>
                      </div>
                    </div>

                    <div style={{
                      display: 'flex',
                      gap: '8px',
                      flexWrap: 'wrap',
                      marginTop: '12px',
                      paddingTop: '10px',
                      borderTop: '1px dashed var(--wise-border-hairline)',
                      fontSize: '12px',
                      color: 'var(--wise-text-secondary)',
                    }}>
                      <span>Stok: <strong style={{ color: p.stok < 10 ? '#dc2626' : '#0f172a' }}>{p.stok}</strong></span>
                      <span>•</span>
                      <span>Min. Beli: <strong>{p.minimum_pembelian} unit</strong></span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '12px' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ width: '100%' }}
                        onClick={() => openEditProductModal(p)}
                      >
                        Ubah Produk
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        style={{ width: '100%' }}
                        onClick={() => handleDeleteProduct(p.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 2: PESANAN MASUK PENJUAL */}
      {activeTab === 'orders' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
            <span style={{ fontSize: '13px', color: '#64748b' }}>
              Kelola dan proses alur pesanan yang masuk dari pembeli (Menunggu Pembayaran &rarr; Dibayar &rarr; Diproses &rarr; Dikirim)
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={fetchData}>
              Refresh Pesanan
            </button>
          </div>

          {orders.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '48px 20px' }}>
              <div style={{ marginBottom: '10px' }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12V22H4V12"/><path d="M22 7H2v5h20V7z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
              </div>
              <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>Belum ada pesanan masuk</h4>
              <p style={{ color: '#64748b', fontSize: '13px' }}>
                Pesanan dari pembeli akan muncul di sini secara real-time.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop: Kartu Pesanan Masuk Lengkap */}
              <div className="tx-desktop-only" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {orders.map((ord) => (
                  <div key={ord.id} className="card" style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px', marginBottom: '14px' }}>
                      <div>
                        <span style={{ fontSize: '12px', color: '#64748b' }}>Nomor Pesanan: </span>
                        <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>{ord.nomor_pesanan}</strong>
                        <span style={{ margin: '0 8px' }}>•</span>
                        <span style={{ fontSize: '12.5px', color: '#475569' }}>
                          Pembeli: <strong>{ord.buyer?.name}</strong> ({ord.buyer?.phone || '-'})
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className={`status-badge ${
                          ord.status_pesanan === 'Dibayar' ? 'status-dibayar' :
                          ord.status_pesanan === 'Diproses' ? 'status-diproses' :
                          ord.status_pesanan === 'Dikirim' ? 'status-dikirim' :
                          ord.status_pesanan === 'Selesai' ? 'status-selesai' :
                          ord.status_pesanan === 'Menunggu Pembayaran' ? 'status-menunggu' : 'status-batal'
                        }`}>
                          {ord.status_pesanan}
                        </span>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ height: '30px', padding: '0 12px', fontSize: '12px' }}
                          onClick={() => setDetailSellerOrder(ord)}
                        >
                          Detail
                        </button>
                      </div>
                    </div>

                    <div className="order-item-grid">
                      <img
                        src={ord.product?.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&auto=format&fit=crop&q=80'}
                        alt={ord.product?.nama_produk}
                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                      />

                      <div>
                        <h4 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', marginBottom: '2px' }}>
                          {ord.product?.nama_produk} ({ord.kuantitas} unit)
                        </h4>
                        <div style={{ fontSize: '12.5px', color: '#64748b' }}>
                          Alamat Pengiriman: <strong>{ord.alamat_tujuan}</strong>
                        </div>
                        {ord.kurir && (
                          <div style={{ fontSize: '12px', color: '#0369a1', marginTop: '4px', fontWeight: '600' }}>
                            Ekspedisi: {ord.kurir} • No. Resi: <strong>{ord.nomor_resi}</strong>
                          </div>
                        )}
                      </div>

                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                        <div>
                          <span style={{ fontSize: '11px', color: '#64748b' }}>Total Nilai Pesanan:</span>
                          <div style={{ fontSize: '18px', fontWeight: '800', color: '#10b981' }}>
                            Rp {Number(ord.total_bayar).toLocaleString('id-ID')}
                          </div>
                        </div>

                        {/* AKSI TOMBOL PESANAN PENJUAL */}
                        {ord.status_pesanan === 'Menunggu Pembayaran' && (
                          <span style={{
                            fontSize: '12px',
                            color: '#92400e',
                            fontWeight: '700',
                            background: '#fef3c7',
                            padding: '6px 12px',
                            borderRadius: '9999px',
                          }}>
                            Menunggu Pembeli Membayar
                          </span>
                        )}

                        {ord.status_pesanan === 'Dibayar' && (
                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                            <button
                              type="button"
                              onClick={() => {
                                setRejectingOrder(ord);
                                setRejectReason('');
                              }}
                              style={{
                                padding: '8px 16px',
                                borderRadius: '9999px',
                                border: '1px solid #fecaca',
                                background: '#fef2f2',
                                color: '#b91c1c',
                                fontSize: '13px',
                                fontWeight: 700,
                                cursor: 'pointer',
                              }}
                            >
                              Tolak Pesanan
                            </button>
                            <button
                              type="button"
                              className="btn btn-primary"
                              style={{ fontWeight: '700' }}
                              onClick={() => handleProcessOrder(ord.id)}
                            >
                              Terima &amp; Proses Pesanan
                            </button>
                          </div>
                        )}

                        {ord.status_pesanan === 'Diproses' && (
                          <button
                            type="button"
                            className="btn btn-warning"
                            onClick={() => {
                              setShippingOrder(ord);
                              generateShippingDetails(kurir);
                            }}
                          >
                            Kirim Pesanan
                          </button>
                        )}

                        {ord.status_pesanan === 'Dikirim' && (
                          <span style={{ fontSize: '12.5px', color: '#0284c7', fontWeight: '700', background: '#e0f2fe', padding: '6px 12px', borderRadius: '6px' }}>
                            Dalam Perjalanan ke Pembeli
                          </span>
                        )}

                        {ord.status_pesanan === 'Selesai' && (
                          isOrderWithdrawn(ord) ? (
                            <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: '700', background: '#dcfce7', padding: '6px 12px', borderRadius: '9999px' }}>
                              Selesai • Dana Rp {Number(ord.total_bayar).toLocaleString('id-ID')} Telah Dicairkan
                            </span>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => handleWithdrawOrder(ord.id)}
                              disabled={withdrawingId === ord.id}
                            >
                              {withdrawingId === ord.id
                                ? 'Mencairkan...'
                                : `Cairkan Dana (Rp ${Number(ord.total_bayar).toLocaleString('id-ID')})`}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile: Daftar Pesanan Masuk Ringkas (Ketuk untuk Detail) */}
              <div className="tx-mobile-only">
                {orders.map((ord) => {
                  const withdrawn = isOrderWithdrawn(ord);
                  const shortDate = new Date(ord.tanggal_pesanan || ord.created_at).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  });

                  return (
                    <div key={ord.id} className="tx-card" onClick={() => setDetailSellerOrder(ord)}>
                      <div className="tx-card-header">
                        <div className="tx-card-meta">
                          <span className="tx-card-icon">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                            </svg>
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div className="tx-card-type">Pesanan Masuk</div>
                            <div className="tx-card-date">{shortDate}</div>
                          </div>
                        </div>
                        <span className={`status-badge ${
                          ord.status_pesanan === 'Dibayar' ? 'status-dibayar' :
                          ord.status_pesanan === 'Diproses' ? 'status-diproses' :
                          ord.status_pesanan === 'Dikirim' ? 'status-dikirim' :
                          ord.status_pesanan === 'Selesai' ? 'status-selesai' :
                          ord.status_pesanan === 'Menunggu Pembayaran' ? 'status-menunggu' : 'status-batal'
                        }`}>
                          {ord.status_pesanan === 'Menunggu Pembayaran' ? 'Belum Bayar' : ord.status_pesanan}
                        </span>
                      </div>

                      <div className="tx-card-body">
                        <img
                          src={ord.product?.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&auto=format&fit=crop&q=80'}
                          alt={ord.product?.nama_produk}
                          className="tx-card-thumb"
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div className="tx-card-title">{ord.product?.nama_produk}</div>
                          <div className="tx-card-sub">
                            {ord.kuantitas} unit • {ord.buyer?.name || 'Pembeli'}
                          </div>
                        </div>
                      </div>

                      <div className="tx-card-footer">
                        <div>
                          <div className="tx-card-total-label">Total Pesanan</div>
                          <div className="tx-card-total-val">
                            Rp {Number(ord.total_bayar).toLocaleString('id-ID')}
                          </div>
                        </div>
                        <div className="tx-card-actions" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                            onClick={() => setDetailSellerOrder(ord)}
                          >
                            Detail
                          </button>

                          {ord.status_pesanan === 'Dibayar' && (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                              onClick={() => handleProcessOrder(ord.id)}
                            >
                              Proses
                            </button>
                          )}

                          {ord.status_pesanan === 'Diproses' && (
                            <button
                              type="button"
                              className="btn btn-warning btn-sm"
                              style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                              onClick={() => {
                                setShippingOrder(ord);
                                generateShippingDetails(kurir);
                              }}
                            >
                              Kirim
                            </button>
                          )}

                          {ord.status_pesanan === 'Selesai' && !withdrawn && (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                              onClick={() => handleWithdrawOrder(ord.id)}
                              disabled={withdrawingId === ord.id}
                            >
                              {withdrawingId === ord.id ? '...' : 'Cairkan'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 3: PENCAIRAN DANA & RIWAYAT (PAYOUT) */}
      {activeTab === 'payouts' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '18px' }}>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '4px' }}>
                Pencairan Dana Penjualan
              </h3>
              <p style={{ fontSize: '13px', color: '#64748b' }}>
                Dana yang sedang ditahan akan terbuka dan dapat Anda cairkan ke rekening setelah pembeli mengonfirmasi pesanan sampai.
              </p>
            </div>

            {totalSiapDicairkan > 0 && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleWithdrawAll}
                disabled={withdrawingAll}
              >
                {withdrawingAll
                  ? 'Memproses Pencairan...'
                  : `Cairkan Semua Saldo (Rp ${totalSiapDicairkan.toLocaleString('id-ID')})`}
              </button>
            )}
          </div>

          {/* Desktop: Tabel Pencairan Dana */}
          <div className="table-responsive tx-desktop-only">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Nomor Pesanan</th>
                  <th>Bank &amp; Rekening Tujuan</th>
                  <th>Nominal</th>
                  <th>Status Dana</th>
                  <th>Aksi / Keterangan</th>
                </tr>
              </thead>
              <tbody>
                {payoutEligibleList.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', color: '#64748b', padding: '28px' }}>
                      Belum ada transaksi pembayaran atau pencairan dana.
                    </td>
                  </tr>
                ) : (
                  payoutEligibleList.map((ord) => {
                    const withdrawn = isOrderWithdrawn(ord);
                    const canWithdraw = ord.status_pesanan === 'Selesai' && !withdrawn;
                    return (
                      <tr key={ord.id}>
                        <td>
                          <strong>{ord.nomor_pesanan}</strong>
                          <div style={{ fontSize: '11.5px', color: '#64748b' }}>{ord.product?.nama_produk}</div>
                        </td>
                        <td>{user?.nama_bank || 'BCA'} - {user?.nomor_rekening || '-'}</td>
                        <td style={{ fontWeight: '800', color: '#0f172a' }}>
                          Rp {Number(ord.total_bayar).toLocaleString('id-ID')}
                        </td>
                        <td>
                          {withdrawn ? (
                            <span className="status-badge status-selesai">TERKIRIM</span>
                          ) : canWithdraw ? (
                            <span style={{
                              display: 'inline-block',
                              padding: '4px 10px',
                              borderRadius: '9999px',
                              fontSize: '11px',
                              fontWeight: 800,
                              background: '#DCFCE7',
                              color: '#166534',
                            }}>
                              SIAP DICAIRKAN
                            </span>
                          ) : (
                            <span style={{
                              display: 'inline-block',
                              padding: '4px 10px',
                              borderRadius: '9999px',
                              fontSize: '11px',
                              fontWeight: 800,
                              background: '#FEF3C7',
                              color: '#92400E',
                            }}>
                              DITAHAN ({ord.status_pesanan})
                            </span>
                          )}
                        </td>
                        <td>
                          {withdrawn ? (
                            <span style={{ fontSize: '12px', color: '#64748b' }}>
                              Dicairkan {new Date((ord.payout_record || ord.payoutRecord)?.tanggal_pencairan || ord.updated_at).toLocaleString('id-ID')}
                            </span>
                          ) : canWithdraw ? (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => handleWithdrawOrder(ord.id)}
                              disabled={withdrawingId === ord.id}
                            >
                              {withdrawingId === ord.id ? 'Mencairkan...' : 'Cairkan Dana'}
                            </button>
                          ) : (
                            <span style={{ fontSize: '12px', color: '#64748b' }}>
                              Menunggu pembeli konfirmasi pesanan sampai
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile: Daftar Transaksi Pencairan Ringkas (Ketuk untuk Detail) */}
          <div className="tx-mobile-only">
            {payoutEligibleList.length === 0 ? (
              <div className="tx-empty-card">
                <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'center' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                </div>
                <strong style={{ display: 'block', color: 'var(--wise-text-primary)', marginBottom: '4px' }}>
                  Belum ada riwayat pencairan dana
                </strong>
                Transaksi pembayaran dan pencairan saldo penjualan Anda akan tampil rapi di sini.
              </div>
            ) : (
              payoutEligibleList.map((ord) => {
                const withdrawn = isOrderWithdrawn(ord);
                const canWithdraw = ord.status_pesanan === 'Selesai' && !withdrawn;
                const shortDate = new Date(ord.tanggal_pesanan || ord.created_at).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                });

                return (
                  <div key={ord.id} className="tx-card" onClick={() => setDetailPayoutOrder(ord)}>
                    <div className="tx-card-header">
                      <div className="tx-card-meta">
                        <span className="tx-card-icon">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="1" x2="12" y2="23" />
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                          </svg>
                        </span>
                        <div style={{ minWidth: 0 }}>
                          <div className="tx-card-type">Pencairan Dana</div>
                          <div className="tx-card-date">{shortDate}</div>
                        </div>
                      </div>
                      {withdrawn ? (
                        <span className="status-badge status-selesai">Terkirim</span>
                      ) : canWithdraw ? (
                        <span className="status-badge status-selesai">Siap Cair</span>
                      ) : (
                        <span className="status-badge status-menunggu">Ditahan</span>
                      )}
                    </div>

                    <div className="tx-card-body">
                      <img
                        src={ord.product?.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&auto=format&fit=crop&q=80'}
                        alt={ord.product?.nama_produk}
                        className="tx-card-thumb"
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="tx-card-title">{ord.product?.nama_produk}</div>
                        <div className="tx-card-sub">
                          {ord.kuantitas} unit • {ord.nomor_pesanan}
                        </div>
                      </div>
                    </div>

                    <div className="tx-card-footer">
                      <div>
                        <div className="tx-card-total-label">Nominal Dana</div>
                        <div className="tx-card-total-val">
                          Rp {Number(ord.total_bayar).toLocaleString('id-ID')}
                        </div>
                      </div>
                      <div className="tx-card-actions" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                          onClick={() => setDetailPayoutOrder(ord)}
                        >
                          Detail
                        </button>
                        {canWithdraw && (
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                            onClick={() => handleWithdrawOrder(ord.id)}
                            disabled={withdrawingId === ord.id}
                          >
                            {withdrawingId === ord.id ? '...' : 'Cairkan'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Modal Detail Pesanan Masuk */}
      {detailSellerOrder && (
        <div className="modal-overlay" onClick={() => setDetailSellerOrder(null)}>
          <div className="modal-content" style={{ maxWidth: '540px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Detail Pesanan Masuk</h3>
              <button className="modal-close" onClick={() => setDetailSellerOrder(null)}>&times;</button>
            </div>

            <div className="tx-detail-section">
              <div style={{ marginBottom: '10px' }}>
                <span className={`status-badge ${
                  detailSellerOrder.status_pesanan === 'Dibayar' ? 'status-dibayar' :
                  detailSellerOrder.status_pesanan === 'Diproses' ? 'status-diproses' :
                  detailSellerOrder.status_pesanan === 'Dikirim' ? 'status-dikirim' :
                  detailSellerOrder.status_pesanan === 'Selesai' ? 'status-selesai' :
                  detailSellerOrder.status_pesanan === 'Menunggu Pembayaran' ? 'status-menunggu' : 'status-batal'
                }`}>
                  {detailSellerOrder.status_pesanan}
                </span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">No. Pesanan</span>
                <span className="tx-detail-value" style={{ fontWeight: 800 }}>{detailSellerOrder.nomor_pesanan}</span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">Tanggal Pesanan</span>
                <span className="tx-detail-value">
                  {new Date(detailSellerOrder.tanggal_pesanan || detailSellerOrder.created_at).toLocaleDateString('id-ID', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })} WIB
                </span>
              </div>
            </div>

            <div className="tx-detail-section">
              <div className="tx-detail-heading">
                <span>Detail Produk</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <img
                  src={detailSellerOrder.product?.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&auto=format&fit=crop&q=80'}
                  alt={detailSellerOrder.product?.nama_produk}
                  className="tx-card-thumb"
                  style={{ width: '58px', height: '58px' }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--wise-text-primary)', marginBottom: '4px' }}>
                    {detailSellerOrder.product?.nama_produk}
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--wise-text-secondary)' }}>
                    {detailSellerOrder.kuantitas} unit &times; Rp {Number(detailSellerOrder.harga_satuan || 0).toLocaleString('id-ID')}
                  </div>
                </div>
              </div>
            </div>

            <div className="tx-detail-section">
              <div className="tx-detail-heading">
                <span>Info Pembeli &amp; Pengiriman</span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">Pembeli</span>
                <span className="tx-detail-value">{detailSellerOrder.buyer?.name || '-'}</span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">No. HP Pembeli</span>
                <span className="tx-detail-value">{detailSellerOrder.buyer?.phone || '-'}</span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">Alamat Tujuan</span>
                <span className="tx-detail-value">{detailSellerOrder.alamat_tujuan}</span>
              </div>
              {detailSellerOrder.kurir && (
                <div className="tx-detail-row">
                  <span className="tx-detail-label">Ekspedisi</span>
                  <span className="tx-detail-value">{detailSellerOrder.kurir}</span>
                </div>
              )}
              {detailSellerOrder.nomor_resi && (
                <div className="tx-detail-row">
                  <span className="tx-detail-label">No. Resi</span>
                  <span className="tx-detail-value" style={{ color: '#0369a1', fontWeight: 800 }}>{detailSellerOrder.nomor_resi}</span>
                </div>
              )}
            </div>

            <div className="tx-detail-section">
              <div className="tx-detail-total-row" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
                <span>Total Nilai Pesanan</span>
                <span style={{ color: 'var(--wise-accent-positive)' }}>
                  Rp {Number(detailSellerOrder.total_bayar).toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
              {detailSellerOrder.status_pesanan === 'Dibayar' && (
                <>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ color: '#b91c1c', borderColor: '#fecaca', background: '#fef2f2' }}
                    onClick={() => {
                      const ord = detailSellerOrder;
                      setDetailSellerOrder(null);
                      setRejectingOrder(ord);
                      setRejectReason('');
                    }}
                  >
                    Tolak Pesanan
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={async () => {
                      const id = detailSellerOrder.id;
                      setDetailSellerOrder(null);
                      await handleProcessOrder(id);
                    }}
                  >
                    Terima &amp; Proses
                  </button>
                </>
              )}

              {detailSellerOrder.status_pesanan === 'Diproses' && (
                <button
                  type="button"
                  className="btn btn-warning btn-sm"
                  onClick={() => {
                    const ord = detailSellerOrder;
                    setDetailSellerOrder(null);
                    setShippingOrder(ord);
                    generateShippingDetails(kurir);
                  }}
                >
                  Kirim Pesanan
                </button>
              )}

              {detailSellerOrder.status_pesanan === 'Selesai' && !isOrderWithdrawn(detailSellerOrder) && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={async () => {
                    const id = detailSellerOrder.id;
                    setDetailSellerOrder(null);
                    await handleWithdrawOrder(id);
                  }}
                >
                  Cairkan Dana
                </button>
              )}

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setDetailSellerOrder(null)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Detail Pencairan Dana */}
      {detailPayoutOrder && (() => {
        const withdrawn = isOrderWithdrawn(detailPayoutOrder);
        const canWithdraw = detailPayoutOrder.status_pesanan === 'Selesai' && !withdrawn;
        const payoutDate = (detailPayoutOrder.payout_record || detailPayoutOrder.payoutRecord)?.tanggal_pencairan || detailPayoutOrder.updated_at;

        return (
          <div className="modal-overlay" onClick={() => setDetailPayoutOrder(null)}>
            <div className="modal-content" style={{ maxWidth: '520px' }} onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="modal-title">Detail Pencairan Dana</h3>
                <button className="modal-close" onClick={() => setDetailPayoutOrder(null)}>&times;</button>
              </div>

              <div className="tx-detail-section">
                <div style={{ marginBottom: '10px' }}>
                  {withdrawn ? (
                    <span className="status-badge status-selesai">TERKIRIM KE REKENING</span>
                  ) : canWithdraw ? (
                    <span className="status-badge status-selesai">SIAP DICAIRKAN</span>
                  ) : (
                    <span className="status-badge status-menunggu">DITAHAN ({detailPayoutOrder.status_pesanan})</span>
                  )}
                </div>
                <div className="tx-detail-row">
                  <span className="tx-detail-label">No. Pesanan</span>
                  <span className="tx-detail-value" style={{ fontWeight: 800 }}>{detailPayoutOrder.nomor_pesanan}</span>
                </div>
                <div className="tx-detail-row">
                  <span className="tx-detail-label">Tanggal Transaksi</span>
                  <span className="tx-detail-value">
                    {new Date(detailPayoutOrder.tanggal_pesanan || detailPayoutOrder.created_at).toLocaleDateString('id-ID', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })} WIB
                  </span>
                </div>
              </div>

              <div className="tx-detail-section">
                <div className="tx-detail-heading">
                  <span>Produk &amp; Pembeli</span>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <img
                    src={detailPayoutOrder.product?.foto || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&auto=format&fit=crop&q=80'}
                    alt={detailPayoutOrder.product?.nama_produk}
                    className="tx-card-thumb"
                    style={{ width: '54px', height: '54px' }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--wise-text-primary)', marginBottom: '2px' }}>
                      {detailPayoutOrder.product?.nama_produk}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--wise-text-secondary)' }}>
                      {detailPayoutOrder.kuantitas} unit • Pembeli: {detailPayoutOrder.buyer?.name || '-'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="tx-detail-section">
                <div className="tx-detail-heading">
                  <span>Rekening Tujuan Pencairan</span>
                </div>
                <div className="tx-detail-row">
                  <span className="tx-detail-label">Bank</span>
                  <span className="tx-detail-value">{user?.nama_bank || 'BCA'}</span>
                </div>
                <div className="tx-detail-row">
                  <span className="tx-detail-label">Nomor Rekening</span>
                  <span className="tx-detail-value">{user?.nomor_rekening || '-'}</span>
                </div>
                {withdrawn ? (
                  <div className="tx-detail-row">
                    <span className="tx-detail-label">Waktu Dicairkan</span>
                    <span className="tx-detail-value">{new Date(payoutDate).toLocaleString('id-ID')}</span>
                  </div>
                ) : !canWithdraw ? (
                  <div style={{ marginTop: '8px', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '10px', padding: '10px 12px', fontSize: '12px', color: '#92400e', lineHeight: 1.45 }}>
                    Dana masih ditahan sistem (Escrow) dan akan terbuka otomatis setelah pembeli mengonfirmasi pesanan sampai.
                  </div>
                ) : null}
              </div>

              <div className="tx-detail-section">
                <div className="tx-detail-total-row" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
                  <span>Nominal Pencairan</span>
                  <span style={{ color: 'var(--wise-accent-positive)' }}>
                    Rp {Number(detailPayoutOrder.total_bayar).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '16px' }}>
                {canWithdraw && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={async () => {
                      const id = detailPayoutOrder.id;
                      setDetailPayoutOrder(null);
                      await handleWithdrawOrder(id);
                    }}
                    disabled={withdrawingId === detailPayoutOrder.id}
                  >
                    {withdrawingId === detailPayoutOrder.id ? 'Mencairkan...' : 'Cairkan Dana Sekarang'}
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setDetailPayoutOrder(null)}
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Modal Form Produk (Tambah/Ubah UC-10) */}
      {isProductModalOpen && (
        <div className="modal-overlay" onClick={() => setIsProductModalOpen(false)}>
          <div className="modal-content" style={{ maxWidth: '640px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {editingProduct ? 'Ubah Data Produk Pangan' : 'Tambah / Listing Produk Pangan Baru'}
              </h3>
              <button className="modal-close" onClick={() => setIsProductModalOpen(false)}>&times;</button>
            </div>

            {/* Template Cepat untuk Pengisian Cepat */}
            {!editingProduct && (
              <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0', marginBottom: '16px' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#334155', display: 'block', marginBottom: '8px' }}>
                  Isi Otomatis dengan Template Pangan Cepat:
                </span>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {quickTemplates.map((tpl, i) => (
                    <button
                      key={i}
                      type="button"
                      className="chip-btn"
                      style={{ fontSize: '11.5px', padding: '4px 8px' }}
                      onClick={() => applyTemplate(tpl)}
                    >
                      {tpl.nama_produk.split(' ')[0]} {tpl.nama_produk.split(' ')[1]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {productError && (
              <div style={{ background: '#fee2e2', color: '#991b1b', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '14px', border: '1px solid #f87171' }}>
                ⚠ <strong>Perhatian:</strong> {productError}
              </div>
            )}

            <form onSubmit={handleSaveProduct}>
              <div className="form-group">
                <label className="form-label">Nama Produk Pangan</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  placeholder="Contoh: Beras Pandan Wangi Cianjur"
                  value={formData.nama_produk}
                  onChange={(e) => setFormData({ ...formData, nama_produk: e.target.value })}
                />
              </div>

              <div className="responsive-grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Kategori Pangan</label>
                  <WiseSelect
                    value={formData.kategori}
                    onChange={(val) => setFormData({ ...formData, kategori: val })}
                    options={[
                      { value: 'Beras & Biji-bijian', label: 'Beras & Biji-bijian' },
                      { value: 'Sayuran', label: 'Sayuran' },
                      { value: 'Buah-buahan', label: 'Buah-buahan' },
                      { value: 'Daging & Telur', label: 'Daging & Telur' },
                      { value: 'Bumbu & Rempah', label: 'Bumbu & Rempah' },
                    ]}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Harga Satuan (Rp)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="form-control"
                    placeholder="Contoh: 15000"
                    value={formData.harga}
                    onChange={(e) => setFormData({ ...formData, harga: e.target.value })}
                  />
                </div>
              </div>

              <div className="responsive-grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Jumlah Stok Tersedia</label>
                  <input
                    type="number"
                    required
                    min="0"
                    className="form-control"
                    placeholder="Contoh: 100"
                    value={formData.stok}
                    onChange={(e) => setFormData({ ...formData, stok: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Batas Minimum Pembelian</label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="form-control"
                    title="Batas beli eceran (1) atau grosir (5/10)"
                    placeholder="1 untuk eceran, 5+ grosir"
                    value={formData.minimum_pembelian}
                    onChange={(e) => setFormData({ ...formData, minimum_pembelian: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Foto Produk (Bisa Unggah Lebih dari 1 Gambar)</label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleUploadProductImages}
                  style={{ display: 'none' }}
                />

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  <button
                    type="button"
                    className="wise-btn-glass"
                    onClick={() => fileInputRef.current?.click()}
                    style={{ height: '38px', padding: '0 16px', fontSize: '13px', fontWeight: 700 }}
                  >
                    + Pilih Gambar dari Perangkat
                  </button>
                </div>

                {/* Preview Galeri Gambar */}
                {formData.galeri_gambar && formData.galeri_gambar.length > 0 && (
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
                    {formData.galeri_gambar.map((imgSrc, idx) => (
                      <div
                        key={idx}
                        style={{
                          position: 'relative',
                          width: '108px',
                          height: '64px',
                          borderRadius: '12px',
                          overflow: 'hidden',
                          border: idx === 0 ? '2px solid var(--wise-surface-forest)' : '1px solid var(--wise-border-hairline)',
                          background: '#f8fafc',
                        }}
                      >
                        <img src={imgSrc} alt={`Preview ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                        {idx === 0 && (
                          <span style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            background: 'rgba(22, 51, 0, 0.85)',
                            color: '#9FE870',
                            fontSize: '9px',
                            fontWeight: 800,
                            textAlign: 'center',
                            padding: '2px 0',
                          }}>
                            BANNER UTAMA
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          title="Hapus gambar ini"
                          style={{
                            position: 'absolute',
                            top: '4px',
                            right: '4px',
                            width: '20px',
                            height: '20px',
                            borderRadius: '9999px',
                            border: 'none',
                            background: 'rgba(15, 23, 42, 0.78)',
                            color: '#FFFFFF',
                            fontSize: '12px',
                            lineHeight: 1,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Deskripsi & Mutu Produk</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Jelaskan kualitas, kesegaran, varietas, atau cara penyimpanan..."
                  value={formData.deskripsi}
                  onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                ></textarea>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsProductModalOpen(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={savingProduct}>
                  {savingProduct ? 'Menyimpan...' : 'Simpan & Tayangkan Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Kirim Pesanan */}
      {shippingOrder && (
        <div className="modal-overlay" onClick={() => setShippingOrder(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Kirim Pesanan Pangan</h3>
              <button className="modal-close" onClick={() => setShippingOrder(null)}>&times;</button>
            </div>

            <form onSubmit={handleShipOrder}>
              <div className="form-group">
                <label className="form-label">Pilih Kurir / Armada</label>
                <WiseSelect
                  value={kurir}
                  onChange={(val) => {
                    setKurir(val);
                    generateShippingDetails(val);
                  }}
                  options={[
                    { value: 'J&T Express', label: 'J&T Express' },
                    { value: 'SiCepat', label: 'SiCepat' },
                    { value: 'Gosend / GrabExpress', label: 'Gosend / GrabExpress Sameday' },
                  ]}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Nomor Resi Pengiriman (Otomatis)</label>
                <input
                  type="text"
                  readOnly
                  className="form-control"
                  style={{ background: '#F8FAF8', fontWeight: 700, color: 'var(--wise-surface-forest)', cursor: 'default' }}
                  value={nomorResi}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Estimasi Waktu Tiba (Otomatis)</label>
                <input
                  type="text"
                  readOnly
                  className="form-control"
                  style={{ background: '#F8FAF8', fontWeight: 700, color: 'var(--wise-text-primary)', cursor: 'default' }}
                  value={`${estimasiHari} Hari`}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShippingOrder(null)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={shippingLoading}>
                  {shippingLoading ? 'Mengirim...' : 'Konfirmasi Pengiriman'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tolak Pesanan */}
      {rejectingOrder && (
        <div className="modal-overlay" onClick={() => setRejectingOrder(null)}>
          <div className="modal-content" style={{ maxWidth: '460px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Tolak Pesanan</h3>
              <button type="button" className="modal-close" onClick={() => setRejectingOrder(null)}>&times;</button>
            </div>
            <p style={{ fontSize: '13.5px', color: 'var(--wise-text-secondary)', marginBottom: '14px', lineHeight: 1.5 }}>
              Pesanan <strong>{rejectingOrder.nomor_pesanan}</strong> ({rejectingOrder.product?.nama_produk}) akan dibatalkan, stok dikembalikan, dan dana pembeli dikembalikan.
            </p>
            <form onSubmit={handleRejectOrder}>
              <div className="form-group">
                <label className="form-label">Alasan Penolakan</label>
                <textarea
                  required
                  className="form-control"
                  rows="2"
                  placeholder="Contoh: Stok sedang kosong / kondisi panen tidak memenuhi kualitas"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                ></textarea>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setRejectingOrder(null)}>
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={rejectLoading}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '9999px',
                    border: 'none',
                    background: '#dc2626',
                    color: '#ffffff',
                    fontSize: '14px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {rejectLoading ? 'Menolak...' : 'Konfirmasi Tolak Pesanan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Crop Banner Foto Produk */}
      <ProductImageCropModal
        isOpen={cropQueue.length > 0}
        imageSrc={cropQueue[0] || ''}
        queueInfo={cropTotalCount > 1 ? `Foto ${cropTotalCount - cropQueue.length + 1} dari ${cropTotalCount}` : ''}
        onClose={handleCropSkip}
        onConfirm={handleCropConfirm}
      />
    </div>
  );
}
