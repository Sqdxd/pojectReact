<?php
declare(strict_types=1);

// Эти значения по умолчанию подходят для MySQL в XAMPP.
const DB_HOST = 'localhost';
const DB_NAME = 'stride_store';
const DB_USER = 'root';
const DB_PASS = '';

function db(): PDO
{
    static $connection = null;
    if ($connection instanceof PDO) return $connection;

    $connection = new PDO(
        'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );

    return $connection;
}
