<?php
// api/users.php — Users CRUD API
require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = '';

if ($method === 'GET') {
    $action = $_GET['action'] ?? '';
    $id     = isset($_GET['id']) ? intval($_GET['id']) : null;
} else {
    $input  = json_decode(file_get_contents('php://input'), true);
    $action = $input['action'] ?? '';
}

// ─── CREATE ───────────────────────────────────────────────
if ($action === 'create') {
    $name    = $conn->real_escape_string($input['name']);
    $email   = $conn->real_escape_string($input['email']);
    $phone   = $conn->real_escape_string($input['phone'] ?? '');
    $address = $conn->real_escape_string($input['address'] ?? '');

    $sql = "INSERT INTO users (name, email, phone, address)
            VALUES ('$name','$email','$phone','$address')";

    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'id' => $conn->insert_id]);
    } else {
        echo json_encode(['success' => false, 'error' => $conn->error]);
    }

// ─── READ ──────────────────────────────────────────────────
} elseif ($action === 'read') {
    if (!empty($id)) {
        $sql = "SELECT * FROM users WHERE id=$id";
    } else {
        $sql = "SELECT * FROM users ORDER BY id DESC";
    }
    $result = $conn->query($sql);
    $rows   = [];
    while ($row = $result->fetch_assoc()) $rows[] = $row;
    echo json_encode($rows);

// ─── UPDATE ────────────────────────────────────────────────
} elseif ($action === 'update') {
    $id      = intval($input['id']);
    $name    = $conn->real_escape_string($input['name']);
    $email   = $conn->real_escape_string($input['email']);
    $phone   = $conn->real_escape_string($input['phone'] ?? '');
    $address = $conn->real_escape_string($input['address'] ?? '');

    $sql = "UPDATE users
            SET name='$name', email='$email', phone='$phone', address='$address'
            WHERE id=$id";

    if ($conn->query($sql)) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'error' => $conn->error]);
    }

// ─── DELETE ────────────────────────────────────────────────
} elseif ($action === 'delete') {
    $id  = intval($input['id']);
    $sql = "DELETE FROM users WHERE id=$id";

    if ($conn->query($sql)) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'error' => $conn->error]);
    }

} else {
    echo json_encode(['error' => 'Invalid action']);
}

$conn->close();
?>
