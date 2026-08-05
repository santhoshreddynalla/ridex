// js/booking.js — Booking page (Create + Read + Update + Delete)

const API = 'api/bookings.php';

const fareMap = { Economy: 120, Premium: 220, SUV: 350 };

// Update fare preview on type change
document.getElementById('rideType').addEventListener('change', function () {
  document.getElementById('fareAmt').textContent = '₹' + fareMap[this.value];
});

// CREATE — Submit booking
document.getElementById('bookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    action: 'create',
    pickup: document.getElementById('pickup').value,
    drop: document.getElementById('drop').value,
    ride_type: document.getElementById('rideType').value,
    passenger_name: document.getElementById('passengerName').value,
    phone: document.getElementById('phone').value,
    schedule_time: document.getElementById('scheduleTime').value,
    fare: fareMap[document.getElementById('rideType').value]
  };

  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (data.success) {
    document.getElementById('successBanner').style.display = 'block';
    document.getElementById('bookingForm').reset();
    document.getElementById('fareAmt').textContent = '₹120';
    loadBookings();
  }
});

// READ — Load all bookings
async function loadBookings() {
  const res = await fetch(`${API}?action=read`);
  const data = await res.json();
  const tbody = document.getElementById('bookingsBody');
  if (!data.length) {
    tbody.innerHTML = '<tr><td colspan="8" class="loading">No bookings found.</td></tr>';
    return;
  }
  tbody.innerHTML = data.map(b => `
    <tr>
      <td>#${b.id}</td>
      <td>${b.passenger_name}</td>
      <td>${b.pickup}</td>
      <td>${b.drop}</td>
      <td>${b.ride_type}</td>
      <td>₹${b.fare}</td>
      <td><span class="badge badge-${b.status.toLowerCase().replace(' ','')}">${b.status}</span></td>
      <td>
        <button class="btn-edit" onclick="openEdit(${b.id},'${b.pickup}','${b.drop}','${b.status}')">Edit</button>
        <button class="btn-del" onclick="deleteBooking(${b.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

// OPEN EDIT MODAL
function openEdit(id, pickup, drop, status) {
  document.getElementById('editId').value = id;
  document.getElementById('editPickup').value = pickup;
  document.getElementById('editDrop').value = drop;
  document.getElementById('editStatus').value = status;
  document.getElementById('editModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('editModal').style.display = 'none';
}

// UPDATE
async function updateBooking() {
  const payload = {
    action: 'update',
    id: document.getElementById('editId').value,
    pickup: document.getElementById('editPickup').value,
    drop: document.getElementById('editDrop').value,
    status: document.getElementById('editStatus').value
  };
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (data.success) { closeModal(); loadBookings(); }
}

// DELETE
async function deleteBooking(id) {
  if (!confirm('Cancel this booking?')) return;
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'delete', id })
  });
  const data = await res.json();
  if (data.success) loadBookings();
}

// Init
loadBookings();
