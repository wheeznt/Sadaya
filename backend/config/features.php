<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Feature Flags
    |--------------------------------------------------------------------------
    |
    | Login sosial pada aplikasi ini hanya sebuah simulasi (mock): client
    | mengirim email + nama tanpa verifikasi token dari provider asli.
    | Endpoint tersebut MATI secara default dan hanya menyala bila
    | SOCIAL_AUTH_ENABLED=true, sehingga tidak bisa dipakai untuk masuk
    | sebagai akun lain ketika aplikasi sudah dipublikasikan.
    |
    */

    'social_auth' => (bool) env('SOCIAL_AUTH_ENABLED', false),

];
