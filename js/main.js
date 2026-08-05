// js/main.js — Home page interactions
document.querySelectorAll('.car-card').forEach(card => {
  card.addEventListener('click', () => {
    window.location.href = 'booking.html';
  });
});
