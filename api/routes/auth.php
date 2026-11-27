<?php

// Проверка сессии и входа не требуют подключения к базе.
if ($path === '/auth/me' && $method === 'GET') {
    json(200, ['user' => user() ? clean_user(user()) : null]);
}

if ($path === '/auth/logout' && $method === 'POST') {
    $_SESSION = [];
    session_destroy();
    json(200, ['ok' => true]);
}

$pdo = db();

if ($path === '/auth/register' && $method === 'POST') {
    $data = body();
    $name = validate_text((string)($data['name'] ?? ''), 'Имя', 2, 80);
    $email = filter_var(trim((string)($data['email'] ?? '')), FILTER_VALIDATE_EMAIL);
    $password = (string)($data['password'] ?? '');

    if (!$email) json(422, ['error' => 'Введите корректный email.']);
    if (strlen($password) < 6) json(422, ['error' => 'Пароль должен содержать минимум 6 символов.']);

    $check = $pdo->prepare('SELECT id FROM users WHERE email = ?');
    $check->execute([$email]);
    if ($check->fetch()) json(409, ['error' => 'Аккаунт с таким email уже существует.']);

    $insert = $pdo->prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)');
    $insert->execute([$name, $email, password_hash($password, PASSWORD_DEFAULT), 'user']);

    $query = $pdo->prepare('SELECT id, name, email, role, created_at FROM users WHERE id = ?');
    $query->execute([(int)$pdo->lastInsertId()]);
    $_SESSION['user'] = $query->fetch();
    session_regenerate_id(true);

    json(201, ['user' => clean_user($_SESSION['user'])]);
}

if ($path === '/auth/login' && $method === 'POST') {
    $data = body();
    $email = trim((string)($data['email'] ?? ''));
    $password = (string)($data['password'] ?? '');

    $query = $pdo->prepare('SELECT id, name, email, password_hash, role, created_at FROM users WHERE email = ?');
    $query->execute([$email]);
    $account = $query->fetch();

    if (!$account || !password_verify($password, $account['password_hash'])) {
        json(401, ['error' => 'Неверный email или пароль.']);
    }

    session_regenerate_id(true);
    $_SESSION['user'] = $account;
    json(200, ['user' => clean_user($account)]);
}
