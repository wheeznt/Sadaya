<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\UserAddress;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AddressController extends Controller
{
    public function index(Request $request)
    {
        $addresses = UserAddress::where('user_id', $request->user()->id)
            ->orderByDesc('is_default')
            ->orderByDesc('id')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => $addresses,
        ]);
    }

    public function store(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'label' => 'required|string|max:80',
            'kota_kabupaten' => 'required|string|max:150',
            'kecamatan' => 'required|string|max:150',
            'kode_pos' => 'nullable|string|max:10',
            'alamat_lengkap' => 'required|string',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'is_default' => 'nullable|boolean',
        ]);

        return DB::transaction(function () use ($user, $validated) {
            $hasAny = UserAddress::where('user_id', $user->id)->exists();
            $makeDefault = !$hasAny || !empty($validated['is_default']);

            if ($makeDefault) {
                UserAddress::where('user_id', $user->id)->update(['is_default' => false]);
            }

            $address = UserAddress::create([
                'user_id' => $user->id,
                'label' => $validated['label'],
                'kota_kabupaten' => $validated['kota_kabupaten'],
                'kecamatan' => $validated['kecamatan'],
                'kode_pos' => $validated['kode_pos'] ?? null,
                'alamat_lengkap' => $validated['alamat_lengkap'],
                'latitude' => $validated['latitude'] ?? null,
                'longitude' => $validated['longitude'] ?? null,
                'is_default' => $makeDefault,
            ]);

            if ($makeDefault) {
                $this->syncUserPrimaryAddress($user, $address);
            }

            return response()->json([
                'status' => 'success',
                'message' => 'Alamat baru berhasil ditambahkan.',
                'data' => $address,
                'user' => $user->fresh('addresses'),
            ], 201);
        });
    }

    public function update(Request $request, $id)
    {
        $user = $request->user();
        $address = UserAddress::where('user_id', $user->id)->find($id);

        if (!$address) {
            return response()->json(['message' => 'Alamat tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'label' => 'required|string|max:80',
            'kota_kabupaten' => 'required|string|max:150',
            'kecamatan' => 'required|string|max:150',
            'kode_pos' => 'nullable|string|max:10',
            'alamat_lengkap' => 'required|string',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'is_default' => 'nullable|boolean',
        ]);

        return DB::transaction(function () use ($user, $address, $validated) {
            $makeDefault = isset($validated['is_default']) ? (bool)$validated['is_default'] : $address->is_default;

            if ($makeDefault) {
                UserAddress::where('user_id', $user->id)
                    ->where('id', '!=', $address->id)
                    ->update(['is_default' => false]);
            }

            $address->update([
                'label' => $validated['label'],
                'kota_kabupaten' => $validated['kota_kabupaten'],
                'kecamatan' => $validated['kecamatan'],
                'kode_pos' => $validated['kode_pos'] ?? null,
                'alamat_lengkap' => $validated['alamat_lengkap'],
                'latitude' => $validated['latitude'] ?? $address->latitude,
                'longitude' => $validated['longitude'] ?? $address->longitude,
                'is_default' => $makeDefault,
            ]);

            if ($makeDefault) {
                $this->syncUserPrimaryAddress($user, $address);
            }

            return response()->json([
                'status' => 'success',
                'message' => 'Alamat berhasil diperbarui.',
                'data' => $address->fresh(),
                'user' => $user->fresh('addresses'),
            ]);
        });
    }

    public function setDefault(Request $request, $id)
    {
        $user = $request->user();
        $address = UserAddress::where('user_id', $user->id)->find($id);

        if (!$address) {
            return response()->json(['message' => 'Alamat tidak ditemukan.'], 404);
        }

        return DB::transaction(function () use ($user, $address) {
            UserAddress::where('user_id', $user->id)->update(['is_default' => false]);
            $address->is_default = true;
            $address->save();

            $this->syncUserPrimaryAddress($user, $address);

            return response()->json([
                'status' => 'success',
                'message' => 'Alamat utama berhasil diubah.',
                'data' => $address,
                'user' => $user->fresh('addresses'),
            ]);
        });
    }

    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        $address = UserAddress::where('user_id', $user->id)->find($id);

        if (!$address) {
            return response()->json(['message' => 'Alamat tidak ditemukan.'], 404);
        }

        return DB::transaction(function () use ($user, $address) {
            $wasDefault = $address->is_default;
            $address->delete();

            if ($wasDefault) {
                $next = UserAddress::where('user_id', $user->id)->orderByDesc('id')->first();
                if ($next) {
                    $next->is_default = true;
                    $next->save();
                    $this->syncUserPrimaryAddress($user, $next);
                }
            }

            return response()->json([
                'status' => 'success',
                'message' => 'Alamat berhasil dihapus.',
                'user' => $user->fresh('addresses'),
            ]);
        });
    }

    private function syncUserPrimaryAddress($user, $address): void
    {
        $formatted = trim(
            $address->alamat_lengkap .
            ', Kec. ' . $address->kecamatan .
            ', ' . $address->kota_kabupaten .
            ($address->kode_pos ? ' ' . $address->kode_pos : '')
        );

        $user->alamat = $formatted;
        if ($address->latitude !== null) {
            $user->latitude = $address->latitude;
        }
        if ($address->longitude !== null) {
            $user->longitude = $address->longitude;
        }
        $user->save();
    }
}
