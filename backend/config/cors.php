<?php

$allowedOrigins = array_values(array_filter(array_map(
    'trim',
    explode(',', (string) env('CORS_ALLOWED_ORIGINS', '*'))
)));

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Daftar origin yang boleh memanggil API ini diisi lewat environment
    | CORS_ALLOWED_ORIGINS (pisahkan dengan koma). Nilai default "*" hanya
    | aman untuk pengembangan lokal - di production isi dengan domain
    | frontend yang benar-benar dipakai, contoh:
    |
    |   CORS_ALLOWED_ORIGINS=https://sadaya.vercel.app
    |
    */

    'paths' => ['api/*'],

    'allowed_origins' => $allowedOrigins,

    'allowed_origins_patterns' => [],

    'allowed_methods' => ['*'],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => false,

];
