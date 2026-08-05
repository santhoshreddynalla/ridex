<<<<<<< HEAD
# 🚗 RideX — Ride Booking System

A complete web application case study with 5 pages, MySQL database, and full CRUD operations.

---

## 📁 Project Structure

```
ride-booking/
├── index.html          ← Page 1: Home / Landing
├── booking.html        ← Page 2: Book a Ride (Create + Read + Update + Delete)
├── rides.html          ← Page 3: My Rides (Read + Update + Delete + Search)
├── drivers.html        ← Page 4: Manage Drivers (Full CRUD)
├── profile.html        ← Page 5: User Profile (Full CRUD)
├── css/
│   └── style.css       ← All styles (dark theme, responsive)
├── js/
│   ├── main.js         ← Home page JS
│   ├── booking.js      ← Booking CRUD logic
│   ├── rides.js        ← Rides filter + CRUD logic
│   ├── drivers.js      ← Drivers CRUD logic
│   └── profile.js      ← Profile CRUD logic
├── api/
│   ├── db.php          ← MySQL connection
│   ├── bookings.php    ← Bookings REST API
│   ├── drivers.php     ← Drivers REST API
│   └── users.php       ← Users REST API
└── ridex_db.sql        ← Database schema + sample data
```

---

## ⚙️ Setup Instructions

### Prerequisites
- XAMPP / WAMP / LAMP (PHP + MySQL)
- A browser

### Step 1 — Start your server
- Start **Apache** and **MySQL** from XAMPP Control Panel

### Step 2 — Copy project files
- Copy the `ride-booking/` folder to `C:/xampp/htdocs/` (Windows)  
  or `/var/www/html/` (Linux/Mac)

### Step 3 — Create the database
1. Open **phpMyAdmin** → `http://localhost/phpmyadmin`
2. Click **Import** → choose `ridex_db.sql` → click **Go**
3. Database `ridex_db` is created with tables and sample data

### Step 4 — Configure DB credentials
Open `api/db.php` and set:
```php
define('DB_USER', 'root');   // your MySQL username
define('DB_PASS', '');       // your MySQL password
```

### Step 5 — Run the app
Open your browser: `http://localhost/ride-booking/`

---

## 🗄️ Database Tables

| Table      | Purpose                        |
|------------|--------------------------------|
| `users`    | Registered passengers/users    |
| `drivers`  | Registered drivers             |
| `bookings` | Ride bookings (links to both)  |

---

## ✅ CRUD Coverage

| Page         | Create | Read | Update | Delete |
|--------------|--------|------|--------|--------|
| Booking      | ✅     | ✅   | ✅     | ✅     |
| My Rides     | —      | ✅   | ✅     | ✅     |
| Drivers      | ✅     | ✅   | ✅     | ✅     |
| Profile      | ✅     | ✅   | ✅     | ✅     |

---

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3 (custom dark theme), Vanilla JavaScript (Fetch API)
- **Backend**: PHP 8+ (REST-style API endpoints)
- **Database**: MySQL 8+
- **Server**: Apache (via XAMPP)

---

## 📄 Pages Overview

1. **Home** — Landing page with ride type cards, stats, and call-to-action
2. **Book Ride** — Form to book rides + view/edit/delete all bookings table
3. **My Rides** — Card grid of all rides with live search and status filter
4. **Drivers** — Register drivers, view table, edit availability, delete records
5. **Profile** — Manage user account info, view all users (admin-style)