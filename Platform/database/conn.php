<?php
/** Shared PostgreSQL connection factory for Prometheus. */
function prometheus_db(): PDO
{
    $host = getenv('PROMETHEUS_DB_HOST') ?: 'localhost';
    $port = getenv('PROMETHEUS_DB_PORT') ?: '5432';
    $db = getenv('PROMETHEUS_DB_NAME') ?: '';
    $user = getenv('PROMETHEUS_DB_USER') ?: '';
    $password = getenv('PROMETHEUS_DB_PASSWORD') ?: '';

    if ($db === '' || $user === '') {
        throw new RuntimeException('Prometheus database configuration is incomplete.');
    }

    $dsn = "pgsql:host={$host};port={$port};dbname={$db}";
    return new PDO($dsn, $user, $password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
}
