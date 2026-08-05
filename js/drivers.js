// js/drivers.js — Drivers CRUD

const API = 'api/drivers.php';

// CREATE
document.getElementById('driverForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    action: 'create',
    name: document.getElementById('driverName').value,
    phone: document.getElementById('driverPhone').value,
    vehicle_no: document.getElementById('vehicleNo').value,
    vehicle_type: document.getElementById('vehicleType').value,
    license_no: document.getElementById('licenseNo').value,
    availability: document.getElementById('availability').value
  };
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (data.success) {
    document.getElementById('driverSuccess').style.display = 'block';
    setTimeout(() => document.getElementById('driverSuccess').style.display = 'none', 3000);
    document.getElementById('driverForm').reset();
    loadDrivers();
  }
});

// READ
async function loadDrivers() {
  const res = await fetch(`${API}?action=read`);
  const data = await res.json();
  const tbody = document.getElementById('driversBody');
  if (!data.length) {
    tbody.innerHTML = '<tr><td colspan="8" class="loading">No drivers registered.</td></tr>';
    return;
  }
  tbody.innerHTML = data.map(d => {
    const badgeKey = d.availability.toLowerCase().replace(' ','');
    return `
      <tr>
        <td>#${d.id}</td>
        <td>${d.name}</td>
        <td>${d.phone}</td>
        <td>${d.vehicle_no}</td>
        <td>${d.vehicle_type}</td>
        <td>${d.license_no}</td>
        <td><span class="badge badge-${badgeKey}">${d.availability}</span></td>
        <td>
          <button class="btn-edit" onclick="openEdit(${d.id},'${d.name}','${d.phone}','${d.vehicle_no}','${d.availability}')">Edit</button>
          <button class="btn-del" onclick="deleteDriver(${d.id})">Delete</button>
        </td>
      </tr>
    `;
  }).join('');
}

function openEdit(id, name, phone, vehicleNo, availability) {
  document.getElementById('editId').value = id;
  document.getElementById('editName').value = name;
  document.getElementById('editPhone').value = phone;
  document.getElementById('editVehicleNo').value = vehicleNo;
  document.getElementById('editAvailability').value = availability;
  document.getElementById('editModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('editModal').style.display = 'none';
}

// UPDATE
async function updateDriver() {
  const payload = {
    action: 'update',
    id: document.getElementById('editId').value,
    name: document.getElementById('editName').value,
    phone: document.getElementById('editPhone').value,
    vehicle_no: document.getElementById('editVehicleNo').value,
    availability: document.getElementById('editAvailability').value
  };
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (data.success) { closeModal(); loadDrivers(); }
}

// DELETE
async function deleteDriver(id) {
  if (!confirm('Remove this driver?')) return;
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'delete', id })
  });
  const data = await res.json();
  if (data.success) loadDrivers();
}

loadDrivers();
