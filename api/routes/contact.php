<?php

// Сообщение из формы контактов сохраняется в таблицу contacts.
if ($path === '/contact' && $method === 'POST') {
    $data = body();
    $name = validate_text((string)($data['name'] ?? ''), 'Имя', 2, 80);
    $email = filter_var(trim((string)($data['email'] ?? '')), FILTER_VALIDATE_EMAIL);
    $message = validate_text((string)($data['message'] ?? ''), 'Сообщение', 5, 3000);

    if (!$email) json(422, ['error' => 'Введите корректный email.']);

    $query = $pdo->prepare('INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)');
    $query->execute([$name, $email, $message]);
    json(201, ['ok' => true]);
}
