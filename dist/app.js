const pages = [...document.querySelectorAll('.page')];
const navItems = [...document.querySelectorAll('.nav-item')];
const toast = document.querySelector('.toast');
let toastTimer;

function showPage(name) {
  const target = document.getElementById(`page-${name}`);
  if (!target) return;
  for (const page of pages) {
    const active = page === target;
    page.hidden = !active;
    page.classList.toggle('is-active', active);
  }
  for (const item of navItems) {
    const active = item.dataset.page === name;
    item.classList.toggle('is-active', active);
    if (active) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
  target.focus({ preventScroll: true });
}

function notice(message) {
  toast.textContent = `${message}: esta � uma pr�via visual. A gest�o de dados vir� na implementa��o.`;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 4500);
}

document.addEventListener('click', (event) => {
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) showPage(pageButton.dataset.page);
  const actionButton = event.target.closest('[data-action]');
  if (actionButton) notice(actionButton.dataset.action);
});

const storedAccent = localStorage.getItem('tai-marzell-preview-accent');
if (storedAccent === 'pink' || storedAccent === 'raspberry') {
  document.body.dataset.accent = storedAccent;
  document.querySelector(`input[name="accent"][value="${storedAccent}"]`).checked = true;
}
document.querySelectorAll('input[name="accent"]').forEach((input) => {
  input.addEventListener('change', () => {
    if (!input.checked) return;
    document.body.dataset.accent = input.value;
    localStorage.setItem('tai-marzell-preview-accent', input.value);
  });
});

