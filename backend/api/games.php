<?php
require_once __DIR__ . '/db_config.php';

// Allow preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

function respond($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    if (isset($_GET['id'])) {
        $id = (int)$_GET['id'];
        $stmt = $pdo->prepare('SELECT * FROM games WHERE id = ?');
        $stmt->execute([$id]);
        $game = $stmt->fetch();
        if ($game) respond($game);
        respond(['error' => 'Not found'], 404);
    } else {
        $stmt = $pdo->query('SELECT * FROM games ORDER BY id');
        $games = $stmt->fetchAll();
        respond($games);
    }
}

// Read JSON body
$input = json_decode(file_get_contents('php://input'), true);

if ($method === 'POST') {
    $name = $input['name'] ?? null;
    $description = $input['description'] ?? null;
    $image = $input['image'] ?? null;
    $price = $input['price'] ?? 0;
    $type = $input['type'] ?? null;
    $year = $input['year'] ?? null;
    $key = $input['key'] ?? null;

    $stmt = $pdo->prepare('INSERT INTO games (name, description, image, price, type, year, `key`) VALUES (?, ?, ?, ?, ?, ?, ?)');
    try {
        $stmt->execute([$name, $description, $image, $price, $type, $year, $key]);
        respond(['success' => true, 'id' => $pdo->lastInsertId()], 201);
    } catch (Exception $e) {
        respond(['error' => $e->getMessage()], 500);
    }
}

if ($method === 'PUT') {
    if (!isset($_GET['id'])) respond(['error' => 'Missing id'], 400);
    $id = (int)$_GET['id'];
    $fields = [];
    $values = [];
    foreach (['name','description','image','price','type','year','key'] as $f) {
        if (isset($input[$f])) {
            $fields[] = ($f === 'key') ? "`key` = ?" : "$f = ?";
            $values[] = $input[$f];
        }
    }
    if (!$fields) respond(['error' => 'No fields to update'], 400);
    $values[] = $id;
    $sql = 'UPDATE games SET ' . implode(', ', $fields) . ' WHERE id = ?';
    $stmt = $pdo->prepare($sql);
    try {
        $stmt->execute($values);
        respond(['success' => true]);
    } catch (Exception $e) {
        respond(['error' => $e->getMessage()], 500);
    }
}

if ($method === 'DELETE') {
    if (!isset($_GET['id'])) respond(['error' => 'Missing id'], 400);
    $id = (int)$_GET['id'];
    $stmt = $pdo->prepare('DELETE FROM games WHERE id = ?');
    try {
        $stmt->execute([$id]);
        respond(['success' => true]);
    } catch (Exception $e) {
        respond(['error' => $e->getMessage()], 500);
    }
}

respond(['error' => 'Method not allowed'], 405);

?>
