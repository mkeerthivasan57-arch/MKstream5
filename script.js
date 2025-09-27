document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navMenu').classList.toggle('active');
});

// Placeholder dynamic content
document.getElementById('today-specials').innerHTML = '<div>Series A</div>';
document.getElementById('yesterday-specials').innerHTML = '<div>Series B</div>';
document.getElementById('recently-uploaded').innerHTML = '<div>Video 1</div>';
document.getElementById('most-viewed').innerHTML = '<div>Video 2</div>';

// Admin forms
document.getElementById('categoryForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Category Added');
});
document.getElementById('subcategoryForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Subcategory Added');
});
document.getElementById('videoForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Video Saved with Server + Category + Subcategory');
});
