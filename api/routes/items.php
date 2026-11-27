<?php

// Публичный каталог магазина.
if ($path === '/items' && $method === 'GET') {
    $limit = isset($_GET['limit']) ? max(1, min(50, (int)$_GET['limit'])) : 50;
    $query = $pdo->prepare(
        'SELECT id, title, description, category, price, image, created_at, user_id, TRUE AS is_store_product
         FROM items WHERE is_store_product = 1 ORDER BY created_at DESC LIMIT ?'
    );
    $query->bindValue(1, $limit, PDO::PARAM_INT);
    $query->execute();
    json(200, ['items' => array_map('product_json', $query->fetchAll())]);
}

$id = route_id($path, '/items');
if ($id !== null && $method === 'GET') {
    $query = $pdo->prepare(
        'SELECT id, title, description, category, price, image, created_at, user_id, TRUE AS is_store_product
         FROM items WHERE id = ? AND is_store_product = 1'
    );
    $query->execute([$id]);
    $item = $query->fetch();
    if (!$item) json(404, ['error' => 'Товар не найден.']);
    json(200, ['item' => product_json($item)]);
}
