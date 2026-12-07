const toggle = document.getElementById('language-toggle');
let currentLanguage = 'fr';
toggle.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'fr' ? 'en' : 'fr';
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll('[data-fr][data-en]').forEach((element) => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  toggle.textContent = currentLanguage === 'fr' ? 'EN' : 'FR';
  toggle.setAttribute('aria-label', currentLanguage === 'fr' ? 'Switch to English' : 'Passer en français');
});
document.getElementById('year').textContent = new Date().getFullYear();
