import { navigation, home, institutional, participation, contact, contactSubjects, demoForm } from './content.js';

const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const link = (href, text, classes = '') => `<a class="${classes}" href="#${href}">${text}${arrow}</a>`;
const main = document.querySelector('main');
const sectionIds = {
  '/quem-somos': 'quem-somos', '/projetos': 'projetos', '/projetos/centro-dia': 'centro-dia',
  '/faca-parte': 'faca-parte', '/transparencia': 'transparencia',
  ...Object.fromEntries(participation.paths.map(page => ['/faca-parte/' + page.path, page.path])),
};
let currentView;
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-navigation');
const header = document.querySelector('.site-header');
const currentTopic = document.querySelector('.current-topic strong');
let trackedSections = [];
let activePath;

function highlightTopic(path, detail = '') {
  const label = navigation.find(item => item.path === path)?.label || '';
  currentTopic.textContent = detail || label;
  if (activePath === path) return;
  activePath = path;
  for (const item of document.querySelectorAll('#main-navigation a, footer nav a')) {
    if (item.hash === '#' + path) item.setAttribute('aria-current', currentView === 'landing' ? 'location' : 'page');
    else item.removeAttribute('aria-current');
  }
}

function updateScrollTopic() {
  if (currentView !== 'landing') return;
  const readingLine = header.getBoundingClientRect().bottom + 32;
  let current = trackedSections[0];
  for (const section of trackedSections) {
    if (section.element.getBoundingClientRect().top <= readingLine) current = section;
  }
  if (current) highlightTopic(current.path, current.detail);
}

function measureHeader() {
  document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
}

// Coalesce scroll notifications; the six section measurements never change URL or focus.
let scrollFrame;
window.addEventListener('scroll', () => {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => { scrollFrame = null; updateScrollTopic(); });
}, { passive: true });
new ResizeObserver(() => { measureHeader(); updateScrollTopic(); }).observe(header);

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus({ preventScroll: true });
  main.scrollIntoView({ behavior: 'instant' });
});

for (const container of document.querySelectorAll('header nav, footer nav')) {
  container.innerHTML = navigation.map(item => `<a href="#${item.path}">${item.label}</a>`).join('');
}

function closeMenu(restoreFocus = false) {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir menu');
  nav.classList.remove('is-open');
  if (restoreFocus) menu.focus();
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  nav.classList.toggle('is-open', open);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
nav.addEventListener('click', event => {
  if (event.target.closest('a')) {
    closeMenu();
    if (event.target.closest('a').hash === location.hash) render(true);
  }
});
matchMedia('(min-width: 1000px)').addEventListener('change', () => closeMenu());

function renderHome() {
  return `<section class="hero section-width" aria-labelledby="home-title">
    <div class="hero-copy"><h1 id="home-title">${home.title}</h1><p class="hero-subtitle">${home.subtitle}</p><p class="hero-intro">${home.introduction}</p>
      ${link('/faca-parte/empresas', 'Seja uma empresa parceira', 'button button-primary')}
      <div class="secondary-actions">${link('/faca-parte/voluntariado', 'Seja voluntário', 'text-link')}${link('/faca-parte/doacao', 'Quero doar', 'text-link')}</div>
    </div>
    <div class="editorial-space"><div class="editorial-words" aria-hidden="true">Cuidar.<br>Conviver.<br><em>Pertencer.</em></div><div class="photo-reservation"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 7h22v18H5zM5 22l7-7 5 5 4-4 6 6"/><circle cx="21" cy="12" r="2"/></svg><p>Aqui, histórias reais.<small>Espaço reservado para uma fotografia<br>autorizada das nossas ações.</small></p></div></div>
  </section>
`;
}

const pageHeader = (page, tag = 'h2') => `<header class="page-header section-width"><${tag}>${page.title}</${tag}><p>${page.introduction}</p></header>`;
const editorialRow = (title, text) => `<section class="editorial-row"><h3>${title}</h3><p>${text}</p></section>`;
const actionArticles = items => items.map(item => `<article><h3>${item.title}</h3><p>${item.text}</p></article>`).join('');

function renderAbout() {
  const page = institutional.about;
  return `${pageHeader(page)}<div class="editorial-body section-width">
    ${editorialRow('Nossa história', page.history)}${editorialRow('Nossa missão', page.mission)}
    <section class="pillars-section"><h3>Os valores que nos orientam</h3><div class="pillars-list">${actionArticles(page.pillars)}</div></section>
    ${editorialRow('Inspiração e acolhimento', page.welcome)}${editorialRow('Uma parceria em Campinas', page.partner)}
  </div>`;
}

function renderProjects() {
  const page = institutional.projects;
  return `${pageHeader(page)}<div class="editorial-body section-width">
    <section class="current-projects"><h3>Ações recorrentes</h3><div class="project-list">${actionArticles(page.actions)}</div></section>
    <section class="project-future"><div><h3>Centro Dia da Pessoa Idosa</h3><span class="status-label">Projeto a implementar</span></div><div><p>${institutional.center.introduction}</p><p>${institutional.center.notice}</p>${link('/projetos/centro-dia', 'Conheça o projeto Centro Dia', 'text-link')}</div></section>
    ${editorialRow('Registros e atualizações', page.updates)}
  </div>`;
}

function renderCenter() {
  const page = institutional.center;
  return `${pageHeader(page)}<div class="editorial-body section-width">
    <section class="project-state" aria-label="Estágio do Centro Dia"><span class="status-label">Projeto a implementar</span><p>${page.notice}</p></section>
    ${editorialRow('Um lugar para conviver', page.proposal)}
    <section class="workshops-section"><h3>Oficinas previstas</h3><p>${page.workshopNotice}</p><ul class="workshop-list">${page.workshops.map(item => `<li><h3>${item.title}</h3><p>${item.text}</p></li>`).join('')}</ul></section>
    <section class="editorial-row"><h3>Ajude a construir esse futuro</h3><div><p>${page.support}</p>${link('/faca-parte/empresas', 'Apoiar a implantação', 'button button-primary')}</div></section>
    <section class="editorial-row"><h3>Interesse no futuro Centro Dia</h3><div><p>${page.interest}</p>${link('/contato?assunto=centro-dia', 'Conversar sobre o futuro Centro Dia', 'text-link')}</div></section>
  </div>`;
}

function renderTransparency() {
  const page = institutional.transparency;
  return `${pageHeader(page)}<div class="editorial-body section-width">
    ${editorialRow('Identificação institucional', page.identity)}
    <section class="documents-section"><h3>Documentos institucionais</h3><div class="documents-empty"><h3>${page.emptyTitle}</h3><p>${page.emptyText}</p></div></section>
    ${editorialRow('Ações e prestação de contas', page.accountability)}
  </div>`;
}

const options = (items, selected = '') => `<option value="">Selecione uma opção</option>${items.map(item => `<option value="${item.value}"${item.value === selected ? ' selected' : ''}>${item.label}</option>`).join('')}`;
function field(id, label, control) {
  return `<div class="form-field"><label for="${id}">${label}</label>${control}<p class="field-error" id="${id}-error"></p></div>`;
}
function inputField(id, label, type = 'text') {
  return field(id, label, `<input id="${id}" name="${id}" type="${type}" required maxlength="120" aria-describedby="${id}-error">`);
}
function textField(id, label, required = true) {
  return field(id, label, `<textarea id="${id}" name="${id}" rows="3" maxlength="1500"${required ? ' required' : ''} aria-describedby="${id}-error"></textarea>`);
}
function selectField(id, label, items, selected = '') {
  return field(id, label, `<select id="${id}" name="${id}" required aria-describedby="${id}-error">${options(items, selected)}</select>`);
}

function renderDemoForm(kind, subject = '') {
  const extra = kind === 'empresas'
    ? inputField('empresa', 'Empresa') + selectField('modalidade', 'Modalidade de apoio', demoForm.supportModes) + textField('mensagem', 'Mensagem (opcional)', false)
    : kind === 'voluntariado'
      ? textField('interesses', 'Interesses') + textField('disponibilidade', 'Disponibilidade')
      : selectField('assunto', 'Assunto', contactSubjects, subject) + `<p class="subject-notice" id="center-notice"${subject === 'centro-dia' ? '' : ' hidden'}>${contact.centerNotice}</p>` + textField('mensagem', 'Mensagem');
  return `<section class="demo-section" aria-labelledby="demo-title"><h2 id="demo-title">Experimente o contato</h2><p class="demo-notice" id="demo-notice">${demoForm.notice}</p><p class="form-instructions">${kind === 'empresas' ? 'Somente a mensagem é opcional.' : 'Todos os campos são obrigatórios.'} Não inclua informações de saúde ou documentos pessoais.</p>
    <form novalidate autocomplete="off" aria-labelledby="demo-title" aria-describedby="demo-notice">
      ${inputField('nome', 'Nome')}${inputField('email', 'E-mail para retorno', 'email')}${extra}
      <div class="form-actions"><button class="button button-primary" type="submit">Concluir demonstração${arrow}</button><button class="clear-draft" type="reset">Limpar rascunho</button></div>
      <p class="form-result" role="status" tabindex="-1"></p>
    </form></section>`;
}

function renderLanding() {
  const section = (id, title, html) => `<section id="${id}" class="landing-section" tabindex="-1" aria-label="${title}">${html}</section>`;
  return renderHome()
    + section('quem-somos', 'Quem Somos', renderAbout())
    + section('projetos', 'Projetos', renderProjects())
    + section('centro-dia', 'Centro Dia da Pessoa Idosa', renderCenter())
    + section('faca-parte', 'Faça Parte', `${pageHeader(participation)}<div class="editorial-body section-width participation-paths"><nav class="participation-links" aria-label="Formas de participar">${participation.paths.map(page => link('/faca-parte/' + page.path, page.label, 'text-link')).join('')}</nav>${participation.paths.map(page => `<section id="${page.path}" class="editorial-row participation-option" tabindex="-1" aria-label="${page.label}"><h3>${page.title}</h3><div><p>${page.introduction}</p><p>${page.text}</p>${page.detail ? `<p>${page.detail}</p>` : ''}${link('/contato?assunto=' + page.path, { empresas: 'Conversar sobre parceria', voluntariado: 'Conversar sobre voluntariado', clube: 'Demonstrar interesse no clube', doacao: 'Conversar sobre doação' }[page.path], page.path === 'empresas' ? 'button button-primary' : 'text-link')}</div></section>`).join('')}</div>`)
    + section('transparencia', 'Transparência', renderTransparency());
}

function renderContact(subject) {
  const kind = ['empresas', 'voluntariado'].includes(subject) ? subject : 'contato';
  const context = participation.paths.find(page => page.path === subject);
  return `${pageHeader(contact, 'h1')}<div class="editorial-body section-width"><div class="participation-detail"><aside class="participation-context"><h2>${context ? context.title : 'Canais institucionais'}</h2>${context ? `<p>${context.introduction}</p><p>${context.text}</p>` : ''}${contact.channels.map(item => `<div class="contact-channel"><h3>${item.title}</h3><p><a href="${item.href}">${item.text}</a></p></div>`).join('')}<p>Atuação em Campinas · São Paulo.</p><p>Entre em contato pelos canais acima. O formulário abaixo é apenas uma demonstração.</p></aside>${renderDemoForm(kind, subject)}</div></div>`;
}

function attachDemoForm() {
  const form = main.querySelector('form');
  if (!form) return;
  const fields = [...form.querySelectorAll('input, select, textarea')];
  const result = form.querySelector('[role="status"]');
  function validate(control) {
    const empty = control.required && !control.value.trim();
    const message = empty ? (control.tagName === 'SELECT' ? 'Selecione uma opção.' : 'Preencha este campo.') : control.validity.typeMismatch ? 'Informe um e-mail válido, como nome@exemplo.com.' : !control.validity.valid ? 'Revise o valor deste campo.' : '';
    control.setAttribute('aria-invalid', String(Boolean(message)));
    document.getElementById(`${control.id}-error`).textContent = message;
    return !message;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    result.textContent = '';
    const invalid = fields.filter(control => !validate(control));
    if (invalid.length) { invalid[0].focus(); return; }
    result.textContent = demoForm.success;
    result.focus();
  });
  function update(control) {
    result.textContent = '';
    if (control.hasAttribute('aria-invalid')) validate(control);
    if (control.id === 'assunto') document.getElementById('center-notice').hidden = control.value !== 'centro-dia';
  }
  form.addEventListener('input', event => update(event.target));
  form.addEventListener('change', event => update(event.target));
  form.addEventListener('reset', () => {
    result.textContent = '';
    fields.forEach(control => {
      control.removeAttribute('aria-invalid');
      document.getElementById(`${control.id}-error`).textContent = '';
    });
    const subject = form.querySelector('#assunto');
    if (subject) document.getElementById('center-notice').hidden = subject.querySelector('option[selected]')?.value !== 'centro-dia';
    fields[0].focus();
  });
}

function render(focus = false) {
  const [path, query] = (location.hash.slice(1) || '/').split('?');
  const subject = new URLSearchParams(query).get('assunto');
  const isLanding = path === '/' || Object.hasOwn(sectionIds, path);
  const view = isLanding ? 'landing' : path === '/contato' ? 'contact:' + subject : 'missing';
  if (view !== currentView) {
    main.innerHTML = isLanding ? renderLanding() : path === '/contato' ? renderContact(subject) : `<section class="upcoming section-width"><h1>Página não encontrada</h1><p>Este endereço não faz parte da prévia.</p>${link('/', 'Voltar ao início', 'text-link')}</section>`;
    currentView = view;
    activePath = undefined;
    trackedSections = isLanding ? [...main.querySelectorAll(':scope > section')].map(element => ({
      element,
      path: element.id === 'centro-dia' ? '/projetos' : element.id ? '/' + element.id : '/',
      detail: element.id === 'centro-dia' ? 'Projetos · Centro Dia' : '',
    })) : [];
    attachDemoForm();
  }
  document.title = `${isLanding ? 'Início' : path === '/contato' ? contact.title : 'Página não encontrada'} — EU ME IMPORTO`;
  closeMenu();
  measureHeader();
  const destination = isLanding && sectionIds[path] ? document.getElementById(sectionIds[path]) : main;
  if (focus) destination.focus({ preventScroll: true });
  if (focus || (isLanding && sectionIds[path])) destination.scrollIntoView({ behavior: 'instant', block: 'start' });
  if (isLanding) updateScrollTopic();
  else highlightTopic(path === '/contato' ? path : '');
}
window.addEventListener('hashchange', () => render(true));
render();
