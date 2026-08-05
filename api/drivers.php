<?php
// api/drivers.php — Drivers CRUD API
require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = '';

if ($method === 'GET') {
    $action = $_GET['action'] ?? '';
} else {
    $input = json_decode(file_get_contents('php://input'), true);
    $action = $input['action'] ?? '';
}

// ─── CREATE ───────────────────────────────────────────────
if ($action === 'create') {
    $name         = $conn->real_escape_string($input['name']);
    $phone        = $conn->real_escape_string($input['phone']);
    $vehicle_no   = $conn->real_escape_string($input['vehicle_no']);
    $vehicle_type = $conn->real_escape_string($input['vehicle_type']);
    $license_no   = $conn->real_escape_string($input['license_no']);
    $availability = $conn->real_escape_string($input['availability']);

    $sql = "INSERT INTO drivers
              (name, phone, vehicle_no, vehicle_type, license_no, availability)
            VALUES
              ('$name','$phone','$vehicle_no','$vehicle_type','$license_no','$availability')";

    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'id' => $conn->insert_id]);
    } else {
        echo json_encode(['success' => false, 'error' => $conn->error]);
    }

// ─── READ ──────────────────────────────────────────────────
} elseif ($action === 'read') {
    $sql    = "SELECT * FROM drivers ORDER BY id DESC";
    $result = $conn->query($sql);
    $rows   = [];
    while ($row = $result->fetch_assoc()) $rows[] = $row;
    echo json_encode($rows);

// ─── UPDATE ────────────────────────────────────────────────
} elseif ($action === 'update') {
    $id           = intval($input['id']);
    $name         = $conn->real_escape_string($input['name']);
    $phone        = $conn->real_escape_string($input['phone']);
    $vehicle_no   = $conn->real_escape_string($input['vehicle_no']);
    $availability = $conn->real_escape_string($input['availability']);

    $sql = "UPDATE drivers
            SET name='$name', phone='$phone', vehicle_no='$vehicle_no', availability='$availability'
            WHERE id=$id";

    if ($conn->query($sql)) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'error' => $conn->error]);
    }

// ─── DELETE ────────────────────────────────────────────────
} elseif ($action === 'delete') {
    $id  = intval($input['id']);
    $sql = "DELETE FROM drivers WHERE id=$id";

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
