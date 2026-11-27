<?php

// Личный кабинет работает только с записями текущего пользователя.
if ($path === '/cabinet/summary' && $method === 'GET') {
    $account = require_user();
    $countQuery = $pdo->prepare('SELECT COUNT(*) FROM items WHERE user_id = ? AND is_store_product = 0');
    $countQuery->execute([$account['id']]);
    $itemsQuery = $pdo->prepare(
        'SELECT id, title, description, category, price, image, created_at, user_id
         FROM items WHERE user_id = ? AND is_store_product = 0 ORDER BY created_at DESC LIMIT 4'
    );
    $itemsQuery->execute([$account['id']]);
    json(200, ['count' => (int)$countQuery->fetchColumn(), 'items' => array_map('product_json', $itemsQuery->fetchAll())]);
}

if ($path === '/cabinet/items' && $method === 'GET') {
    $account = require_user();
    $query = $pdo->prepare(
        'SELECT id, title, description, category, price, image, created_at, user_id
         FROM items WHERE user_id = ? AND is_store_product = 0 ORDER BY created_at DESC'
    );
    $query->execute([$account['id']]);
    json(200, ['items' => array_map('product_json', $query->fetchAll())]);
}

if ($path === '/cabinet/items' && $method === 'POST') {
    $account = require_user();
    $data = body();
    $title = validate_text((string)($data['title'] ?? ''), 'Название', 2, 180);
    $description = validate_text((string)($data['description'] ?? ''), 'Описание', 5, 3000);
    $query = $pdo->prepare(
        'INSERT INTO items (user_id, title, description, category, price, image, is_store_product)
         VALUES (?, ?, ?, ?, 0, ?, 0)'
    );
    $query->execute([$account['id'], $title, $description, 'Моя запись', '']);
    json(201, ['id' => (int)$pdo->lastInsertId()]);
}

$id = route_id($path, '/cabinet/items');
if ($id !== null) {
    $account = require_user();
    $ownerFilter = 'id = ? AND user_id = ? AND is_store_product = 0';

    if ($method === 'GET') {
        $query = $pdo->prepare("SELECT id, title, description, category, price, image, created_at, user_id FROM items WHERE $ownerFilter");
        $query->execute([$id, $account['id']]);
        $item = $query->fetch();
        if (!$item) json(404, ['error' => 'Запись не найдена.']);
        json(200, ['item' => product_json($item)]);
    }

    if ($method === 'PUT') {
        $data = body();
        $title = validate_text((string)($data['title'] ?? ''), 'Название', 2, 180);
        $description = validate_text((string)($data['description'] ?? ''), 'Описание', 5, 3000);
        $query = $pdo->prepare("UPDATE items SET title = ?, description = ? WHERE $ownerFilter");
        $query->execute([$title, $description, $id, $account['id']]);
        if (!$query->rowCount()) {
            $check = $pdo->prepare("SELECT id FROM items WHERE $ownerFilter");
            $check->execute([$id, $account['id']]);
            if (!$check->fetch()) json(404, ['error' => 'Запись не найдена.']);
        }
        json(200, ['ok' => true]);
    }

    if ($method === 'DELETE') {
        $query = $pdo->prepare("DELETE FROM items WHERE $ownerFilter");
        $query->execute([$id, $account['id']]);
        if (!$query->rowCount()) json(404, ['error' => 'Запись не найдена.']);
        json(200, ['ok' => true]);
    }
}

if ($path === '/cabinet/profile' && $method === 'GET') {
    json(200, ['user' => clean_user(require_user())]);
}

if ($path === '/cabinet/profile' && $method === 'PUT') {
    $account = require_user();
    $data = body();
    $name = validate_text((string)($data['name'] ?? ''), 'Имя', 2, 80);
    $email = filter_var(trim((string)($data['email'] ?? '')), FILTER_VALIDATE_EMAIL);
    if (!$email) json(422, ['error' => 'Введите корректный email.']);

    $check = $pdo->prepare('SELECT id FROM users WHERE email = ? AND id <> ?');
    $check->execute([$email, $account['id']]);
    if ($check->fetch()) json(409, ['error' => 'Этот email уже используется.']);

    $update = $pdo->prepare('UPDATE users SET name = ?, email = ? WHERE id = ?');
    $update->execute([$name, $email, $account['id']]);
    $query = $pdo->prepare('SELECT id, name, email, role, created_at FROM users WHERE id = ?');
    $query->execute([$account['id']]);
    $_SESSION['user'] = $query->fetch();
    json(200, ['user' => clean_user($_SESSION['user'])]);
}

if ($path === '/cabinet/change-password' && $method === 'PUT') {
    $account = require_user();
    $data = body();
    $currentPassword = (string)($data['current_password'] ?? '');
    $newPassword = (string)($data['password'] ?? '');
    if (strlen($newPassword) < 6) json(422, ['error' => 'Новый пароль должен содержать минимум 6 символов.']);

    $query = $pdo->prepare('SELECT password_hash FROM users WHERE id = ?');
    $query->execute([$account['id']]);
    $hash = $query->fetchColumn();
    if (!$hash || !password_verify($currentPassword, $hash)) {
        json(422, ['error' => 'Текущий пароль указан неверно.']);
    }

    $update = $pdo->prepare('UPDATE users SET password_hash = ? WHERE id = ?');
    $update->execute([password_hash($newPassword, PASSWORD_DEFAULT), $account['id']]);
    json(200, ['ok' => true]);
}
