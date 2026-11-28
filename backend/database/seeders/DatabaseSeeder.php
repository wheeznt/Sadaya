<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\Payment;
use App\Models\PayoutRecord;
use App\Models\Product;
use App\Models\User;
use App\Models\UserAddress;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Admin Sistem
        User::create([
            'name' => 'Admin Sadaya Nusantara',
            'email' => 'admin@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6281234567890',
            'role' => 'admin',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Terverifikasi',
            'alamat' => 'Jl. Jenderal Sudirman No. 52, Jakarta Selatan',
            'latitude' => -6.224100,
            'longitude' => 106.809500,
        ]);

        // 2. Penjual Nasional (Tersebar di berbagai wilayah Indonesia)
        $sellerJabar1 = User::create([
            'name' => 'Haji Suryana',
            'email' => 'tani_makmur@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6282123456781',
            'role' => 'penjual',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Terverifikasi',
            'nama_toko' => 'Kelompok Tani Makmur Cianjur & Bandung',
            'alamat_toko' => 'Jl. Raya Cibiru No. 45, Bandung, Jawa Barat',
            'latitude' => -6.931252,
            'longitude' => 107.717142,
            'nomor_rekening' => '5420987612',
            'nama_bank' => 'Bank Mandiri',
        ]);

        $sellerJabar2 = User::create([
            'name' => 'Ahmad Fauzi',
            'email' => 'berkah_pangan@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6282123456782',
            'role' => 'penjual',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Terverifikasi',
            'nama_toko' => 'Kebun Segar Lembang',
            'alamat_toko' => 'Jl. Maribaya No. 12, Lembang, Jawa Barat',
            'latitude' => -6.816667,
            'longitude' => 107.616667,
            'nomor_rekening' => '0148876543',
            'nama_bank' => 'BCA',
        ]);

        $sellerJakarta = User::create([
            'name' => 'Hendra Wijaya',
            'email' => 'bahari_jakarta@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6281311223344',
            'role' => 'penjual',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Terverifikasi',
            'nama_toko' => 'Pangan Segar Nusantara Jakarta',
            'alamat_toko' => 'Pasar Ikan Modern Muara Angke, Jakarta Utara',
            'latitude' => -6.110000,
            'longitude' => 106.775000,
            'nomor_rekening' => '0876543210',
            'nama_bank' => 'BCA',
        ]);

        $sellerJogja = User::create([
            'name' => 'Slamet Riyadi',
            'email' => 'tani_jogja@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6285644556677',
            'role' => 'penjual',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Terverifikasi',
            'nama_toko' => 'Lumbung Pangan Jogja & Jateng',
            'alamat_toko' => 'Jl. Kaliurang KM 8, Sleman, DI Yogyakarta',
            'latitude' => -7.735000,
            'longitude' => 110.395000,
            'nomor_rekening' => '3344556677',
            'nama_bank' => 'BRI',
        ]);

        $sellerJatim = User::create([
            'name' => 'Rina Kusuma',
            'email' => 'agro_malang@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6281233445566',
            'role' => 'penjual',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Terverifikasi',
            'nama_toko' => 'Agro Buah & Sayur Batu Malang',
            'alamat_toko' => 'Jl. Raya Punten No. 28, Batu, Jawa Timur',
            'latitude' => -7.867100,
            'longitude' => 112.523900,
            'nomor_rekening' => '9988776655',
            'nama_bank' => 'BNI',
        ]);

        $sellerMedan = User::create([
            'name' => 'Jhonatan Ginting',
            'email' => 'karo_fresh@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6281166778899',
            'role' => 'penjual',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Terverifikasi',
            'nama_toko' => 'Hasil Bumi Tanah Karo',
            'alamat_toko' => 'Jl. Jamin Ginting KM 45, Berastagi, Sumatera Utara',
            'latitude' => 3.195000,
            'longitude' => 98.508000,
            'nomor_rekening' => '1122334455',
            'nama_bank' => 'Bank Mandiri',
        ]);

        $sellerBali = User::create([
            'name' => 'I Made Putu',
            'email' => 'subak_bali@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6281999887766',
            'role' => 'penjual',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Terverifikasi',
            'nama_toko' => 'Subak Organik Bali',
            'alamat_toko' => 'Desa Jatiluwih, Tabanan, Bali',
            'latitude' => -8.368000,
            'longitude' => 115.131000,
            'nomor_rekening' => '6677889900',
            'nama_bank' => 'BCA',
        ]);

        $sellerMakassar = User::create([
            'name' => 'Daeng Mansur',
            'email' => 'bahari_sulsel@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6281355667788',
            'role' => 'penjual',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Terverifikasi',
            'nama_toko' => 'Pangan Bahari & Tani Sulsel',
            'alamat_toko' => 'Jl. Somba Opu No. 88, Makassar, Sulawesi Selatan',
            'latitude' => -5.147665,
            'longitude' => 119.432732,
            'nomor_rekening' => '4455667788',
            'nama_bank' => 'BRI',
        ]);

        // Penjual Baru (Menunggu Verifikasi)
        User::create([
            'name' => 'Budi Santoso',
            'email' => 'penjual_baru@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6282123456783',
            'role' => 'penjual',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Menunggu',
            'nama_toko' => 'Toko Sembako Segar Barokah',
            'alamat_toko' => 'Jl. Ahmad Yani No. 110, Surabaya, Jawa Timur',
            'latitude' => -7.310000,
            'longitude' => 112.735000,
            'nomor_rekening' => '1120034567',
            'nama_bank' => 'BRI',
        ]);

        // 3. Pembeli
        $buyer1 = User::create([
            'name' => 'Azka Athallah',
            'email' => 'pembeli@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6285712345678',
            'role' => 'pembeli',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Terverifikasi',
            'alamat' => 'Jl. Menteng Raya No. 18, Kec. Menteng, Jakarta Pusat 10340',
            'latitude' => -6.186486,
            'longitude' => 106.834091,
            'catatan_alamat' => 'Apartemen / Rumah Pagar Putih',
        ]);

        UserAddress::create([
            'user_id' => $buyer1->id,
            'label' => 'Rumah',
            'kota_kabupaten' => 'Kota Jakarta Pusat, DKI Jakarta',
            'kecamatan' => 'Menteng',
            'kode_pos' => '10340',
            'alamat_lengkap' => 'Jl. Menteng Raya No. 18',
            'latitude' => -6.186486,
            'longitude' => 106.834091,
            'is_default' => true,
        ]);

        UserAddress::create([
            'user_id' => $buyer1->id,
            'label' => 'Kantor / Dapur',
            'kota_kabupaten' => 'Kota Bandung, Jawa Barat',
            'kecamatan' => 'Cibiru',
            'kode_pos' => '40615',
            'alamat_lengkap' => 'Jl. Raya Cibiru No. 25',
            'latitude' => -6.932800,
            'longitude' => 107.718500,
            'is_default' => false,
        ]);

        User::create([
            'name' => 'Siti Nurhaliza',
            'email' => 'siti@sadaya.id',
            'password' => Hash::make('password'),
            'phone' => '+6285799988877',
            'role' => 'pembeli',
            'status_akun' => 'Aktif',
            'status_verifikasi' => 'Terverifikasi',
            'alamat' => 'Jl. Dago Asri No. 18, Bandung, Jawa Barat',
            'latitude' => -6.878500,
            'longitude' => 107.617500,
        ]);

        // 4. Produk Pangan Nusantara (22 Produk Khas Daerah Seluruh Indonesia)
        $p1 = Product::create([
            'penjual_id' => $sellerJabar1->id,
            'nama_produk' => 'Beras Pandan Wangi Cianjur Premium (1 kg)',
            'kategori' => 'Beras & Biji-bijian',
            'harga' => 15500,
            'stok' => 500,
            'minimum_pembelian' => 5,
            'deskripsi' => 'Beras pulen wangi pandan alami asli panen Cianjur, Jawa Barat. Tanpa pemutih dan cocok untuk konsumsi harian maupun katering.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerJabar1->id,
            'nama_produk' => 'Cabai Merah Keriting Priangan Segar',
            'kategori' => 'Bumbu & Rempah',
            'harga' => 38000,
            'stok' => 80,
            'minimum_pembelian' => 1,
            'deskripsi' => 'Cabai merah keriting petik pagi dari dataran tinggi Jawa Barat. Pedas mantap dan tahan lama.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerJabar1->id,
            'nama_produk' => 'Telur Ayam Kampung Fresh Kandang',
            'kategori' => 'Daging & Telur',
            'harga' => 32000,
            'stok' => 200,
            'minimum_pembelian' => 2,
            'deskripsi' => 'Telur ayam kampung segar langsung dari peternakan rakyat. Kuning telur pekat dan kaya nutrisi.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600&auto=format&fit=crop&q=80',
        ]);

        $p4 = Product::create([
            'penjual_id' => $sellerJabar2->id,
            'nama_produk' => 'Kentang Granola Lembang Super',
            'kategori' => 'Sayuran',
            'harga' => 16500,
            'stok' => 350,
            'minimum_pembelian' => 3,
            'deskripsi' => 'Kentang dataran tinggi Lembang ukuran besar dan padat. Pas untuk perkedel, rendang, maupun usaha kuliner.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerJabar2->id,
            'nama_produk' => 'Tomat Organik Dataran Tinggi Lembang',
            'kategori' => 'Sayuran',
            'harga' => 12500,
            'stok' => 150,
            'minimum_pembelian' => 1,
            'deskripsi' => 'Tomat merah segar bebas residu kimia berlebih. Daging tebal dan segar tahan lama.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerJabar2->id,
            'nama_produk' => 'Stroberi Segar Petik Kebun Ciwidey',
            'kategori' => 'Buah-buahan',
            'harga' => 29000,
            'stok' => 90,
            'minimum_pembelian' => 1,
            'deskripsi' => 'Stroberi merah manis-segar langsung dari kebun pegunungan Jawa Barat, dikemas rapi per pack.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&auto=format&fit=crop&q=80',
        ]);

        // Jakarta / Jabodetabek
        Product::create([
            'penjual_id' => $sellerJakarta->id,
            'nama_produk' => 'Ikan Bandeng Segar Muara Angke (1 kg)',
            'kategori' => 'Daging & Telur',
            'harga' => 36000,
            'stok' => 120,
            'minimum_pembelian' => 1,
            'deskripsi' => 'Ikan bandeng segar tangkapan harian nelayan Jakarta Utara. Bersih, tidak bau lumpur, siap olah.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerJakarta->id,
            'nama_produk' => 'Daging Sapi Lokal Has Dalam Segar (1 kg)',
            'kategori' => 'Daging & Telur',
            'harga' => 135000,
            'stok' => 65,
            'minimum_pembelian' => 1,
            'deskripsi' => 'Daging sapi lokal segar potong harian (bukan beku lama). Empuk untuk rendang, semur, dan bakso.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerJakarta->id,
            'nama_produk' => 'Bayam & Kangkung Hidroponik Jabodetabek',
            'kategori' => 'Sayuran',
            'harga' => 9500,
            'stok' => 240,
            'minimum_pembelian' => 2,
            'deskripsi' => 'Sayur hijau hidroponik bebas pestisida dari kebun urban farming Jabodetabek. Dipanen di hari pengiriman.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop&q=80',
        ]);

        // Yogyakarta & Jawa Tengah
        Product::create([
            'penjual_id' => $sellerJogja->id,
            'nama_produk' => 'Bawang Merah Brebes Pilihan Grosir',
            'kategori' => 'Bumbu & Rempah',
            'harga' => 34000,
            'stok' => 300,
            'minimum_pembelian' => 3,
            'deskripsi' => 'Bawang merah asli Brebes Jawa Tengah, kadar air rendah, wangi gurih saat digoreng. Favorit katering dan restoran.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerJogja->id,
            'nama_produk' => 'Beras Rojolele Delanggu Klaten Asli',
            'kategori' => 'Beras & Biji-bijian',
            'harga' => 16000,
            'stok' => 450,
            'minimum_pembelian' => 5,
            'deskripsi' => 'Beras legendaris Rojolele khas Klaten Jawa Tengah. Pulen lembut, putih bersih alami tanpa pewangi buatan.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerJogja->id,
            'nama_produk' => 'Gula Jawa / Aren Asli Kulon Progo',
            'kategori' => 'Bumbu & Rempah',
            'harga' => 26000,
            'stok' => 140,
            'minimum_pembelian' => 1,
            'deskripsi' => 'Gula aren cetak murni dari nira kelapa petani Kulon Progo, Yogyakarta. Manis legit dan wangi karamel alami.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop&q=80',
        ]);

        // Malang & Jawa Timur
        Product::create([
            'penjual_id' => $sellerJatim->id,
            'nama_produk' => 'Apel Manalagi Segar Kebun Batu Malang',
            'kategori' => 'Buah-buahan',
            'harga' => 28000,
            'stok' => 180,
            'minimum_pembelian' => 2,
            'deskripsi' => 'Apel Manalagi renyah dan manis langsung dari kebun petani Kota Batu, Jawa Timur.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerJatim->id,
            'nama_produk' => 'Mangga Harum Manis Probolinggo Matang Pohon',
            'kategori' => 'Buah-buahan',
            'harga' => 25000,
            'stok' => 210,
            'minimum_pembelian' => 2,
            'deskripsi' => 'Mangga Harum Manis khas Probolinggo Jawa Timur, daging tebal kuning oranye, manis tanpa serat.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerJatim->id,
            'nama_produk' => 'Wortel Manis Brastagi & Batu Grade A',
            'kategori' => 'Sayuran',
            'harga' => 13000,
            'stok' => 190,
            'minimum_pembelian' => 2,
            'deskripsi' => 'Wortel segar ukuran seragam, renyah dan manis alami, ideal untuk sop, capcay, dan jus sehat.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop&q=80',
        ]);

        // Medan & Sumatera Utara
        Product::create([
            'penjual_id' => $sellerMedan->id,
            'nama_produk' => 'Jeruk Manis Berastagi Tanah Karo',
            'kategori' => 'Buah-buahan',
            'harga' => 24000,
            'stok' => 260,
            'minimum_pembelian' => 2,
            'deskripsi' => 'Jeruk madu manis segar langsung dari kebun dataran tinggi Berastagi, Sumatera Utara.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1547514701-42782101795e?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerMedan->id,
            'nama_produk' => 'Jahe Merah Segar Tanah Karo (1 kg)',
            'kategori' => 'Bumbu & Rempah',
            'harga' => 35000,
            'stok' => 110,
            'minimum_pembelian' => 1,
            'deskripsi' => 'Jahe merah rimpang tua kualitas super dari Sumatera Utara, hangat pedas dan beraroma kuat.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&auto=format&fit=crop&q=80',
        ]);

        // Bali
        Product::create([
            'penjual_id' => $sellerBali->id,
            'nama_produk' => 'Beras Merah Organik Jatiluwih Bali',
            'kategori' => 'Beras & Biji-bijian',
            'harga' => 22000,
            'stok' => 200,
            'minimum_pembelian' => 2,
            'deskripsi' => 'Beras merah organik warisan subak Jatiluwih, Tabanan, Bali. Tinggi serat, rendah indeks glikemik, cocok untuk gaya hidup sehat.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1551462147-37885acc36f1?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerBali->id,
            'nama_produk' => 'Jeruk Kintamani Bali Segar (1 kg)',
            'kategori' => 'Buah-buahan',
            'harga' => 23000,
            'stok' => 150,
            'minimum_pembelian' => 2,
            'deskripsi' => 'Jeruk peras dan konsumsi segar khas lereng Gunung Batur, Kintamani, Bali.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=600&auto=format&fit=crop&q=80',
        ]);

        // Makassar & Sulawesi Selatan
        Product::create([
            'penjual_id' => $sellerMakassar->id,
            'nama_produk' => 'Ikan Cakalang Segar Nelayan Makassar',
            'kategori' => 'Daging & Telur',
            'harga' => 42000,
            'stok' => 100,
            'minimum_pembelian' => 1,
            'deskripsi' => 'Ikan cakalang segar tangkapan perairan Sulawesi Selatan. Daging padat gurih untuk cakalang fufu atau bakar rica.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerMakassar->id,
            'nama_produk' => 'Beras Pulen Sidrap Sulawesi Selatan',
            'kategori' => 'Beras & Biji-bijian',
            'harga' => 14800,
            'stok' => 600,
            'minimum_pembelian' => 5,
            'deskripsi' => 'Beras pulen putih bersih dari lumbung padi Sidrap, Sulawesi Selatan. Harga bersahabat untuk rumah tangga dan katering.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=600&auto=format&fit=crop&q=80',
        ]);

        Product::create([
            'penjual_id' => $sellerMakassar->id,
            'nama_produk' => 'Kunyit & Lengkuas Segar Gowa (1 kg)',
            'kategori' => 'Bumbu & Rempah',
            'harga' => 18000,
            'stok' => 130,
            'minimum_pembelian' => 1,
            'deskripsi' => 'Paket rempah segar kunyit dan lengkuas pilihan petani Gowa untuk bumbu masakan Nusantara.',
            'status_aktif' => true,
            'foto' => 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80',
        ]);

        // 5. Dummy Transaksi untuk Pengujian Fitur
        $ord1 = Order::create([
            'nomor_pesanan' => 'ORD-20261110-001',
            'pembeli_id' => $buyer1->id,
            'penjual_id' => $sellerJabar1->id,
            'produk_id' => $p1->id,
            'kuantitas' => 10,
            'harga_satuan' => 15500,
            'total_bayar' => 155000,
            'tanggal_pesanan' => now()->subDays(6),
            'status_pesanan' => 'Selesai',
            'estimasi_sampai' => now()->subDays(3),
            'nomor_resi' => 'RESI-JNE-7712',
            'kurir' => 'J&T Express',
            'alamat_tujuan' => $buyer1->alamat,
        ]);
        Payment::create([
            'pesanan_id' => $ord1->id,
            'nomor_transaksi' => 'PAY-20261110-001',
            'metode_pembayaran' => 'Transfer Bank BCA',
            'jumlah_bayar' => 155000,
            'status_pembayaran' => 'Berhasil',
            'status_dana' => 'Terkirim',
            'tanggal_pembayaran' => now()->subDays(6),
        ]);
        PayoutRecord::create([
            'pesanan_id' => $ord1->id,
            'penjual_id' => $sellerJabar1->id,
            'nominal' => 155000,
            'nomor_rekening' => $sellerJabar1->nomor_rekening,
            'nama_bank' => $sellerJabar1->nama_bank,
            'status_pencairan' => 'TERKIRIM',
            'tanggal_pencairan' => now()->subDays(3),
        ]);

        // Pesanan 2: Dikirim (Melewati estimasi -> untuk pantauan admin)
        $ord2 = Order::create([
            'nomor_pesanan' => 'ORD-20261112-002',
            'pembeli_id' => $buyer1->id,
            'penjual_id' => $sellerJabar2->id,
            'produk_id' => $p4->id,
            'kuantitas' => 5,
            'harga_satuan' => 16500,
            'total_bayar' => 82500,
            'tanggal_pesanan' => now()->subDays(4),
            'status_pesanan' => 'Dikirim',
            'estimasi_sampai' => now()->subDays(1),
            'nomor_resi' => 'EXP-LEMBANG-9011',
            'kurir' => 'J&T Express',
            'alamat_tujuan' => $buyer1->alamat,
        ]);
        Payment::create([
            'pesanan_id' => $ord2->id,
            'nomor_transaksi' => 'PAY-20261112-002',
            'metode_pembayaran' => 'Mandiri Virtual Account',
            'jumlah_bayar' => 82500,
            'status_pembayaran' => 'Berhasil',
            'status_dana' => 'Ditahan',
            'tanggal_pembayaran' => now()->subDays(4),
        ]);

        // Pesanan 3: Dibayar (Menunggu penjual memproses)
        $ord3 = Order::create([
            'nomor_pesanan' => 'ORD-20261116-003',
            'pembeli_id' => $buyer1->id,
            'penjual_id' => $sellerJabar1->id,
            'produk_id' => $p1->id,
            'kuantitas' => 5,
            'harga_satuan' => 15500,
            'total_bayar' => 77500,
            'tanggal_pesanan' => now()->subHours(5),
            'status_pesanan' => 'Dibayar',
            'alamat_tujuan' => $buyer1->alamat,
        ]);
        Payment::create([
            'pesanan_id' => $ord3->id,
            'nomor_transaksi' => 'PAY-20261116-003',
            'metode_pembayaran' => 'QRIS',
            'jumlah_bayar' => 77500,
            'status_pembayaran' => 'Berhasil',
            'status_dana' => 'Ditahan',
            'tanggal_pembayaran' => now()->subHours(5),
        ]);
    }
}
