<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class SupabaseStorageService
{
    /**
     * Mengunggah gambar (base64 data URI) ke Supabase Storage dan mengembalikan URL publik.
     * Jika sudah berupa URL http(s), langsung dikembalikan apa adanya.
     * Jika Supabase Storage belum dikonfigurasi, fallback menyimpan ke public/uploads/ dan mengembalikan URL lokal.
     */
    public static function storeImage(?string $imageInput, string $folder = 'products'): ?string
    {
        if (empty($imageInput)) {
            return null;
        }

        // Jika sudah berupa URL publik (http/https atau /uploads/...), langsung kembalikan
        if (preg_match('/^(https?:\/\/|\/uploads\/)/i', $imageInput)) {
            return $imageInput;
        }

        // Parse base64 data URI: data:image/jpeg;base64,....
        if (!preg_match('/^data:image\/(jpeg|jpg|png|webp|gif);base64,(.+)$/is', $imageInput, $matches)) {
            return $imageInput;
        }

        $ext = strtolower($matches[1]);
        if ($ext === 'jpeg') {
            $ext = 'jpg';
        }
        $mime = $ext === 'jpg' ? 'image/jpeg' : "image/{$ext}";
        $binary = base64_decode($matches[2], true);

        if ($binary === false || strlen($binary) === 0) {
            return null;
        }

        $filename = date('Ymd_His') . '_' . Str::random(10) . '.' . $ext;
        $objectPath = trim($folder, '/') . '/' . $filename;

        $supabaseUrl = rtrim((string) config('services.supabase.url'), '/');
        $serviceKey = (string) config('services.supabase.service_role_key');
        $bucket = (string) config('services.supabase.storage_bucket', 'sadaya-media');

        // 1. Coba upload ke Supabase Storage jika kredensial tersedia
        if (!empty($supabaseUrl) && !empty($serviceKey)) {
            try {
                $uploadUrl = "{$supabaseUrl}/storage/v1/object/{$bucket}/{$objectPath}";

                $response = Http::withHeaders([
                    'Authorization' => "Bearer {$serviceKey}",
                    'apikey' => $serviceKey,
                    'x-upsert' => 'true',
                ])->withBody($binary, $mime)->timeout(20)->post($uploadUrl);

                if ($response->successful()) {
                    return "{$supabaseUrl}/storage/v1/object/public/{$bucket}/{$objectPath}";
                }

                Log::warning('Supabase Storage upload gagal, menggunakan fallback lokal.', [
                    'status' => $response->status(),
                    'body' => substr($response->body(), 0, 200),
                ]);
            } catch (\Throwable $e) {
                Log::warning('Supabase Storage exception, menggunakan fallback lokal: ' . $e->getMessage());
            }
        }

        // 2. Fallback: simpan sebagai file di public/uploads/{folder}/{filename} dan kembalikan URL
        try {
            $dir = public_path('uploads/' . trim($folder, '/'));
            if (!is_dir($dir)) {
                @mkdir($dir, 0755, true);
            }
            $fullPath = $dir . DIRECTORY_SEPARATOR . $filename;
            if (@file_put_contents($fullPath, $binary) !== false) {
                return url('/uploads/' . $objectPath);
            }
        } catch (\Throwable $e) {
            Log::warning('Local upload fallback gagal: ' . $e->getMessage());
        }

        // 3. Fallback terakhir agar tidak memutus alur user
        return $imageInput;
    }

    /**
     * Memproses array gambar galeri menjadi array URL.
     */
    public static function storeImageArray(array $images, string $folder = 'products'): array
    {
        $urls = [];
        foreach ($images as $img) {
            if (!is_string($img) || trim($img) === '') {
                continue;
            }
            $stored = self::storeImage($img, $folder);
            if ($stored) {
                $urls[] = $stored;
            }
        }
        return $urls;
    }
}
