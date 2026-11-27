<?php
declare(strict_types=1);

// index.php принимает запрос и передаёт его нужному файлу в routes/.
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$path = route_path();
$section = explode('/', trim($path, '/'))[0] ?? '';

if ($method === 'OPTIONS') json(204, []);

try {
    if ($section === 'auth') {
        require __DIR__ . '/routes/auth.php';
    } else {
        $pdo = db();
        if ($section === 'items') {
            require __DIR__ . '/routes/items.php';
        } elseif ($section === 'contact') {
            require __DIR__ . '/routes/contact.php';
        } elseif ($section === 'cabinet') {
            require __DIR__ . '/routes/cabinet.php';
        } elseif ($section === 'admin') {
            require __DIR__ . '/routes/admin.php';
        }
    }

    json(404, ['error' => 'API-маршрут не найден.']);
} catch (PDOException $error) {
    error_log('STRIDE database error: ' . $error->getMessage());
    json(500, ['error' => 'Не удалось подключиться к базе. Импортируйте sql/schema.sql и запустите MySQL в XAMPP.']);
} catch (Throwable $error) {
    error_log('STRIDE API error: ' . $error->getMessage());
    json(500, ['error' => 'Внутренняя ошибка сервера.']);
}
