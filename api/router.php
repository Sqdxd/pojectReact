<?php
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
if ($path === '/' || preg_match('#\.(?:png|jpe?g|gif|svg|css|js)$#i', $path)) return false;
require __DIR__ . '/index.php';
