<?php
require_once __DIR__ . '/conn.php';

function db_query(string $sql, array $params = []): PDOStatement
{
    $stmt = prometheus_db()->prepare($sql);
    $stmt->execute($params);
    return $stmt;
}

function db_select(string $table, array $where = []): array
{
    $params = [];
    $clauses = [];
    foreach ($where as $key => $value) {
        $param = ':' . preg_replace('/[^a-zA-Z0-9_]/', '_', $key);
        $clauses[] = "\"$key\" = $param";
        $params[$param] = $value;
    }
    $sql = 'SELECT * FROM "' . $table . '"' . ($clauses ? ' WHERE ' . implode(' AND ', $clauses) : '');
    return db_query($sql, $params)->fetchAll();
}

function db_insert(string $table, array $data): bool
{
    $columns = array_keys($data);
    $params = array_map(fn($c) => ':' . $c, $columns);
    $sql = 'INSERT INTO "' . $table . '" ("' . implode('","', $columns) . '") VALUES (' . implode(',', $params) . ')';
    return db_query($sql, array_combine($params, array_values($data)))->rowCount() > 0;
}
