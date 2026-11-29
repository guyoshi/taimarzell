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
  toast.textContent = `${message}: esta é uma prévia visual. A gestão de dados virá na implementação.`;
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


// Catálogo real, partilhado com a base de conhecimento da IA.
async function loadReadingCatalogue() {
  const page = document.getElementById('page-readings');
  const search = page.querySelector('input[type="search"]');
  const toolbar = page.querySelector('.toolbar');
  const oldFilters = page.querySelector('.filter-row');
  const oldCards = [...page.querySelectorAll('.catalog-card')];
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.textContent = 'A carregar catálogo…';
  toolbar.after(status);
  try {
    const response = await fetch('catalogo-tiragens.json');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    if (!Array.isArray(data.tiragens)) throw new Error('Catálogo inválido');
    const readings = data.tiragens;
    oldCards.forEach(card => card.remove());
    oldFilters.hidden = true;
    oldFilters.style.display = 'none';
    const category = document.createElement('select');
    category.setAttribute('aria-label', 'Filtrar por categoria');
    category.style.cssText = 'display:block;width:100%;margin:12px 0;padding:12px;border:1px solid currentColor;border-radius:12px;background:inherit;color:inherit;font:inherit;';
    function addOption(value, label) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      category.append(option);
    }
    addOption('', 'Todas as categorias');
    const categories = [...new Set(readings.map(item => item.categoria))];
    categories.forEach(value => addOption(value, value));
    toolbar.after(category);
    const results = document.createElement('div');
    status.after(results);
    const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    function paragraph(parent, value) {
      const p = document.createElement('p');
      p.textContent = value;
      parent.append(p);
    }
    function list(parent, label, values) {
      const title = document.createElement('h4');
      title.textContent = label;
      parent.append(title);
      const ul = document.createElement('ul');
      ul.style.cssText = 'padding-left:1.4em;line-height:1.6;';
      values.forEach(value => {
        const li = document.createElement('li');
        li.textContent = value;
        ul.append(li);
      });
      parent.append(ul);
    }
    function render() {
      const term = normalize(search.value).trim();
      const filtered = readings.filter(item =>
        (!category.value || item.categoria === category.value) &&
        (!term || normalize([item.nome, item.categoria, item.descricao, ...item.perguntas, ...item.indicacoes].join(' ')).includes(term))
      );
      status.textContent = filtered.length + ' de ' + readings.length + ' tiragens';
      results.replaceChildren();
      for (const group of categories) {
        const groupItems = filtered.filter(item => item.categoria === group);
        if (!groupItems.length) continue;
        const heading = document.createElement('h3');
        heading.textContent = group;
        heading.style.margin = '24px 0 12px';
        results.append(heading);
        for (const item of groupItems) {
          const card = document.createElement('details');
          card.className = 'catalog-card';
          card.style.cssText = 'display:block;margin-bottom:12px;';
          const summary = document.createElement('summary');
          summary.style.cssText = 'cursor:pointer;line-height:1.5;';
          const name = document.createElement('strong');
          name.textContent = item.nome;
          summary.append(name, document.createElement('br'));
          const price = document.createElement('span');
          price.textContent = 'R$' + item.valor_brl + ' / €' + item.valor_eur;
          summary.append(price);
          card.append(summary);
          paragraph(card, item.descricao);
          list(card, 'O que a tiragem responde:', item.perguntas);
          list(card, 'Serve pra você se:', item.indicacoes);
          if (item.origem.startsWith('Nova')) paragraph(card, 'Preço sugerido, sujeito a aprovação.');
          const copy = document.createElement('button');
          copy.type = 'button';
          copy.className = 'small-accent';
          copy.textContent = 'Copiar para WhatsApp';
          copy.addEventListener('click', async () => {
            const lines = [item.nome, 'R$' + item.valor_brl + ' / €' + item.valor_eur, '', 'O QUE A TIRAGEM RESPONDE:', ...item.perguntas.map(x => '- ' + x), '', item.descricao, '', 'SERVE PRA VOCÊ SE:', ...item.indicacoes.map(x => '- ' + x), '', 'REGRAS GERAIS:', ...data.regras_gerais];
            if (item.origem.startsWith('Nova')) lines.push('', data.orientacao_autoconhecimento);
            try {
              await navigator.clipboard.writeText(lines.join('\n'));
              copy.textContent = 'Copiado!';
            } catch {
              const area = document.createElement('textarea');
              area.value = lines.join('\n');
              area.setAttribute('aria-label', 'Texto para copiar');
              area.style.cssText = 'width:100%;min-height:180px;';
              copy.replaceWith(area);
              area.select();
            }
          });
          card.append(copy);
          results.append(card);
        }
      }
      if (!filtered.length) paragraph(results, 'Nenhuma tiragem corresponde à pesquisa.');
    }
    search.addEventListener('input', render);
    category.addEventListener('change', render);
    render();
    const metric = document.querySelector('.metric[data-page="readings"] strong');
    if (metric) metric.textContent = readings.length;
    const report = document.querySelector('.report-preview strong');
    if (report) report.textContent = readings.length;
    const demo = document.querySelector('.demo-banner');
    if (demo) demo.textContent = 'Catálogo real · restantes dados ilustrativos';
    const reportLabel = document.querySelector('.report-preview > span');
    if (reportLabel) reportLabel.textContent = 'Catálogo de tiragens';
    const rules = document.createElement('details');
    rules.className = 'catalog-card';
    rules.style.cssText = 'display:block;margin-top:20px;';
    const ruleSummary = document.createElement('summary');
    ruleSummary.textContent = 'Regras gerais e notas do catálogo';
    rules.append(ruleSummary);
    list(rules, 'Condições de atendimento', data.regras_gerais);
    paragraph(rules, data.orientacao_autoconhecimento);
    paragraph(rules, data.nota_precos);
    page.append(rules);
  } catch (error) {
    status.textContent = 'Não foi possível carregar o catálogo. Atualize a página para tentar novamente.';
    oldCards.forEach(card => card.remove());
    console.error('Catálogo:', error);
  }
}
loadReadingCatalogue();
