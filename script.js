// Menu mobile toggle
const btnMenu = document.querySelector('.btn-menu');
const navUl = document.querySelector('.nav ul');

btnMenu.addEventListener('click', () => {
  navUl.classList.toggle('active');
  btnMenu.classList.toggle('hidden');
});

// FAQ toggle
document.querySelectorAll('dl dt').forEach((dt) => {
  dt.addEventListener('click', () => {
    const currentlyActive = document.querySelector('dl dt.active');
    if (currentlyActive && currentlyActive !== dt) {
      currentlyActive.classList.remove('active');
      currentlyActive.nextElementSibling.style.display = 'none';
    }
    dt.classList.toggle('active');
    const dd = dt.nextElementSibling;
    if (dt.classList.contains('active')) {
      dd.style.display = 'block';
    } else {
      dd.style.display = 'none';
    }
  });
});

// Formulário simples com validação
const form = document.getElementById('contact-form');
const formMessage = form.querySelector('.form-message');

form.addEventListener('submit', e => {
  e.preventDefault();
  const emailInput = form.querySelector('input[type="email"]');
  if (!emailInput.value || !emailInput.value.includes('@')) {
    formMessage.textContent = 'Por favor, insira um e-mail válido.';
    return;
  }
  formMessage.style.color = '#28a745';
  formMessage.textContent = 'Obrigado por se inscrever! Entraremos em contato.';
  form.reset();
});
const darkModeToggle = document.getElementById('dark-mode-toggle');
const body = document.body;

// Aplicar tema salvo ao carregar
if(localStorage.getItem('dark-mode') === 'enabled') {
  body.classList.add('dark-mode');
  darkModeToggle.textContent = '💚';
}

darkModeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  if(body.classList.contains('dark-mode')) {
    localStorage.setItem('dark-mode', 'enabled');
    darkModeToggle.textContent = '💚'; // ícone verde
  } else {
    localStorage.setItem('dark-mode', 'disabled');
    darkModeToggle.textContent = '🖤'; // ícone preto
  }
});