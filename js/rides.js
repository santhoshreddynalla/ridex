// js/rides.js — My Rides (Read, Update, Delete with filter/search)

const API = 'api/bookings.php';
let allRides = [];

async function loadRides() {
  const res = await fetch(`${API}?action=read`);
  allRides = await res.json();
  renderRides(allRides);
}

function renderRides(rides) {
  const grid = document.getElementById('ridesGrid');
  if (!rides.length) {
    grid.innerHTML = '<div class="loading">No rides found.</div>';
    return;
  }
  grid.innerHTML = rides.map(r => `
    <div class="ride-card">
      <div class="ride-card-header">
        <div>
          <div class="ride-card-id">Booking #${r.id}</div>
          <div class="ride-card-passenger">👤 ${r.passenger_name}</div>
        </div>
        <span class="badge badge-${r.status.toLowerCase().replace(' ','')}">${r.status}</span>
      </div>
      <div class="ride-route">
        <div class="ride-route-item"><span>📍</span><span>${r.pickup}</span></div>
        <div class="ride-route-item"><span>🏁</span><span>${r.drop}</span></div>
      </div>
      <div style="font-size:0.82rem; color:var(--muted); margin-bottom:0.3rem;">
        🚗 ${r.ride_type} &nbsp;|&nbsp; 📞 ${r.phone}
        ${r.schedule_time ? '&nbsp;|&nbsp; 🕐 ' + new Date(r.schedule_time).toLocaleString() : ''}
      </div>
      <div class="ride-footer">
        <div class="ride-fare">₹${r.fare}</div>
        <div class="ride-actions">
          <button class="btn-edit" onclick="openEdit(${r.id},'${r.pickup}','${r.drop}','${r.status}')">Edit</button>
          <button class="btn-del" onclick="deleteRide(${r.id})">Delete</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterRides() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const status = document.getElementById('statusFilter').value;
  const filtered = allRides.filter(r => {
    const matchSearch = r.passenger_name.toLowerCase().includes(search) ||
                        r.pickup.toLowerCase().includes(search) ||
                        r.drop.toLowerCase().includes(search);
    const matchStatus = !status || r.status === status;
    return matchSearch && matchStatus;
  });
  renderRides(filtered);
}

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

async function updateRide() {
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
  if (data.success) { closeModal(); loadRides(); }
}

async function deleteRide(id) {
  if (!confirm('Delete this ride?')) return;
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'delete', id })
  });
  const data = await res.json();
  if (data.success) loadRides();
}

loadRides();
