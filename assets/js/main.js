// Shared JS: Light/Dark Theme & Mobile Menu

var themeBtn = document.getElementById('theme-btn');
var menuBtn = document.getElementById('menu-btn');
var mobileMenu = document.getElementById('mobile-menu');

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('light');
  themeBtn.textContent = document.body.classList.contains('light') ? 'Dark Mode' : 'Light Mode';
});

menuBtn.addEventListener('click', function () {
  mobileMenu.classList.toggle('hidden');
});
