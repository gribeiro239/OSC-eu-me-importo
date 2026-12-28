// PROTOTYPE: three complete visual directions on /?variant=A|B|C; no persistence.
import { institutional, participation, contact, contactSubjects } from './content.js';

const names = { A: 'Presença · editorial', B: 'Encontro · imersiva', C: 'Vínculos · mosaico' };
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 10 7-10 7z"/></svg>';
const button = (text, hash = '/contato?assunto=empresas', type = '') => `<a class="button ${type}" href="#${hash}">${text}${arrow}</a>`;
const photo = (classes = '', caption = true) => `<figure class="care-photo ${classes}"><img src="/src/prototype-care.png" alt="Cena ilustrativa de convivência entre uma pessoa idosa e uma voluntária, criada por IA." width="1536" height="1024">${caption ? '<figcaption>Imagem ilustrativa · IA</figcaption>' : ''}</figure>`;
const video = (title = 'Conheça a nossa história', classes = '') => `<button type="button" class="video-slot ${classes}" data-video aria-label="${title} — espaço para vídeo futuro"><span class="play">${play}</span><span>${title}<small>Vídeo em breve</small></span>${arrow}</button>`;
let variant = new URLSearchParams(location.search).get('variant') || 'A';
let lastContact = false;

function header() {
  return `<a class="skip" href="#conteudo">Pular para o conteúdo</a><div class="prototype-note">Estudo visual · Imagem ilustrativa · Sem envio de dados</div><header class="site-header"><a class="brand" href="#/" aria-label="Eu Me Importo — início">eu me<br><strong>importo<span>.</span></strong></a><button class="menu-toggle" aria-expanded="false" aria-controls="navigation">Menu <span aria-hidden="true">+</span></button><nav id="navigation" aria-label="Navegação principal"><a href="#/quem-somos">Quem somos</a><a href="#/projetos">Projetos</a><a href="#/faca-parte">Faça parte</a><a href="#/transparencia">Transparência</a><a href="#/contato">Contato</a></nav><a class="header-cta" href="#/contato?assunto=empresas">Seja parceiro ${arrow}</a></header>`;
}

function heroA() {
  return `<section class="hero hero-a"><div class="hero-copy"><h1>Porque toda<br>pessoa <em>importa.</em></h1><p class="hero-subtitle">Em todas as fases da vida.</p><p>Somos uma OSC em Campinas.<br>Aproximamos pessoas e transformamos cuidado em ação.</p>${button('Seja uma empresa parceira')}<a class="quiet-link" href="#/contato?assunto=voluntariado">Quero ser voluntário ${arrow}</a></div><div class="hero-art">${photo()}<div class="photo-foot"><span>Cuidar. Conviver. <em>Pertencer.</em></span><span aria-hidden="true">↙</span></div></div></section><div class="a-intro"><span>O cuidado começa com a presença.</span><a href="#/quem-somos">Conheça a EU ME IMPORTO ${arrow}</a></div>`;
}
function heroB() {
  return `<section class="hero hero-b">${photo('immersive-photo')}<div class="immersive-wash"></div><div class="hero-copy"><h1>Estar perto.<br><em>Fazer parte.</em></h1><p>Porque toda pessoa importa.<br>Em todas as fases da vida.</p>${button('Seja uma empresa parceira', undefined, 'light')}</div><div class="immersive-bottom"><span>EU ME IMPORTO<br><small>Uma OSC em Campinas</small></span><a href="#/quem-somos">Conheça nossa história ${arrow}</a></div></section><div class="b-invitation"><p>O cuidado tem muitas formas.<br><em>E pode começar com você.</em></p>${video('Um encontro com a nossa história')}</div>`;
}
function heroC() {
  return `<section class="hero hero-c"><div class="mosaic-title"><h1>O cuidado<br>nos <em>aproxima.</em></h1><p>Porque toda pessoa importa.<br>Em todas as fases da vida.</p>${button('Seja uma empresa parceira')}</div>${photo('mosaic-photo')}<a class="mosaic-volunteer" href="#/contato?assunto=voluntariado"><span>Seu tempo<br>faz diferença.</span><span>Seja voluntário ${arrow}</span></a><div class="mosaic-cause"><p>Cuidar.<br>Conviver.<br><em>Pertencer.</em></p><span>EU ME IMPORTO · Campinas</span></div></section>`;
}

function about() {
  return `<section id="quem-somos" class="about section"><div><h2>Uma causa.<br><em>Muitas formas de cuidar.</em></h2><p>Somos a EU ME IMPORTO, uma organização da sociedade civil em Campinas. Mobilizamos pessoas para cuidar umas das outras.</p><p>Nossa inspiração é cristã. Nosso acolhimento é para todos.</p><details><summary>Nossa história ${arrow}</summary><p>${institutional.about.history}</p><p>${institutional.about.partner}</p></details><details><summary>O que nos orienta ${arrow}</summary><p>${institutional.about.mission}</p><div class="values">${institutional.about.pillars.map(p => `<div><h3>${p.title}</h3><p>${p.text}</p></div>`).join('')}</div></details></div>${video()}</section>`;
}

function projects() {
  const titles = ['Crianças', 'Famílias', 'Visitas a abrigos', 'Coral em hospitais'];
  const descriptions = ['Cuidado e atenção à infância.', 'Solidariedade que chega à mesa.', 'Tempo, escuta e convivência.', 'Música que se faz presença.'];
  const projectItems = titles.map((title, i) => {
    const label = `<span><h3>${title}</h3><span>${descriptions[i]}</span></span>${arrow}`;
    const preview = `<span class="project-reveal"><span><span class="project-image project-image-${i}" role="img" aria-label="Imagem ilustrativa de ${title.toLocaleLowerCase('pt-BR')}, criada por IA"><span class="project-image-caption">Imagem ilustrativa · IA</span></span></span></span>`;
    const summary = variant === 'B' ? `<span class="project-summary"><span class="project-label">${label}</span>${preview}</span>` : label;
    return `<details class="project-item"><summary>${summary}</summary><p>${institutional.projects.actions[i].text}</p></details>`;
  }).join('');
  return `<section id="projetos" class="projects section"><div class="section-heading"><h2>O cuidado<br><em>em movimento.</em></h2><p>Ações que aproximam.<br>Vínculos que permanecem.</p></div><div class="project-list">${projectItems}</div><section id="centro-dia" class="future"><div><span class="status">Projeto a implementar</span><h2>Um lugar para<br><em>compartilhar a vida.</em></h2><h3>Centro Dia da Pessoa Idosa</h3><p>Nosso próximo sonho: um espaço de cuidado e convivência para pessoas idosas em Campinas.</p><p class="future-notice">Ainda sem atendimento, inscrições ou data de abertura.</p>${button('Ajude a construir esse futuro')}</div><div class="future-side"><div class="future-words" aria-hidden="true">Tempo para<br>estar <em>junto.</em></div><details><summary>Conheça a proposta ${arrow}</summary><p>${institutional.center.proposal}</p><p>Oficinas propostas: costura, hidroginástica, dança e artesanato. Ainda não acontecem.</p><a class="quiet-link" href="#/contato?assunto=centro-dia">Conversar sobre o projeto ${arrow}</a></details></div></section></section>`;
}

function participate() {
  return `<section id="faca-parte" class="participate section"><h2>Existe um jeito<br>de <em>fazer parte.</em></h2><div class="participation-list">${participation.paths.map((p,i) => `<article class="participation-option ${i===0?'company':''}"><h3>${p.label}</h3><p>${['Sua empresa pode transformar cuidado em ação.','Compartilhe tempo, presença e talentos.','Uma rede de apoio mensal. Piloto em construção.','Um gesto de apoio, no seu tempo.'][i]}</p><a href="#/contato?assunto=${p.path}">${['Vamos conversar','Quero ser voluntário','Tenho interesse','Quero apoiar'][i]} ${arrow}</a>${i>1?'<small>Sem cobrança nesta prévia.</small>':''}</article>`).join('')}</div></section>`;
}

function transparency() {
  return `<section id="transparencia" class="transparency section"><div><h2>Cuidar também<br>é ser <em>transparente.</em></h2><p>Documentos e prestação de contas estarão aqui após revisão e autorização.</p></div><div class="document-empty"><h3>Documentos institucionais</h3><p>Nenhum documento disponível no momento.</p><a class="quiet-link" href="#/contato">Fale com a equipe ${arrow}</a></div></section>`;
}

function footer() {
  return `<footer><div class="footer-main"><div><a class="brand" href="#/">eu me<br><strong>importo.</strong></a><p>Porque toda pessoa importa.</p></div><div><h3>Vamos conversar?</h3><a href="mailto:diretoria.eumeimporto@gmail.com">diretoria.eumeimporto@gmail.com</a><a href="tel:+5519987197652">(19) 98719-7652</a></div><div><p>Campinas · São Paulo</p><a href="#/transparencia">Transparência ${arrow}</a><a href="#/contato">Contato ${arrow}</a></div></div><div class="footer-bottom"><span>EU ME IMPORTO</span><span>Prévia visual · Assinatura e imagem provisórias</span><a href="/">Ver site original ${arrow}</a></div></footer>`;
}

function contactView() {
  const query = (location.hash.split('?')[1] || '');
  const subject = new URLSearchParams(query).get('assunto') || '';
  const context = participation.paths.find(p => p.path === subject);
  return `<section class="contact section"><div><a class="quiet-link" href="#/">Voltar ao início ${arrow}</a><h1>Uma conversa.<br><em>Novas possibilidades.</em></h1><p>${context ? context.introduction : 'Aproxime-se da EU ME IMPORTO.'}</p>${contact.channels.map(c => `<a class="channel" href="${c.href}">${c.text}</a>`).join('')}${subject==='centro-dia'?'<p>Centro Dia: projeto futuro, sem inscrições ou previsão de abertura.</p>':''}${['clube','doacao'].includes(subject)?'<p>Valores e canal de recebimento a definir. Nenhuma cobrança nesta prévia.</p>':''}</div><form><h2>${context?.title || 'Fale com a gente'}</h2><p class="form-notice">Demonstração: sem envio ou armazenamento. Use dados fictícios.</p><label>Nome<input name="nome" required maxlength="120" autocomplete="off"></label><label>E-mail<input name="email" type="email" required maxlength="120" autocomplete="off"></label><label>Assunto<select name="assunto" required><option value="">Selecione</option>${contactSubjects.map(s=>`<option value="${s.value}"${s.value===subject?' selected':''}>${s.label}</option>`).join('')}</select></label><label>Mensagem<textarea name="mensagem" rows="3" required maxlength="1500"></textarea></label><button class="button" type="submit">Concluir demonstração ${arrow}</button><p role="status"></p></form></section>`;
}

function switcher() {
  return `<aside class="prototype-switcher" aria-label="Comparar versões"><button data-cycle="-1" aria-label="Versão anterior">${arrow}</button><div><small>PROTÓTIPO ${variant} / 3</small><strong aria-live="polite">${names[variant]}</strong></div><button data-cycle="1" aria-label="Próxima versão">${arrow}</button><div class="variant-tabs">${Object.keys(names).map(v=>`<button data-variant="${v}" aria-label="Ver versão ${v}" aria-pressed="${v===variant}">${v}</button>`).join('')}</div></aside>`;
}

function render() {
  const isContact = location.hash.startsWith('#/contato');
  document.documentElement.dataset.variant = variant;
  document.title = `${names[variant]} — EU ME IMPORTO`;
  document.body.innerHTML = header() + `<main id="conteudo" tabindex="-1">${isContact ? contactView() : ({ A:heroA, B:heroB, C:heroC }[variant])() + about() + projects() + participate() + transparency()}</main>` + footer() + switcher() + '<dialog class="video-dialog"><form method="dialog"><button class="dialog-close" aria-label="Fechar">Fechar</button></form><span class="play">'+play+'</span><h2>Histórias que merecem ser vistas.</h2><p>Este espaço receberá um vídeo da EU ME IMPORTO.</p><small>Vídeo ainda não disponível.</small></dialog>';
  document.querySelector('.menu-toggle').addEventListener('click', e => {
    const btn=e.currentTarget, open=btn.getAttribute('aria-expanded')!=='true';
    btn.setAttribute('aria-expanded',String(open)); document.querySelector('#navigation').classList.toggle('open',open);
  });
  document.querySelectorAll('[data-cycle]').forEach(b=>b.addEventListener('click',()=>cycle(Number(b.dataset.cycle))));
  document.querySelectorAll('button[data-variant]').forEach(b=>b.addEventListener('click',()=>setVariant(b.dataset.variant)));
  document.querySelectorAll('[data-video]').forEach(b=>b.addEventListener('click',()=>document.querySelector('dialog').showModal()));
  document.querySelector('.contact form')?.addEventListener('submit', e=>{e.preventDefault(); e.currentTarget.querySelector('[role=status]').textContent='Demonstração concluída. Nenhum dado foi enviado.';});
  lastContact=isContact;
}

function setVariant(next) {
  variant=next; const url=new URL(location); url.searchParams.set('variant',next); history.replaceState(null,'',url);
  render(); scrollTo({top:0,behavior:'instant'});
  console.info('PROTOTYPE', {variant, direction:names[variant], route:location.hash || '#/', persistence:false});
}
function cycle(delta) { const keys=Object.keys(names); setVariant(keys[(keys.indexOf(variant)+delta+3)%3]); }
function navigate() {
  const isContact=location.hash.startsWith('#/contato');
  if(isContact || lastContact) {render(); scrollTo({top:0,behavior:'instant'});}
  document.querySelector('#navigation').classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
  const id=location.hash.slice(2).split('?')[0];
  const target=id ? document.getElementById(id==='projetos/centro-dia'?'centro-dia':id) : document.querySelector('main');
  if(target) {target.scrollIntoView({behavior:'instant'}); target.setAttribute('tabindex','-1'); target.focus({preventScroll:true});}
}
document.addEventListener('keydown', e=>{
  if(e.key==='Escape') {document.querySelector('#navigation').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');}
  if(e.target.closest('input,textarea,select,[contenteditable]') || document.querySelector('dialog[open]')) return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft') {e.preventDefault();cycle(e.key==='ArrowRight'?1:-1);}
});
window.addEventListener('hashchange',navigate);
window.addEventListener('popstate',()=>{variant=new URLSearchParams(location.search).get('variant')||'A';if(!names[variant]) variant='A';render();navigate();});
render(); if(location.hash && location.hash!=='#/') navigate();
