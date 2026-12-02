const pageTitles = {
  1: 'Capa', 2: 'Índice — parte 1', 3: 'Índice — parte 2', 4: 'Apresentação',
  5: 'Transferência CotasNet → SIGEPA', 6: 'Confirmar transferência para o SIGEPA',
  7: 'Devolução SIGEPA → CotasNet', 8: 'Devolução de anos anteriores',
  9: 'Crédito no Gabinete Digital', 10: 'Escolher a transação', 11: 'Transferir pelo Gabinete Digital',
  12: 'Devolver pelo Gabinete Digital', 13: 'Credenciamento de parlamentares',
  14: 'Credenciamento de assessores', 15: 'Credenciar passageiros — acesso',
  16: 'Credenciar passageiros — lista', 17: 'Credenciar passageiros — dados',
  18: 'Descredenciar passageiros', 19: 'Acesso ao SIGEPA', 20: 'Login de assessores',
  21: 'Visão geral da interface', 22: 'Barra de ferramentas', 23: 'Abas', 24: 'Tela inicial',
  25: 'Gadgets', 26: 'Tipos de gadget', 27: 'Configurar a tela inicial',
  28: 'Reservar — iniciar busca', 29: 'Busca por preço + horário', 30: 'Selecionar voo',
  31: 'Escolher trechos e tarifas', 32: 'Busca por preço', 33: 'Resumo da reserva',
  34: 'Informar o viajante', 35: 'Informações de contato', 36: 'Finalizar a reserva',
  37: 'Número da Ordem de Serviço', 38: 'Botões da OS', 39: 'Informações da reserva',
  40: 'Botões da OS — parte 1', 41: 'Botões da OS — parte 2', 42: 'RA no modo off-line',
  43: 'Valores no modo off-line', 44: 'Ativar o modo on-line', 45: 'RA no modo on-line — parte 1',
  46: 'RA no modo on-line — parte 2', 47: 'Programa de milhagem', 48: 'Marcar assento — iniciar',
  49: 'Marcar assento — escolher', 50: 'Localizar a reserva', 51: 'Emissão automática — enviar',
  52: 'Emissão automática — acompanhar', 53: 'Confirmar a emissão', 54: 'Erro com BA emitido',
  55: 'Erro sem BA emitido', 56: 'Emissão manual — alterar status', 57: 'Emitir Reserva',
  58: 'Confirmação e pagamento', 59: 'Forma de pagamento', 60: 'Atenção à opção Substituição',
  61: 'Concluir emissão manual', 62: 'Confirmar emissão manual', 63: 'Gadgets importantes',
  64: 'Reenviar e-mail', 65: 'Remarcação — selecionar trechos', 66: 'Pesquisar alteração',
  67: 'Selecionar novo voo', 68: 'Simular e confirmar', 69: 'Acompanhar reemissão',
  70: 'Confirmar remarcação automática', 71: 'Remarcação manual — iniciar',
  72: 'Remarcação manual — pagamento', 73: 'Substituição LATAM/GOL',
  74: 'Bilhete original e saldo', 75: 'Remarcação manual AZUL', 76: 'Dados remarcados',
  77: 'Concluir remarcação manual', 78: 'Confirmar remarcação manual',
  79: 'Cancelar reserva sem emissão', 80: 'Cancelar bilhete — iniciar', 81: 'Confirmar cancelamento',
  82: 'Estorno no mesmo dia', 83: 'Cancelar assento pago', 84: 'Cancelar antes do no-show',
  85: 'Reembolso LATAM', 86: 'Reembolso AZUL', 87: 'Reembolso GOL',
  88: 'Crédito no fornecedor', 89: 'O que é no-show', 90: 'No-show LATAM/GOL',
  91: 'No-show AZUL', 92: 'Contato'
};

const screenPath = filename => `assets/screens/${filename}`;
const diagramPath = slug => `assets/diagrams/${slug}.svg`;
let screenManifest = {};

const diagramManifest = [
  ['acesso', 'Guia visual de acesso e perfis'],
  ['creditos', 'Guia visual de movimentação de créditos'],
  ['passageiros', 'Guia visual de gestão de passageiros'],
  ['interface', 'Guia visual da interface'],
  ['reservar', 'Guia visual para criar uma reserva'],
  ['emitir', 'Guia visual para emitir o bilhete'],
  ['remarcar', 'Guia visual para remarcar um voo'],
  ['cancelar', 'Guia visual para cancelar com segurança'],
  ['reembolso', 'Guia visual de reembolso e no-show']
];

function openImage(filename, title, detail = '') {
  const dialog = document.querySelector('#image-dialog');
  const image = dialog.querySelector('img');
  image.classList.remove('zoomed');
  image.src = filename.endsWith('.svg') ? `assets/${filename}` : screenPath(filename);
  image.alt = `Tela do SIGEPA: ${title}`;
  dialog.querySelector('.image-caption').textContent = `${title}${detail ? ` · ${detail}` : ''}`;
  dialog.showModal();
}

function makeDiagramCard(slug, title) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'visual-card diagram-card';
  const filename = `diagrams/${slug}.svg`;
  button.innerHTML = `<img src="${diagramPath(slug)}" alt="" loading="lazy" decoding="async"><span>${title}</span>`;
  button.addEventListener('click', () => openImage(filename, title, 'Ilustração vetorial nítida'));
  return button;
}

function makeVisualCard(page, filename, index, total) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'visual-card';
  const title = pageTitles[page] || 'Tela do sistema';
  const detail = total > 1 ? `Detalhe ${index + 1}` : '';
  button.innerHTML = `<div class="screen-canvas"><img src="${screenPath(filename)}" alt="" loading="lazy" decoding="async"></div><span class="visual-caption"><strong>${title}${detail ? ` · ${detail}` : ''}</strong></span><small class="visual-meta">Tela ${page}</small>`;
  button.addEventListener('click', () => openImage(filename, title, detail));
  return button;
}

const gallery = document.querySelector('#page-gallery');
const pageFilter = document.querySelector('#page-filter');
const pageCount = document.querySelector('#page-count');

function renderGallery(query = '') {
  const normalized = query.toLocaleLowerCase('pt-BR').trim();
  const diagrams = diagramManifest.filter(([, title]) => title.toLocaleLowerCase('pt-BR').includes(normalized));
  const diagramGallery = document.querySelector('#diagram-gallery');
  diagramGallery.replaceChildren(...diagrams.map(([slug, title]) => makeDiagramCard(slug, title)));
  const screens = Object.entries(screenManifest)
    .filter(([page]) => Number(page) >= 5)
    .flatMap(([page, files]) => files.map((filename, index) => ({ page: Number(page), filename, index, total: files.length })))
    .filter(({ page }) => (pageTitles[page] || 'Tela do sistema').toLocaleLowerCase('pt-BR').includes(normalized));
  gallery.replaceChildren(...screens.map(({ page, filename, index, total }) => {
    const title = pageTitles[page] || 'Tela do sistema';
    const detail = total > 1 ? `Detalhe ${index + 1}` : 'Tela do sistema';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'page-card';
    button.innerHTML = `<div class="screen-canvas"><img src="${screenPath(filename)}" alt="" loading="lazy" decoding="async"></div><div class="page-card-caption"><strong>${title}</strong><small>${detail}</small></div>`;
    button.addEventListener('click', () => openImage(filename, title, detail));
    return button;
  }));
  pageCount.textContent = `${screens.length} ${screens.length === 1 ? 'tela' : 'telas'}`;
}

async function initializeVisuals() {
  try {
    const manifestResponse = await fetch('assets/screens/manifest.json');
    if (!manifestResponse.ok) throw new Error('Não foi possível carregar as imagens.');
    screenManifest = await manifestResponse.json();
    document.querySelectorAll('.visual-strip').forEach(strip => {
      strip.setAttribute('aria-label', 'Telas do sistema');
      const diagram = strip.dataset.diagram;
      const diagramTitle = strip.dataset.diagramTitle;
      const feature = diagram ? document.createElement('div') : null;
      if (feature) {
        feature.className = 'diagram-feature';
        feature.innerHTML = '<p class="visual-kicker">Resumo visual redesenhado</p>';
        feature.appendChild(makeDiagramCard(diagram, diagramTitle));
      }
      strip.dataset.pages.split(',').map(Number).forEach(page => {
        const files = screenManifest[String(page)] || [];
        files.forEach((filename, index) => strip.appendChild(makeVisualCard(page, filename, index, files.length)));
      });
      if (strip.childElementCount) {
        const visualCount = strip.childElementCount;
        const details = document.createElement('details');
        details.className = 'visual-details';
        details.open = true;
        const summary = document.createElement('summary');
        summary.innerHTML = `<span>Telas do procedimento</span><small>${visualCount} ${visualCount === 1 ? 'tela disponível' : 'telas disponíveis'}</small>`;
        strip.replaceWith(...(feature ? [details, feature] : [details]));
        details.append(summary);
        if (visualCount > 1) {
          const controls = document.createElement('div');
          controls.className = 'visual-carousel-controls';
          controls.innerHTML = `<span>Use os botões ou deslize para comparar as telas.</span><div><button type="button" class="visual-previous" aria-label="Ver tela anterior">Anterior</button><button type="button" class="visual-next" aria-label="Ver próxima tela">Próxima</button></div>`;
          controls.querySelector('.visual-previous').addEventListener('click', () => strip.scrollBy({ left: -strip.clientWidth * .88, behavior: 'smooth' }));
          controls.querySelector('.visual-next').addEventListener('click', () => strip.scrollBy({ left: strip.clientWidth * .88, behavior: 'smooth' }));
          details.append(controls);
        }
        details.append(strip);
      } else if (feature) {
        strip.replaceWith(feature);
      }
    });
    renderGallery();
  } catch {
    gallery.innerHTML = '<p class="gallery-error">As telas não puderam ser carregadas agora.</p>';
    pageCount.textContent = '';
  }
}

initializeVisuals();
pageFilter.addEventListener('input', event => renderGallery(event.target.value));

const sidebar = document.querySelector('.sidebar');
const menuButton = document.querySelector('.menu-button');
const menuScrim = document.querySelector('[data-menu-scrim]');
const setMenuOpen = open => {
  const mobile = window.matchMedia('(max-width: 1024px)').matches;
  const nextOpen = mobile && open;
  sidebar.classList.toggle('open', nextOpen);
  sidebar.inert = mobile && !nextOpen;
  document.body.classList.toggle('menu-open', nextOpen);
  menuButton.setAttribute('aria-expanded', String(nextOpen));
  menuButton.setAttribute('aria-label', nextOpen ? 'Fechar menu' : 'Abrir menu');
  menuButton.textContent = nextOpen ? 'Fechar' : 'Menu';
};
setMenuOpen(false);
menuButton.addEventListener('click', () => setMenuOpen(!sidebar.classList.contains('open')));
menuScrim.addEventListener('click', () => setMenuOpen(false));
window.addEventListener('resize', () => setMenuOpen(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sidebar.classList.contains('open')) setMenuOpen(false);
});

const navLinks = [...sidebar.querySelectorAll('nav a')];
const observed = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const setActiveNav = sectionId => {
  navLinks.forEach(link => {
    const active = link.getAttribute('href') === `#${sectionId}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};

const updateActiveNav = () => {
  const marker = Math.min(220, window.innerHeight * .28);
  const current = observed.reduce((selected, section) => section.getBoundingClientRect().top <= marker ? section : selected, observed[0]);
  if (current) setActiveNav(current.id);
};

const navigateToHash = (hash, updateHistory = true, immediate = false) => {
  if (!hash || hash === '#') return;
  const target = document.querySelector(hash);
  if (!target) return;
  setMenuOpen(false);
  const search = document.querySelector('#search-dialog');
  if (search?.open) search.close();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  requestAnimationFrame(() => {
    if (immediate) {
      const previousScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
    setActiveNav(target.id);
    if (updateHistory && window.location.hash !== hash) history.pushState(null, '', hash);
  });
};

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const hash = link.getAttribute('href');
  if (!hash || hash === '#') return;
  if (!document.querySelector(hash)) return;
  event.preventDefault();
  navigateToHash(hash, true, Boolean(link.closest('.sidebar')));
});

let navUpdateQueued = false;
window.addEventListener('scroll', () => {
  if (navUpdateQueued) return;
  navUpdateQueued = true;
  requestAnimationFrame(() => {
    updateActiveNav();
    navUpdateQueued = false;
  });
}, { passive: true });
window.addEventListener('popstate', () => navigateToHash(window.location.hash, false));
updateActiveNav();

const searchDialog = document.querySelector('#search-dialog');
const searchInput = document.querySelector('#site-search');
const searchResults = document.querySelector('#search-results');
const searchable = [...document.querySelectorAll('.searchable')];

function openSearch() {
  searchDialog.showModal();
  setTimeout(() => searchInput.focus(), 20);
}

document.querySelector('[data-open-search]').addEventListener('click', openSearch);
document.addEventListener('keydown', event => {
  if (event.key === '/' && document.activeElement.tagName !== 'INPUT') {
    event.preventDefault();
    openSearch();
  }
  if (event.key === 'Escape' && sidebar.classList.contains('open')) {
    sidebar.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

searchInput.addEventListener('input', event => {
  const query = event.target.value.toLocaleLowerCase('pt-BR').trim();
  if (!query) {
    searchResults.innerHTML = '<p>Digite para pesquisar neste guia.</p>';
    return;
  }
  const matches = searchable.filter(section => `${section.dataset.title || ''} ${section.textContent}`.toLocaleLowerCase('pt-BR').includes(query)).slice(0, 10);
  searchResults.innerHTML = matches.length ? matches.map(section => {
    const title = section.querySelector('h1, h2')?.textContent.trim() || 'Resultado';
    const description = section.querySelector('.section-heading p:last-child, .lede')?.textContent.trim() || '';
    return `<a class="search-result" href="#${section.id}"><strong>${title}</strong><small>${description}</small></a>`;
  }).join('') : '<p>Nenhum resultado. Tente outro termo ou o nome de uma companhia.</p>';
  searchResults.querySelectorAll('a').forEach(link => link.addEventListener('click', () => searchDialog.close()));
});

document.querySelector('#image-dialog form').addEventListener('submit', () => {
  const image = document.querySelector('#image-dialog img');
  image.src = '';
  image.classList.remove('zoomed');
});

document.querySelector('#image-dialog img').addEventListener('click', event => {
  event.currentTarget.classList.toggle('zoomed');
});

const chapterIds = ['acesso', 'creditos', 'passageiros', 'interface', 'reservar', 'emitir', 'remarcar', 'cancelar', 'reembolso', 'referencia', 'contato'];

chapterIds.forEach((chapterId, index) => {
  const section = document.querySelector(`#${chapterId}`);
  if (!section) return;
  const nav = document.createElement('nav');
  nav.className = 'chapter-nav';
  nav.setAttribute('aria-label', 'Navegação entre seções');
  const previous = chapterIds[index - 1];
  const next = chapterIds[index + 1];
  nav.innerHTML = `${previous ? `<a href="#${previous}"><small>Seção anterior</small><strong>${document.querySelector(`#${previous} h2`)?.textContent || previous}</strong></a>` : '<span></span>'}${next ? `<a href="#${next}"><small>Próxima seção</small><strong>${document.querySelector(`#${next} h2`)?.textContent || next}</strong></a>` : '<span></span>'}`;
  section.appendChild(nav);
});

const backToTop = document.querySelector('[data-back-to-top]');
const updateBackToTop = () => backToTop.classList.toggle('visible', window.scrollY > 900);
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
backToTop.addEventListener('click', () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
});

let textScale = Number(localStorage.getItem('sigepa-text-scale') || 1);
const applyTextScale = () => document.documentElement.style.setProperty('--manual-scale', String(textScale));
applyTextScale();
document.querySelector('[data-text-smaller]').addEventListener('click', () => {
  textScale = Math.max(.9, Math.round((textScale - .05) * 100) / 100);
  localStorage.setItem('sigepa-text-scale', String(textScale));
  applyTextScale();
});
document.querySelector('[data-text-larger]').addEventListener('click', () => {
  textScale = Math.min(1.2, Math.round((textScale + .05) * 100) / 100);
  localStorage.setItem('sigepa-text-scale', String(textScale));
  applyTextScale();
});

const readingModeButton = document.querySelector('[data-reading-mode]');
const setReadingMode = enabled => {
  document.body.classList.toggle('reading-mode', enabled);
  readingModeButton.setAttribute('aria-pressed', String(enabled));
  readingModeButton.textContent = enabled ? 'Sair do modo leitura' : 'Modo leitura';
  localStorage.setItem('sigepa-reading-mode', String(enabled));
};
setReadingMode(localStorage.getItem('sigepa-reading-mode') === 'true');
readingModeButton.addEventListener('click', () => setReadingMode(!document.body.classList.contains('reading-mode')));
document.querySelector('[data-print]').addEventListener('click', () => window.print());
