import React, { useState, useEffect } from 'react';
import api from '../api';
import WiseSelect from '../components/WiseSelect';
import { sadayaToast, sadayaConfirm } from '../components/SadayaNotify';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('users'); // 'users', 'overdue', 'reports', 'payouts'
  const [loading, setLoading] = useState(false);

  // State UC-12: Kelola Data Pengguna
  const [users, setUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState('');

  // State UC-13: Pantau Keterlambatan
  const [overdueOrders, setOverdueOrders] = useState([]);

  // State UC-14: Laporan Transaksi
  const [reportSummary, setReportSummary] = useState(null);
  const [reportOrders, setReportOrders] = useState([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reportStatus, setReportStatus] = useState('Semua');

  // State Riwayat Payout
  const [payouts, setPayouts] = useState([]);

  // Modal Detail Laporan Transaksi (Mobile & Desktop)
  const [detailReportOrder, setDetailReportOrder] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users', { params: { role: roleFilter || undefined } });
      setUsers(res.data.data || []);
    } catch (err) {
      console.error('Gagal mengambil data pengguna:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOverdue = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/overdue-orders');
      setOverdueOrders(res.data.data || []);
    } catch (err) {
      console.error('Gagal mengambil daftar keterlambatan:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/reports', {
        params: {
          start_date: startDate || undefined,
          end_date: endDate || undefined,
          status: reportStatus,
        },
      });
      setReportSummary(res.data.summary);
      setReportOrders(res.data.data || []);
    } catch (err) {
      console.error('Gagal mengambil laporan:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPayouts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/payouts');
      setPayouts(res.data.data || []);
    } catch (err) {
      console.error('Gagal mengambil daftar payout:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'users') fetchUsers();
    else if (activeTab === 'overdue') fetchOverdue();
    else if (activeTab === 'reports') fetchReports();
    else if (activeTab === 'payouts') fetchPayouts();
  }, [activeTab, roleFilter]);

  // Aksi Kelola Pengguna (UC-12)
  const handleUserAction = async (userId, action) => {
    const actionNames = {
      verify: 'memverifikasi akun penjual ini',
      reject: 'menolak verifikasi penjual ini',
      block: 'memblokir akun pengguna ini',
      unblock: 'mengaktifkan kembali akun pengguna ini',
      delete: 'MENGHAPUS PERMANEN akun pengguna ini',
    };

    if (!(await sadayaConfirm(`Apakah Anda yakin ingin ${actionNames[action]}?`, { danger: ['reject', 'block', 'delete'].includes(action) }))) return;

    try {
      const res = await api.post(`/admin/users/${userId}/action`, { action });
      sadayaToast.success(res.data.message);
      fetchUsers();
    } catch (err) {
      sadayaToast.error(err.response?.data?.message || 'Gagal memproses aksi.');
    }
  };

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
      <div style={{ marginBottom: '28px' }}>
        <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--wise-accent-positive)', marginBottom: '4px' }}>
          PUSAT KENDALI OPERASIONAL SISTEM
        </div>
        <h2 className="wise-headline-md" style={{ color: 'var(--wise-text-primary)' }}>
          ADMINISTRATOR SISTEM.
        </h2>
        <p className="wise-body-md" style={{ fontSize: '16px', color: 'var(--wise-text-secondary)', marginTop: '4px' }}>
          Verifikasi toko mitra, pemantauan ketepatan pengiriman, dan rekapitulasi transaksi.
        </p>
      </div>

      {/* Tabs Menu Admin */}
      <div className="tabs-header">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'users' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Manajemen Pengguna
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'overdue' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('overdue')}
        >
          Pemantauan Keterlambatan
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'reports' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          Laporan &amp; Rekapitulasi
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'payouts' ? 'active-tab' : ''}`}
          onClick={() => setActiveTab('payouts')}
        >
          Riwayat Payout Penjual
        </button>
      </div>

      {/* TAB 1: MANAJEMEN PENGGUNA (UC-12) */}
      {activeTab === 'users' && (
        <div>
          <div className="card" style={{ marginBottom: '18px', padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: '600' }}>Filter Peran:</span>
              <WiseSelect
                value={roleFilter}
                onChange={(val) => setRoleFilter(val)}
                style={{ width: '175px' }}
                options={[
                  { value: '', label: 'Semua Pengguna' },
                  { value: 'pembeli', label: 'Pembeli' },
                  { value: 'penjual', label: 'Penjual' },
                  { value: 'admin', label: 'Administrator' },
                ]}
              />
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={fetchUsers}>
              Refresh Data
            </button>
          </div>

          {/* Desktop: Tabel Manajemen Pengguna */}
          <div className="table-responsive card tx-desktop-only" style={{ padding: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Nama Pengguna</th>
                  <th>Email &amp; Telepon</th>
                  <th>Peran</th>
                  <th>Status Akun</th>
                  <th>Status Verifikasi</th>
                  <th>Detail Lapak / Alamat</th>
                  <th>Tindakan</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <strong style={{ color: '#0f172a' }}>{u.name}</strong>
                    </td>
                    <td>
                      <div style={{ fontSize: '12px' }}>{u.email}</div>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>{u.phone || '-'}</div>
                    </td>
                    <td>
                      <span style={{ textTransform: 'uppercase', fontSize: '11px', fontWeight: '700', padding: '2px 6px', borderRadius: '4px', background: '#f1f5f9' }}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${u.status_akun === 'Aktif' ? 'status-selesai' : 'status-batal'}`}>
                        {u.status_akun}
                      </span>
                    </td>
                    <td>
                      {u.role === 'penjual' ? (
                        <span className={`status-badge ${
                          u.status_verifikasi === 'Terverifikasi' ? 'status-selesai' :
                          u.status_verifikasi === 'Menunggu' ? 'status-menunggu' : 'status-batal'
                        }`}>
                          {u.status_verifikasi}
                        </span>
                      ) : (
                        <span style={{ fontSize: '12px', color: '#64748b' }}>-</span>
                      )}
                    </td>
                    <td style={{ fontSize: '12px', maxWidth: '220px', whiteSpace: 'normal', wordBreak: 'break-word' }}>
                      {u.role === 'penjual' ? (
                        <div>
                          <strong>{u.nama_toko}</strong>
                          <div style={{ color: '#64748b' }}>{u.nama_bank} - {u.nomor_rekening}</div>
                        </div>
                      ) : (
                        <div>{u.alamat || '-'}</div>
                      )}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {/* Verifikasi Penjual */}
                        {u.role === 'penjual' && u.status_verifikasi === 'Menunggu' && (
                          <>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              style={{ padding: '3px 7px', fontSize: '11px' }}
                              onClick={() => handleUserAction(u.id, 'verify')}
                              title="Setujui Verifikasi Lapak"
                            >
                              ✓ Setujui
                            </button>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              style={{ padding: '3px 7px', fontSize: '11px', color: '#dc2626' }}
                              onClick={() => handleUserAction(u.id, 'reject')}
                              title="Tolak Verifikasi"
                            >
                              ✕ Tolak
                            </button>
                          </>
                        )}

                        {/* Blokir / Buka Blokir */}
                        {u.role !== 'admin' && (
                          u.status_akun === 'Aktif' ? (
                            <button
                              type="button"
                              className="btn btn-warning btn-sm"
                              style={{ padding: '3px 7px', fontSize: '11px' }}
                              onClick={() => handleUserAction(u.id, 'block')}
                              title="Blokir Akun"
                            >
                              Blokir
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              style={{ padding: '3px 7px', fontSize: '11px', color: '#16a34a' }}
                              onClick={() => handleUserAction(u.id, 'unblock')}
                              title="Buka Blokir"
                            >
                              Buka Blokir
                            </button>
                          )
                        )}

                        {/* Hapus Akun */}
                        {u.role !== 'admin' && (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            style={{ padding: '3px 7px', fontSize: '11px' }}
                            onClick={() => handleUserAction(u.id, 'delete')}
                            title="Hapus Akun Permanen"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: Daftar Kartu Pengguna */}
          <div className="tx-mobile-only">
            {users.length === 0 ? (
              <div className="tx-empty-card">Belum ada data pengguna untuk filter ini.</div>
            ) : (
              users.map((u) => (
                <div key={u.id} className="tx-card" style={{ cursor: 'default' }}>
                  <div className="tx-card-header">
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--wise-text-primary)', wordBreak: 'break-word' }}>
                        {u.name}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px', flexWrap: 'wrap' }}>
                        <span style={{ textTransform: 'uppercase', fontSize: '10px', fontWeight: 800, padding: '2px 7px', borderRadius: '9999px', background: '#f1f5f9', color: '#334155' }}>
                          {u.role}
                        </span>
                        {u.role === 'penjual' && (
                          <span className={`status-badge ${
                            u.status_verifikasi === 'Terverifikasi' ? 'status-selesai' :
                            u.status_verifikasi === 'Menunggu' ? 'status-menunggu' : 'status-batal'
                          }`} style={{ fontSize: '10.5px', padding: '2px 8px' }}>
                            {u.status_verifikasi}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className={`status-badge ${u.status_akun === 'Aktif' ? 'status-selesai' : 'status-batal'}`} style={{ flexShrink: 0 }}>
                      {u.status_akun}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '12px', color: 'var(--wise-text-secondary)', marginBottom: u.role !== 'admin' ? '12px' : 0 }}>
                    <div style={{ wordBreak: 'break-all' }}>
                      <strong style={{ color: 'var(--wise-text-primary)' }}>Email:</strong> {u.email}
                    </div>
                    <div>
                      <strong style={{ color: 'var(--wise-text-primary)' }}>Telepon:</strong> {u.phone || '-'}
                    </div>
                    {u.role === 'penjual' ? (
                      <div style={{ wordBreak: 'break-word' }}>
                        <strong style={{ color: 'var(--wise-text-primary)' }}>Lapak:</strong> {u.nama_toko || '-'} ({u.nama_bank || '-'} - {u.nomor_rekening || '-'})
                      </div>
                    ) : (
                      <div style={{ wordBreak: 'break-word', lineHeight: 1.45 }}>
                        <strong style={{ color: 'var(--wise-text-primary)' }}>Alamat:</strong> {u.alamat || '-'}
                      </div>
                    )}
                  </div>

                  {u.role !== 'admin' && (
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', paddingTop: '10px', borderTop: '1px solid rgba(14, 15, 12, 0.07)' }}>
                      {u.role === 'penjual' && u.status_verifikasi === 'Menunggu' && (
                        <>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                            onClick={() => handleUserAction(u.id, 'verify')}
                          >
                            ✓ Setujui
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ height: '32px', padding: '0 12px', fontSize: '12px', color: '#dc2626' }}
                            onClick={() => handleUserAction(u.id, 'reject')}
                          >
                            ✕ Tolak
                          </button>
                        </>
                      )}

                      {u.status_akun === 'Aktif' ? (
                        <button
                          type="button"
                          className="btn btn-warning btn-sm"
                          style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                          onClick={() => handleUserAction(u.id, 'block')}
                        >
                          Blokir
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ height: '32px', padding: '0 12px', fontSize: '12px', color: '#16a34a' }}
                          onClick={() => handleUserAction(u.id, 'unblock')}
                        >
                          Buka Blokir
                        </button>
                      )}

                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                        onClick={() => handleUserAction(u.id, 'delete')}
                      >
                        Hapus
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PEMANTAUAN KETERLAMBATAN PENGIRIMAN (UC-13) */}
      {activeTab === 'overdue' && (
        <div>
          <div className="card" style={{ marginBottom: '18px', background: '#fffbeb', border: '1px solid #fde68a' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#92400e', marginBottom: '4px' }}>
              Log Pesanan Terlambat (Melebihi Estimasi Waktu Sampai)
            </h4>
            <p style={{ fontSize: '13px', color: '#b45309' }}>
              Sistem mendeteksi transaksi pangan berstatus "Dikirim" yang melewati estimasi waktu tiba agar tim dapat menindaklanjuti dengan penjual atau kurir terkait.
            </p>
          </div>

          {overdueOrders.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
              <div style={{ marginBottom: '10px' }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h4 style={{ fontWeight: '700', color: '#16a34a' }}>Tidak Ada Pesanan Terlambat</h4>
              <p style={{ color: '#64748b', fontSize: '13px' }}>Semua pengiriman pesanan pangan saat ini berjalan tepat waktu.</p>
            </div>
          ) : (
            <>
              <div className="table-responsive card tx-desktop-only" style={{ padding: 0 }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>No. Pesanan</th>
                      <th>Produk Pangan</th>
                      <th>Pembeli &amp; Penjual</th>
                      <th>Kurir &amp; No. Resi</th>
                      <th>Estimasi Sampai</th>
                      <th>Keterlambatan</th>
                      <th>Total Nilai</th>
                    </tr>
                  </thead>
                  <tbody>
                    {overdueOrders.map((ord) => (
                      <tr key={ord.id} style={{ background: '#fff1f2' }}>
                        <td><strong style={{ color: '#e11d48' }}>{ord.nomor_pesanan}</strong></td>
                        <td><strong>{ord.nama_produk}</strong></td>
                        <td style={{ fontSize: '12px' }}>
                          <div>Pembeli: <strong>{ord.pembeli}</strong></div>
                          <div style={{ color: '#64748b' }}>Penjual: {ord.penjual}</div>
                        </td>
                        <td>
                          <div style={{ fontSize: '12.5px', fontWeight: '600' }}>{ord.kurir}</div>
                          <div style={{ fontSize: '11px', color: '#64748b' }}>Resi: {ord.nomor_resi}</div>
                        </td>
                        <td style={{ fontSize: '12px' }}>
                          {new Date(ord.estimasi_sampai).toLocaleDateString('id-ID')}
                        </td>
                        <td>
                          <span className="status-badge status-batal" style={{ fontSize: '11.5px' }}>
                            Terlambat {ord.terlambat_hari} hari ({ord.terlambat_jam} jam)
                          </span>
                        </td>
                        <td style={{ fontWeight: '800', color: '#10b981' }}>
                          Rp {Number(ord.total_bayar).toLocaleString('id-ID')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile: Kartu Keterlambatan */}
              <div className="tx-mobile-only">
                {overdueOrders.map((ord) => (
                  <div key={ord.id} className="tx-card" style={{ borderColor: '#fecdd3', background: '#fff9fa', cursor: 'default' }}>
                    <div className="tx-card-header">
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '13px', fontWeight: 800, color: '#e11d48' }}>{ord.nomor_pesanan}</div>
                        <div className="tx-card-date">
                          Est. {new Date(ord.estimasi_sampai).toLocaleDateString('id-ID')}
                        </div>
                      </div>
                      <span className="status-badge status-batal" style={{ flexShrink: 0, fontSize: '10.5px' }}>
                        +{ord.terlambat_hari} hr ({ord.terlambat_jam} jam)
                      </span>
                    </div>
                    <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--wise-text-primary)', marginBottom: '6px' }}>
                      {ord.nama_produk}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--wise-text-secondary)', display: 'flex', flexDirection: 'column', gap: '3px', marginBottom: '10px' }}>
                      <div>Pembeli: <strong>{ord.pembeli}</strong></div>
                      <div>Penjual: {ord.penjual}</div>
                      <div>Kurir: {ord.kurir} • Resi: <strong>{ord.nomor_resi}</strong></div>
                    </div>
                    <div className="tx-card-footer">
                      <span className="tx-card-total-label">Total Nilai</span>
                      <span className="tx-card-total-val" style={{ color: 'var(--wise-accent-positive)' }}>
                        Rp {Number(ord.total_bayar).toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 3: LAPORAN & REKAPITULASI TRANSAKSI (UC-14) */}
      {activeTab === 'reports' && (
        <div>
          {/* Form Filter Periode (UC-14) */}
          <div className="card" style={{ marginBottom: '20px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '14px', color: '#0f172a' }}>
              Filter Periode &amp; Kategori Laporan Transaksi
            </h4>
            <div className="admin-report-filter-grid">
              <div>
                <label className="form-label">Tanggal Mulai</label>
                <input
                  type="date"
                  className="form-control"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div>
                <label className="form-label">Tanggal Akhir</label>
                <input
                  type="date"
                  className="form-control"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
              <div>
                <label className="form-label">Status Pesanan</label>
                <WiseSelect
                  value={reportStatus}
                  onChange={(val) => setReportStatus(val)}
                  style={{ width: '100%' }}
                  menuMinWidth="210px"
                  options={[
                    { value: 'Semua', label: 'Semua Status' },
                    { value: 'Selesai', label: 'Selesai' },
                    { value: 'Dibayar', label: 'Dibayar (Hold)' },
                    { value: 'Diproses', label: 'Diproses' },
                    { value: 'Dikirim', label: 'Dikirim' },
                    { value: 'Menunggu Pembayaran', label: 'Menunggu Pembayaran' },
                    { value: 'Dibatalkan', label: 'Dibatalkan' },
                  ]}
                />
              </div>
              <button type="button" className="btn btn-primary" onClick={fetchReports}>
                Terapkan Filter
              </button>
            </div>
          </div>

          {/* Cards Ringkasan Rekapitulasi */}
          {reportSummary && (
            <div className="admin-summary-grid">
              <div className="card admin-summary-card" style={{ background: '#f8fafc' }}>
                <div className="admin-summary-label" style={{ color: '#64748b' }}>TOTAL TRANSAKSI</div>
                <div className="admin-summary-value" style={{ color: '#0f172a' }}>
                  {reportSummary.total_transaksi} Pesanan
                </div>
              </div>

              <div className="card admin-summary-card" style={{ background: '#ecfdf5', borderColor: '#a7f3d0' }}>
                <div className="admin-summary-label" style={{ color: '#047857' }}>TOTAL PERPUTARAN</div>
                <div className="admin-summary-value" style={{ color: '#065f46' }}>
                  Rp {Number(reportSummary.total_nominal).toLocaleString('id-ID')}
                </div>
              </div>

              <div className="card admin-summary-card" style={{ background: '#eff6ff', borderColor: '#bfdbfe' }}>
                <div className="admin-summary-label" style={{ color: '#1e40af' }}>DANA DITAHAN (HOLD)</div>
                <div className="admin-summary-value" style={{ color: '#1e3a8a' }}>
                  Rp {Number(reportSummary.dana_ditahan).toLocaleString('id-ID')}
                </div>
              </div>

              <div className="card admin-summary-card" style={{ background: '#fef3c7', borderColor: '#fde68a' }}>
                <div className="admin-summary-label" style={{ color: '#92400e' }}>DANA DITERUSKAN</div>
                <div className="admin-summary-value" style={{ color: '#78350f' }}>
                  Rp {Number(reportSummary.dana_diteruskan).toLocaleString('id-ID')}
                </div>
              </div>
            </div>
          )}

          {/* Desktop: Tabel Log Transaksi Lengkap */}
          <div className="table-responsive card tx-desktop-only" style={{ padding: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>No. Pesanan</th>
                  <th>Tanggal</th>
                  <th>Pembeli</th>
                  <th>Penjual (Lapak)</th>
                  <th>Produk &amp; Qty</th>
                  <th>Metode Bayar</th>
                  <th>Status Pesanan</th>
                  <th>Total Bayar</th>
                </tr>
              </thead>
              <tbody>
                {reportOrders.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ textAlign: 'center', color: '#64748b', padding: '28px' }}>
                      Belum ada data transaksi untuk periode ini.
                    </td>
                  </tr>
                ) : (
                  reportOrders.map((ord) => (
                    <tr key={ord.id}>
                      <td><strong>{ord.nomor_pesanan}</strong></td>
                      <td style={{ fontSize: '12px' }}>
                        {new Date(ord.tanggal_pesanan).toLocaleDateString('id-ID')}
                      </td>
                      <td>{ord.buyer?.name}</td>
                      <td>{ord.seller?.nama_toko || ord.seller?.name}</td>
                      <td>{ord.product?.nama_produk} ({ord.kuantitas})</td>
                      <td>{ord.payment?.metode_pembayaran || '-'}</td>
                      <td>
                        <span className={`status-badge ${
                          ord.status_pesanan === 'Selesai' ? 'status-selesai' :
                          ord.status_pesanan === 'Dibayar' ? 'status-dibayar' :
                          ord.status_pesanan === 'Dikirim' ? 'status-dikirim' :
                          ord.status_pesanan === 'Diproses' ? 'status-diproses' :
                          ord.status_pesanan === 'Dibatalkan' ? 'status-batal' : 'status-menunggu'
                        }`}>
                          {ord.status_pesanan}
                        </span>
                      </td>
                      <td style={{ fontWeight: '800', color: '#10b981' }}>
                        Rp {Number(ord.total_bayar).toLocaleString('id-ID')}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile: Daftar Transaksi Laporan Ringkas (Ketuk untuk Detail) */}
          <div className="tx-mobile-only">
            {reportOrders.length === 0 ? (
              <div className="tx-empty-card">
                Belum ada transaksi untuk filter periode atau status yang dipilih.
              </div>
            ) : (
              reportOrders.map((ord) => (
                <div key={ord.id} className="tx-card" onClick={() => setDetailReportOrder(ord)}>
                  <div className="tx-card-header">
                    <div className="tx-card-meta">
                      <span className="tx-card-icon">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                        </svg>
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="tx-card-type">{ord.nomor_pesanan}</div>
                        <div className="tx-card-date">
                          {new Date(ord.tanggal_pesanan).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                      </div>
                    </div>
                    <span className={`status-badge ${
                      ord.status_pesanan === 'Selesai' ? 'status-selesai' :
                      ord.status_pesanan === 'Dibayar' ? 'status-dibayar' :
                      ord.status_pesanan === 'Dikirim' ? 'status-dikirim' :
                      ord.status_pesanan === 'Diproses' ? 'status-diproses' :
                      ord.status_pesanan === 'Dibatalkan' ? 'status-batal' : 'status-menunggu'
                    }`} style={{ flexShrink: 0 }}>
                      {ord.status_pesanan === 'Menunggu Pembayaran' ? 'Belum Bayar' : ord.status_pesanan}
                    </span>
                  </div>

                  <div style={{ marginBottom: '10px' }}>
                    <div className="tx-card-title">{ord.product?.nama_produk} ({ord.kuantitas} unit)</div>
                    <div className="tx-card-sub">
                      {ord.buyer?.name || '-'} &rarr; {ord.seller?.nama_toko || ord.seller?.name || '-'}
                    </div>
                  </div>

                  <div className="tx-card-footer">
                    <div>
                      <div className="tx-card-total-label">Total Bayar</div>
                      <div className="tx-card-total-val" style={{ color: 'var(--wise-accent-positive)' }}>
                        Rp {Number(ord.total_bayar).toLocaleString('id-ID')}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ height: '32px', padding: '0 14px', fontSize: '12px' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setDetailReportOrder(ord);
                      }}
                    >
                      Lihat Detail
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 4: RIWAYAT PAYOUT */}
      {activeTab === 'payouts' && (
        <div className="card">
          <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '8px' }}>
            Riwayat Pencairan Dana ke Penjual
          </h3>
          <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>
            Log otomatis ketika pembeli mengonfirmasi pesanan telah diterima.
          </p>

          {/* Desktop: Tabel Riwayat Payout */}
          <div className="table-responsive tx-desktop-only">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID Payout</th>
                  <th>Toko Penjual</th>
                  <th>Rekening Tujuan</th>
                  <th>Nominal Transfer</th>
                  <th>Status</th>
                  <th>Waktu Pencairan</th>
                </tr>
              </thead>
              <tbody>
                {payouts.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', color: '#64748b', padding: '28px' }}>
                      Belum ada riwayat pencairan dana ke penjual.
                    </td>
                  </tr>
                ) : (
                  payouts.map((p) => (
                    <tr key={p.id}>
                      <td><strong>PAYOUT-{p.id}</strong></td>
                      <td>{p.seller?.nama_toko || p.seller?.name}</td>
                      <td>{p.nama_bank} - {p.nomor_rekening}</td>
                      <td style={{ fontWeight: '800', color: '#10b981' }}>
                        Rp {Number(p.nominal).toLocaleString('id-ID')}
                      </td>
                      <td><span className="status-badge status-selesai">{p.status_pencairan}</span></td>
                      <td style={{ fontSize: '12px' }}>{new Date(p.tanggal_pencairan).toLocaleString('id-ID')}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile: Daftar Kartu Riwayat Payout */}
          <div className="tx-mobile-only">
            {payouts.length === 0 ? (
              <div className="tx-empty-card">
                <strong style={{ display: 'block', color: 'var(--wise-text-primary)', marginBottom: '4px' }}>
                  Belum ada riwayat payout
                </strong>
                Riwayat pencairan dana ke rekening penjual akan muncul di sini.
              </div>
            ) : (
              payouts.map((p) => (
                <div key={p.id} className="tx-card" style={{ cursor: 'default' }}>
                  <div className="tx-card-header">
                    <div className="tx-card-meta">
                      <span className="tx-card-icon">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="12" y1="1" x2="12" y2="23" />
                          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="tx-card-type">PAYOUT-{p.id}</div>
                        <div className="tx-card-date">
                          {new Date(p.tanggal_pencairan).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </div>
                    </div>
                    <span className="status-badge status-selesai" style={{ flexShrink: 0 }}>
                      {p.status_pencairan}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '12.5px', color: 'var(--wise-text-secondary)', marginBottom: '10px' }}>
                    <div style={{ fontWeight: 700, color: 'var(--wise-text-primary)' }}>
                      {p.seller?.nama_toko || p.seller?.name}
                    </div>
                    <div>Rekening: {p.nama_bank} - {p.nomor_rekening}</div>
                  </div>

                  <div className="tx-card-footer">
                    <span className="tx-card-total-label">Nominal Transfer</span>
                    <span className="tx-card-total-val" style={{ color: 'var(--wise-accent-positive)' }}>
                      Rp {Number(p.nominal).toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Modal Detail Transaksi Laporan */}
      {detailReportOrder && (
        <div className="modal-overlay" onClick={() => setDetailReportOrder(null)}>
          <div className="modal-content" style={{ maxWidth: '520px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Detail Transaksi</h3>
              <button className="modal-close" onClick={() => setDetailReportOrder(null)}>&times;</button>
            </div>

            <div className="tx-detail-section">
              <div style={{ marginBottom: '10px' }}>
                <span className={`status-badge ${
                  detailReportOrder.status_pesanan === 'Selesai' ? 'status-selesai' :
                  detailReportOrder.status_pesanan === 'Dibayar' ? 'status-dibayar' :
                  detailReportOrder.status_pesanan === 'Dikirim' ? 'status-dikirim' :
                  detailReportOrder.status_pesanan === 'Diproses' ? 'status-diproses' :
                  detailReportOrder.status_pesanan === 'Dibatalkan' ? 'status-batal' : 'status-menunggu'
                }`}>
                  {detailReportOrder.status_pesanan}
                </span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">No. Pesanan</span>
                <span className="tx-detail-value" style={{ fontWeight: 800 }}>{detailReportOrder.nomor_pesanan}</span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">Tanggal</span>
                <span className="tx-detail-value">
                  {new Date(detailReportOrder.tanggal_pesanan).toLocaleDateString('id-ID', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </div>

            <div className="tx-detail-section">
              <div className="tx-detail-heading">
                <span>Pihak &amp; Produk</span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">Pembeli</span>
                <span className="tx-detail-value">{detailReportOrder.buyer?.name || '-'}</span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">Penjual (Lapak)</span>
                <span className="tx-detail-value">{detailReportOrder.seller?.nama_toko || detailReportOrder.seller?.name || '-'}</span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">Produk</span>
                <span className="tx-detail-value">{detailReportOrder.product?.nama_produk || '-'} ({detailReportOrder.kuantitas} unit)</span>
              </div>
              <div className="tx-detail-row">
                <span className="tx-detail-label">Metode Bayar</span>
                <span className="tx-detail-value">{detailReportOrder.payment?.metode_pembayaran || '-'}</span>
              </div>
            </div>

            <div className="tx-detail-section">
              <div className="tx-detail-total-row" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
                <span>Total Bayar</span>
                <span style={{ color: 'var(--wise-accent-positive)' }}>
                  Rp {Number(detailReportOrder.total_bayar).toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setDetailReportOrder(null)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
