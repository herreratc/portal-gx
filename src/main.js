import './styles.css';

const STORAGE_KEY = 'portal_gx_vite_data_v1';
const ADMIN_SESSION_KEY = 'portal_gx_admin_session_v1';
const ADMIN_PASSWORD = '140778';

const initialData = {
  home: {
    title: 'Portal GX',
    subtitle: 'Central interna para organizar manuais, treinamentos e vídeos operacionais em um único ambiente.',
    welcome: 'Bem-vindo ao Portal GX',
    highlight: 'Acesse os manuais por categoria e mantenha o time alinhado com processos padronizados.'
  },
  categories: [
    { id: cryptoId(), name: 'Cadastro', description: 'Manuais de cadastros, clientes, fornecedores, usuários e configurações iniciais.', visible: true, createdAt: new Date().toISOString() },
    { id: cryptoId(), name: 'Financeiro', description: 'Rotinas financeiras, contas a pagar, contas a receber, conciliação e relatórios.', visible: true, createdAt: new Date().toISOString() },
    { id: cryptoId(), name: 'Caixa', description: 'Abertura, fechamento, conferência e lançamentos de caixa.', visible: true, createdAt: new Date().toISOString() },
    { id: cryptoId(), name: 'NFE Entrada', description: 'Entrada de notas, validações, importação XML e conferência fiscal.', visible: true, createdAt: new Date().toISOString() },
    { id: cryptoId(), name: 'NFE Saída', description: 'Emissão, cancelamento, inutilização e conferência de notas de saída.', visible: true, createdAt: new Date().toISOString() }
  ],
  videos: []
};

const icons = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4V8z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h4l2 2h7A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9z"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 10l5-3v10l-5-3v-4z"/><rect x="3" y="6" width="12" height="12" rx="2"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16v-5"/><path d="M12 16V8"/><path d="M16 16v-3"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 3 18 18"/><path d="M10.6 10.6A3 3 0 0 0 13.4 13.4"/><path d="M9.9 5.2A10.5 10.5 0 0 1 12 5c6.5 0 10 7 10 7a17.7 17.7 0 0 1-2.6 3.7"/><path d="M6.1 6.1C3.4 8 2 12 2 12s3.5 7 10 7c1.5 0 2.8-.4 4-.9"/></svg>',
  export: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  import: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M5 3h14"/></svg>',
  reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v6h6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L4.2 7a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 1 1 19.8 7l-.1.1A1.7 1.7 0 0 0 19.4 9c.2.6.8 1 1.5 1h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>'
};

const state = {
  data: loadData(),
  page: getCurrentPage(),
  adminTab: getCurrentPage() === 'admin' ? 'videos' : 'dashboard',
  selectedCategory: 'all',
  search: '',
  editingCategoryId: null,
  editingVideoId: null,
  toastTimer: null,
  modalVideoId: null
};

const app = document.querySelector('#app');
window.addEventListener('popstate', () => {
  state.page = getCurrentPage();
  render();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.modalVideoId) {
    closeVideoModal();
  }
});

render();

function cryptoId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(initialData);
    const parsed = JSON.parse(saved);
    return normalizeData(parsed);
  } catch {
    return structuredClone(initialData);
  }
}

function normalizeData(data) {
  const fallback = structuredClone(initialData);
  return {
    home: { ...fallback.home, ...(data.home || {}) },
    categories: Array.isArray(data.categories) ? data.categories.map((category) => ({
      id: category.id || cryptoId(),
      name: category.name || 'Categoria sem nome',
      description: category.description || '',
      visible: category.visible !== false,
      createdAt: category.createdAt || new Date().toISOString()
    })) : fallback.categories,
    videos: Array.isArray(data.videos) ? data.videos.map((video) => ({
      id: video.id || cryptoId(),
      categoryId: video.categoryId || '',
      title: video.title || 'Vídeo sem título',
      description: video.description || '',
      url: video.url || '',
      duration: video.duration || '',
      visible: video.visible !== false,
      createdAt: video.createdAt || new Date().toISOString(),
      updatedAt: video.updatedAt || new Date().toISOString()
    })) : fallback.videos
  };
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
}

function isAdminAuthenticated() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

function getCurrentPage() {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path.endsWith('/admin')) return 'admin';
  if (path.endsWith('/manuais')) return 'manuals';
  return 'home';
}

function navigate(page) {
  const path = page === 'home' ? '/' : `/${page === 'manuals' ? 'manuais' : 'admin'}`;
  window.history.pushState({}, '', path);
  state.page = getCurrentPage();
  render();
}

function render() {
  removeVideoModalElement();

  if (state.page === 'admin') {
    if (!isAdminAuthenticated()) {
      app.innerHTML = renderLogin();
      bindLogin();
      return;
    }
    app.innerHTML = renderShell(renderAdmin(), true);
    bindShell();
    bindAdmin();
    renderModalIfNeeded();
    return;
  }

  const content = state.page === 'manuals' ? renderManuals() : renderHome();
  app.innerHTML = renderShell(content, false);
  bindShell();
  if (state.page === 'manuals') bindManuals();
  if (state.page === 'home') bindHome();
  renderModalIfNeeded();
}

function renderShell(content, isAdmin) {
  const active = isAdmin ? 'admin' : state.page;
  return `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand-card">
          <img src="/brand/gx-logo-full.svg" alt="Portal GX" />
        </div>
        <div class="nav-label">Menu</div>
        <nav class="side-nav" aria-label="Navegação principal">
          <button class="nav-item ${active === 'home' ? 'active' : ''}" data-nav="home">${icons.home}<span>Home</span></button>
          <button class="nav-item ${active === 'manuals' ? 'active' : ''}" data-nav="manuals">${icons.book}<span>Manuais</span></button>
          ${isAdmin ? `<button class="nav-item active" data-nav="admin">${icons.settings}<span>Admin</span></button>` : ''}
        </nav>
        <div class="sidebar-footer">
          <strong>Portal GX</strong>
          <span>Central de manuais com categorias editáveis e vídeos incorporados no próprio site.</span>
        </div>
      </aside>
      <main class="main fade-in">${content}</main>
    </div>
  `;
}

function renderTopbar(kicker, title, subtitle, actions = '') {
  return `
    <header class="topbar">
      <div>
        <div class="page-kicker">${escapeHtml(kicker)}</div>
        <h1 class="page-title">${escapeHtml(title)}</h1>
        ${subtitle ? `<p class="page-subtitle">${escapeHtml(subtitle)}</p>` : ''}
      </div>
      ${actions ? `<div class="top-actions">${actions}</div>` : ''}
    </header>
  `;
}

function renderHome() {
  const visibleCategories = getVisibleCategories();
  const visibleVideos = getVisibleVideos();
  const lastVideo = visibleVideos[0];
  return `
    ${renderTopbar('Home', greeting(), 'Acesse rapidamente os manuais internos e mantenha os processos organizados por categoria.', `
      <span class="status-pill"><span class="status-dot"></span>Portal ativo</span>
    `)}

    <section class="panel hero-panel">
      <div class="hero-grid">
        <div class="hero-copy">
          <h2>${escapeHtml(state.data.home.welcome)}</h2>
          <p>${escapeHtml(state.data.home.highlight)}</p>
          <div class="hero-actions">
            <button class="btn btn-primary" data-action="go-manuals">${icons.book}Abrir manuais</button>
            ${lastVideo ? `<button class="btn btn-secondary" data-open-video="${lastVideo.id}">${icons.play}Continuar último manual</button>` : ''}
          </div>
        </div>
        <aside class="hero-summary">
          <div class="summary-logo">
            <img src="/brand/gx-logo-mark.svg" alt="GX" />
            <span class="small-pill">Central interna</span>
          </div>
          <div class="summary-list">
            <div class="summary-row"><span>Categorias ativas</span><span>${visibleCategories.length}</span></div>
            <div class="summary-row"><span>Vídeos publicados</span><span>${visibleVideos.length}</span></div>
            <div class="summary-row"><span>Modo de acesso</span><span>Interno</span></div>
          </div>
        </aside>
      </div>
    </section>

    <section class="metric-grid">
      ${metricCard('Categorias', visibleCategories.length, 'Áreas de treinamento', icons.folder)}
      ${metricCard('Manuais', visibleVideos.length, 'Vídeos disponíveis', icons.video)}
      ${metricCard('Ocultos', state.data.videos.filter(v => v.visible === false).length, 'Itens em revisão', icons.eyeOff)}
      ${metricCard('Admin', 'Privado', 'Acesso somente por /admin', icons.lock)}
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2 class="section-title">Categorias principais</h2>
          <p class="section-text">Organização inicial do portal por áreas operacionais.</p>
        </div>
        <button class="btn btn-ghost btn-small" data-action="go-manuals">Ver biblioteca</button>
      </div>
      <div class="manual-grid">
        ${visibleCategories.map(category => `
          <article class="manual-card">
            <div class="manual-meta">
              <span class="manual-category">${icons.folder}${escapeHtml(category.name)}</span>
              <span class="manual-duration">${countVideos(category.id)} vídeos</span>
            </div>
            <h3 class="manual-title">${escapeHtml(category.name)}</h3>
            <p class="manual-desc">${escapeHtml(category.description || 'Categoria disponível para cadastro de vídeos e manuais.')}</p>
            <div class="manual-card-footer">
              <span class="small-pill">Biblioteca GX</span>
              <button class="btn btn-secondary btn-small" data-category-shortcut="${category.id}">Abrir</button>
            </div>
          </article>
        `).join('') || renderEmpty('Nenhuma categoria pública', 'Acesse /admin para publicar categorias e manuais.', icons.folder)}
      </div>
    </section>
  `;
}

function renderManuals() {
  const filteredVideos = getFilteredVideos();
  const categories = getVisibleCategories();
  const actions = `
    <span class="status-pill"><span class="status-dot"></span>${filteredVideos.length} encontrados</span>
  `;

  return `
    ${renderTopbar('Manuais', 'Biblioteca de vídeos', 'Filtre por categoria, pesquise pelo nome do processo e assista sem sair do Portal GX.', actions)}
    <section class="manual-layout">
      <aside class="panel filter-panel">
        <div class="search-box">
          ${icons.search}
          <input class="input search-input" id="manualSearch" type="search" placeholder="Buscar manual" value="${escapeAttr(state.search)}" />
        </div>
        <div class="category-list">
          <button class="category-filter ${state.selectedCategory === 'all' ? 'active' : ''}" data-filter="all"><span>Todos os manuais</span><span class="count-badge">${getVisibleVideos().length}</span></button>
          ${categories.map(category => `
            <button class="category-filter ${state.selectedCategory === category.id ? 'active' : ''}" data-filter="${category.id}">
              <span>${escapeHtml(category.name)}</span>
              <span class="count-badge">${countVideos(category.id)}</span>
            </button>
          `).join('')}
        </div>
      </aside>
      <div>
        ${filteredVideos.length ? `<div class="manual-grid">${filteredVideos.map(renderVideoCard).join('')}</div>` : renderEmpty('Nenhum manual encontrado', 'Cadastre vídeos no admin ou ajuste os filtros da biblioteca.', icons.search)}
      </div>
    </section>
  `;
}

function renderVideoCard(video) {
  const category = state.data.categories.find(item => item.id === video.categoryId);
  return `
    <article class="manual-card">
      <div class="manual-meta">
        <span class="manual-category">${icons.video}${escapeHtml(category?.name || 'Sem categoria')}</span>
        <span class="manual-duration">${escapeHtml(video.duration || 'Vídeo')}</span>
      </div>
      <h3 class="manual-title">${escapeHtml(video.title)}</h3>
      <p class="manual-desc">${escapeHtml(video.description || 'Manual em vídeo disponível para reprodução dentro do Portal GX.')}</p>
      <div class="manual-card-footer">
        <span class="small-pill">Player interno</span>
        <button class="btn btn-primary btn-small" data-open-video="${video.id}">${icons.play}Assistir</button>
      </div>
    </article>
  `;
}

function renderAdmin() {
  const content = {
    dashboard: renderAdminDashboard,
    categories: renderCategoryAdmin,
    videos: renderVideoAdmin,
    home: renderHomeAdmin,
    backup: renderBackupAdmin
  }[state.adminTab]?.() || renderAdminDashboard();

  return `
    ${renderTopbar('Admin', 'Gerenciamento do Portal GX', 'Área restrita para cadastrar links de vídeos, organizar categorias e manter o conteúdo do portal.', `
      <button class="btn btn-primary btn-small" data-action="new-video-link">${icons.plus}Cadastrar link</button>
      <button class="btn btn-ghost btn-small" data-action="view-public">${icons.home}Ver portal</button>
      <button class="btn btn-danger btn-small" data-action="logout">${icons.logout}Sair</button>
    `)}
    <nav class="admin-tabs" aria-label="Abas administrativas">
      ${adminTabButton('dashboard', 'Dashboard', icons.chart)}
      ${adminTabButton('categories', 'Categorias', icons.folder)}
      ${adminTabButton('videos', 'Links de vídeos', icons.video)}
      ${adminTabButton('home', 'Home', icons.home)}
      ${adminTabButton('backup', 'Backup', icons.export)}
    </nav>
    <section>${content}</section>
  `;
}

function adminTabButton(tab, label, icon) {
  return `<button class="admin-tab ${state.adminTab === tab ? 'active' : ''}" data-admin-tab="${tab}">${icon}${label}</button>`;
}

function renderAdminDashboard() {
  const totalCategories = state.data.categories.length;
  const visibleCategories = state.data.categories.filter(item => item.visible).length;
  const totalVideos = state.data.videos.length;
  const visibleVideos = state.data.videos.filter(item => item.visible).length;
  return `
    <div class="metric-grid">
      ${metricCard('Categorias', totalCategories, `${visibleCategories} públicas`, icons.folder)}
      ${metricCard('Links de vídeos', totalVideos, `${visibleVideos} publicados`, icons.video)}
      ${metricCard('Ocultos', totalVideos - visibleVideos, 'Em revisão', icons.eyeOff)}
      ${metricCard('Senha', 'Ativa', 'Acesso em /admin', icons.lock)}
    </div>

    <section class="section">
      <div class="admin-shortcuts">
        <button class="shortcut-card" data-action="new-video-link">
          <span class="shortcut-icon">${icons.video}</span>
          <span>
            <strong>Cadastrar link de vídeo</strong>
            <small>Cole o link do YouTube, Shorts, Vimeo ou MP4 e publique em uma categoria.</small>
          </span>
        </button>
        <button class="shortcut-card" data-action="new-category">
          <span class="shortcut-icon">${icons.folder}</span>
          <span>
            <strong>Criar categoria</strong>
            <small>Organize os manuais por área, processo ou módulo.</small>
          </span>
        </button>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2 class="section-title">Visão geral</h2>
          <p class="section-text">Acompanhe a organização das categorias e a quantidade de manuais cadastrados.</p>
        </div>
      </div>
      <div class="panel list-panel">
        <div class="admin-list">
          ${state.data.categories.map(category => `
            <div class="list-item">
              <div class="list-main">
                <strong>${escapeHtml(category.name)}</strong>
                <span>${escapeHtml(category.description || 'Sem descrição.')} · ${countVideos(category.id, false)} vídeos cadastrados</span>
              </div>
              <span class="status-tag ${category.visible ? '' : 'off'}">${category.visible ? 'Pública' : 'Oculta'}</span>
            </div>
          `).join('') || renderEmpty('Sem categorias', 'Crie a primeira categoria do Portal GX.', icons.folder)}
        </div>
      </div>
    </section>
  `;
}

function renderCategoryAdmin() {
  const editing = state.data.categories.find(item => item.id === state.editingCategoryId);
  return `
    <div class="admin-grid">
      <form class="panel form-panel form-grid" id="categoryForm">
        <div class="panel-title-row">
          <h3>${editing ? 'Editar categoria' : 'Nova categoria'}</h3>
          ${editing ? '<button type="button" class="btn btn-ghost btn-small" data-action="cancel-category-edit">Cancelar</button>' : ''}
        </div>
        <input type="hidden" name="id" value="${escapeAttr(editing?.id || '')}" />
        <div class="form-row">
          <label for="categoryName">Nome da categoria</label>
          <input class="input" id="categoryName" name="name" required maxlength="50" placeholder="Ex.: Cadastro" value="${escapeAttr(editing?.name || '')}" />
        </div>
        <div class="form-row">
          <label for="categoryDescription">Descrição</label>
          <textarea class="textarea" id="categoryDescription" name="description" maxlength="180" placeholder="Explique o tipo de manual desta categoria">${escapeHtml(editing?.description || '')}</textarea>
        </div>
        <div class="form-row">
          <label for="categoryVisible">Exibição</label>
          <select class="select" id="categoryVisible" name="visible">
            <option value="true" ${editing?.visible !== false ? 'selected' : ''}>Pública</option>
            <option value="false" ${editing?.visible === false ? 'selected' : ''}>Oculta</option>
          </select>
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" type="submit">${icons.plus}${editing ? 'Salvar alterações' : 'Criar categoria'}</button>
        </div>
      </form>
      <div class="panel list-panel">
        <div class="panel-title-row">
          <h3>Categorias cadastradas</h3>
          <span class="small-pill">${state.data.categories.length} registros</span>
        </div>
        <div class="admin-list">
          ${state.data.categories.map(category => `
            <div class="list-item">
              <div class="list-main">
                <strong>${escapeHtml(category.name)}</strong>
                <span>${escapeHtml(category.description || 'Sem descrição.')} · ${countVideos(category.id, false)} vídeos</span>
              </div>
              <div class="list-actions">
                <span class="status-tag ${category.visible ? '' : 'off'}">${category.visible ? 'Pública' : 'Oculta'}</span>
                <button class="btn btn-ghost btn-small" data-edit-category="${category.id}">${icons.edit}Editar</button>
                <button class="btn btn-ghost btn-small" data-toggle-category="${category.id}">${category.visible ? icons.eyeOff : icons.eye}${category.visible ? 'Ocultar' : 'Exibir'}</button>
                <button class="btn btn-danger btn-small" data-delete-category="${category.id}">${icons.trash}Excluir</button>
              </div>
            </div>
          `).join('') || renderEmpty('Sem categorias', 'Cadastre uma categoria para começar.', icons.folder)}
        </div>
      </div>
    </div>
  `;
}

function renderVideoAdmin() {
  const editing = state.data.videos.find(item => item.id === state.editingVideoId);
  const hasCategories = state.data.categories.length > 0;
  return `
    <div class="section-head inside-admin">
      <div>
        <h2 class="section-title">Cadastro de links dos vídeos</h2>
        <p class="section-text">Aqui você cola o link do manual e define em qual categoria ele aparece. O usuário assiste dentro do Portal GX, sem sair para o YouTube.</p>
      </div>
      <span class="small-pill">YouTube · Shorts · Vimeo · MP4</span>
    </div>

    <div class="admin-grid">
      <form class="panel form-panel form-grid" id="videoForm">
        <div class="panel-title-row">
          <h3>${editing ? 'Editar link de vídeo' : 'Novo link de vídeo'}</h3>
          ${editing ? '<button type="button" class="btn btn-ghost btn-small" data-action="cancel-video-edit">Cancelar</button>' : ''}
        </div>
        <div class="form-note">
          <strong>Local para subir links</strong>
          <span>Cole o endereço do vídeo no campo abaixo. O portal transforma automaticamente o link em player interno.</span>
        </div>
        <input type="hidden" name="id" value="${escapeAttr(editing?.id || '')}" />
        <div class="form-row">
          <label for="videoTitle">Nome do manual</label>
          <input class="input" id="videoTitle" name="title" required maxlength="90" placeholder="Ex.: Como cadastrar cliente" value="${escapeAttr(editing?.title || '')}" />
        </div>
        <div class="form-row">
          <label for="videoCategory">Categoria onde o vídeo vai aparecer</label>
          <select class="select" id="videoCategory" name="categoryId" required ${hasCategories ? '' : 'disabled'}>
            <option value="">${hasCategories ? 'Selecione uma categoria' : 'Crie uma categoria primeiro'}</option>
            ${state.data.categories.map(category => `<option value="${category.id}" ${editing?.categoryId === category.id ? 'selected' : ''}>${escapeHtml(category.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-row">
          <label for="videoUrl">Link do vídeo</label>
          <input class="input" id="videoUrl" name="url" required inputmode="url" placeholder="Cole aqui o link do YouTube, Shorts, Vimeo ou .mp4" value="${escapeAttr(editing?.url || '')}" />
          <small class="field-help">Exemplo: https://www.youtube.com/watch?v=CODIGO ou https://youtu.be/CODIGO</small>
        </div>
        <div class="form-row compact-two">
          <div>
            <label for="videoDuration">Duração ou observação</label>
            <input class="input" id="videoDuration" name="duration" maxlength="20" placeholder="Ex.: 4 min" value="${escapeAttr(editing?.duration || '')}" />
          </div>
          <div>
            <label for="videoVisible">Status</label>
            <select class="select" id="videoVisible" name="visible">
              <option value="true" ${editing?.visible !== false ? 'selected' : ''}>Publicado</option>
              <option value="false" ${editing?.visible === false ? 'selected' : ''}>Oculto</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <label for="videoDescription">Descrição curta</label>
          <textarea class="textarea" id="videoDescription" name="description" maxlength="260" placeholder="Resumo do que o usuário vai aprender neste manual">${escapeHtml(editing?.description || '')}</textarea>
        </div>
        <div class="form-actions">
          ${editing?.url ? `<button type="button" class="btn btn-secondary" data-open-video="${editing.id}">${icons.play}Pré-visualizar</button>` : ''}
          <button class="btn btn-primary" type="submit" ${hasCategories ? '' : 'disabled'}>${icons.plus}${editing ? 'Salvar link' : 'Cadastrar link do vídeo'}</button>
        </div>
      </form>
      <div class="panel list-panel">
        <div class="panel-title-row">
          <h3>Links cadastrados</h3>
          <span class="small-pill">${state.data.videos.length} registros</span>
        </div>
        <div class="admin-list">
          ${state.data.videos.map(video => {
            const category = state.data.categories.find(item => item.id === video.categoryId);
            return `
              <div class="list-item video-list-item">
                <div class="list-main">
                  <strong>${escapeHtml(video.title)}</strong>
                  <span>${escapeHtml(category?.name || 'Sem categoria')} · ${escapeHtml(video.duration || 'Sem duração')} · ${escapeHtml(video.description || 'Sem descrição.')}</span>
                  <code class="link-code">${escapeHtml(video.url || '')}</code>
                </div>
                <div class="list-actions">
                  <span class="status-tag ${video.visible ? '' : 'off'}">${video.visible ? 'Publicado' : 'Oculto'}</span>
                  <button class="btn btn-secondary btn-small" data-open-video="${video.id}">${icons.play}Ver</button>
                  <button class="btn btn-ghost btn-small" data-edit-video="${video.id}">${icons.edit}Editar</button>
                  <button class="btn btn-ghost btn-small" data-toggle-video="${video.id}">${video.visible ? icons.eyeOff : icons.eye}${video.visible ? 'Ocultar' : 'Exibir'}</button>
                  <button class="btn btn-danger btn-small" data-delete-video="${video.id}">${icons.trash}Excluir</button>
                </div>
              </div>
            `;
          }).join('') || renderEmpty('Sem links cadastrados', 'Use o formulário ao lado para cadastrar o primeiro link de vídeo.', icons.video)}
        </div>
      </div>
    </div>
  `;
}

function renderHomeAdmin() {
  return `
    <form class="panel form-panel form-grid" id="homeForm">
      <div class="panel-title-row">
        <h3>Conteúdo da Home</h3>
        <span class="small-pill">Página pública</span>
      </div>
      <div class="form-row">
        <label for="homeWelcome">Título principal</label>
        <input class="input" id="homeWelcome" name="welcome" required maxlength="90" value="${escapeAttr(state.data.home.welcome)}" />
      </div>
      <div class="form-row">
        <label for="homeTitle">Nome do portal</label>
        <input class="input" id="homeTitle" name="title" required maxlength="50" value="${escapeAttr(state.data.home.title)}" />
      </div>
      <div class="form-row">
        <label for="homeSubtitle">Subtítulo</label>
        <textarea class="textarea" id="homeSubtitle" name="subtitle" maxlength="180">${escapeHtml(state.data.home.subtitle)}</textarea>
      </div>
      <div class="form-row">
        <label for="homeHighlight">Texto de destaque</label>
        <textarea class="textarea" id="homeHighlight" name="highlight" maxlength="240">${escapeHtml(state.data.home.highlight)}</textarea>
      </div>
      <div class="form-actions">
        <button class="btn btn-primary" type="submit">${icons.edit}Salvar Home</button>
      </div>
    </form>
  `;
}

function renderBackupAdmin() {
  return `
    <div class="backup-grid">
      <article class="backup-card">
        <h3>Exportar backup</h3>
        <p>Baixe um arquivo JSON com categorias, vídeos e textos da Home para guardar ou transferir para outro navegador.</p>
        <button class="btn btn-primary" data-action="export-data">${icons.export}Exportar JSON</button>
      </article>
      <article class="backup-card">
        <h3>Importar backup</h3>
        <p>Restaure dados usando um arquivo JSON exportado anteriormente pelo Portal GX.</p>
        <input class="hidden" id="importFile" type="file" accept="application/json,.json" />
        <button class="btn btn-secondary" data-action="import-data">${icons.import}Importar JSON</button>
      </article>
      <article class="backup-card">
        <h3>Restaurar padrão</h3>
        <p>Volta o portal para as categorias iniciais e remove os vídeos cadastrados neste navegador.</p>
        <button class="btn btn-danger" data-action="reset-data">${icons.reset}Restaurar padrão</button>
      </article>
      <article class="backup-card">
        <h3>Dados locais</h3>
        <p>Este projeto salva os dados no navegador através do localStorage. Para uso com banco de dados, é possível adaptar para API.</p>
        <span class="small-pill">Armazenamento local</span>
      </article>
    </div>
  `;
}

function renderLogin() {
  return `
    <main class="login-page">
      <form class="panel login-card" id="loginForm">
        <img class="login-logo" src="/brand/gx-logo-full.svg" alt="Portal GX" />
        <h1>Acesso administrativo</h1>
        <p>Área restrita para cadastro de categorias, vídeos e manutenção dos conteúdos do portal.</p>
        <div class="form-grid">
          <div class="form-row">
            <label for="password">Senha</label>
            <input class="input" id="password" name="password" type="password" autocomplete="current-password" autofocus placeholder="Digite a senha" />
          </div>
          <div id="loginError" class="error-text hidden">Senha inválida.</div>
          <div class="form-actions">
            <button class="btn btn-ghost" type="button" data-action="back-home">Voltar</button>
            <button class="btn btn-primary" type="submit">${icons.lock}Entrar</button>
          </div>
        </div>
      </form>
    </main>
  `;
}

function metricCard(title, number, label, icon) {
  return `
    <article class="metric-card">
      <div class="metric-top">
        <span class="metric-label">${escapeHtml(title)}</span>
        <span class="metric-icon">${icon}</span>
      </div>
      <div class="metric-number">${escapeHtml(String(number))}</div>
      <div class="metric-label">${escapeHtml(label)}</div>
    </article>
  `;
}

function renderEmpty(title, text, icon) {
  return `
    <div class="empty-state">
      <div class="empty-icon">${icon}</div>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(text)}</p>
    </div>
  `;
}

function bindShell() {
  document.querySelectorAll('[data-nav]').forEach(button => {
    button.addEventListener('click', () => navigate(button.dataset.nav));
  });
  bindVideoButtons();
}

function bindHome() {
  document.querySelectorAll('[data-action="go-manuals"]').forEach(button => {
    button.addEventListener('click', () => navigate('manuals'));
  });
  document.querySelectorAll('[data-category-shortcut]').forEach(button => {
    button.addEventListener('click', () => {
      state.selectedCategory = button.dataset.categoryShortcut;
      state.search = '';
      navigate('manuals');
    });
  });
}

function bindManuals() {
  const searchInput = document.querySelector('#manualSearch');
  searchInput?.addEventListener('input', (event) => {
    state.search = event.target.value;
    render();
  });
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      state.selectedCategory = button.dataset.filter;
      render();
    });
  });
}

function bindLogin() {
  document.querySelector('[data-action="back-home"]')?.addEventListener('click', () => navigate('home'));
  document.querySelector('#loginForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get('password');
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      showToast('Login realizado com sucesso.');
      render();
      return;
    }
    document.querySelector('#loginError')?.classList.remove('hidden');
  });
}

function bindAdmin() {
  document.querySelectorAll('[data-admin-tab]').forEach(button => {
    button.addEventListener('click', () => {
      state.adminTab = button.dataset.adminTab;
      state.editingCategoryId = null;
      state.editingVideoId = null;
      render();
    });
  });

  document.querySelector('[data-action="logout"]')?.addEventListener('click', () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    state.page = 'home';
    window.history.pushState({}, '', '/');
    showToast('Sessão administrativa encerrada.');
    render();
  });

  document.querySelector('[data-action="view-public"]')?.addEventListener('click', () => navigate('home'));

  document.querySelector('[data-action="new-video-link"]')?.addEventListener('click', () => {
    state.adminTab = 'videos';
    state.editingVideoId = null;
    render();
  });

  document.querySelector('[data-action="new-category"]')?.addEventListener('click', () => {
    state.adminTab = 'categories';
    state.editingCategoryId = null;
    render();
  });

  bindCategoryAdmin();
  bindVideoAdmin();
  bindHomeAdmin();
  bindBackupAdmin();
  bindVideoButtons();
}

function bindCategoryAdmin() {
  document.querySelector('#categoryForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const id = form.get('id');
    const payload = {
      name: String(form.get('name') || '').trim(),
      description: String(form.get('description') || '').trim(),
      visible: form.get('visible') === 'true'
    };
    if (!payload.name) return showToast('Informe o nome da categoria.');
    if (id) {
      state.data.categories = state.data.categories.map(category => category.id === id ? { ...category, ...payload } : category);
      state.editingCategoryId = null;
      showToast('Categoria atualizada.');
    } else {
      state.data.categories.push({ id: cryptoId(), ...payload, createdAt: new Date().toISOString() });
      showToast('Categoria criada.');
    }
    saveData();
    render();
  });

  document.querySelector('[data-action="cancel-category-edit"]')?.addEventListener('click', () => {
    state.editingCategoryId = null;
    render();
  });

  document.querySelectorAll('[data-edit-category]').forEach(button => {
    button.addEventListener('click', () => {
      state.editingCategoryId = button.dataset.editCategory;
      render();
    });
  });

  document.querySelectorAll('[data-toggle-category]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.toggleCategory;
      state.data.categories = state.data.categories.map(category => category.id === id ? { ...category, visible: !category.visible } : category);
      saveData();
      showToast('Exibição da categoria alterada.');
      render();
    });
  });

  document.querySelectorAll('[data-delete-category]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.deleteCategory;
      const used = state.data.videos.some(video => video.categoryId === id);
      const message = used
        ? 'Esta categoria possui vídeos. Excluir também removerá esses vídeos. Continuar?'
        : 'Excluir esta categoria?';
      if (!confirm(message)) return;
      state.data.categories = state.data.categories.filter(category => category.id !== id);
      state.data.videos = state.data.videos.filter(video => video.categoryId !== id);
      saveData();
      showToast('Categoria excluída.');
      render();
    });
  });
}

function bindVideoAdmin() {
  document.querySelector('#videoForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const id = form.get('id');
    const payload = {
      title: String(form.get('title') || '').trim(),
      categoryId: String(form.get('categoryId') || '').trim(),
      url: String(form.get('url') || '').trim(),
      duration: String(form.get('duration') || '').trim(),
      description: String(form.get('description') || '').trim(),
      visible: form.get('visible') === 'true',
      updatedAt: new Date().toISOString()
    };
    if (!payload.title || !payload.categoryId || !payload.url) return showToast('Preencha título, categoria e link do vídeo.');
    if (id) {
      state.data.videos = state.data.videos.map(video => video.id === id ? { ...video, ...payload } : video);
      state.editingVideoId = null;
      showToast('Vídeo atualizado.');
    } else {
      state.data.videos.unshift({ id: cryptoId(), ...payload, createdAt: new Date().toISOString() });
      showToast('Vídeo adicionado.');
    }
    saveData();
    render();
  });

  document.querySelector('[data-action="cancel-video-edit"]')?.addEventListener('click', () => {
    state.editingVideoId = null;
    render();
  });

  document.querySelectorAll('[data-edit-video]').forEach(button => {
    button.addEventListener('click', () => {
      state.editingVideoId = button.dataset.editVideo;
      render();
    });
  });

  document.querySelectorAll('[data-toggle-video]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.toggleVideo;
      state.data.videos = state.data.videos.map(video => video.id === id ? { ...video, visible: !video.visible } : video);
      saveData();
      showToast('Exibição do vídeo alterada.');
      render();
    });
  });

  document.querySelectorAll('[data-delete-video]').forEach(button => {
    button.addEventListener('click', () => {
      if (!confirm('Excluir este vídeo?')) return;
      state.data.videos = state.data.videos.filter(video => video.id !== button.dataset.deleteVideo);
      saveData();
      showToast('Vídeo excluído.');
      render();
    });
  });
}

function bindHomeAdmin() {
  document.querySelector('#homeForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.data.home = {
      ...state.data.home,
      welcome: String(form.get('welcome') || '').trim(),
      title: String(form.get('title') || '').trim(),
      subtitle: String(form.get('subtitle') || '').trim(),
      highlight: String(form.get('highlight') || '').trim()
    };
    saveData();
    showToast('Home atualizada.');
    render();
  });
}

function bindBackupAdmin() {
  document.querySelector('[data-action="export-data"]')?.addEventListener('click', exportData);
  document.querySelector('[data-action="import-data"]')?.addEventListener('click', () => document.querySelector('#importFile')?.click());
  document.querySelector('#importFile')?.addEventListener('change', importData);
  document.querySelector('[data-action="reset-data"]')?.addEventListener('click', () => {
    if (!confirm('Restaurar os dados padrão do Portal GX?')) return;
    state.data = structuredClone(initialData);
    state.editingCategoryId = null;
    state.editingVideoId = null;
    saveData();
    showToast('Dados restaurados.');
    render();
  });
}

function bindVideoButtons() {
  document.querySelectorAll('[data-open-video]').forEach(button => {
    button.addEventListener('click', () => {
      state.modalVideoId = button.dataset.openVideo;
      render();
    });
  });
}

function renderModalIfNeeded() {
  removeVideoModalElement();

  if (!state.modalVideoId) return;
  const video = state.data.videos.find(item => item.id === state.modalVideoId);
  if (!video) return;
  const player = buildPlayer(video.url, video.title);
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.dataset.videoModal = 'true';
  modal.innerHTML = `
    <div class="video-modal" role="dialog" aria-modal="true" aria-label="Player de vídeo">
      <div class="modal-head">
        <div>
          <span class="modal-eyebrow">Reprodução interna</span>
          <h3>${escapeHtml(video.title)}</h3>
        </div>
        <button type="button" class="btn btn-ghost btn-small modal-close-btn" data-close-modal aria-label="Fechar vídeo">${icons.close}Fechar</button>
      </div>
      <div class="player-wrap">${player}</div>
      <div class="modal-body"><p>${escapeHtml(video.description || 'Vídeo reproduzido dentro do Portal GX.')}</p></div>
    </div>
  `;
  modal.addEventListener('click', (event) => {
    const closeButton = event.target.closest('[data-close-modal]');
    const clickedBackdrop = event.target === modal;

    if (closeButton || clickedBackdrop) {
      event.preventDefault();
      event.stopPropagation();
      closeVideoModal();
    }
  });
  document.body.appendChild(modal);
}

function closeVideoModal() {
  state.modalVideoId = null;
  removeVideoModalElement();
}

function removeVideoModalElement() {
  document.querySelectorAll('[data-video-modal="true"]').forEach((modal) => {
    modal.querySelectorAll('video').forEach((video) => {
      try {
        video.pause();
        video.removeAttribute('src');
        video.load();
      } catch {}
    });

    modal.querySelectorAll('iframe').forEach((iframe) => {
      iframe.src = 'about:blank';
      iframe.remove();
    });

    modal.remove();
  });
}

function buildPlayer(url, title) {
  const normalized = getEmbedUrl(url);
  if (!normalized) {
    return `<div class="empty-state" style="border:0;background:#07111f;color:#fff;height:100%;display:grid;place-items:center"><div><h3>Link inválido</h3><p style="color:#cbd5e1">Confira o endereço cadastrado no admin.</p></div></div>`;
  }
  if (normalized.type === 'video') {
    return `<video controls autoplay playsinline src="${escapeAttr(normalized.src)}"></video>`;
  }
  return `<iframe src="${escapeAttr(normalized.src)}" title="${escapeAttr(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
}

function getEmbedUrl(rawUrl) {
  if (!rawUrl) return null;
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.replace(/^www\./, '');
    const path = url.pathname;
    if (host === 'youtu.be') {
      const id = path.split('/').filter(Boolean)[0];
      return id ? { type: 'iframe', src: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` } : null;
    }
    if (host.includes('youtube.com')) {
      let id = url.searchParams.get('v');
      if (!id && path.includes('/shorts/')) id = path.split('/shorts/')[1]?.split('/')[0];
      if (!id && path.includes('/embed/')) id = path.split('/embed/')[1]?.split('/')[0];
      return id ? { type: 'iframe', src: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` } : null;
    }
    if (host.includes('vimeo.com')) {
      const id = path.split('/').filter(Boolean).find(part => /^\d+$/.test(part));
      return id ? { type: 'iframe', src: `https://player.vimeo.com/video/${id}?autoplay=1` } : null;
    }
    if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(rawUrl)) {
      return { type: 'video', src: rawUrl };
    }
    return { type: 'iframe', src: rawUrl };
  } catch {
    if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(rawUrl)) {
      return { type: 'video', src: rawUrl };
    }
    return null;
  }
}

function exportData() {
  const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `portal-gx-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast('Backup exportado.');
}

function importData(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || '{}'));
      state.data = normalizeData(parsed);
      saveData();
      showToast('Backup importado.');
      render();
    } catch {
      showToast('Não foi possível importar o arquivo.');
    }
  };
  reader.readAsText(file);
}

function showToast(message) {
  window.clearTimeout(state.toastTimer);
  document.querySelector('.toast')?.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  state.toastTimer = window.setTimeout(() => toast.remove(), 2600);
}

function getVisibleCategories() {
  return state.data.categories.filter(category => category.visible !== false);
}

function getVisibleVideos() {
  const visibleCategoryIds = new Set(getVisibleCategories().map(item => item.id));
  return state.data.videos.filter(video => video.visible !== false && visibleCategoryIds.has(video.categoryId));
}

function getFilteredVideos() {
  const query = normalizeText(state.search);
  return getVisibleVideos().filter(video => {
    const matchesCategory = state.selectedCategory === 'all' || video.categoryId === state.selectedCategory;
    const category = state.data.categories.find(item => item.id === video.categoryId);
    const haystack = normalizeText(`${video.title} ${video.description} ${category?.name || ''}`);
    return matchesCategory && (!query || haystack.includes(query));
  });
}

function countVideos(categoryId, onlyVisible = true) {
  return state.data.videos.filter(video => {
    if (video.categoryId !== categoryId) return false;
    return onlyVisible ? video.visible !== false : true;
  }).length;
}

function normalizeText(text) {
  return String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('`', '&#096;');
}
