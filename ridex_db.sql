-- ============================================================
--  RideX — Database Schema
--  Run this file in phpMyAdmin or MySQL CLI:
--    mysql -u root -p < ridex_db.sql
-- ============================================================

-- 1. Create & select database
CREATE DATABASE IF NOT EXISTS ridex_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ridex_db;

-- ============================================================
-- 2. USERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100)  NOT NULL,
    email      VARCHAR(150)  NOT NULL UNIQUE,
    phone      VARCHAR(20),
    address    VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 3. DRIVERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS drivers (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    phone        VARCHAR(20)  NOT NULL,
    vehicle_no   VARCHAR(20)  NOT NULL UNIQUE,
    vehicle_type ENUM('Economy','Premium','SUV') DEFAULT 'Economy',
    license_no   VARCHAR(50)  NOT NULL,
    availability ENUM('Available','On Trip','Offline') DEFAULT 'Available',
    rating       DECIMAL(3,2) DEFAULT 5.00,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 4. BOOKINGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS bookings (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    passenger_name VARCHAR(100) NOT NULL,
    phone          VARCHAR(20)  NOT NULL,
    pickup         VARCHAR(255) NOT NULL,
    drop_location  VARCHAR(255) NOT NULL,
    ride_type      ENUM('Economy','Premium','SUV') DEFAULT 'Economy',
    fare           DECIMAL(10,2) NOT NULL,
    schedule_time  DATETIME,
    status         ENUM('Pending','Confirmed','Completed','Cancelled') DEFAULT 'Pending',
    driver_id      INT,
    created_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL
);

-- ============================================================
-- 5. SAMPLE DATA — Drivers
-- ============================================================
INSERT INTO drivers (name, phone, vehicle_no, vehicle_type, license_no, availability) VALUES
('Ravi Kumar',    '9876543210', 'TS09AB1234', 'Economy', 'DL-1234567890', 'Available'),
('Suresh Reddy',  '9876543211', 'TS10CD5678', 'Premium', 'DL-9876543210', 'Available'),
('Manoj Singh',   '9876543212', 'TS11EF9012', 'SUV',     'DL-1122334455', 'On Trip'),
('Anil Sharma',   '9876543213', 'TS12GH3456', 'Economy', 'DL-5544332211', 'Offline'),
('Vikram Rao',    '9876543214', 'TS13IJ7890', 'Premium', 'DL-6677889900', 'Available');

-- ============================================================
-- 6. SAMPLE DATA — Users
-- ============================================================
INSERT INTO users (name, email, phone, address) VALUES
('Arjun Mehta',   'arjun@example.com',   '9000000001', 'Hyderabad, Telangana'),
('Priya Verma',   'priya@example.com',   '9000000002', 'Secunderabad, Telangana'),
('Rahul Nair',    'rahul@example.com',   '9000000003', 'Gachibowli, Hyderabad');

-- ============================================================
-- 7. SAMPLE DATA — Bookings
-- ============================================================
INSERT INTO bookings (passenger_name, phone, pickup, drop_location, ride_type, fare, status, driver_id) VALUES
('Arjun Mehta',  '9000000001', 'Ameerpet Metro', 'Hitech City',      'Economy', 120.00, 'Completed', 1),
('Priya Verma',  '9000000002', 'Banjara Hills',  'Airport',           'Premium', 220.00, 'Confirmed', 2),
('Rahul Nair',   '9000000003', 'Gachibowli',     'Charminar',        'SUV',     350.00, 'Pending',   NULL),
('Arjun Mehta',  '9000000001', 'Kukatpally',     'Secunderabad Rly', 'Economy', 120.00, 'Cancelled', NULL),
('Sneha Patil',  '9000000004', 'LB Nagar',       'Jubilee Hills',    'Premium', 220.00, 'Pending',   NULL);

-- ============================================================
-- 8. USEFUL QUERIES (Reference / Study)
-- ============================================================

-- All pending bookings
-- SELECT * FROM bookings WHERE status = 'Pending';

-- Available drivers
-- SELECT * FROM drivers WHERE availability = 'Available';

-- Total revenue from completed rides
-- SELECT SUM(fare) AS total_revenue FROM bookings WHERE status = 'Completed';

-- Count rides per type
-- SELECT ride_type, COUNT(*) AS total FROM bookings GROUP BY ride_type;

-- Update booking status
-- UPDATE bookings SET status = 'Confirmed', driver_id = 1 WHERE id = 3;

-- Delete a booking
-- DELETE FROM bookings WHERE id = 4;

-- Join: booking with assigned driver
-- SELECT b.id, b.passenger_name, b.pickup, b.drop_location,
--        d.name AS driver_name, d.vehicle_no
-- FROM bookings b
-- LEFT JOIN drivers d ON b.driver_id = d.id;
