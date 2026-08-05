<?php
// api/bookings.php — Bookings CRUD API
require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = '';

if ($method === 'GET') {
    $action = $_GET['action'] ?? '';
} else {
    $input = json_decode(file_get_contents('php://input'), true);
    $action = $input['action'] ?? '';
}

// ─── CREATE ────────────────────────────────────────────────
if ($action === 'create') {
    $pickup        = $conn->real_escape_string($input['pickup']);
    $drop          = $conn->real_escape_string($input['drop']);
    $ride_type     = $conn->real_escape_string($input['ride_type']);
    $passenger     = $conn->real_escape_string($input['passenger_name']);
    $phone         = $conn->real_escape_string($input['phone']);
    $fare          = floatval($input['fare']);
    $schedule_time = !empty($input['schedule_time'])
                     ? "'" . $conn->real_escape_string($input['schedule_time']) . "'"
                     : 'NULL';

    $sql = "INSERT INTO bookings
              (pickup, drop_location, ride_type, passenger_name, phone, fare, schedule_time, status)
            VALUES
              ('$pickup','$drop','$ride_type','$passenger','$phone',$fare,$schedule_time,'Pending')";

    if ($conn->query($sql)) {
        echo json_encode(['success' => true, 'id' => $conn->insert_id]);
    } else {
        echo json_encode(['success' => false, 'error' => $conn->error]);
    }

// ─── READ ──────────────────────────────────────────────────
} elseif ($action === 'read') {
    $sql = "SELECT id, pickup, drop_location AS `drop`, ride_type, passenger_name,
                   phone, fare, schedule_time, status
            FROM bookings ORDER BY id DESC";
    $result = $conn->query($sql);
    $rows = [];
    while ($row = $result->fetch_assoc()) $rows[] = $row;
    echo json_encode($rows);

// ─── UPDATE ────────────────────────────────────────────────
} elseif ($action === 'update') {
    $id     = intval($input['id']);
    $pickup = $conn->real_escape_string($input['pickup']);
    $drop   = $conn->real_escape_string($input['drop']);
    $status = $conn->real_escape_string($input['status']);

    $sql = "UPDATE bookings
            SET pickup='$pickup', drop_location='$drop', status='$status'
            WHERE id=$id";

    if ($conn->query($sql)) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'error' => $conn->error]);
    }

// ─── DELETE ────────────────────────────────────────────────
} elseif ($action === 'delete') {
    $id  = intval($input['id']);
    $sql = "DELETE FROM bookings WHERE id=$id";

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
