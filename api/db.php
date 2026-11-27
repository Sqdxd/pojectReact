<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

// Разрешаем запросы от локального React-сервера.
$allowedOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if (in_array($origin, $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Credentials: true');
    header('Vary: Origin');
}

header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

session_set_cookie_params([
    'httponly' => true,
    'secure' => !empty($_SERVER['HTTPS']),
    'samesite' => 'Lax',
    'path' => '/',
]);
if (session_status() !== PHP_SESSION_ACTIVE) session_start();

function json(int $status, array $data): never
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function body(): array
{
    $data = json_decode(file_get_contents('php://input'), true);
    return is_array($data) ? $data : [];
}

function user(): ?array
{
    return $_SESSION['user'] ?? null;
}

function require_user(): array
{
    $current = user();
    if (!$current) json(401, ['error' => 'Войдите в аккаунт, чтобы продолжить.']);
    return $current;
}

function require_admin(): array
{
    $current = require_user();
    if (($current['role'] ?? '') !== 'admin') {
        json(403, ['error' => 'Это действие доступно только администратору.']);
    }
    return $current;
}

function clean_user(array $current): array
{
    unset($current['password_hash']);
    return $current;
}

function validate_text(string $value, string $label, int $min = 2, int $max = 200): string
{
    $value = trim($value);
    $length = mb_strlen($value);
    if ($length < $min || $length > $max) {
        json(422, ['error' => "$label: от $min до $max символов."]);
    }
    return $value;
}

function product_json(array $row): array
{
    return [
        'id' => (int)$row['id'],
        'title' => $row['title'],
        'description' => $row['description'],
        'category' => $row['category'],
        'price' => (float)$row['price'],
        'image' => $row['image'] ?? '',
        'created_at' => $row['created_at'],
        'user_id' => (int)$row['user_id'],
        'is_store_product' => (bool)($row['is_store_product'] ?? false),
    ];
}

function route_path(): string
{
    $path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
    $path = preg_replace('#^/api/?#', '/', $path);
    return '/' . trim($path, '/');
}

function route_id(string $path, string $prefix): ?int
{
    $pattern = '#^' . preg_quote($prefix, '#') . '/(\\d+)$#';
    return preg_match($pattern, $path, $matches) ? (int)$matches[1] : null;
}
