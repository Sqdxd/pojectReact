<?php

// Этот файл защищён проверкой роли администратора.
$account = require_admin();

if ($path === '/admin/contacts' && $method === 'GET') {
    $query = $pdo->query('SELECT id, name, email, message, created_at FROM contacts ORDER BY created_at DESC');
    json(200, ['contacts' => $query->fetchAll()]);
}

if ($path === '/admin/items' && $method === 'GET') {
    $query = $pdo->query(
        'SELECT i.id, i.title, i.description, i.category, i.price, i.image, i.created_at,
                i.user_id, TRUE AS is_store_product, u.name AS user_name
         FROM items i JOIN users u ON u.id = i.user_id
         WHERE i.is_store_product = 1 ORDER BY i.created_at DESC'
    );
    json(200, ['items' => array_map('product_json', $query->fetchAll())]);
}

if ($path === '/admin/items' && $method === 'POST') {
    $data = body();
    $title = validate_text((string)($data['title'] ?? ''), 'Название', 2, 180);
    $description = validate_text((string)($data['description'] ?? ''), 'Описание', 5, 3000);
    $category = in_array($data['category'] ?? '', ['Одежда', 'Кроссовки'], true) ? $data['category'] : 'Кроссовки';
    $price = (float)($data['price'] ?? 0);
    if ($price <= 0 || $price > 10000000) json(422, ['error' => 'Укажите корректную цену.']);
    $image = filter_var((string)($data['image'] ?? ''), FILTER_VALIDATE_URL) ? (string)$data['image'] : '';

    $query = $pdo->prepare(
        'INSERT INTO items (user_id, title, description, category, price, image, is_store_product)
         VALUES (?, ?, ?, ?, ?, ?, 1)'
    );
    $query->execute([$account['id'], $title, $description, $category, $price, $image]);
    json(201, ['id' => (int)$pdo->lastInsertId()]);
}

$id = route_id($path, '/admin/items');
if ($id !== null) {
    if ($method === 'GET') {
        $query = $pdo->prepare(
            'SELECT id, title, description, category, price, image, created_at, user_id, TRUE AS is_store_product
             FROM items WHERE id = ? AND is_store_product = 1'
        );
        $query->execute([$id]);
        $item = $query->fetch();
        if (!$item) json(404, ['error' => 'Товар не найден.']);
        json(200, ['item' => product_json($item)]);
    }

    if ($method === 'PUT') {
        $data = body();
        $title = validate_text((string)($data['title'] ?? ''), 'Название', 2, 180);
        $description = validate_text((string)($data['description'] ?? ''), 'Описание', 5, 3000);
        $category = in_array($data['category'] ?? '', ['Одежда', 'Кроссовки'], true) ? $data['category'] : 'Кроссовки';
        $price = (float)($data['price'] ?? 0);
        if ($price <= 0 || $price > 10000000) json(422, ['error' => 'Укажите корректную цену.']);
        $image = filter_var((string)($data['image'] ?? ''), FILTER_VALIDATE_URL) ? (string)$data['image'] : '';
        $query = $pdo->prepare(
            'UPDATE items SET title = ?, description = ?, category = ?, price = ?, image = ?
             WHERE id = ? AND is_store_product = 1'
        );
        $query->execute([$title, $description, $category, $price, $image, $id]);
        json(200, ['ok' => true]);
    }

    if ($method === 'DELETE') {
        $query = $pdo->prepare('DELETE FROM items WHERE id = ? AND is_store_product = 1');
        $query->execute([$id]);
        if (!$query->rowCount()) json(404, ['error' => 'Товар не найден.']);
        json(200, ['ok' => true]);
    }
}
