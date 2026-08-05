// js/profile.js — User Profile CRUD

const API = 'api/users.php';

// CREATE / Save profile (upsert on backend)
document.getElementById('profileForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('userId').value;
  const payload = {
    action: id ? 'update' : 'create',
    id,
    name: document.getElementById('fullName').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('userPhone').value,
    address: document.getElementById('address').value
  };
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (data.success) {
    document.getElementById('profileSuccess').style.display = 'block';
    setTimeout(() => document.getElementById('profileSuccess').style.display = 'none', 3000);
    if (!id && data.id) document.getElementById('userId').value = data.id;
    updateSidebar();
    loadUsers();
  }
});

function updateSidebar() {
  const name = document.getElementById('fullName').value;
  const email = document.getElementById('email').value;
  document.getElementById('profileNameDisplay').textContent = name || 'Your Name';
  document.getElementById('profileEmailDisplay').textContent = email || '';
  document.getElementById('avatarCircle').textContent = (name || 'A')[0].toUpperCase();
}

// READ all users
async function loadUsers() {
  const res = await fetch(`${API}?action=read`);
  const data = await res.json();
  const tbody = document.getElementById('usersBody');
  if (!data.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="loading">No users found.</td></tr>';
    return;
  }
  tbody.innerHTML = data.map(u => `
    <tr>
      <td>#${u.id}</td>
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td>${u.phone || '—'}</td>
      <td>${u.address || '—'}</td>
      <td>
        <button class="btn-edit" onclick="loadProfile(${u.id})">Edit</button>
        <button class="btn-del" onclick="deleteUser(${u.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

// Load a user into the form for editing
async function loadProfile(id) {
  const res = await fetch(`${API}?action=read&id=${id}`);
  const data = await res.json();
  if (data.length) {
    const u = data[0];
    document.getElementById('userId').value = u.id;
    document.getElementById('fullName').value = u.name;
    document.getElementById('email').value = u.email;
    document.getElementById('userPhone').value = u.phone || '';
    document.getElementById('address').value = u.address || '';
    updateSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// DELETE
async function deleteUser(id) {
  if (!confirm('Delete this user account?')) return;
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'delete', id })
  });
  const data = await res.json();
  if (data.success) {
    if (document.getElementById('userId').value == id) {
      document.getElementById('profileForm').reset();
      document.getElementById('userId').value = '';
      updateSidebar();
    }
    loadUsers();
  }
}

function deleteAccount() {
  const id = document.getElementById('userId').value;
  if (!id) return alert('No profile loaded.');
  deleteUser(id);
}

// Load ride stats
async function loadStats() {
  try {
    const res = await fetch('api/bookings.php?action=read');
    const rides = await res.json();
    document.getElementById('totalRides').textContent = rides.length;
    const total = rides.reduce((sum, r) => sum + parseFloat(r.fare || 0), 0);
    document.getElementById('totalSpent').textContent = '₹' + total;
  } catch(e) {}
}

loadUsers();
loadStats();
