const sections = document.querySelectorAll('.info-section');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  observer.observe(section);
});

const btnModo = document.getElementById('modo-btn');
const cuerpo = document.body;

if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    cuerpo.classList.add('dark');
    btnModo.textContent = '☀';
}

btnModo.addEventListener('click', () => {
    cuerpo.classList.toggle('dark');
    btnModo.textContent = cuerpo.classList.contains('dark') ? '☀' : '🌙';
});