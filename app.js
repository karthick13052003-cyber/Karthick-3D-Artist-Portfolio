(() => {
  const STORAGE_KEY = 'karthick_3d_portfolio_v10';
  const DATA = window.PORTFOLIO_DATA || {};

  const PROFILE_FALLBACKS = {
    brandName: 'Dungeon 3D Studio',
    artistName: 'Karthick_MS',
    roleTag: '3D Generalist & 3D Artist',
    availabilityBadge: 'Classic Elegance • Open for 3D Commissions',
    heroBio:
      'Creative and detail-oriented 3D Generalist with 3+ years of experience in 3D modeling, texturing, realistic rendering, and cinematic lighting using Blender, ZBrush, Substance Painter, Photoshop, and Unreal Engine 5.',
    metric1Value: '3+ Yrs',
    metric1Label: '3D Generalist Experience',
    metric2Value: 'GLB / UE5',
    metric2Label: 'Real-World & Real-Time',
    metric3Value: 'VFX • Lookdev',
    metric3Label: 'Modeling to Post-Production',
    contactEmail: 'karthick9159093247@gmail.com',
    contactPhone: '',
    contactLocation: 'Tiruchirappalli, Tamilnadu, India - 621214',
    resumeSummary:
      'Creative and detail-oriented 3D Generalist with 3+ years of experience in 3D modeling, texturing, realistic rendering, and cinematic lighting. Skilled in Blender, ZBrush, Substance Painter, Photoshop, and Unreal Engine 5.',
    photoDataUrl: ''
  };

  const DEFAULT_PROFILE = { ...PROFILE_FALLBACKS, ...(DATA.profile || {}) };

  const DEFAULT_RESUME = DATA.resume || {
    name: 'Karthick_MS_Resume.jpg',
    type: 'image/jpeg',
    dataUrl: 'assets/karthick-resume.jpg'
  };

  const FALLBACK_CRAFT = [
    {
      id: 'craft-1',
      accent: 'accent-cobalt',
      title: '3D Modeling & Sculpting',
      desc: 'Detailed hard-surface props, drones, environments, and organic sculpts built with clean topology.',
      tags: 'Blender • ZBrush • Animation'
    },
    {
      id: 'craft-2',
      accent: 'accent-terracotta',
      title: 'Texturing & Lookdev',
      desc: 'PBR surface authoring, layered materials, and crisp texture workflows for photorealistic assets.',
      tags: 'Substance Painter • Photoshop'
    },
    {
      id: 'craft-3',
      accent: 'accent-emerald',
      title: 'Real-World & UE5 Renders',
      desc: 'Immersive scenes, real-time Unreal Engine 5 environments, and interactive GLB showcase builds.',
      tags: 'Unreal Engine 5 • Realworld Rendering'
    },
    {
      id: 'craft-4',
      accent: 'accent-gold',
      title: 'Cinematic Lighting & VFX',
      desc: 'Atmospheric studio lighting, VFX integration, and polished post-production visual finishing.',
      tags: 'Cinematic Lighting • VFX • Post Production'
    }
  ];

  const DEFAULT_TIMELINE = Array.isArray(DATA.timeline) ? DATA.timeline : [];
  const DEFAULT_CRAFT = Array.isArray(DATA.craft) && DATA.craft.length ? DATA.craft : FALLBACK_CRAFT;
  const DEFAULT_LINKS = Array.isArray(DATA.links) ? DATA.links : [];
  const DEFAULT_PROJECTS = Array.isArray(DATA.projects) ? DATA.projects : [];
  const DEFAULT_SHOWCASE_MODELS = Array.isArray(DATA.showcaseModels) ? DATA.showcaseModels : [];
  const DEFAULT_HIDDEN_BUILTINS = Array.isArray(DATA.hiddenBuiltinModels) ? DATA.hiddenBuiltinModels : [];
  const DEFAULT_ACTIVE_SHOWCASE = DATA.activeShowcaseId || (DEFAULT_SHOWCASE_MODELS[0]?.id || 'drone');
  const DEFAULT_ACTIVE_HDRI = DATA.activeHdri || 'studio';

  const params = new URLSearchParams(window.location.search);
  const isAdminModeUrl = params.get('admin') === '1' || params.get('edit') === '1';

  let state = loadState();
  let currentFilter = 'all';
  let activeModalWorkId = null;
  let editingWorkId = null;
  let editingWorkImages = [];
  let editingExpId = null;
  let editingCraftId = null;
  let editingLinkId = null;
  let editingGlbId = null;
  let resumeSessionUrl = null;
  let glbSessionUrl = null;
  const pendingGlbFiles = new Map();

  // IndexedDB persistence for large local .glb / .gltf uploads across page reloads
  const IDB_NAME = 'karthick_3d_glb_store';
  const IDB_STORE = 'models';

  function openGlbIdb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbPutGlb(id, filename, blob) {
    try {
      const db = await openGlbIdb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put({ id, filename, blob });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch { /* ignore IDB restrictions */ }
  }

  async function idbGetAllGlb() {
    try {
      const db = await openGlbIdb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }

  async function idbDeleteGlb(id) {
    try {
      const db = await openGlbIdb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).delete(id);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch { /* ignore */ }
  }

  function loadState() {
    try {
      const raw = isAdminModeUrl ? localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) {
        return {
          profile: { ...DEFAULT_PROFILE },
          timeline: [...DEFAULT_TIMELINE],
          craft: [...DEFAULT_CRAFT],
          links: [...DEFAULT_LINKS],
          projects: [...DEFAULT_PROJECTS],
          showcaseModels: [...DEFAULT_SHOWCASE_MODELS],
          hiddenBuiltinModels: [...DEFAULT_HIDDEN_BUILTINS],
          activeShowcaseId: DEFAULT_ACTIVE_SHOWCASE,
          activeHdri: DEFAULT_ACTIVE_HDRI,
          resume: { ...DEFAULT_RESUME }
        };
      }
      const parsed = JSON.parse(raw);
      const savedModels = Array.isArray(parsed.showcaseModels) && parsed.showcaseModels.length
        ? parsed.showcaseModels
        : [...DEFAULT_SHOWCASE_MODELS];
      return {
        profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
        timeline: Array.isArray(parsed.timeline) ? parsed.timeline : [...DEFAULT_TIMELINE],
        craft: Array.isArray(parsed.craft) && parsed.craft.length ? parsed.craft : [...DEFAULT_CRAFT],
        links: Array.isArray(parsed.links) ? parsed.links : [...DEFAULT_LINKS],
        projects: Array.isArray(parsed.projects) ? parsed.projects : [...DEFAULT_PROJECTS],
        showcaseModels: savedModels,
        hiddenBuiltinModels: Array.isArray(parsed.hiddenBuiltinModels) ? parsed.hiddenBuiltinModels : [...DEFAULT_HIDDEN_BUILTINS],
        activeShowcaseId: parsed.activeShowcaseId || DEFAULT_ACTIVE_SHOWCASE,
        activeHdri: parsed.activeHdri || DEFAULT_ACTIVE_HDRI,
        resume: parsed.resume || { ...DEFAULT_RESUME }
      };
    } catch {
      return {
        profile: { ...DEFAULT_PROFILE },
        timeline: [...DEFAULT_TIMELINE],
        craft: [...DEFAULT_CRAFT],
        links: [...DEFAULT_LINKS],
        projects: [...DEFAULT_PROJECTS],
        showcaseModels: [...DEFAULT_SHOWCASE_MODELS],
        hiddenBuiltinModels: [...DEFAULT_HIDDEN_BUILTINS],
        activeShowcaseId: DEFAULT_ACTIVE_SHOWCASE,
        activeHdri: DEFAULT_ACTIVE_HDRI,
        resume: { ...DEFAULT_RESUME }
      };
    }
  }

  // ===== ARTIST ADMIN MODE vs PUBLIC CUSTOMER VIEW =====
  function setAdminMode(enabled) {
    document.body.classList.toggle('admin-mode', enabled);
  }

  setAdminMode(isAdminModeUrl);

  document.getElementById('exitAdminBtn').addEventListener('click', () => setAdminMode(false));
  document.getElementById('adminCustomizeBtn').addEventListener('click', () => openCustomizer());
  const toggleAdminBarBtn = document.getElementById('toggleAdminBarBtn');
  const adminFloatingBar = document.getElementById('adminFloatingBar');
  toggleAdminBarBtn?.addEventListener('click', () => {
    const collapsed = !adminFloatingBar?.classList.contains('is-collapsed');
    adminFloatingBar?.classList.toggle('is-collapsed', collapsed);
    document.body.classList.toggle('admin-bar-collapsed', collapsed);
    toggleAdminBarBtn.textContent = collapsed ? '▴' : '▾';
    toggleAdminBarBtn.setAttribute('aria-expanded', String(!collapsed));
  });

  function buildPortfolioDataFileContent() {
    const cleanModels = (state.showcaseModels || []).map((m) => ({
      id: m.id,
      title: m.title,
      filename: m.filename || '',
      src: m.src || '',
      ...(m.poster ? { poster: m.poster } : {})
    }));
    const payload = {
      profile: state.profile,
      resume: state.resume,
      activeShowcaseId: state.activeShowcaseId || 'drone',
      activeHdri: state.activeHdri || 'studio',
      hiddenBuiltinModels: state.hiddenBuiltinModels || [],
      showcaseModels: cleanModels,
      timeline: state.timeline,
      craft: state.craft,
      links: state.links,
      projects: state.projects
    };
    return `window.PORTFOLIO_DATA = ${JSON.stringify(payload, null, 2)};\n`;
  }

  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const fileContent = buildPortfolioDataFileContent();
    const blob = new Blob([fileContent], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data.js';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  // Direct GitHub Pages Publish from Admin Mode using User's Local Token
  const GH_TOKEN_KEY = 'karthick_gh_publish_token';
  const publishModal = document.getElementById('publishModal');
  const githubTokenInput = document.getElementById('githubTokenInput');
  const publishStatusText = document.getElementById('publishStatusText');
  const localPublishBox = document.getElementById('localPublishBox');
  const publishLocalDirectBtn = document.getElementById('publishLocalDirectBtn');
  const isLocalHostOrigin = location.hostname === 'localhost' || location.hostname === '127.0.0.1';

  document.getElementById('openPublishModalBtn').addEventListener('click', () => {
    githubTokenInput.value = localStorage.getItem(GH_TOKEN_KEY) || '';
    publishStatusText.textContent = '';
    if (localPublishBox) localPublishBox.hidden = !isLocalHostOrigin;
    publishModal.hidden = false;
  });
  document.getElementById('publishModalClose').addEventListener('click', () => { publishModal.hidden = true; });
  publishModal.addEventListener('click', (e) => { if (e.target === publishModal) publishModal.hidden = true; });

  publishLocalDirectBtn?.addEventListener('click', async () => {
    publishLocalDirectBtn.disabled = true;
    const submitBtn = document.getElementById('publishSubmitBtn');
    if (submitBtn) submitBtn.disabled = true;
    try {
      const idbRecords = await idbGetAllGlb();
      const usedModelPaths = new Set(
        (state.showcaseModels || [])
          .filter((m) => m.src && !idbRecords.some((r) => r.id === m.id && r.blob))
          .map((m) => String(m.src).toLowerCase())
      );
      for (const rec of idbRecords) {
        const targetModel = (state.showcaseModels || []).find((m) => m.id === rec.id);
        if (!targetModel || !rec.blob) continue;
        let safeFile = (rec.filename || targetModel.filename || `${rec.id}.glb`).toLowerCase().replace(/[^a-z0-9._-]+/g, '-');
        if (usedModelPaths.has(`assets/models/${safeFile}`)) {
          const titleSlug = (targetModel.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
          const extMatch = safeFile.match(/\.(glb|gltf)$/i);
          const ext = extMatch ? extMatch[0].toLowerCase() : '.glb';
          safeFile = titleSlug && !usedModelPaths.has(`assets/models/${titleSlug}${ext}`)
            ? `${titleSlug}${ext}`
            : `${safeFile.replace(/\.(glb|gltf)$/i, '')}-${String(rec.id).replace(/[^a-z0-9]/gi, '').slice(-6)}${ext}`;
        }
        usedModelPaths.add(`assets/models/${safeFile}`);
        publishStatusText.textContent = `Saving ${safeFile} to assets/models/...`;
        const upRes = await fetch(`/api/save-model?filename=${encodeURIComponent(safeFile)}`, {
          method: 'POST',
          body: rec.blob
        });
        const upJson = await upRes.json().catch(() => ({}));
        if (!upRes.ok || !upJson.ok) {
          throw new Error(upJson.error || `Failed to save model ${safeFile}`);
        }
        targetModel.src = upJson.path;
        targetModel.filename = safeFile;
        pendingGlbFiles.delete(rec.id);
      }
      saveState();

      publishStatusText.textContent = 'Saving portfolio-data.js & pushing to GitHub...';
      const contentText = buildPortfolioDataFileContent();
      const pushRes = await fetch('/api/save-and-push', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: contentText
      });
      const pushJson = await pushRes.json().catch(() => ({}));
      if (!pushRes.ok || !pushJson.ok) {
        throw new Error(pushJson.error || `Local Git push failed (${pushRes.status})`);
      }
      publishStatusText.textContent = pushJson.message || 'Published live to GitHub! Customer site updates in ~1 minute.';
    } catch (err) {
      publishStatusText.textContent = `Publish failed: ${err.message}`;
    } finally {
      publishLocalDirectBtn.disabled = false;
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  document.getElementById('publishGithubForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const token = githubTokenInput.value.trim();
    if (!token) return;
    localStorage.setItem(GH_TOKEN_KEY, token);

    const submitBtn = document.getElementById('publishSubmitBtn');
    submitBtn.disabled = true;
    publishStatusText.textContent = 'Publishing portfolio-data.js to GitHub...';

    const apiUrl = 'https://api.github.com/repos/karthick13052003-cyber/Karthick-3D-Artist-Portfolio/contents/portfolio-data.js';
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json'
    };

    try {
      async function putGitHubFile(repoPath, base64Content, commitMsg) {
        const fileApiUrl = `https://api.github.com/repos/karthick13052003-cyber/Karthick-3D-Artist-Portfolio/contents/${repoPath}`;
        let sha = undefined;
        const getRes = await fetch(fileApiUrl, { headers });
        if (getRes.ok) {
          const meta = await getRes.json();
          sha = meta.sha;
        }
        const putRes = await fetch(fileApiUrl, {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            message: commitMsg,
            content: base64Content,
            branch: 'main',
            ...(sha ? { sha } : {})
          })
        });
        if (!putRes.ok) {
          const err = await putRes.json().catch(() => ({}));
          throw new Error(err.message || `GitHub API error (${putRes.status})`);
        }
      }

      if (pendingGlbFiles.size) {
        for (const [modelId, fileObj] of pendingGlbFiles.entries()) {
          publishStatusText.textContent = `Uploading ${fileObj.filename} to GitHub...`;
          const b64File = await new Promise((resolve, reject) => {
            const r = new FileReader();
            r.onload = () => resolve(String(r.result).split(',')[1] || '');
            r.onerror = reject;
            r.readAsDataURL(fileObj.file);
          });
          const repoRel = `assets/models/${fileObj.filename}`;
          await putGitHubFile(repoRel, b64File, `Add 3D showcase model ${fileObj.filename}`);
          const targetModel = (state.showcaseModels || []).find((m) => m.id === modelId);
          if (targetModel) targetModel.src = repoRel;
          pendingGlbFiles.delete(modelId);
        }
        saveState();
      }

      publishStatusText.textContent = 'Publishing portfolio-data.js to GitHub...';
      const contentText = buildPortfolioDataFileContent();
      const utf8Bytes = new TextEncoder().encode(contentText);
      const chunks = [];
      for (let i = 0; i < utf8Bytes.length; i += 8192) {
        chunks.push(String.fromCharCode(...utf8Bytes.subarray(i, i + 8192)));
      }
      const b64 = btoa(chunks.join(''));
      await putGitHubFile('portfolio-data.js', b64, 'Update portfolio data from Artist Admin Studio');

      publishStatusText.textContent = 'Published to GitHub! Your live Customer site will update in ~1 minute.';
    } catch (err) {
      publishStatusText.textContent = `Publish failed: ${err.message}. Check token permissions (Contents: Read & Write).`;
    } finally {
      submitBtn.disabled = false;
    }
  });

  function saveState() {
    if (!isAdminModeUrl && !document.body.classList.contains('admin-mode')) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // If quota exceeded due to large binary DataURL, still keep session working
    }
  }

  // ===== THEME TOGGLE =====
  const THEMES = [
    { id: 'crimson', label: 'Logo Crimson' },
    { id: 'studio', label: 'Studio Dark' },
    { id: 'classic', label: 'Classic Ivory' },
    { id: 'obsidian', label: 'Obsidian Gold' },
    { id: 'cyber', label: 'Cyber Blueprint' },
    { id: 'emerald', label: 'Imperial Emerald' }
  ];
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const htmlEl = document.documentElement;

  function applyTheme(themeId) {
    const found = THEMES.find((t) => t.id === themeId) || THEMES[0];
    htmlEl.setAttribute('data-theme', found.id);
    if (themeLabel) themeLabel.textContent = found.label;
  }

  applyTheme(htmlEl.getAttribute('data-theme') || 'crimson');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') || 'crimson';
      const idx = THEMES.findIndex((t) => t.id === current);
      const next = THEMES[(idx + 1) % THEMES.length];
      applyTheme(next.id);
    });
  }

  // ===== MOBILE TOP-LEFT THREE-DOT QUICK NAVIGATION =====
  const mobileNavBtn = document.getElementById('mobileNavBtn');
  const mobileNavMenu = document.getElementById('mobileNavMenu');

  function setMobileNavOpen(open) {
    if (!mobileNavBtn || !mobileNavMenu) return;
    mobileNavMenu.hidden = !open;
    mobileNavBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (mobileNavBtn && mobileNavMenu) {
    mobileNavBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMobileNavOpen(mobileNavMenu.hidden);
    });

    mobileNavMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setMobileNavOpen(false));
    });

    document.addEventListener('click', (e) => {
      if (!mobileNavMenu.hidden && !mobileNavBtn.contains(e.target) && !mobileNavMenu.contains(e.target)) {
        setMobileNavOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileNavMenu.hidden) {
        setMobileNavOpen(false);
      }
    });
  }

  // ===== BIND PROFILE DATA =====
  function renderProfile() {
    const p = state.profile;
    document.querySelectorAll('[data-bind]').forEach((el) => {
      const key = el.getAttribute('data-bind');
      if (p[key] !== undefined) el.textContent = p[key];
    });

    const emailLink = document.getElementById('contactEmailLink');
    if (emailLink) {
      emailLink.href = `mailto:${p.contactEmail}`;
      emailLink.textContent = p.contactEmail;
    }

    const phoneLink = document.getElementById('contactPhoneLink');
    if (phoneLink) {
      phoneLink.href = `tel:${(p.contactPhone || '').replace(/\s+/g, '')}`;
      phoneLink.textContent = p.contactPhone || '';
    }

    document.getElementById('resumeSummaryText').textContent = p.resumeSummary;
    const img = document.getElementById('artistPhotoImg');
    img.src = p.photoDataUrl || 'assets/artist-portrait.jpg';
  }

  // ===== ARTIST PHOTO UPLOAD =====
  document.getElementById('photoUploadInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.profile.photoDataUrl = String(reader.result);
      renderProfile();
      saveState();
    };
    reader.readAsDataURL(file);
  });

  // ===== 3D TILT EFFECT FOR PORTRAIT & CARDS =====
  function attachTilt(el, maxTilt = 9) {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `rotateY(${x * maxTilt * 2}deg) rotateX(${-y * maxTilt * 2}deg)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }
  attachTilt(document.getElementById('portrait3dCard'), 8);

  // ===== WORKS GALLERY + FILTER + ADD PROJECT =====
  const worksGrid = document.getElementById('worksGrid');
  const categoryBadgeMap = {
    sculpture: { cls: 'badge-cobalt', label: 'Sculpture & Lookdev' },
    architecture: { cls: 'badge-terracotta', label: 'ArchViz & Lighting' },
    'hard-surface': { cls: 'badge-gold', label: 'Hard-Surface & Props' },
    video: { cls: 'badge-emerald', label: '3D Animation & Video' }
  };

  function toEmbedUrl(url) {
    if (!url) return '';
    try {
      const u = new URL(url);
      if (u.hostname.includes('youtube.com')) {
        const vid = u.searchParams.get('v');
        return vid ? `https://www.youtube.com/embed/${vid}` : '';
      }
      if (u.hostname === 'youtu.be') {
        const vid = u.pathname.replace('/', '');
        return vid ? `https://www.youtube.com/embed/${vid}` : '';
      }
      if (u.hostname.includes('vimeo.com')) {
        const vid = u.pathname.split('/').filter(Boolean).pop();
        return vid ? `https://player.vimeo.com/video/${vid}` : '';
      }
    } catch {
      return '';
    }
    return '';
  }

  function renderWorks() {
    worksGrid.innerHTML = '';
    state.projects.forEach((work) => {
      const hasVideo = Boolean(work.video || work.videoUrl || work.isVideoPost);
      if (currentFilter !== 'all') {
        if (currentFilter === 'video') {
          if (!hasVideo && work.category !== 'video') return;
        } else if (work.category !== currentFilter) {
          return;
        }
      }
      const card = document.createElement('article');
      card.className = 'work-card tilt-card';
      card.tabIndex = 0;

      const paletteHtml = (work.palette || ['#254EDB', '#C8963E', '#136F63', '#D95D39'])
        .map((c) => `<span style="background:${c}"></span>`)
        .join('');

      const galleryImages = Array.isArray(work.images) && work.images.length
        ? work.images
        : (work.image ? [work.image] : ['assets/work-drone.jpg']);
      const multiCountPill = !work.video && galleryImages.length > 1
        ? `<span class="work-play-pill">⊞ ${galleryImages.length} Photos</span>`
        : '';
      const mediaHtml = work.video
        ? `<video src="${work.video}" poster="${galleryImages[0]}" muted loop playsinline preload="metadata"></video><span class="work-play-pill">▶ PLAY VIDEO</span>`
        : `<img src="${galleryImages[0]}" alt="${escapeHtml(work.title)}" />${multiCountPill || (hasVideo ? '<span class="work-play-pill">▶ VIDEO</span>' : '')}`;

      card.innerHTML = `
        <div class="work-media">
          ${mediaHtml}
          <span class="work-badge ${work.badgeClass || 'badge-emerald'}">${escapeHtml(work.badgeLabel || work.category)}</span>
        </div>
        <div class="work-body">
          <div class="work-meta-row">
            <span class="work-year">${escapeHtml(work.year || '2026')}</span>
            <span class="work-engine">${escapeHtml(work.engine || '3D Studio')}</span>
          </div>
          <h3 class="work-title">${escapeHtml(work.title)}</h3>
          <p class="work-excerpt">${escapeHtml(work.desc)}</p>
          <div class="work-palette">${paletteHtml}</div>
          <div class="work-card-admin admin-only">
            <button type="button" class="mini-action-btn work-card-edit-btn">Edit</button>
            <button type="button" class="mini-action-btn work-card-del-btn">Delete</button>
          </div>
        </div>
      `;

      const editCardBtn = card.querySelector('.work-card-edit-btn');
      if (editCardBtn) {
        editCardBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          openProjectEditor(work.id);
        });
      }
      const delCardBtn = card.querySelector('.work-card-del-btn');
      if (delCardBtn) {
        delCardBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          state.projects = state.projects.filter((w) => w.id !== work.id);
          saveState();
          renderWorks();
        });
      }

      const vidEl = card.querySelector('video');
      if (vidEl) {
        card.addEventListener('mouseenter', () => vidEl.play().catch(() => {}));
        card.addEventListener('mouseleave', () => { vidEl.pause(); });
      }

      attachTilt(card, 5);
      card.addEventListener('click', () => openWorkModal(work.id));
      card.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          openWorkModal(work.id);
        }
      });
      worksGrid.appendChild(card);
    });
  }

  document.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderWorks();
    });
  });

  // Work Inspector Modal (with Multi-Image Gallery + Video Player)
  const workModal = document.getElementById('workModal');
  const modalImgEl = document.getElementById('modalImg');
  const modalVideoEl = document.getElementById('modalVideo');
  const modalEmbedEl = document.getElementById('modalEmbed');
  const modalPrevBtn = document.getElementById('modalPrevBtn');
  const modalNextBtn = document.getElementById('modalNextBtn');
  const modalCounterEl = document.getElementById('modalCounter');
  const modalThumbStrip = document.getElementById('modalThumbStrip');

  let modalGallery = [];
  let modalSlideIdx = 0;

  function renderModalSlide() {
    if (!modalGallery.length) return;
    const total = modalGallery.length;
    modalSlideIdx = ((modalSlideIdx % total) + total) % total;
    const src = modalGallery[modalSlideIdx];

    modalVideoEl.pause();
    modalVideoEl.removeAttribute('src');
    modalEmbedEl.src = '';
    modalVideoEl.hidden = true;
    modalEmbedEl.hidden = true;

    if (typeof src === 'object' && src.type === 'video') {
      modalImgEl.hidden = true;
      modalVideoEl.src = src.src;
      modalVideoEl.poster = src.poster || '';
      modalVideoEl.autoplay = true;
      modalVideoEl.hidden = false;
      modalVideoEl.play().catch(() => {});
    } else if (typeof src === 'object' && src.type === 'embed') {
      modalImgEl.hidden = true;
      modalEmbedEl.src = src.src;
      modalEmbedEl.hidden = false;
    } else {
      modalImgEl.src = typeof src === 'string' ? src : src.src;
      modalImgEl.hidden = false;
    }

    const multi = total > 1;
    modalPrevBtn.hidden = !multi;
    modalNextBtn.hidden = !multi;
    modalCounterEl.hidden = !multi;
    modalCounterEl.textContent = `${modalSlideIdx + 1} / ${total}`;

    if (multi) {
      modalThumbStrip.hidden = false;
      modalThumbStrip.querySelectorAll('.modal-thumb-btn').forEach((btn, i) => {
        btn.classList.toggle('active', i === modalSlideIdx);
      });
    } else {
      modalThumbStrip.hidden = true;
    }
  }

  modalPrevBtn.addEventListener('click', () => {
    modalSlideIdx -= 1;
    renderModalSlide();
  });
  modalNextBtn.addEventListener('click', () => {
    modalSlideIdx += 1;
    renderModalSlide();
  });

  function closeWorkModal() {
    modalVideoEl.pause();
    modalVideoEl.removeAttribute('src');
    modalEmbedEl.src = '';
    modalGallery = [];
    modalThumbStrip.innerHTML = '';
    modalThumbStrip.hidden = true;
    workModal.hidden = true;
  }

  function openWorkModal(workId) {
    const work = state.projects.find((w) => w.id === workId);
    if (!work) return;
    activeModalWorkId = workId;

    const images = Array.isArray(work.images) && work.images.length
      ? work.images
      : (work.image ? [work.image] : []);

    modalGallery = [];
    const embedUrl = toEmbedUrl(work.videoUrl);
    if (work.video || (work.videoUrl && /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(work.videoUrl))) {
      modalGallery.push({ type: 'video', src: work.video || work.videoUrl, poster: images[0] || '' });
    } else if (embedUrl) {
      modalGallery.push({ type: 'embed', src: embedUrl, poster: images[0] || '' });
    }
    images.forEach((imgUrl) => {
      modalGallery.push({ type: 'image', src: imgUrl, poster: imgUrl });
    });

    modalThumbStrip.innerHTML = '';
    modalGallery.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modal-thumb-btn';
      btn.setAttribute('aria-label', `View slide ${idx + 1}`);
      const thumbSrc = item.poster || (item.type === 'image' ? item.src : '');
      btn.innerHTML = thumbSrc
        ? `<img src="${thumbSrc}" alt="Slide ${idx + 1}" />`
        : '<span style="font-size:0.9rem;font-weight:700;">▶</span>';
      btn.addEventListener('click', () => {
        modalSlideIdx = idx;
        renderModalSlide();
      });
      modalThumbStrip.appendChild(btn);
    });

    modalSlideIdx = 0;
    renderModalSlide();

    document.getElementById('modalCategory').textContent = work.badgeLabel || work.category;
    document.getElementById('modalTitle').textContent = work.title;
    document.getElementById('modalDesc').textContent = work.desc;

    document.getElementById('modalSpecs').innerHTML = `
      <div><dt>Software</dt><dd>${escapeHtml(work.engine)}</dd></div>
      <div><dt>Year</dt><dd>${escapeHtml(work.year)}</dd></div>
      <div><dt>Geometry</dt><dd>${escapeHtml(work.polycount || 'High-res / Game-ready')}</dd></div>
      <div><dt>Lighting</dt><dd>${escapeHtml(work.lighting || 'Classic Studio PBR')}</dd></div>
    `;

    const extBtn = document.getElementById('modalExternalLink');
    if (work.url) {
      extBtn.href = work.url;
      extBtn.textContent = work.isVideoPost ? 'Watch Video on LinkedIn ↗' : 'Open Original Post ↗';
      extBtn.hidden = false;
    } else {
      extBtn.hidden = true;
    }

    document.getElementById('modalEditWorkBtn').onclick = () => {
      closeWorkModal();
      openProjectEditor(work.id);
    };
    document.getElementById('modalDeleteWorkBtn').onclick = () => {
      state.projects = state.projects.filter((w) => w.id !== work.id);
      saveState();
      renderWorks();
      closeWorkModal();
    };
    workModal.hidden = false;
  }

  document.getElementById('modalClose').addEventListener('click', closeWorkModal);
  document.getElementById('modalCommissionBtn').addEventListener('click', closeWorkModal);
  workModal.addEventListener('click', (e) => { if (e.target === workModal) closeWorkModal(); });

  // Add / Edit Project Image or Video Modal
  const addProjectModal = document.getElementById('addProjectModal');
  const existingImagesEditor = document.getElementById('existingImagesEditor');

  function renderExistingMediaChips() {
    if (!editingWorkId || !editingWorkImages.length) {
      existingImagesEditor.innerHTML = '';
      existingImagesEditor.hidden = true;
      return;
    }
    existingImagesEditor.hidden = false;
    existingImagesEditor.innerHTML = '';
    editingWorkImages.forEach((src, idx) => {
      const chip = document.createElement('div');
      chip.className = 'existing-media-chip';
      chip.innerHTML = `<img src="${src}" alt="Media ${idx + 1}" /><button type="button" aria-label="Remove image">✕</button>`;
      chip.querySelector('button').addEventListener('click', () => {
        editingWorkImages.splice(idx, 1);
        renderExistingMediaChips();
      });
      existingImagesEditor.appendChild(chip);
    });
  }

  function openProjectEditor(workId = null) {
    editingWorkId = workId;
    const form = document.getElementById('addProjectForm');
    form.reset();

    if (workId) {
      const work = state.projects.find((w) => w.id === workId);
      if (!work) return;
      document.getElementById('projectEditorKicker').textContent = 'EDIT PROJECT';
      document.getElementById('addProjectTitle').textContent = 'Edit 3D Project';
      document.getElementById('saveProjectSubmitBtn').textContent = 'Save Project Changes';
      document.getElementById('newWorkTitle').value = work.title || '';
      document.getElementById('newWorkCategory').value = work.category || 'sculpture';
      document.getElementById('newWorkEngine').value = work.engine || '';
      document.getElementById('newWorkYear').value = work.year || '2026';
      document.getElementById('newWorkUrl').value = work.url || '';
      document.getElementById('newWorkVideoUrl').value = work.videoUrl || '';
      document.getElementById('newWorkDesc').value = work.desc || '';
      editingWorkImages = Array.isArray(work.images) && work.images.length
        ? [...work.images]
        : (work.image ? [work.image] : []);
      renderExistingMediaChips();
    } else {
      document.getElementById('projectEditorKicker').textContent = 'ADD TO GALLERY';
      document.getElementById('addProjectTitle').textContent = 'Add Your 3D Image or Video';
      document.getElementById('saveProjectSubmitBtn').textContent = 'Publish to Portfolio';
      editingWorkImages = [];
      renderExistingMediaChips();
    }
    addProjectModal.hidden = false;
  }

  document.getElementById('openAddProjectBtn').addEventListener('click', () => openProjectEditor(null));
  document.getElementById('addProjectClose').addEventListener('click', () => { addProjectModal.hidden = true; });
  addProjectModal.addEventListener('click', (e) => { if (e.target === addProjectModal) addProjectModal.hidden = true; });

  document.getElementById('addProjectForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const files = Array.from(document.getElementById('newWorkImageFile').files || []);
    const videoUrlInput = document.getElementById('newWorkVideoUrl').value.trim();

    const readFileAsUrl = (f) => new Promise((resolve) => {
      if (f.type.startsWith('video/') && f.size > 2_000_000) {
        resolve({ type: 'video', src: URL.createObjectURL(f) });
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve({ type: f.type.startsWith('video/') ? 'video' : 'image', src: String(reader.result) });
      reader.readAsDataURL(f);
    });

    const loaded = await Promise.all(files.map(readFileAsUrl));
    const uploadedImages = loaded.filter((m) => m.type === 'image').map((m) => m.src);
    const uploadedVideo = loaded.find((m) => m.type === 'video')?.src || '';

    const cat = document.getElementById('newWorkCategory').value;
    const meta = categoryBadgeMap[cat] || { cls: 'badge-emerald', label: cat };

    if (editingWorkId) {
      const idx = state.projects.findIndex((w) => w.id === editingWorkId);
      if (idx !== -1) {
        const existing = state.projects[idx];
        const mergedImages = [...editingWorkImages, ...uploadedImages];
        state.projects[idx] = {
          ...existing,
          title: document.getElementById('newWorkTitle').value.trim(),
          category: cat,
          badgeClass: meta.cls,
          badgeLabel: meta.label,
          year: document.getElementById('newWorkYear').value.trim() || '2026',
          engine: document.getElementById('newWorkEngine').value.trim(),
          desc: document.getElementById('newWorkDesc').value.trim(),
          url: document.getElementById('newWorkUrl').value.trim(),
          videoUrl: videoUrlInput,
          video: uploadedVideo || existing.video || '',
          images: mergedImages,
          image: mergedImages[0] || existing.image || 'assets/work-drone.jpg'
        };
      }
    } else {
      if (!files.length && !videoUrlInput) return;
      const newWork = {
        id: 'work-' + Date.now(),
        title: document.getElementById('newWorkTitle').value.trim(),
        category: cat,
        badgeClass: meta.cls,
        badgeLabel: meta.label,
        year: document.getElementById('newWorkYear').value.trim() || '2026',
        engine: document.getElementById('newWorkEngine').value.trim(),
        polycount: uploadedVideo || videoUrlInput ? 'Video Reel / Turntable' : `${Math.max(1, uploadedImages.length)} Image(s)`,
        lighting: 'Artist Showcase',
        desc: document.getElementById('newWorkDesc').value.trim(),
        image: uploadedImages[0] || 'assets/work-drone.jpg',
        images: uploadedImages,
        video: uploadedVideo,
        videoUrl: videoUrlInput,
        url: document.getElementById('newWorkUrl').value.trim(),
        palette: ['#254EDB', '#C8963E', '#136F63', '#D95D39'],
        custom: true
      };
      state.projects.unshift(newWork);
    }

    saveState();
    renderWorks();
    e.target.reset();
    editingWorkId = null;
    editingWorkImages = [];
    addProjectModal.hidden = true;
  });

  // ===== TIMELINE CRUD (EXPERIENCE & EDUCATION) =====
  const timelineEl = document.getElementById('experienceTimeline');
  const expModal = document.getElementById('expModal');

  function renderTimeline() {
    timelineEl.innerHTML = '';
    state.timeline.forEach((item) => {
      const div = document.createElement('div');
      div.className = 'timeline-item';
      div.innerHTML = `
        <div class="timeline-item-head">
          <span class="timeline-year">${escapeHtml(item.period)}</span>
          <div class="timeline-item-actions admin-only">
            <button type="button" class="mini-action-btn exp-edit-btn">Edit</button>
            <button type="button" class="mini-action-btn exp-del-btn">Delete</button>
          </div>
        </div>
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.desc)}</p>
      `;
      div.querySelector('.exp-edit-btn').addEventListener('click', () => openExpEditor(item.id));
      div.querySelector('.exp-del-btn').addEventListener('click', () => {
        state.timeline = state.timeline.filter((t) => t.id !== item.id);
        saveState();
        renderTimeline();
      });
      timelineEl.appendChild(div);
    });
  }

  function splitPeriodToFields(item) {
    if (
      item &&
      (item.startYear !== undefined ||
        item.endYear !== undefined ||
        item.duration !== undefined ||
        item.location !== undefined)
    ) {
      return {
        startYear: item.startYear || '',
        endYear: item.endYear || '',
        duration: item.duration || '',
        location: item.location || ''
      };
    }
    const raw = (item?.period || '').trim();
    const parts = raw.split('•').map((s) => s.trim()).filter(Boolean);
    const left = parts[0] || '';
    const right = parts.slice(1).join(' • ');

    const rangeMatch = left.match(/^(.+?)\s*[–-]\s*(.+)$/);
    if (rangeMatch) {
      return { startYear: rangeMatch[1].trim(), endYear: rangeMatch[2].trim(), duration: '', location: right };
    }
    if (/^\d+\+?\s*(Years?|Months?)/i.test(left)) {
      return { startYear: '', endYear: '', duration: left, location: right };
    }
    if (/^present$/i.test(left)) {
      return { startYear: '', endYear: 'Present', duration: '', location: right };
    }
    return { startYear: left, endYear: right, duration: '', location: '' };
  }

  function formatPeriodFromFields(startYear, endYear, duration, location) {
    const range = startYear && endYear
      ? `${startYear} – ${endYear}`
      : (startYear || endYear);
    return [range, duration, location].filter(Boolean).join(' • ');
  }

  function openExpEditor(expId = null) {
    editingExpId = expId;
    const form = document.getElementById('expForm');
    form.reset();
    if (expId) {
      const item = state.timeline.find((t) => t.id === expId);
      if (!item) return;
      const parsed = splitPeriodToFields(item);
      document.getElementById('expModalTitle').textContent = 'Edit Experience & Timeline';
      document.getElementById('expStartYearInput').value = parsed.startYear;
      document.getElementById('expEndYearInput').value = parsed.endYear;
      document.getElementById('expDurationInput').value = parsed.duration;
      document.getElementById('expLocationInput').value = parsed.location;
      document.getElementById('expTitleInput').value = item.title;
      document.getElementById('expDescInput').value = item.desc;
    } else {
      document.getElementById('expModalTitle').textContent = 'Add Experience or Education';
    }
    expModal.hidden = false;
  }

  document.getElementById('openAddExpBtn').addEventListener('click', () => openExpEditor(null));
  document.getElementById('expModalClose').addEventListener('click', () => { expModal.hidden = true; });
  expModal.addEventListener('click', (e) => { if (e.target === expModal) expModal.hidden = true; });
  document.getElementById('expForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const startYear = document.getElementById('expStartYearInput').value.trim();
    const endYear = document.getElementById('expEndYearInput').value.trim();
    const duration = document.getElementById('expDurationInput').value.trim();
    const location = document.getElementById('expLocationInput').value.trim();
    const period = formatPeriodFromFields(startYear, endYear, duration, location) || 'Present';
    const title = document.getElementById('expTitleInput').value.trim();
    const desc = document.getElementById('expDescInput').value.trim();
    if (editingExpId) {
      const idx = state.timeline.findIndex((t) => t.id === editingExpId);
      if (idx !== -1) state.timeline[idx] = { ...state.timeline[idx], period, startYear, endYear, duration, location, title, desc };
    } else {
      state.timeline.unshift({ id: 'exp-' + Date.now(), period, startYear, endYear, duration, location, title, desc });
    }
    saveState();
    renderTimeline();
    expModal.hidden = true;
  });

  // ===== DISCIPLINES & PIPELINE (CRAFT) EDITOR =====
  const craftGrid = document.getElementById('craftGrid');
  const craftModal = document.getElementById('craftModal');

  function renderCraft() {
    if (!craftGrid) return;
    craftGrid.innerHTML = '';
    state.craft.forEach((item, idx) => {
      const numLabel = String(idx + 1).padStart(2, '0');
      const card = document.createElement('div');
      card.className = `craft-card ${item.accent || 'accent-cobalt'} tilt-card`;
      card.innerHTML = `
        <div class="craft-card-head">
          <span class="craft-num">${numLabel}</span>
          <div class="timeline-item-actions admin-only">
            <button type="button" class="mini-action-btn craft-edit-btn">Edit</button>
            <button type="button" class="mini-action-btn craft-del-btn">Delete</button>
          </div>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.desc)}</p>
        <span class="craft-tags">${escapeHtml(item.tags)}</span>
      `;
      card.querySelector('.craft-edit-btn').addEventListener('click', () => openCraftEditor(item.id));
      card.querySelector('.craft-del-btn').addEventListener('click', () => {
        state.craft = state.craft.filter((c) => c.id !== item.id);
        saveState();
        renderCraft();
      });
      attachTilt(card, 4);
      craftGrid.appendChild(card);
    });
  }

  function openCraftEditor(craftId = null) {
    editingCraftId = craftId;
    const form = document.getElementById('craftForm');
    form.reset();
    if (craftId) {
      const item = state.craft.find((c) => c.id === craftId);
      if (!item) return;
      document.getElementById('craftModalTitle').textContent = 'Edit Discipline & Pipeline';
      document.getElementById('craftTitleInput').value = item.title;
      document.getElementById('craftAccentInput').value = item.accent || 'accent-cobalt';
      document.getElementById('craftDescInput').value = item.desc;
      document.getElementById('craftTagsInput').value = item.tags;
    } else {
      document.getElementById('craftModalTitle').textContent = 'Add Discipline & Pipeline';
    }
    craftModal.hidden = false;
  }

  document.getElementById('openAddCraftBtn')?.addEventListener('click', () => openCraftEditor(null));
  document.getElementById('craftModalClose')?.addEventListener('click', () => { craftModal.hidden = true; });
  craftModal?.addEventListener('click', (e) => { if (e.target === craftModal) craftModal.hidden = true; });
  document.getElementById('craftForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('craftTitleInput').value.trim();
    const accent = document.getElementById('craftAccentInput').value;
    const desc = document.getElementById('craftDescInput').value.trim();
    const tags = document.getElementById('craftTagsInput').value.trim();
    if (!title || !desc) return;

    if (editingCraftId) {
      const idx = state.craft.findIndex((c) => c.id === editingCraftId);
      if (idx !== -1) state.craft[idx] = { ...state.craft[idx], title, accent, desc, tags };
    } else {
      state.craft.push({ id: 'craft-' + Date.now(), accent, title, desc, tags });
    }
    saveState();
    renderCraft();
    craftModal.hidden = true;
  });

  // ===== RESUME UPLOAD, PREVIEW & DOWNLOAD =====
  const resumeFileName = document.getElementById('resumeFileName');
  const previewResumeBtn = document.getElementById('previewResumeBtn');
  const downloadResumeLink = document.getElementById('downloadResumeLink');
  const resumeModal = document.getElementById('resumeModal');

  function renderResumeStatus() {
    const r = state.resume;
    if (r && (r.dataUrl || resumeSessionUrl)) {
      const href = r.dataUrl || resumeSessionUrl;
      resumeFileName.textContent = `Attached: ${r.name}`;
      previewResumeBtn.disabled = false;
      downloadResumeLink.href = href;
      downloadResumeLink.download = r.name;
      downloadResumeLink.classList.remove('is-disabled');
    } else {
      resumeFileName.textContent = 'No PDF attached yet — showing studio CV summary';
      previewResumeBtn.disabled = true;
      downloadResumeLink.classList.add('is-disabled');
    }
  }

  document.getElementById('resumeUploadInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (resumeSessionUrl) URL.revokeObjectURL(resumeSessionUrl);
    resumeSessionUrl = URL.createObjectURL(file);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = file.size <= 2_400_000 ? String(reader.result) : '';
      state.resume = { name: file.name, type: file.type, dataUrl };
      saveState();
      renderResumeStatus();
    };
    reader.readAsDataURL(file);
  });

  previewResumeBtn.addEventListener('click', () => {
    const r = state.resume;
    if (!r) return;
    const src = r.dataUrl || resumeSessionUrl;
    if (!src) return;
    const container = document.getElementById('resumePreviewContainer');
    if (r.type.startsWith('image/')) {
      container.innerHTML = `<img src="${src}" alt="Resume Preview" />`;
    } else {
      container.innerHTML = `<iframe src="${src}" title="Resume PDF Preview"></iframe>`;
    }
    resumeModal.hidden = false;
  });

  document.getElementById('resumeModalClose').addEventListener('click', () => { resumeModal.hidden = true; });
  resumeModal.addEventListener('click', (e) => { if (e.target === resumeModal) resumeModal.hidden = true; });

  // ===== EXTERNAL PORTFOLIO LINKS HUB =====
  const linksGrid = document.getElementById('externalLinksGrid');
  const contactSocialPills = document.getElementById('contactSocialPills');
  const quickAddLinkForm = document.getElementById('quickAddLinkForm');

  function renderLinks() {
    linksGrid.innerHTML = '';
    contactSocialPills.innerHTML = '';

    state.links.forEach((lnk) => {
      const row = document.createElement('div');
      row.className = 'external-link-card';
      row.innerHTML = `
        <a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener" class="external-link-main">
          <strong>${escapeHtml(lnk.title)} ↗</strong>
          <span class="external-link-url">${escapeHtml(lnk.url)}</span>
        </a>
        <div class="external-link-actions">
          <span class="link-tag-pill">${escapeHtml(lnk.tag || 'Portfolio')}</span>
          <button class="mini-action-btn edit-link-btn admin-only" type="button" title="Edit Link">Edit</button>
          <button class="remove-link-btn admin-only" type="button" title="Remove Link" aria-label="Remove Link">✕</button>
        </div>
      `;
      row.querySelector('.edit-link-btn').addEventListener('click', () => {
        editingLinkId = lnk.id;
        document.getElementById('newLinkTitle').value = lnk.title || '';
        document.getElementById('newLinkUrl').value = lnk.url || '';
        document.getElementById('newLinkTag').value = lnk.tag || '';
        quickAddLinkForm.hidden = false;
        document.getElementById('newLinkTitle').focus();
      });
      row.querySelector('.remove-link-btn').addEventListener('click', () => {
        state.links = state.links.filter((item) => item.id !== lnk.id);
        saveState();
        renderLinks();
      });
      linksGrid.appendChild(row);

      const pill = document.createElement('a');
      pill.href = lnk.url;
      pill.target = '_blank';
      pill.rel = 'noopener';
      pill.className = 'social-pill';
      pill.textContent = lnk.title;
      contactSocialPills.appendChild(pill);
    });
  }

  document.getElementById('toggleAddLinkBtn').addEventListener('click', () => {
    editingLinkId = null;
    quickAddLinkForm.reset();
    quickAddLinkForm.hidden = !quickAddLinkForm.hidden;
  });

  quickAddLinkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('newLinkTitle').value.trim();
    const url = document.getElementById('newLinkUrl').value.trim();
    const tag = document.getElementById('newLinkTag').value.trim() || 'Website';
    if (!title || !url) return;

    if (editingLinkId) {
      const idx = state.links.findIndex((item) => item.id === editingLinkId);
      if (idx !== -1) state.links[idx] = { ...state.links[idx], title, url, tag };
    } else {
      state.links.push({ id: 'lnk-' + Date.now(), title, url, tag });
    }
    editingLinkId = null;
    saveState();
    renderLinks();
    e.target.reset();
    quickAddLinkForm.hidden = true;
  });

  // ===== COPY CONTACT DETAILS & FORM =====
  document.querySelectorAll('.copy-mini-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        const prev = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = prev; }, 1400);
      } catch {
        btn.textContent = 'Selected';
      }
    });
  });

  document.getElementById('commissionForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const feedback = document.getElementById('formFeedback');
    const submitBtn = form.querySelector('button[type="submit"]');
    const targetEmail = state.profile.contactEmail;
    const senderName = String(data.get('name') || '').trim();
    const senderEmail = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    submitBtn.disabled = true;
    feedback.textContent = `Sending message to ${targetEmail}...`;

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          _replyto: senderEmail,
          message,
          _subject: `New 3D Portfolio Inquiry from ${senderName} — Karthick_MS`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const result = await response.json().catch(() => ({}));
      const msgLower = String(result.message || '').toLowerCase();
      if (response.ok && (result.success === true || result.success === 'true')) {
        feedback.textContent = `Message sent directly to ${targetEmail}!`;
        form.reset();
      } else if (response.ok && msgLower.includes('activat')) {
        feedback.textContent = `Activation email sent to ${targetEmail}! Open Gmail and click "Activate Form" once to receive all inquiries directly.`;
        form.reset();
      } else {
        throw new Error(result.message || 'Email relay unavailable');
      }
    } catch {
      const subject = encodeURIComponent(`3D Commission Inquiry from ${senderName}`);
      const body = encodeURIComponent(`Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${message}`);
      feedback.innerHTML = `Could not reach email relay from this session — <a href="mailto:${escapeHtml(targetEmail)}?subject=${subject}&body=${body}" style="text-decoration:underline">click here to send directly via your Email app</a>.`;
    } finally {
      submitBtn.disabled = false;
    }
  });

  // ===== ALL-IN-ONE CUSTOMIZER DRAWER =====
  const customizerDrawer = document.getElementById('customizerDrawer');
  function openCustomizer() {
    const p = state.profile;
    document.getElementById('custBrandName').value = p.brandName;
    document.getElementById('custArtistName').value = p.artistName;
    document.getElementById('custRoleTag').value = p.roleTag;
    document.getElementById('custBadge').value = p.availabilityBadge || '';
    document.getElementById('custMetric1Value').value = p.metric1Value || '3+ Yrs';
    document.getElementById('custMetric1Label').value = p.metric1Label || '3D Generalist Experience';
    document.getElementById('custMetric2Value').value = p.metric2Value || 'GLB / UE5';
    document.getElementById('custMetric2Label').value = p.metric2Label || 'Real-World & Real-Time';
    document.getElementById('custMetric3Value').value = p.metric3Value || 'VFX • Lookdev';
    document.getElementById('custMetric3Label').value = p.metric3Label || 'Modeling to Post-Production';
    document.getElementById('custHeroBio').value = p.heroBio;
    document.getElementById('custEmail').value = p.contactEmail;
    document.getElementById('custPhone').value = p.contactPhone;
    document.getElementById('custLocation').value = p.contactLocation;
    document.getElementById('custResumeSummary').value = p.resumeSummary;
    customizerDrawer.hidden = false;
  }

  document.getElementById('openCustomizerBtn').addEventListener('click', openCustomizer);
  document.getElementById('editHeroStatsBtn')?.addEventListener('click', openCustomizer);
  document.getElementById('closeCustomizerBtn').addEventListener('click', () => { customizerDrawer.hidden = true; });
  customizerDrawer.addEventListener('click', (e) => { if (e.target === customizerDrawer) customizerDrawer.hidden = true; });

  document.getElementById('customizerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.profile.brandName = document.getElementById('custBrandName').value.trim() || DEFAULT_PROFILE.brandName;
    state.profile.artistName = document.getElementById('custArtistName').value.trim() || DEFAULT_PROFILE.artistName;
    state.profile.roleTag = document.getElementById('custRoleTag').value.trim() || DEFAULT_PROFILE.roleTag;
    state.profile.availabilityBadge = document.getElementById('custBadge').value.trim() || DEFAULT_PROFILE.availabilityBadge;
    state.profile.metric1Value = document.getElementById('custMetric1Value').value.trim() || DEFAULT_PROFILE.metric1Value;
    state.profile.metric1Label = document.getElementById('custMetric1Label').value.trim() || DEFAULT_PROFILE.metric1Label;
    state.profile.metric2Value = document.getElementById('custMetric2Value').value.trim() || DEFAULT_PROFILE.metric2Value;
    state.profile.metric2Label = document.getElementById('custMetric2Label').value.trim() || DEFAULT_PROFILE.metric2Label;
    state.profile.metric3Value = document.getElementById('custMetric3Value').value.trim() || DEFAULT_PROFILE.metric3Value;
    state.profile.metric3Label = document.getElementById('custMetric3Label').value.trim() || DEFAULT_PROFILE.metric3Label;
    state.profile.heroBio = document.getElementById('custHeroBio').value.trim() || DEFAULT_PROFILE.heroBio;
    state.profile.contactEmail = document.getElementById('custEmail').value.trim() || DEFAULT_PROFILE.contactEmail;
    state.profile.contactPhone = document.getElementById('custPhone').value.trim() || DEFAULT_PROFILE.contactPhone;
    state.profile.contactLocation = document.getElementById('custLocation').value.trim() || DEFAULT_PROFILE.contactLocation;
    state.profile.resumeSummary = document.getElementById('custResumeSummary').value.trim() || DEFAULT_PROFILE.resumeSummary;
    saveState();
    renderProfile();
    customizerDrawer.hidden = true;
  });

  document.getElementById('resetPortfolioBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    renderProfile();
    renderTimeline();
    renderCraft();
    renderWorks();
    renderLinks();
    renderResumeStatus();
    activateShowcaseModel(state.activeShowcaseId || DEFAULT_ACTIVE_SHOWCASE);
    applyHdriPreset(state.activeHdri || DEFAULT_ACTIVE_HDRI, false);
    customizerDrawer.hidden = true;
  });

  // Global Escape handler for open modals & customizer drawer
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (workModal && !workModal.hidden) closeWorkModal();
    const resModal = document.getElementById('resumeModal');
    if (resModal && !resModal.hidden) resModal.hidden = true;
    if (addProjectModal && !addProjectModal.hidden) addProjectModal.hidden = true;
    if (expModal && !expModal.hidden) expModal.hidden = true;
    if (craftModal && !craftModal.hidden) craftModal.hidden = true;
    if (glbModal && !glbModal.hidden) glbModal.hidden = true;
    if (publishModal && !publishModal.hidden) publishModal.hidden = true;
    if (customizerDrawer && !customizerDrawer.hidden) customizerDrawer.hidden = true;
  });

  // ===== REAL-TIME 3D & BINARY .GLB VIEWER ENGINE (PRO STUDIO UPGRADE) =====
  const canvas = document.getElementById('studioCanvas');
  const ctx = canvas.getContext('2d');
  const modelViewer = document.getElementById('glbModelViewer');
  const viewportDropZone = document.getElementById('viewportDropZone');

  let activeMeshKey = 'drone';
  let activeShader = 'jewel';
  let activeStage = 'midnight';
  let wireOverlay = false;
  let showGrid = true;
  let useModelViewer = false;
  let customGlbMesh = null;
  let envLightAngle = 0.0;
  let exposure = 0.76;
  const HDRI_PRESETS = [
    { id: 'studio', label: 'Studio Softbox', url: 'assets/models/polyhaven-studio.hdr' },
    { id: 'contrast', label: 'Dark Studio', url: 'assets/models/polyhaven-contrast.hdr' },
    { id: 'warm', label: 'Warm Interior', url: 'assets/models/polyhaven-warm.hdr' },
    { id: 'outdoor', label: 'Sky Daylight', url: 'assets/models/polyhaven-outdoor.hdr' }
  ];
  let HDR_ENV_URL = (HDRI_PRESETS.find((h) => h.id === state.activeHdri) || HDRI_PRESETS[0]).url;

  function applyHdriPreset(hdriId, announceHint = false) {
    const preset = HDRI_PRESETS.find((h) => h.id === hdriId) || HDRI_PRESETS[0];
    state.activeHdri = preset.id;
    HDR_ENV_URL = preset.url;
    if (modelViewer) {
      modelViewer.setAttribute('environment-image', preset.url);
    }
    document.querySelectorAll('#hdriPresetPills [data-hdri]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.hdri === preset.id);
    });
    if (announceHint) {
      const hintEl = document.getElementById('viewportHint');
      if (hintEl) {
        hintEl.textContent = `HDRI: ${preset.label} • Alt + Left-Drag to rotate lighting`;
      }
    }
  }

  document.querySelectorAll('#hdriPresetPills [data-hdri]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyHdriPreset(btn.dataset.hdri, true);
      saveState();
    });
  });

  function findModelViewerScene() {
    if (!modelViewer) return null;
    const syms = Object.getOwnPropertySymbols(modelViewer);
    for (const s of syms) {
      const val = modelViewer[s];
      if (val && typeof val === 'object' && (val.isScene || val.environment !== undefined || val.shadow !== undefined)) {
        return val;
      }
    }
    return null;
  }

  function applyEnvLightingRotation(angleRad) {
    envLightAngle = angleRad;
    const scene = findModelViewerScene();
    if (scene && scene.environmentRotation) {
      scene.environmentRotation.y = angleRad;
      if (typeof scene.queueRender === 'function') scene.queueRender();
    }
    // Also rotate built-in canvas light direction smoothly
    const deg = Math.round((((angleRad * 180) / Math.PI) % 360 + 360) % 360);
    const hintEl = document.getElementById('viewportHint');
    if (hintEl) {
      hintEl.textContent = `Studio Lighting Angle: ${deg}° • Alt + Left-Drag to adjust reflections`;
    }
  }

  function applySketchfabPbrNormalization() {
    const mats = modelViewer?.model?.materials;
    if (!mats || !mats.length) return;
    mats.forEach((mat) => {
      const pbr = mat.pbrMetallicRoughness;
      if (!pbr || pbr.baseColorTexture || pbr.metallicRoughnessTexture) return;
      // glTF 2.0 defaults omitted metallicFactor/roughnessFactor to 1.0 / 1.0; restore untextured metals
      if (pbr.metallicFactor >= 0.95 && pbr.roughnessFactor >= 0.95) {
        const [r, g, b, a] = pbr.baseColorFactor || [0.5, 0.5, 0.5, 1];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const chroma = maxC - minC;
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

        if (chroma > 0.05) {
          // Glossy industrial painted armor / decals (safety orange, olive, tan, cables)
          pbr.setMetallicFactor(0.18);
          pbr.setRoughnessFactor(0.25);
        } else if (lum > 0.24) {
          // Bright brushed steel / silver mechanical struts & headlamps
          pbr.setMetallicFactor(0.78);
          pbr.setRoughnessFactor(0.22);
        } else {
          // Dark gunmetal frame & mechanical legs: satin graphite-steel sheen matching Sketchfab
          if (lum < 0.09) {
            pbr.setBaseColorFactor([
              Math.min(1, r * 1.85 + 0.145),
              Math.min(1, g * 1.85 + 0.155),
              Math.min(1, b * 1.85 + 0.175),
              a
            ]);
          }
          pbr.setMetallicFactor(0.48);
          pbr.setRoughnessFactor(0.28);
        }
      }
    });
    applyEnvLightingRotation(envLightAngle);
  }

  modelViewer?.addEventListener('load', () => {
    applySketchfabPbrNormalization();
    if (activeShowcaseModel) {
      const hintEl = document.getElementById('viewportHint');
      if (hintEl) {
        hintEl.textContent = `${activeShowcaseModel.title} • Drag to rotate 360° • Alt + Left-Drag to rotate lighting`;
      }
    }
  });

  modelViewer?.addEventListener('model-visibility', (ev) => {
    if (ev?.detail?.visible && activeShowcaseModel) {
      const hintEl = document.getElementById('viewportHint');
      if (hintEl && hintEl.textContent.startsWith('Loading ')) {
        hintEl.textContent = `${activeShowcaseModel.title} • Drag to rotate 360° • Alt + Left-Drag to rotate lighting`;
      }
    }
  });

  modelViewer?.addEventListener('error', () => {
    const hintEl = document.getElementById('viewportHint');
    if (hintEl) {
      hintEl.textContent = 'Could not load 3D mesh file — verify it is a self-contained .glb or embedded .gltf';
    }
  });
  const DEFAULT_SHOWCASE_ORBIT = '-45deg 75deg auto';
  let autoRotate = true;
  let zoom = 1.05;
  let rotX = 0.26;
  let rotY = -Math.PI / 4;

  function resetShowcaseCameraView(immediate = false) {
    rotX = 0.26;
    rotY = -Math.PI / 4;
    zoom = 1.05;
    if (modelViewer) {
      modelViewer.resetTurntableRotation?.(0);
      modelViewer.cameraTarget = 'auto auto auto';
      modelViewer.cameraOrbit = DEFAULT_SHOWCASE_ORBIT;
      modelViewer.fieldOfView = 'auto';
      if (immediate) {
        modelViewer.jumpCameraToGoal?.();
      }
    }
  }
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let fpsCount = 0;
  let fpsLastTs = performance.now();

  const CLASSIC_FACE_COLORS = [
    [37, 78, 219],   // Cobalt
    [217, 93, 57],   // Terracotta
    [200, 150, 62],  // Antique Gold
    [19, 111, 99],   // Emerald
    [109, 40, 217]   // Amethyst
  ];

  function createIcosahedron() {
    const t = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]
    ].map((v) => {
      const len = Math.hypot(v[0], v[1], v[2]);
      return [v[0] / len, v[1] / len, v[2] / len];
    });

    const faces = [
      [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
      [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
      [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
    ];

    // Subdivide once for jewel richness
    const verts = [...rawVerts];
    const midCache = new Map();
    function getMid(a, b) {
      const key = a < b ? `${a}_${b}` : `${b}_${a}`;
      if (midCache.has(key)) return midCache.get(key);
      const va = verts[a], vb = verts[b];
      const mx = (va[0] + vb[0]) * 0.5;
      const my = (va[1] + vb[1]) * 0.5;
      const mz = (va[2] + vb[2]) * 0.5;
      const len = Math.hypot(mx, my, mz);
      const idx = verts.length;
      verts.push([mx / len, my / len, mz / len]);
      midCache.set(key, idx);
      return idx;
    }

    const subFaces = [];
    faces.forEach(([a, b, c]) => {
      const ab = getMid(a, b);
      const bc = getMid(b, c);
      const ca = getMid(c, a);
      subFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    });

    return { name: 'classic_jewel_icosahedron.glb', verts, faces: subFaces };
  }

  function createTorus(majorSeg = 26, minorSeg = 14, R = 0.78, r = 0.3) {
    const verts = [];
    const faces = [];
    for (let i = 0; i < majorSeg; i++) {
      const u = (i / majorSeg) * Math.PI * 2;
      for (let j = 0; j < minorSeg; j++) {
        const v = (j / minorSeg) * Math.PI * 2;
        const x = (R + r * Math.cos(v)) * Math.cos(u);
        const y = r * Math.sin(v);
        const z = (R + r * Math.cos(v)) * Math.sin(u);
        verts.push([x, y, z]);
      }
    }
    for (let i = 0; i < majorSeg; i++) {
      const nextI = (i + 1) % majorSeg;
      for (let j = 0; j < minorSeg; j++) {
        const nextJ = (j + 1) % minorSeg;
        const a = i * minorSeg + j;
        const b = nextI * minorSeg + j;
        const c = nextI * minorSeg + nextJ;
        const d = i * minorSeg + nextJ;
        faces.push([a, b, c], [a, c, d]);
      }
    }
    return { name: 'classical_torus_sculpture.glb', verts, faces };
  }

  function createObelisk() {
    const verts = [
      [0, 1.15, 0],
      [-0.28, 0.65, 0.28], [0.28, 0.65, 0.28], [0.28, 0.65, -0.28], [-0.28, 0.65, -0.28],
      [-0.45, -0.95, 0.45], [0.45, -0.95, 0.45], [0.45, -0.95, -0.45], [-0.45, -0.95, -0.45],
      [-0.65, -1.12, 0.65], [0.65, -1.12, 0.65], [0.65, -1.12, -0.65], [-0.65, -1.12, -0.65]
    ];
    const faces = [
      [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
      [1, 5, 6], [1, 6, 2], [2, 6, 7], [2, 7, 3],
      [3, 7, 8], [3, 8, 4], [4, 8, 5], [4, 5, 1],
      [5, 9, 10], [5, 10, 6], [6, 10, 11], [6, 11, 7],
      [7, 11, 12], [7, 12, 8], [8, 12, 9], [8, 9, 5],
      [9, 12, 11], [9, 11, 10]
    ];
    return { name: 'architectural_obelisk.glb', verts, faces };
  }

  function createDroneMesh() {
    const verts = [];
    const faces = [];

    function addBox(cx, cy, cz, hx, hy, hz, yaw = 0) {
      const base = verts.length;
      const cos = Math.cos(yaw), sin = Math.sin(yaw);
      const corners = [
        [-hx, -hy, -hz], [hx, -hy, -hz], [hx, hy, -hz], [-hx, hy, -hz],
        [-hx, -hy, hz],  [hx, -hy, hz],  [hx, hy, hz],  [-hx, hy, hz]
      ];
      corners.forEach(([x, y, z]) => {
        verts.push([cx + x * cos - z * sin, cy + y, cx * 0 + cz + x * sin + z * cos]);
      });
      const boxFaces = [
        [0, 2, 1], [0, 3, 2], [4, 5, 6], [4, 6, 7],
        [0, 1, 5], [0, 5, 4], [2, 3, 7], [2, 7, 6],
        [1, 2, 6], [1, 6, 5], [3, 0, 4], [3, 4, 7]
      ];
      boxFaces.forEach(([a, b, c]) => faces.push([base + a, base + b, base + c]));
    }

    function addDisc(cx, cy, cz, radius, thick = 0.03, segs = 12) {
      const topCenter = verts.length;
      verts.push([cx, cy + thick, cz]);
      const botCenter = verts.length;
      verts.push([cx, cy - thick, cz]);
      const ringStart = verts.length;
      for (let i = 0; i < segs; i++) {
        const ang = (i / segs) * Math.PI * 2;
        const x = cx + Math.cos(ang) * radius;
        const z = cz + Math.sin(ang) * radius;
        verts.push([x, cy + thick, z], [x, cy - thick, z]);
      }
      for (let i = 0; i < segs; i++) {
        const next = (i + 1) % segs;
        const t1 = ringStart + i * 2;
        const b1 = t1 + 1;
        const t2 = ringStart + next * 2;
        const b2 = t2 + 1;
        faces.push([topCenter, t2, t1], [botCenter, b1, b2], [t1, t2, b2], [t1, b2, b1]);
      }
    }

    // Central fuselage + top canopy + underbelly camera gimbal + lens barrel + landing skids
    addBox(0, 0.04, 0, 0.26, 0.11, 0.44, 0);
    addBox(0, 0.16, -0.04, 0.18, 0.06, 0.28, 0);
    addBox(0, -0.13, 0.22, 0.11, 0.09, 0.13, 0);
    addBox(0, -0.14, 0.36, 0.07, 0.07, 0.05, 0);
    addBox(-0.22, -0.22, 0, 0.025, 0.02, 0.38, 0);
    addBox(0.22, -0.22, 0, 0.025, 0.02, 0.38, 0);
    addBox(-0.22, -0.1, 0.18, 0.02, 0.11, 0.02, 0);
    addBox(-0.22, -0.1, -0.18, 0.02, 0.11, 0.02, 0);
    addBox(0.22, -0.1, 0.18, 0.02, 0.11, 0.02, 0);
    addBox(0.22, -0.1, -0.18, 0.02, 0.11, 0.02, 0);

    // 4 diagonal arms, motor pods, rotors & cross blades
    const mounts = [
      [0.58, 0.08, 0.58, Math.PI * 0.25],
      [-0.58, 0.08, 0.58, -Math.PI * 0.25],
      [0.58, 0.08, -0.58, -Math.PI * 0.25],
      [-0.58, 0.08, -0.58, Math.PI * 0.25]
    ];
    mounts.forEach(([mx, my, mz, yaw]) => {
      addBox(mx * 0.52, my - 0.02, mz * 0.52, 0.42, 0.035, 0.045, yaw);
      addBox(mx, my + 0.03, mz, 0.07, 0.07, 0.07, 0);
      addDisc(mx, my + 0.11, mz, 0.32, 0.014, 14);
      addBox(mx, my + 0.135, mz, 0.3, 0.008, 0.028, yaw);
      addBox(mx, my + 0.135, mz, 0.3, 0.008, 0.028, yaw + Math.PI * 0.5);
    });

    return { name: 'valkyrie_cinema_drone.glb', verts, faces };
  }

  const MESH_CACHE = {
    drone: createDroneMesh(),
    gem: createIcosahedron(),
    torus: createTorus(),
    monolith: createObelisk()
  };

  // Build an authentic binary glTF 2.0 (.glb) file in memory for testing / sample inspection
  function buildSampleGlbBlob() {
    const mesh = MESH_CACHE.drone;
    const posArray = new Float32Array(mesh.verts.length * 3);
    let min = [Infinity, Infinity, Infinity];
    let max = [-Infinity, -Infinity, -Infinity];
    mesh.verts.forEach((v, i) => {
      posArray[i * 3] = v[0];
      posArray[i * 3 + 1] = v[1];
      posArray[i * 3 + 2] = v[2];
      for (let k = 0; k < 3; k++) {
        min[k] = Math.min(min[k], v[k]);
        max[k] = Math.max(max[k], v[k]);
      }
    });
    const idxArray = new Uint16Array(mesh.faces.length * 3);
    mesh.faces.forEach((f, i) => {
      idxArray[i * 3] = f[0];
      idxArray[i * 3 + 1] = f[1];
      idxArray[i * 3 + 2] = f[2];
    });

    const posByteLen = posArray.byteLength;
    const idxByteLen = idxArray.byteLength;
    const binLenRaw = posByteLen + idxByteLen;
    const binLen = Math.ceil(binLenRaw / 4) * 4;
    const binBuf = new Uint8Array(binLen);
    binBuf.set(new Uint8Array(posArray.buffer), 0);
    binBuf.set(new Uint8Array(idxArray.buffer), posByteLen);

    const gltf = {
      asset: { version: '2.0', generator: 'Karthick_MS GLB Builder' },
      scene: 0,
      scenes: [{ nodes: [0] }],
      nodes: [{ mesh: 0 }],
      materials: [{
        pbrMetallicRoughness: {
          baseColorFactor: [0.18, 0.35, 0.88, 1.0],
          metallicFactor: 0.35,
          roughnessFactor: 0.25
        }
      }],
      meshes: [{
        primitives: [{
          attributes: { POSITION: 0 },
          indices: 1,
          material: 0
        }]
      }],
      buffers: [{ byteLength: binLen }],
      bufferViews: [
        { buffer: 0, byteOffset: 0, byteLength: posByteLen, target: 34962 },
        { buffer: 0, byteOffset: posByteLen, byteLength: idxByteLen, target: 34963 }
      ],
      accessors: [
        { bufferView: 0, componentType: 5126, count: mesh.verts.length, type: 'VEC3', min, max },
        { bufferView: 1, componentType: 5123, count: idxArray.length, type: 'SCALAR' }
      ]
    };

    const enc = new TextEncoder();
    const jsonBytesRaw = enc.encode(JSON.stringify(gltf));
    const jsonLen = Math.ceil(jsonBytesRaw.length / 4) * 4;
    const jsonBuf = new Uint8Array(jsonLen);
    jsonBuf.fill(0x20); // space padding for GLB JSON chunk
    jsonBuf.set(jsonBytesRaw, 0);

    const totalLen = 12 + 8 + jsonLen + 8 + binLen;
    const out = new ArrayBuffer(totalLen);
    const dv = new DataView(out);
    dv.setUint32(0, 0x46546c67, true); // 'glTF'
    dv.setUint32(4, 2, true);
    dv.setUint32(8, totalLen, true);
    dv.setUint32(12, jsonLen, true);
    dv.setUint32(16, 0x4E4F534A, true); // 'JSON'
    new Uint8Array(out, 20, jsonLen).set(jsonBuf);
    const binHeaderOffset = 20 + jsonLen;
    dv.setUint32(binHeaderOffset, binLen, true);
    dv.setUint32(binHeaderOffset + 4, 0x004E4942, true); // 'BIN\0'
    new Uint8Array(out, binHeaderOffset + 8, binLen).set(binBuf);

    return new Blob([out], { type: 'model/gltf-binary' });
  }

  // Zero-dependency binary .GLB parser so uploaded .glb files render even offline
  function parseGlbBinary(arrayBuffer, filename) {
    const dv = new DataView(arrayBuffer);
    if (dv.byteLength < 20 || dv.getUint32(0, true) !== 0x46546c67) {
      throw new Error('Not a valid binary .glb file');
    }
    let offset = 12;
    let json = null;
    let binStart = 0;
    while (offset + 8 <= dv.byteLength) {
      const chunkLen = dv.getUint32(offset, true);
      const chunkType = dv.getUint32(offset + 4, true);
      if (chunkType === 0x4E4F534A) {
        const jsonText = new TextDecoder().decode(new Uint8Array(arrayBuffer, offset + 8, chunkLen));
        json = JSON.parse(jsonText);
      } else if (chunkType === 0x004E4942) {
        binStart = offset + 8;
      }
      offset += 8 + chunkLen;
    }
    if (!json || !binStart || !json.meshes?.length) {
      throw new Error('GLB lacks mesh geometry');
    }

    const verts = [];
    const faces = [];
    const accessors = json.accessors || [];
    const bufferViews = json.bufferViews || [];

    json.meshes.forEach((mesh) => {
      (mesh.primitives || []).forEach((prim) => {
        if (prim.attributes?.POSITION === undefined) return;
        const posAcc = accessors[prim.attributes.POSITION];
        const posView = bufferViews[posAcc.bufferView];
        const posOffset = binStart + (posView.byteOffset || 0) + (posAcc.byteOffset || 0);
        const stride = posView.byteStride || 12;
        const baseVert = verts.length;

        for (let i = 0; i < posAcc.count; i++) {
          const p = posOffset + i * stride;
          verts.push([dv.getFloat32(p, true), dv.getFloat32(p + 4, true), dv.getFloat32(p + 8, true)]);
        }

        if (prim.indices !== undefined) {
          const idxAcc = accessors[prim.indices];
          const idxView = bufferViews[idxAcc.bufferView];
          const idxOffset = binStart + (idxView.byteOffset || 0) + (idxAcc.byteOffset || 0);
          const readIdx = (k) => {
            if (idxAcc.componentType === 5121) return dv.getUint8(idxOffset + k);
            if (idxAcc.componentType === 5123) return dv.getUint16(idxOffset + k * 2, true);
            return dv.getUint32(idxOffset + k * 4, true);
          };
          for (let i = 0; i + 2 < idxAcc.count; i += 3) {
            faces.push([baseVert + readIdx(i), baseVert + readIdx(i + 1), baseVert + readIdx(i + 2)]);
          }
        } else {
          for (let i = 0; i + 2 < posAcc.count; i += 3) {
            faces.push([baseVert + i, baseVert + i + 1, baseVert + i + 2]);
          }
        }
      });
    });

    if (!verts.length) throw new Error('No vertices found');

    // Normalize & center geometry into [-1, 1]
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    verts.forEach(([x, y, z]) => {
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z);
    });
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    const scale = 1.8 / Math.max(maxX - minX, maxY - minY, maxZ - minZ, 0.0001);
    const normVerts = verts.map(([x, y, z]) => [(x - cx) * scale, (y - cy) * scale, (z - cz) * scale]);

    return { name: filename, verts: normVerts, faces };
  }

  let activeShowcaseModel = null;
  let currentModelViewerSrc = '';

  function activeMesh() {
    if (activeMeshKey === 'custom-glb' && customGlbMesh) return customGlbMesh;
    return MESH_CACHE[activeMeshKey] || MESH_CACHE.gem;
  }

  function updateTelemetry() {
    const titleEl = document.getElementById('viewportModelTitle');
    const badgeTitleEl = document.getElementById('sketchfabModelTitle');
    const vertsEl = document.getElementById('telemetryVerts');
    const facesEl = document.getElementById('telemetryFaces');
    const modeEl = document.getElementById('telemetryMode');

    if (useModelViewer && activeShowcaseModel) {
      const label = activeShowcaseModel.title || activeShowcaseModel.filename || '3D Showcase Model';
      if (titleEl) titleEl.textContent = label;
      if (badgeTitleEl) badgeTitleEl.textContent = label;
      if (vertsEl) vertsEl.textContent = customGlbMesh ? `VERTS: ${customGlbMesh.verts.length.toLocaleString()}` : 'FORMAT: GLTF / GLB';
      if (facesEl) facesEl.textContent = customGlbMesh ? `FACES: ${customGlbMesh.faces.length.toLocaleString()}` : 'INTERACTIVE 360°';
      if (modeEl) {
        modeEl.textContent = '';
        modeEl.hidden = true;
      }
      return;
    }

    const m = activeMesh();
    if (titleEl) titleEl.textContent = m.name;
    if (badgeTitleEl) badgeTitleEl.textContent = m.name;
    if (vertsEl) vertsEl.textContent = `VERTS: ${m.verts.length.toLocaleString()}`;
    if (facesEl) facesEl.textContent = `FACES: ${m.faces.length.toLocaleString()}`;
    if (modeEl) {
      modeEl.hidden = false;
      modeEl.textContent = `SHADER: ${activeShader.toUpperCase()}`;
    }
  }

  function setViewerMode(enableModelViewer) {
    useModelViewer = enableModelViewer && Boolean(window.customElements?.get('model-viewer'));
    canvas.hidden = useModelViewer;
    modelViewer.hidden = !useModelViewer;
    updateTelemetry();
  }

  const BUILTIN_SHOWCASE_MODELS = [
    { id: 'drone', title: 'Cinema Drone' },
    { id: 'gem', title: 'Jewel Polyhedron' },
    { id: 'torus', title: 'Classic Torus' },
    { id: 'monolith', title: 'Arch Obelisk' }
  ];

  function makeTypedModelBlobUrl(blobOrFile, filename) {
    const lower = (filename || '').toLowerCase();
    const mime = lower.endsWith('.gltf') ? 'model/gltf+json' : 'model/gltf-binary';
    const typedBlob = blobOrFile.type === mime ? blobOrFile : new Blob([blobOrFile], { type: mime });
    return URL.createObjectURL(typedBlob);
  }

  function syncViewerPerformance() {
    if (!modelViewer) return;
    const isCompactMobile = window.matchMedia('(max-width: 960px)').matches || navigator.maxTouchPoints > 0;
    const inFs = Boolean(document.fullscreenElement);
    modelViewer.shadowIntensity = isCompactMobile ? (inFs ? 0.95 : 1.25) : 1.85;
    modelViewer.shadowSoftness = isCompactMobile ? (inFs ? 0.2 : 0.35) : 0.55;
    if ('minimumRenderScale' in modelViewer) {
      modelViewer.minimumRenderScale = isCompactMobile ? (inFs ? 0.58 : 0.72) : 0.9;
    }
  }

  function activateShowcaseModel(id) {
    const customItem = (state.showcaseModels || []).find((m) => m.id === id);
    const hintEl = document.getElementById('viewportHint');
    if (customItem) {
      const srcUrl = customItem.sessionUrl || customItem.src;
      const alreadyLoadedSame =
        state.activeShowcaseId === customItem.id &&
        activeShowcaseModel?.id === customItem.id &&
        useModelViewer &&
        currentModelViewerSrc === srcUrl;

      state.activeShowcaseId = customItem.id;
      activeShowcaseModel = customItem;
      customGlbMesh = null;

      if (alreadyLoadedSame) {
        resetShowcaseCameraView(true);
        if (hintEl) {
          hintEl.textContent = `${customItem.title} • Drag to rotate 360° • Alt + Left-Drag to rotate lighting`;
        }
        renderShowcaseModelPills();
        return;
      }

      if (hintEl) hintEl.textContent = `Loading ${customItem.title}...`;

      const applyCustomViewer = () => {
        if (glbSessionUrl && glbSessionUrl !== srcUrl && glbSessionUrl.startsWith('blob:') && !customItem.sessionUrl) {
          URL.revokeObjectURL(glbSessionUrl);
        }
        if (currentModelViewerSrc && currentModelViewerSrc !== srcUrl) {
          modelViewer.removeAttribute('src');
        }
        currentModelViewerSrc = srcUrl;
        if (customItem.poster) modelViewer.poster = customItem.poster;
        else modelViewer.removeAttribute('poster');
        modelViewer.setAttribute('environment-image', HDR_ENV_URL);
        modelViewer.setAttribute('tone-mapping', 'aces');
        modelViewer.setAttribute('touch-action', 'none');
        modelViewer.setAttribute('min-camera-orbit', 'auto 0deg auto');
        modelViewer.setAttribute('max-camera-orbit', 'auto 180deg auto');
        syncViewerPerformance();
        modelViewer.autoRotate = autoRotate;
        modelViewer.exposure = exposure;
        resetShowcaseCameraView(false);
        modelViewer.setAttribute('src', srcUrl);
        setViewerMode(true);
        if (modelViewer.loaded && hintEl && state.activeShowcaseId === customItem.id) {
          hintEl.textContent = `${customItem.title} • Drag to rotate 360° • Alt + Left-Drag to rotate lighting`;
        }
      };

      if (window.customElements?.get('model-viewer')) {
        applyCustomViewer();
      } else {
        currentModelViewerSrc = srcUrl;
        modelViewer.setAttribute('src', srcUrl);
        if (customItem.poster) modelViewer.poster = customItem.poster;
        // Never flash the fallback Cinema Drone canvas while model-viewer script finishes registering
        useModelViewer = true;
        canvas.hidden = true;
        modelViewer.hidden = false;
        updateTelemetry();
        window.customElements?.whenDefined?.('model-viewer').then(() => {
          if (state.activeShowcaseId === customItem.id) {
            applyCustomViewer();
          }
        });
      }
    } else {
      const visibleBuiltins = BUILTIN_SHOWCASE_MODELS.filter((b) => !(state.hiddenBuiltinModels || []).includes(b.id));
      const builtin = visibleBuiltins.find((b) => b.id === id) || visibleBuiltins[0] || BUILTIN_SHOWCASE_MODELS[0];
      state.activeShowcaseId = builtin.id;
      activeShowcaseModel = null;
      currentModelViewerSrc = '';
      activeMeshKey = builtin.id;
      if (modelViewer) {
        modelViewer.autoRotate = false;
        modelViewer.removeAttribute('src');
      }
      setViewerMode(false);
      if (hintEl) hintEl.textContent = 'Drag to rotate 360° • Scroll to zoom • Alt + Left-Drag to rotate lighting';
    }
    renderShowcaseModelPills();
  }

  function renderShowcaseModelPills() {
    const container = document.getElementById('showcaseModelPills');
    if (!container) return;
    container.innerHTML = '';

    (state.showcaseModels || []).forEach((model) => {
      const wrap = document.createElement('span');
      wrap.className = 'showcase-pill-wrap';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ctrl-pill${state.activeShowcaseId === model.id ? ' active' : ''}`;
      btn.textContent = model.title;
      btn.addEventListener('click', () => {
        activateShowcaseModel(model.id);
        saveState();
      });

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'edit-glb-btn admin-only';
      editBtn.title = 'Edit showcased 3D model';
      editBtn.textContent = '✎';
      editBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        openGlbEditor(model.id);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'remove-glb-btn admin-only';
      delBtn.title = 'Delete showcased 3D model';
      delBtn.textContent = '✕';
      delBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        pendingGlbFiles.delete(model.id);
        idbDeleteGlb(model.id);
        if (model.sessionUrl && model.sessionUrl.startsWith('blob:')) {
          URL.revokeObjectURL(model.sessionUrl);
        }
        state.showcaseModels = state.showcaseModels.filter((m) => m.id !== model.id);
        if (state.activeShowcaseId === model.id) {
          const nextBuiltin = BUILTIN_SHOWCASE_MODELS.find((b) => !(state.hiddenBuiltinModels || []).includes(b.id));
          state.activeShowcaseId = state.showcaseModels[0]?.id || nextBuiltin?.id || 'drone';
        }
        saveState();
        activateShowcaseModel(state.activeShowcaseId);
      });

      wrap.appendChild(btn);
      wrap.appendChild(editBtn);
      wrap.appendChild(delBtn);
      container.appendChild(wrap);
    });

    BUILTIN_SHOWCASE_MODELS.filter((b) => !(state.hiddenBuiltinModels || []).includes(b.id)).forEach((b) => {
      const wrap = document.createElement('span');
      wrap.className = 'showcase-pill-wrap';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ctrl-pill${state.activeShowcaseId === b.id ? ' active' : ''}`;
      btn.textContent = b.title;
      btn.addEventListener('click', () => {
        activateShowcaseModel(b.id);
        saveState();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'remove-glb-btn admin-only';
      delBtn.title = 'Remove model from showcase';
      delBtn.textContent = '✕';
      delBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (!Array.isArray(state.hiddenBuiltinModels)) state.hiddenBuiltinModels = [];
        if (!state.hiddenBuiltinModels.includes(b.id)) state.hiddenBuiltinModels.push(b.id);
        if (state.activeShowcaseId === b.id) {
          const remaining = BUILTIN_SHOWCASE_MODELS.find((x) => !state.hiddenBuiltinModels.includes(x.id));
          state.activeShowcaseId = state.showcaseModels[0]?.id || remaining?.id || 'drone';
        }
        saveState();
        activateShowcaseModel(state.activeShowcaseId);
      });

      wrap.appendChild(btn);
      wrap.appendChild(delBtn);
      container.appendChild(wrap);
    });
  }

  // Admin-only GLB / GLTF Add & Edit Modal
  const glbModal = document.getElementById('glbModal');
  const glbAdminForm = document.getElementById('glbAdminForm');
  const glbFormFeedback = document.getElementById('glbFormFeedback');

  function openGlbEditor(glbId = null) {
    editingGlbId = glbId;
    glbAdminForm?.reset();
    if (glbFormFeedback) glbFormFeedback.textContent = '';
    if (glbId) {
      const existing = (state.showcaseModels || []).find((m) => m.id === glbId);
      if (!existing) return;
      document.getElementById('glbModalTitle').textContent = 'Edit Showcased 3D Model';
      document.getElementById('glbModelTitleInput').value = existing.title || '';
      document.getElementById('glbAdminUrlInput').value =
        existing.src && !existing.src.startsWith('data:') ? existing.src : '';
      document.getElementById('glbSetDefaultInput').checked = state.activeShowcaseId === existing.id;
    } else {
      document.getElementById('glbModalTitle').textContent = 'Add / Change Showcased .GLB Model';
      document.getElementById('glbSetDefaultInput').checked = true;
    }
    glbModal.hidden = false;
  }

  document.getElementById('glbAdminFileInput')?.addEventListener('change', () => {
    const file = document.getElementById('glbAdminFileInput').files?.[0];
    if (file) {
      document.getElementById('glbAdminUrlInput').value = '';
      if (!document.getElementById('glbModelTitleInput').value.trim()) {
        document.getElementById('glbModelTitleInput').value = file.name.replace(/\.(glb|gltf|fbx|zip)$/i, '');
      }
      if (glbFormFeedback) glbFormFeedback.textContent = '';
    }
  });

  async function ensureJsZip() {
    if (window.JSZip) return window.JSZip;
    const urls = [
      'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'
    ];
    for (const src of urls) {
      try {
        await new Promise((res, rej) => {
          const s = document.createElement('script');
          s.src = src;
          s.onload = res;
          s.onerror = rej;
          document.head.appendChild(s);
        });
        if (window.JSZip) return window.JSZip;
      } catch { /* try fallback */ }
    }
    throw new Error('Could not load ZIP extractor (JSZip). Check internet connection.');
  }

  async function convertFbxOrZipToGlbFile(file, onStatus) {
    const status = (msg) => { if (onStatus) onStatus(msg); };
    status('Loading 3D converter engine...');
    const [THREE, { FBXLoader }, { GLTFExporter }, { GLTFLoader }, { TGALoader }] = await Promise.all([
      import('three'),
      import('three/addons/loaders/FBXLoader.js'),
      import('three/addons/exporters/GLTFExporter.js'),
      import('three/addons/loaders/GLTFLoader.js'),
      import('three/addons/loaders/TGALoader.js')
    ]);

    const lowerName = file.name.toLowerCase();
    const isZip = lowerName.endsWith('.zip');
    const createdBlobUrls = [];
    const textureByPath = new Map();
    const textureByBase = new Map();
    const textureByStem = new Map();
    const textureEntries = [];
    let mainBuffer = null;
    let mainKind = lowerName.endsWith('.fbx') ? 'fbx' : 'glb';
    let mainName = file.name;

    if (isZip) {
      const JSZipLib = await ensureJsZip();
      status('Extracting FBX & textures from ZIP...');
      const zip = await JSZipLib.loadAsync(file);
      const entries = Object.values(zip.files).filter((z) => !z.dir && !z.name.startsWith('__MACOSX'));

      const fbxEntry = entries.find((z) => z.name.toLowerCase().endsWith('.fbx'));
      const gltfEntry = !fbxEntry ? entries.find((z) => /\.(glb|gltf)$/i.test(z.name)) : null;
      if (!fbxEntry && !gltfEntry) {
        throw new Error('No .fbx, .glb, or .gltf file found inside the ZIP.');
      }

      const imgMimeMap = {
        png: 'image/png',
        jpg: 'image/jpeg',
        jpeg: 'image/jpeg',
        webp: 'image/webp',
        bmp: 'image/bmp',
        tga: 'image/x-tga'
      };

      for (const entry of entries) {
        const ename = entry.name;
        const elower = ename.toLowerCase();
        const ext = elower.split('.').pop();
        if (imgMimeMap[ext] || elower.endsWith('.bin')) {
          const blob = await entry.async('blob');
          const mime = imgMimeMap[ext] || 'application/octet-stream';
          const typed = blob.type === mime ? blob : new Blob([blob], { type: mime });
          const url = URL.createObjectURL(typed);
          createdBlobUrls.push(url);
          const cleanPath = elower.replace(/\\/g, '/').replace(/^\.\//, '');
          const base = cleanPath.split('/').pop();
          const stem = base.replace(/\.[^.]+$/, '');
          textureByPath.set(cleanPath, url);
          textureByBase.set(base, url);
          if (imgMimeMap[ext] && !textureByStem.has(stem)) {
            textureByStem.set(stem, { url, ext, base });
          }
          if (imgMimeMap[ext]) {
            textureEntries.push({ path: cleanPath, base, stem, url, ext });
          }
        }
      }

      if (fbxEntry) {
        mainKind = 'fbx';
        mainName = fbxEntry.name.split('/').pop();
        mainBuffer = await fbxEntry.async('arraybuffer');
      } else {
        mainKind = gltfEntry.name.toLowerCase().endsWith('.gltf') ? 'gltf' : 'glb';
        mainName = gltfEntry.name.split('/').pop();
        mainBuffer = await gltfEntry.async('arraybuffer');
      }
    } else {
      mainBuffer = await file.arrayBuffer();
      mainKind = 'fbx';
    }

    const manager = new THREE.LoadingManager();
    const tgaLoaderInstance = new TGALoader(manager);
    manager.addHandler(/\.tga$/i, tgaLoaderInstance);
    manager.setURLModifier((requestedUrl) => {
      if (!requestedUrl || requestedUrl.startsWith('data:') || requestedUrl.startsWith('blob:')) {
        return requestedUrl;
      }
      let decoded = requestedUrl;
      try { decoded = decodeURIComponent(requestedUrl); } catch { /* keep raw */ }
      const norm = decoded.toLowerCase().replace(/\\/g, '/').replace(/^\.\//, '');
      if (textureByPath.has(norm)) return textureByPath.get(norm);
      const base = norm.split('/').pop();
      if (textureByBase.has(base)) return textureByBase.get(base);
      const stem = base.replace(/\.[^.]+$/, '');
      if (textureByStem.has(stem)) return textureByStem.get(stem).url;
      return requestedUrl;
    });

    let parsedRoot = null;
    await new Promise((resolve, reject) => {
      let anyStarted = false;
      let resolved = false;
      const done = () => {
        if (!resolved) {
          resolved = true;
          resolve();
        }
      };
      manager.onStart = () => { anyStarted = true; };
      if (mainKind === 'fbx') {
        manager.onLoad = () => done();
      }
      manager.onError = () => { /* missing secondary map shouldn't hard-abort conversion */ };
      try {
        if (mainKind === 'fbx') {
          const fbxLoader = new FBXLoader(manager);
          parsedRoot = fbxLoader.parse(mainBuffer, '');
          setTimeout(() => { if (!anyStarted) done(); }, 150);
          setTimeout(done, 10000);
        } else {
          const gltfLoader = new GLTFLoader(manager);
          gltfLoader.parse(mainBuffer, '', (gltf) => {
            parsedRoot = gltf.scene;
            done();
          }, reject);
          setTimeout(done, 10000);
        }
      } catch (err) {
        reject(err);
      }
    });

    const rootObj = parsedRoot;
    if (!rootObj) throw new Error('Could not parse 3D geometry.');

    // Convert any DataTexture (e.g. from TGALoader) into CanvasTexture and cap >2048px textures for smooth mobile GPU FPS
    function ensureExportableTexture(tex, isSrgb) {
      if (!tex) return null;
      const MAX_TEX_DIM = 2048;
      if (tex.isDataTexture && tex.image?.data && tex.image.width && tex.image.height) {
        const w = tex.image.width;
        const h = tex.image.height;
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const cctx = c.getContext('2d');
        const imgData = cctx.createImageData(w, h);
        imgData.data.set(tex.image.data);
        cctx.putImageData(imgData, 0, 0);
        let targetCanvas = c;
        if (Math.max(w, h) > MAX_TEX_DIM) {
          const scale = MAX_TEX_DIM / Math.max(w, h);
          const dc = document.createElement('canvas');
          dc.width = Math.max(1, Math.round(w * scale));
          dc.height = Math.max(1, Math.round(h * scale));
          dc.getContext('2d').drawImage(c, 0, 0, dc.width, dc.height);
          targetCanvas = dc;
        }
        const ct = new THREE.CanvasTexture(targetCanvas);
        ct.colorSpace = isSrgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        ct.flipY = tex.flipY;
        ct.wrapS = tex.wrapS;
        ct.wrapT = tex.wrapT;
        ct.needsUpdate = true;
        return ct;
      }
      const img = tex.image;
      const iw = img?.naturalWidth || img?.width || 0;
      const ih = img?.naturalHeight || img?.height || 0;
      if (img && Math.max(iw, ih) > MAX_TEX_DIM) {
        const scale = MAX_TEX_DIM / Math.max(iw, ih);
        const dc = document.createElement('canvas');
        dc.width = Math.max(1, Math.round(iw * scale));
        dc.height = Math.max(1, Math.round(ih * scale));
        dc.getContext('2d').drawImage(img, 0, 0, dc.width, dc.height);
        const ct = new THREE.CanvasTexture(dc);
        ct.colorSpace = isSrgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        ct.flipY = tex.flipY;
        ct.wrapS = tex.wrapS;
        ct.wrapT = tex.wrapT;
        ct.needsUpdate = true;
        return ct;
      }
      tex.colorSpace = isSrgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      return tex;
    }

    status(`Combining ${mainName} with textures/ maps & packing .GLB...`);
    const texLoader = new THREE.TextureLoader();
    const texCache = new Map();

    const QUALIFIER_TOKEN_RE = /^(1k|2k|4k|8k|512|1024|2048|4096|8bit|16bit|32bit|opengl|directx|dx|gl|srgb|linear|raw|lod\d+)$/;
    const SLOT_TAIL_RE = /^(base_color|basecolor|base_col|albedo|diffuse|diff|color|col|bc|alb|normal|norm|nrm|nor|normalgl|normaldx|nm|height|bump|disp|displacement|bmp|hgt|glossiness|gloss|gls|roughness|rough|rgh|metallic|metalness|metal|met|mtl|ao|ambientocclusion|ambient_occlusion|occlusion|occ|opacity|alpha|transp|transparency|cutout|mask|op|emissive|emit|emission|glow|selfillum|em|specular|spec|spc|refl|reflection|reflectivity|ior|fresnel|cavity|curvature|thickness|orm|arm|rma|n|h|r|g|m|a|d|c)$/;

    function splitCamelAndLower(s) {
      return (s || '').replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase();
    }

    function classifySlot(baseName) {
      const stem = splitCamelAndLower(baseName).replace(/\.[^.]+$/, '');
      const parts = stem.split(/[^a-z0-9]+/).filter(Boolean);
      while (parts.length > 1 && QUALIFIER_TOKEN_RE.test(parts[parts.length - 1])) {
        parts.pop();
      }
      const last = parts[parts.length - 1] || '';
      const lastTwo = parts.slice(-2).join('_');

      // 1. Check explicit slot suffix at the end of the filename first (prevents e.g. Metal_BaseColor matching metallic)
      if (/^(base_color|basecolor|base_col|albedo|diffuse|diff|color|colour|col|bc|alb|d|c)$/.test(last) || /^(base_color|base_col)$/.test(lastTwo)) return 'albedo';
      if (/^(normal|norm|nrm|nor|normalgl|normaldx|nm|n)$/.test(last) || /^(normal_gl|normal_dx|normal_opengl|normal_directx)$/.test(lastTwo)) return 'normal';
      if (/^(height|bump|disp|displacement|bmp|hgt|h)$/.test(last)) return 'height';
      if (/^(glossiness|gloss|gls|g)$/.test(last)) return 'glossiness';
      if (/^(roughness|rough|rgh|r)$/.test(last)) return 'roughness';
      if (/^(metallic|metalness|metal|met|mtl|m)$/.test(last)) return 'metallic';
      if (/^(ao|ambientocclusion|ambient_occlusion|occlusion|occ)$/.test(last) || /^(ambient_occlusion)$/.test(lastTwo)) return 'ao';
      if (/^(opacity|alpha|transp|transparency|cutout|mask|op|a)$/.test(last)) return 'opacity';
      if (/^(emissive|emit|emission|glow|selfillum|em)$/.test(last)) return 'emissive';
      if (/^(specular|spec|spc|refl|reflection|reflectivity|ior|fresnel|cavity|curvature|thickness|orm|arm|rma)$/.test(last)) return 'specular';

      // 2. Fallback: explicit full slot names anywhere in stem (unambiguous words before generic words)
      if (/(basecolor|base_color|albedo|diffuse)/.test(stem)) return 'albedo';
      if (/(normal|nrm|normalgl|normaldx)/.test(stem)) return 'normal';
      if (/(roughness|rough)/.test(stem)) return 'roughness';
      if (/(glossiness|gloss)/.test(stem)) return 'glossiness';
      if (/(metallic|metalness)/.test(stem)) return 'metallic';
      if (/(height|displacement|bump)/.test(stem)) return 'height';
      if (/(ambientocclusion|ambient_occlusion|occlusion|_ao\b|\bao_)/.test(stem)) return 'ao';
      if (/(opacity|transparency|cutout)/.test(stem)) return 'opacity';
      if (/(emissive|emission)/.test(stem)) return 'emissive';
      if (/(specular|reflection|curvature|cavity)/.test(stem)) return 'specular';
      if (/(_col|_diff|_color|_colour)/.test(stem)) return 'albedo';
      return 'unclassified';
    }

    const GENERIC_TEX_DIR_RE = /^(textures?|tex|maps?|sourceimages|images?|img|assets?|materials?|mat|fbx|obj|glb|gltf|models?|pbr|1k|2k|4k|8k|ao|ambient_?occlusion|occlusion|roughness|metallic|metalness|normal|height|displacement|bump|albedo|base_?color|diffuse|opacity|alpha|emissive|specular|glossiness)$/;
    function extractFolderPrefixKey(cleanPath) {
      const segs = (cleanPath || '').split('/').slice(0, -1);
      if (!segs.length) return '';
      const texRootIdx = segs.findIndex((s) => /^(textures?|tex|maps?|sourceimages|images?)$/.test(s));
      const relevant = texRootIdx >= 0 ? segs.slice(texRootIdx + 1) : segs;
      const meaningful = relevant
        .map((s) => splitCamelAndLower(s).replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, ''))
        .filter((s) => s && !GENERIC_TEX_DIR_RE.test(s));
      return meaningful.join('_');
    }

    function extractTexturePrefixKey(baseName) {
      const stem = splitCamelAndLower(baseName).replace(/\.[^.]+$/, '');
      const parts = stem.split(/[^a-z0-9]+/).filter(Boolean);
      while (parts.length > 1 && (QUALIFIER_TOKEN_RE.test(parts[parts.length - 1]) || SLOT_TAIL_RE.test(parts[parts.length - 1]))) {
        parts.pop();
      }
      return parts.join('_');
    }

    const rawParentDirs = new Set(textureEntries.map((t) => t.path.split('/').slice(0, -1).join('/')));
    const allowBareFolderKey = rawParentDirs.size > 1;
    textureEntries.forEach((t) => {
      t.slot = classifySlot(t.base);
      const basePrefix = extractTexturePrefixKey(t.base);
      const hasTexRoot = /(^|\/)(textures?|tex|maps?|sourceimages|images?)\//i.test(t.path);
      const fKey = (hasTexRoot || allowBareFolderKey) ? extractFolderPrefixKey(t.path) : '';
      t.folderKey = fKey;
      if (fKey) {
        if (!basePrefix || basePrefix === t.slot || basePrefix === fKey) {
          t.prefixKey = fKey;
        } else {
          t.prefixKey = `${fKey}_${basePrefix}`;
        }
      } else {
        t.prefixKey = basePrefix;
      }
    });

    const albedoCandidates = textureEntries.filter((t) => t.slot === 'albedo' || t.slot === 'unclassified');

    // Track which materials belong to which meshes; only use mesh names unique to a single material
    const meshNameToMats = new Map();
    const matToAllMeshNames = new Map();
    rootObj.traverse((child) => {
      if (!child.isMesh || !child.material) return;
      const list = Array.isArray(child.material) ? child.material : [child.material];
      const uniqueList = Array.from(new Set(list));
      if (child.name) {
        if (!meshNameToMats.has(child.name)) meshNameToMats.set(child.name, new Set());
        uniqueList.forEach((m) => meshNameToMats.get(child.name).add(m));
      }
      uniqueList.forEach((m) => {
        if (!matToAllMeshNames.has(m)) matToAllMeshNames.set(m, new Set());
        if (child.name) matToAllMeshNames.get(m).add(child.name);
      });
    });

    const isMultiMat = matToAllMeshNames.size > 1;
    const matToMeshNames = new Map();
    matToAllMeshNames.forEach((meshSet, m) => {
      const uniqueMeshes = [];
      meshSet.forEach((mName) => {
        const owners = meshNameToMats.get(mName);
        if (!isMultiMat || !owners || owners.size === 1) {
          uniqueMeshes.push(mName);
        }
      });
      matToMeshNames.set(m, uniqueMeshes);
    });
    const allowGlobalFallback = !isMultiMat;

    // Group texture entries by material prefix (e.g. table_wood, table_metal) so maps never cross-contaminate
    const prefixGroupsMap = new Map();
    textureEntries.forEach((t) => {
      const gKey = t.prefixKey || t.stem;
      if (!prefixGroupsMap.has(gKey)) {
        prefixGroupsMap.set(gKey, {
          key: gKey,
          tokens: gKey.split('_').filter((x) => x.length >= 2),
          slots: new Map()
        });
      }
      const grp = prefixGroupsMap.get(gKey);
      if (!grp.slots.has(t.slot)) grp.slots.set(t.slot, t);
    });
    const prefixGroups = Array.from(prefixGroupsMap.values());

    // Identify generic shared words across materials/textures (e.g. "table" or "chair" appearing in all texture groups)
    const commonNoiseTokens = new Set(['model', 'mesh', 'obj', 'geo', 'poly', 'props', 'asset']);
    const groupDocFreq = new Map();
    prefixGroups.forEach((g) => {
      const uniqueToks = new Set(g.tokens);
      uniqueToks.forEach((tok) => groupDocFreq.set(tok, (groupDocFreq.get(tok) || 0) + 1));
    });
    groupDocFreq.forEach((cnt, tok) => {
      if (isMultiMat && ((prefixGroups.length === 2 && cnt === 2) || (prefixGroups.length >= 3 && cnt >= Math.ceil(prefixGroups.length * 0.75)))) {
        commonNoiseTokens.add(tok);
      }
    });

    function extractSearchTokens(rawStr) {
      const clean = splitCamelAndLower(rawStr)
        .replace(/\b(material|lambert|phong|blinn|standard|surface|ai standard surface|principled|vraymtl|mat)\b/g, ' ')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
      const rawTokens = clean.split(/\s+/).filter((t) => t.length >= 2);
      const distinctive = [];
      rawTokens.forEach((t) => {
        if (!commonNoiseTokens.has(t)) distinctive.push(t);
        const stripped = t.replace(/\d+$/, '');
        if (stripped.length >= 3 && stripped !== t && !commonNoiseTokens.has(stripped)) {
          distinctive.push(stripped);
        }
      });
      return distinctive.length ? distinctive : (isMultiMat ? [] : rawTokens);
    }

    function scoreTokensAgainstGroup(matToks, meshToks, grp) {
      let score = 0;
      const gStem = grp.key;
      const gTokSet = new Set(grp.tokens);
      matToks.forEach((tok) => {
        if (gTokSet.has(tok)) score += tok.length * 4;
        else if (gStem.includes(tok)) score += tok.length * 2;
      });
      meshToks.forEach((tok) => {
        if (gTokSet.has(tok)) score += tok.length * 2;
        else if (gStem.includes(tok)) score += tok.length;
      });
      return score;
    }

    function getMatchHintName(m) {
      const meshNames = (matToMeshNames.get(m) || []).join(' ');
      const mapName = m.map?.name ? m.map.name.replace(/\.[^.]+$/, '') : '';
      return `${m.name || ''} ${mapName} ${meshNames}`.trim();
    }

    function findZipMapStrict(matName, slotTarget, allowGlobal) {
      const pool = slotTarget === 'albedo'
        ? albedoCandidates
        : textureEntries.filter((t) => t.slot === slotTarget);
      if (!pool.length) return null;

      const tokensToSearch = extractSearchTokens(matName);
      if (tokensToSearch.length) {
        let bestEntry = null;
        let bestScore = 0;
        for (const t of pool) {
          let score = 0;
          const tToks = new Set((t.prefixKey || t.stem).split(/[^a-z0-9]+/));
          for (const tok of tokensToSearch) {
            if (tToks.has(tok)) score += tok.length * 2;
            else if ((t.prefixKey || t.stem).includes(tok)) score += tok.length;
          }
          if (score > bestScore) {
            bestScore = score;
            bestEntry = t;
          }
        }
        if (bestEntry) return bestEntry;
      }
      // Never force one material's map onto unrelated materials of a multi-material mesh
      if (allowGlobal) {
        return pool[0];
      }
      return null;
    }

    function analyzeOpacityStats(data) {
      let minLuma = 255;
      let maxLuma = 0;
      let minAlpha = 255;
      let maxAlpha = 0;
      let alphaLowCount = 0;
      const total = Math.max(1, data.length / 4);
      for (let i = 0; i < data.length; i += 4) {
        const luma = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
        const a = data[i + 3];
        if (luma < minLuma) minLuma = luma;
        if (luma > maxLuma) maxLuma = luma;
        if (a < minAlpha) minAlpha = a;
        if (a > maxAlpha) maxAlpha = a;
        if (a < 245) alphaLowCount += 1;
      }
      const lumaHasMask = (maxLuma - minLuma) >= 20 && minLuma < 245;
      const alphaHasMask = (alphaLowCount / total) > 0.008 && (maxAlpha - minAlpha) >= 20;
      return { minLuma, maxLuma, minAlpha, maxAlpha, lumaHasMask, alphaHasMask, total };
    }

    function sampleOpacityByte(r, g, b, a, stats) {
      const luma = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      if (stats.lumaHasMask && stats.alphaHasMask) return Math.round((luma / 255) * a);
      if (stats.lumaHasMask) return luma;
      if (stats.alphaHasMask || stats.minAlpha < 245) return a;
      return 255;
    }

    function inspectOpacityMode(opacityTex, albedoTex = null) {
      const img = opacityTex?.image;
      const w = img?.naturalWidth || img?.width;
      const h = img?.naturalHeight || img?.height;
      if (!w || !h) return 'MASK';
      const sw = Math.min(96, w);
      const sh = Math.min(96, h);
      const c = document.createElement('canvas');
      c.width = sw; c.height = sh;
      const ctx2 = c.getContext('2d');
      ctx2.imageSmoothingEnabled = false;
      ctx2.drawImage(img, 0, 0, sw, sh);
      const d = ctx2.getImageData(0, 0, sw, sh).data;
      const stats = analyzeOpacityStats(d);

      let invertMask = false;
      const aImg = albedoTex?.image;
      const aw = aImg?.naturalWidth || aImg?.width;
      const ah = aImg?.naturalHeight || aImg?.height;
      if (aw && ah) {
        const ac = document.createElement('canvas');
        ac.width = sw; ac.height = sh;
        const actx = ac.getContext('2d');
        actx.imageSmoothingEnabled = false;
        actx.drawImage(aImg, 0, 0, sw, sh);
        const ad = actx.getImageData(0, 0, sw, sh).data;
        let sameCount = 0;
        let invertedCount = 0;
        for (let i = 0; i < d.length; i += 4) {
          const av = ad[i + 3];
          const ov = sampleOpacityByte(d[i], d[i + 1], d[i + 2], d[i + 3], stats);
          if ((av < 75 && ov > 180) || (av > 180 && ov < 75)) invertedCount += 1;
          else if ((av < 75 && ov < 75) || (av > 180 && ov > 180)) sameCount += 1;
        }
        if (invertedCount > sameCount * 2 && invertedCount >= 16) {
          invertMask = true;
        }
      }

      let midtones = 0;
      let minVal = 255;
      for (let i = 0; i < d.length; i += 4) {
        const rawV = sampleOpacityByte(d[i], d[i + 1], d[i + 2], d[i + 3], stats);
        const v = invertMask ? (255 - rawV) : rawV;
        if (v < minVal) minVal = v;
        if (v > 36 && v < 220) midtones += 1;
      }
      if (minVal >= 245) return 'OPAQUE';
      return (midtones / stats.total) > 0.35 ? 'BLEND' : 'MASK';
    }

    function inspectTextureAlphaMode(tex) {
      const img = tex?.image;
      const w = img?.naturalWidth || img?.width;
      const h = img?.naturalHeight || img?.height;
      if (!w || !h) return 'OPAQUE';
      const sw = Math.min(96, w);
      const sh = Math.min(96, h);
      const c = document.createElement('canvas');
      c.width = sw; c.height = sh;
      const ctx2 = c.getContext('2d');
      ctx2.imageSmoothingEnabled = false;
      ctx2.drawImage(img, 0, 0, sw, sh);
      const d = ctx2.getImageData(0, 0, sw, sh).data;
      let minA = 255;
      let midtones = 0;
      const total = sw * sh;
      for (let i = 0; i < d.length; i += 4) {
        const a = d[i + 3];
        if (a < minA) minA = a;
        if (a > 36 && a < 220) midtones += 1;
      }
      if (minA >= 245) return 'OPAQUE';
      return (midtones / total) > 0.35 ? 'BLEND' : 'MASK';
    }

    // Convert a grayscale height map texture into a 1:1 unscaled tangent-space Normal Map for GLTF
    function heightTexToNormalTex(heightTex, strength = 1.0) {
      const img = heightTex?.image;
      const w = img?.naturalWidth || img?.width;
      const h = img?.naturalHeight || img?.height;
      if (!w || !h) return null;
      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = w;
      srcCanvas.height = h;
      const sctx = srcCanvas.getContext('2d');
      sctx.drawImage(img, 0, 0, w, h);
      const src = sctx.getImageData(0, 0, w, h).data;

      const outCanvas = document.createElement('canvas');
      outCanvas.width = w;
      outCanvas.height = h;
      const octx = outCanvas.getContext('2d');
      const outData = octx.createImageData(w, h);
      const dst = outData.data;

      const sample = (x, y) => {
        const cx = (x + w) % w;
        const cy = (y + h) % h;
        return src[(cy * w + cx) * 4] / 255.0;
      };

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const tl = sample(x - 1, y - 1), t = sample(x, y - 1), tr = sample(x + 1, y - 1);
          const l = sample(x - 1, y), r = sample(x + 1, y);
          const bl = sample(x - 1, y + 1), b = sample(x, y + 1), br = sample(x + 1, y + 1);
          const dx = (tr + 2 * r + br) - (tl + 2 * l + bl);
          const dy = (bl + 2 * b + br) - (tl + 2 * t + tr);
          let nx = -dx * strength;
          let ny = -dy * strength;
          let nz = 1.0;
          const len = Math.hypot(nx, ny, nz) || 1;
          nx /= len; ny /= len; nz /= len;
          const idx = (y * w + x) * 4;
          dst[idx] = Math.round((nx * 0.5 + 0.5) * 255);
          dst[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
          dst[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
          dst[idx + 3] = 255;
        }
      }
      octx.putImageData(outData, 0, 0);
      const ntex = new THREE.CanvasTexture(outCanvas);
      ntex.colorSpace = THREE.NoColorSpace;
      ntex.flipY = heightTex.flipY;
      ntex.needsUpdate = true;
      return ntex;
    }

    // Bake grayscale Opacity map into BaseColor alpha channel so glTF/GLB supports crisp cutouts/sheers
    function bakeOpacityIntoAlbedo(albedoTex, opacityTex, fallbackColor) {
      const oImg = opacityTex?.image;
      const ow = oImg?.naturalWidth || oImg?.width;
      const oh = oImg?.naturalHeight || oImg?.height;
      if (!ow || !oh) return albedoTex;

      const aImg = albedoTex?.image;
      const w = aImg?.naturalWidth || aImg?.width || ow;
      const h = aImg?.naturalHeight || aImg?.height || oh;

      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx2 = c.getContext('2d');
      if (aImg) {
        ctx2.drawImage(aImg, 0, 0, w, h);
      } else {
        const col = fallbackColor || { r: 1, g: 1, b: 1 };
        ctx2.fillStyle = `rgb(${Math.round(col.r * 255)}, ${Math.round(col.g * 255)}, ${Math.round(col.b * 255)})`;
        ctx2.fillRect(0, 0, w, h);
      }
      const oc = document.createElement('canvas');
      oc.width = w;
      oc.height = h;
      const octx = oc.getContext('2d');
      if (albedoTex && albedoTex.flipY !== opacityTex.flipY) {
        octx.save();
        octx.translate(0, h);
        octx.scale(1, -1);
        octx.drawImage(oImg, 0, 0, w, h);
        octx.restore();
      } else {
        octx.drawImage(oImg, 0, 0, w, h);
      }

      const rgba = ctx2.getImageData(0, 0, w, h);
      const mask = octx.getImageData(0, 0, w, h).data;
      const stats = analyzeOpacityStats(mask);

      // Auto-detect Maya/Transparency-style inverted opacity maps when BaseColor already carries an alpha mask
      let invertMask = false;
      if (aImg) {
        const stepBytes = Math.max(1, Math.floor((rgba.data.length / 4) / 8192)) * 4;
        let sameCount = 0;
        let invertedCount = 0;
        for (let i = 0; i < rgba.data.length; i += stepBytes) {
          const av = rgba.data[i + 3];
          const ov = sampleOpacityByte(mask[i], mask[i + 1], mask[i + 2], mask[i + 3], stats);
          if ((av < 75 && ov > 180) || (av > 180 && ov < 75)) invertedCount += 1;
          else if ((av < 75 && ov < 75) || (av > 180 && ov > 180)) sameCount += 1;
        }
        if (invertedCount > sameCount * 2 && invertedCount >= 16) {
          invertMask = true;
        }
      }

      for (let i = 0; i < rgba.data.length; i += 4) {
        const rawV = sampleOpacityByte(mask[i], mask[i + 1], mask[i + 2], mask[i + 3], stats);
        rgba.data[i + 3] = invertMask ? Math.min(rgba.data[i + 3], 255 - rawV) : rawV;
      }
      ctx2.putImageData(rgba, 0, 0);
      const baked = new THREE.CanvasTexture(c);
      baked.colorSpace = THREE.SRGBColorSpace;
      baked.flipY = albedoTex ? albedoTex.flipY : opacityTex.flipY;
      baked.needsUpdate = true;
      return baked;
    }

    async function loadTex(entry, isSrgb) {
      if (!entry?.url) return null;
      const cacheKey = `${entry.url}|${isSrgb ? 'srgb' : 'lin'}`;
      if (texCache.has(cacheKey)) return texCache.get(cacheKey);
      const tex = await new Promise((res) => {
        if (entry.ext === 'tga') {
          tgaLoaderInstance.load(
            entry.url,
            (loaded) => res(ensureExportableTexture(loaded, isSrgb)),
            undefined,
            () => res(null)
          );
        } else {
          texLoader.load(
            entry.url,
            async (loaded) => {
              loaded.colorSpace = isSrgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
              loaded.flipY = true;
              if (loaded.image && typeof loaded.image.decode === 'function') {
                await loaded.image.decode().catch(() => {});
              }
              loaded.needsUpdate = true;
              res(loaded);
            },
            undefined,
            () => res(null)
          );
        }
      });
      texCache.set(cacheKey, tex);
      return tex;
    }

    // Convert a Maya/V-Ray Glossiness or Specular map into inverted PBR Roughness (1 - Gloss)
    function glossTexToRoughnessTex(glossTex) {
      const img = glossTex?.image;
      const w = img?.naturalWidth || img?.width;
      const h = img?.naturalHeight || img?.height;
      if (!w || !h) return null;
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx2 = c.getContext('2d');
      ctx2.drawImage(img, 0, 0, w, h);
      const rgba = ctx2.getImageData(0, 0, w, h);
      for (let i = 0; i < rgba.data.length; i += 4) {
        const lum = Math.round(0.299 * rgba.data[i] + 0.587 * rgba.data[i + 1] + 0.114 * rgba.data[i + 2]);
        const rgh = 255 - lum;
        rgba.data[i] = rgh;
        rgba.data[i + 1] = rgh;
        rgba.data[i + 2] = rgh;
        rgba.data[i + 3] = 255;
      }
      ctx2.putImageData(rgba, 0, 0);
      const rtex = new THREE.CanvasTexture(c);
      rtex.colorSpace = THREE.NoColorSpace;
      rtex.flipY = glossTex.flipY;
      rtex.needsUpdate = true;
      return rtex;
    }

    const materialList = Array.from(matToMeshNames.keys());

    // Exclusive group assignment for multi-material models so distinct materials never mix into one texture set
    const matAssignedGroup = new Map();
    const claimedGroups = new Set();
    if (isMultiMat && prefixGroups.length > 0) {
      // 1. Pre-claim groups for materials that already have a valid embedded map matching a prefix group
      materialList.forEach((m) => {
        const hasEmbedded = Boolean(m.map && m.map.image && (m.map.image.width > 0 || m.map.image.naturalWidth > 0));
        if (hasEmbedded && m.map.name) {
          const pk = extractTexturePrefixKey(m.map.name);
          const grp = prefixGroups.find((g) => g.key === pk || g.key === m.map.name.toLowerCase().replace(/\.[^.]+$/, ''));
          if (grp && !claimedGroups.has(grp)) {
            matAssignedGroup.set(m, grp);
            claimedGroups.add(grp);
          }
        }
      });

      // 2. Score all unassigned (material, group) pairs and assign best exclusive matches greedily
      const candidates = [];
      materialList.forEach((m) => {
        if (matAssignedGroup.has(m)) return;
        const mapStem = m.map?.name ? m.map.name.replace(/\.[^.]+$/, '') : '';
        const matToks = extractSearchTokens(`${m.name || ''} ${mapStem}`);
        const meshToks = extractSearchTokens((matToMeshNames.get(m) || []).join(' '));
        prefixGroups.forEach((grp) => {
          if (claimedGroups.has(grp)) return;
          const sc = scoreTokensAgainstGroup(matToks, meshToks, grp);
          if (sc > 0) candidates.push({ m, grp, sc });
        });
      });
      candidates.sort((a, b) => b.sc - a.sc);
      candidates.forEach(({ m, grp }) => {
        if (!matAssignedGroup.has(m) && !claimedGroups.has(grp)) {
          matAssignedGroup.set(m, grp);
          claimedGroups.add(grp);
        }
      });

      // 3. Pair remaining unmatched materials with unused texture groups 1-to-1 (e.g. generic Maya names like lambert2/phong1)
      const unmatchedMats = materialList.filter((m) => !matAssignedGroup.has(m));
      const unusedGroups = prefixGroups.filter((g) => !claimedGroups.has(g) && (g.slots.has('albedo') || g.slots.has('unclassified') || g.slots.has('normal')));
      if (unmatchedMats.length > 0 && unusedGroups.length > 0) {
        const pairCount = Math.min(unmatchedMats.length, unusedGroups.length);
        for (let i = 0; i < pairCount; i++) {
          matAssignedGroup.set(unmatchedMats[i], unusedGroups[i]);
          claimedGroups.add(unusedGroups[i]);
        }
      }
    }

    function isValidLoadedTex(tex) {
      return Boolean(tex && (tex.isDataTexture ? tex.image?.data : tex.image && (tex.image.width > 0 || tex.image.naturalWidth > 0)));
    }

    const standaloneOpacityEntries = textureEntries.filter(
      (t) => t.slot === 'opacity' && !t.folderKey && (!t.prefixKey || /^(opacity|alpha|transp|transparency|cutout|mask|op)$/.test(t.prefixKey))
    );
    const cutoutMatHintRe = /opacity|alpha|transp|glass|cutout|leaf|leaves|foliage|branch|plant|tree|flower|hair|fur|eyelash|brow|feather|lace|veil|curtain|cloth|fabric|net|mesh|grid|decal|window|trim|rattan|cane|wicker|bamboo|weave|woven|grill|grille|vent|screen|perforat/i;
    const texturedMatCount = materialList.filter((m) => matAssignedGroup.has(m) || (isValidLoadedTex(m.map) && classifySlot(m.map.name || '') !== 'opacity')).length;

    const resolvedMapsByMat = new Map();
    await Promise.all(materialList.map(async (m) => {
      const grp = matAssignedGroup.get(m) || null;
      const matchHint = getMatchHintName(m);
      const mapIsMiswiredOpacity = Boolean(isValidLoadedTex(m.map) && m.map.name && classifySlot(m.map.name) === 'opacity');
      const hasValidMap = Boolean(isValidLoadedTex(m.map) && !mapIsMiswiredOpacity);
      const hasValidAlpha = isValidLoadedTex(m.alphaMap);
      const pickSlot = (slotTarget, fallbackAllow) => {
        if (grp) {
          if (grp.slots.has(slotTarget)) return grp.slots.get(slotTarget);
          if (slotTarget === 'albedo' && grp.slots.has('unclassified')) return grp.slots.get('unclassified');
          const loose = findZipMapStrict(matchHint, slotTarget, false);
          if (loose) {
            const ownerGrp = prefixGroups.find((g) => g !== grp && claimedGroups.has(g) && g.slots.get(slotTarget) === loose);
            if (!ownerGrp) return loose;
          }
          return null;
        }
        return findZipMapStrict(matchHint, slotTarget, fallbackAllow);
      };
      let opacitySlot = !hasValidAlpha ? pickSlot('opacity', !isMultiMat) : null;
      if (!hasValidAlpha && !opacitySlot && isMultiMat && standaloneOpacityEntries.length > 0) {
        const wantsOpacity = Boolean(m.transparent) || (m.opacity !== undefined && m.opacity < 0.99) || Boolean(m.alphaMap) || cutoutMatHintRe.test(matchHint) || (texturedMatCount === 1 && (grp || hasValidMap));
        if (wantsOpacity) {
          opacitySlot = standaloneOpacityEntries[0];
        }
      }
      const [albedoTex, roughTex, glossTex, metalTex, normalTex, heightTex, aoTex, opacityTex, emissiveTex] = await Promise.all([
        !hasValidMap ? loadTex(pickSlot('albedo', allowGlobalFallback || mapIsMiswiredOpacity), true) : null,
        !isValidLoadedTex(m.roughnessMap) ? loadTex(pickSlot('roughness', !isMultiMat), false) : null,
        !isValidLoadedTex(m.roughnessMap) ? loadTex(pickSlot('glossiness', !isMultiMat), false) : null,
        !isValidLoadedTex(m.metalnessMap) ? loadTex(pickSlot('metallic', !isMultiMat), false) : null,
        !isValidLoadedTex(m.normalMap) ? loadTex(pickSlot('normal', !isMultiMat), false) : null,
        !isValidLoadedTex(m.normalMap) ? loadTex(pickSlot('height', !isMultiMat), false) : null,
        !isValidLoadedTex(m.aoMap) ? loadTex(pickSlot('ao', !isMultiMat), false) : null,
        !hasValidAlpha ? loadTex(opacitySlot, false) : null,
        !isValidLoadedTex(m.emissiveMap) ? loadTex(pickSlot('emissive', !isMultiMat), true) : null
      ]);
      resolvedMapsByMat.set(m, {
        albedoTex,
        roughTex,
        glossTex,
        metalTex,
        normalTex,
        heightTex,
        aoTex,
        opacityTex: opacityTex || (mapIsMiswiredOpacity ? m.map : null),
        emissiveTex,
        mapIsMiswiredOpacity
      });
    }));

    let packedTexCount = 0;
    const seenPacked = new Set();

    rootObj.traverse((child) => {
      if (!child.isMesh || !child.material) return;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      const converted = mats.map((m) => {
        const extra = resolvedMapsByMat.get(m) || {};
        if (m.isMeshStandardMaterial && mainKind !== 'fbx') {
          if (extra.mapIsMiswiredOpacity && extra.albedoTex) m.map = extra.albedoTex;
          else if (isValidLoadedTex(m.map)) m.map = ensureExportableTexture(m.map, true);
          else if (extra.albedoTex) m.map = extra.albedoTex;
          if (!m.normalMap && extra.normalTex) m.normalMap = extra.normalTex;
          if (!m.normalMap && extra.heightTex) m.normalMap = heightTexToNormalTex(extra.heightTex, 1.0);
          if (!m.roughnessMap && extra.roughTex) { m.roughnessMap = extra.roughTex; m.roughness = 1.0; }
          else if (!m.roughnessMap && extra.glossTex) {
            const convRgh = glossTexToRoughnessTex(extra.glossTex);
            if (convRgh) { m.roughnessMap = convRgh; m.roughness = 1.0; }
          }
          if (!m.metalnessMap && extra.metalTex) { m.metalnessMap = extra.metalTex; m.metalness = 1.0; }
          if (!m.aoMap && extra.aoTex) m.aoMap = extra.aoTex;
          const gltfOpacitySrc = ensureExportableTexture((isValidLoadedTex(m.alphaMap) ? m.alphaMap : null) || extra.opacityTex, false);
          if (gltfOpacitySrc) {
            const mode = inspectOpacityMode(gltfOpacitySrc, m.map);
            if (mode !== 'OPAQUE') {
              m.map = bakeOpacityIntoAlbedo(m.map, gltfOpacitySrc, m.color);
              m.alphaMap = null;
              if (m.map) m.color = new THREE.Color(0xffffff);
              if (m.opacity !== undefined && m.opacity <= 0.05) m.opacity = 1.0;
              m.transparent = mode === 'BLEND';
              m.alphaTest = mode === 'MASK' ? 0.5 : 0.02;
              m.side = THREE.DoubleSide;
            }
          } else if (isValidLoadedTex(m.map)) {
            const builtInMode = inspectTextureAlphaMode(m.map);
            if (builtInMode !== 'OPAQUE') {
              m.transparent = builtInMode === 'BLEND';
              m.alphaTest = builtInMode === 'MASK' ? 0.5 : 0.02;
              m.side = THREE.DoubleSide;
            }
          }
          if (!m.emissiveMap && extra.emissiveTex) m.emissiveMap = extra.emissiveTex;
          [m.map, m.normalMap, m.roughnessMap, m.metalnessMap, m.aoMap, m.emissiveMap].forEach((tx) => {
            if (tx && !seenPacked.has(tx)) {
              seenPacked.add(tx);
              packedTexCount += 1;
            }
          });
          return m;
        }

        const existingValidMap = (!extra.mapIsMiswiredOpacity && isValidLoadedTex(m.map))
          ? ensureExportableTexture(m.map, true)
          : null;
        let finalMap = existingValidMap || extra.albedoTex || null;
        const opacitySource = ensureExportableTexture((isValidLoadedTex(m.alphaMap) ? m.alphaMap : null) || extra.opacityTex, false);
        let opacityMode = null;
        if (opacitySource) {
          opacityMode = inspectOpacityMode(opacitySource, finalMap);
          if (opacityMode !== 'OPAQUE') {
            finalMap = bakeOpacityIntoAlbedo(finalMap, opacitySource, m.color);
          }
        } else if (finalMap) {
          const builtInMode = inspectTextureAlphaMode(finalMap);
          if (builtInMode !== 'OPAQUE') {
            opacityMode = builtInMode;
          }
        }

        let finalNormalMap = ensureExportableTexture(m.normalMap || extra.normalTex, false);
        const heightSource = extra.heightTex || (m.bumpMap ? ensureExportableTexture(m.bumpMap, false) : null);
        if (!finalNormalMap && heightSource) {
          finalNormalMap = heightTexToNormalTex(heightSource, 1.0);
        }

        const finalAoMap = ensureExportableTexture(m.aoMap || extra.aoTex, false);
        const finalEmissiveMap = ensureExportableTexture(m.emissiveMap || extra.emissiveTex, true);
        const finalMetalMap = ensureExportableTexture(m.metalnessMap || extra.metalTex, false);
        let finalRoughMap = ensureExportableTexture(m.roughnessMap || extra.roughTex, false);
        if (!finalRoughMap && extra.glossTex) {
          finalRoughMap = glossTexToRoughnessTex(extra.glossTex);
        }

        [finalMap, finalNormalMap, finalAoMap, finalEmissiveMap, finalMetalMap, finalRoughMap].forEach((tx) => {
          if (tx && !seenPacked.has(tx)) {
            seenPacked.add(tx);
            packedTexCount += 1;
          }
        });

        // Keep exact BaseColor texture values (factor 1,1,1) when mapped, or exact authored material color when unmapped
        const baseCol = finalMap ? new THREE.Color(0xffffff) : (m.color ? m.color.clone() : new THREE.Color(0xffffff));
        const emissiveCol = m.emissive ? m.emissive.clone() : new THREE.Color(0x000000);
        if (!finalEmissiveMap && (emissiveCol.r + emissiveCol.g + emissiveCol.b) > 2.4) {
          emissiveCol.setRGB(0, 0, 0);
        }

        const rawShininess = m.shininess !== undefined ? m.shininess : 22;
        const defaultRoughness = m.roughness !== undefined
          ? m.roughness
          : Math.max(0.0, Math.min(1.0, 1.0 - Math.sqrt(Math.max(0, rawShininess) / 100)));
        const matOpacity = m.opacity !== undefined ? m.opacity : 1;
        // Solid materials must stay OPAQUE (no Z-sort collapse); cutouts use alphaMode MASK; only genuine midtone glass uses BLEND
        const hasActiveOpacity = Boolean(opacityMode && opacityMode !== 'OPAQUE');
        const finalMatOpacity = (hasActiveOpacity && matOpacity <= 0.05) ? 1.0 : matOpacity;
        const isGlassHint = /glass|crystal|lens|window|visor|bottle|acrylic|clear|mirror/i.test(`${m.name || ''} ${(matToMeshNames.get(m) || []).join(' ')}`);
        const useBlend = hasActiveOpacity ? (opacityMode === 'BLEND') : ((Boolean(m.transparent) && matOpacity < 0.99) || (isGlassHint && matOpacity < 0.99));
        const useAlphaTest = hasActiveOpacity && opacityMode === 'MASK' ? 0.5 : (useBlend ? 0.02 : 0);
        const usePhysicalGlass = (opacityMode === 'BLEND' || (isGlassHint && useBlend));

        const commonParams = {
          name: m.name || 'PBR_Material',
          color: baseCol,
          map: finalMap,
          normalMap: finalNormalMap,
          normalScale: m.normalScale ? m.normalScale.clone() : new THREE.Vector2(1, 1),
          aoMap: finalAoMap,
          emissive: emissiveCol,
          emissiveMap: finalEmissiveMap,
          transparent: useBlend,
          alphaTest: useAlphaTest,
          opacity: finalMatOpacity,
          side: (hasActiveOpacity || useBlend) ? THREE.DoubleSide : (m.side !== undefined ? m.side : THREE.FrontSide),
          roughnessMap: finalRoughMap,
          metalnessMap: finalMetalMap,
          roughness: finalRoughMap ? 1.0 : (usePhysicalGlass ? Math.min(defaultRoughness, 0.12) : defaultRoughness),
          metalness: finalMetalMap ? 1.0 : (m.metalness !== undefined ? m.metalness : 0.0),
          vertexColors: Boolean(m.vertexColors && child.geometry?.attributes?.color)
        };
        if (usePhysicalGlass) {
          return new THREE.MeshPhysicalMaterial({
            ...commonParams,
            ior: 1.5,
            reflectivity: 0.95,
            specularIntensity: 1.0,
            clearcoat: isGlassHint ? 0.65 : 0.25,
            clearcoatRoughness: 0.08,
            envMapIntensity: 1.35
          });
        }
        return new THREE.MeshStandardMaterial(commonParams);
      });
      child.material = Array.isArray(child.material) ? converted : converted[0];
    });

    // Normalize huge/tiny FBX units (e.g. cm -> meters) cleanly before GLB export
    const box = new THREE.Box3().setFromObject(rootObj);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z, 0.0001);
    if (maxDim > 20 || maxDim < 0.2) {
      const targetScale = 2.5 / maxDim;
      rootObj.scale.multiplyScalar(targetScale);
    }

    // Ensure every texture image is decoded before GLTFExporter serializes PNGs
    const decodeWaiters = [];
    rootObj.traverse((child) => {
      if (!child.isMesh || !child.material) return;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => {
        ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap'].forEach((prop) => {
          const img = m[prop]?.image;
          if (img && typeof img.decode === 'function') {
            decodeWaiters.push(img.decode().catch(() => {}));
          }
        });
      });
    });
    if (decodeWaiters.length) await Promise.all(decodeWaiters);

    status(`Packing ${materialList.length} material(s), ${packedTexCount} texture map(s) into binary .GLB...`);
    if (modelViewer) {
      modelViewer.setAttribute('data-pack-summary', `${materialList.length} mats / ${packedTexCount} maps`);
    }
    const exporter = new GLTFExporter();
    const glbArrayBuffer = await exporter.parseAsync(rootObj, { binary: true });

    createdBlobUrls.forEach((u) => URL.revokeObjectURL(u));
    const baseOutName = mainName.replace(/\.(fbx|gltf|glb|zip)$/i, '').toLowerCase().replace(/[^a-z0-9._-]+/g, '-') || 'converted-model';
    const glbFileName = `${baseOutName}.glb`;
    return new File([glbArrayBuffer], glbFileName, { type: 'model/gltf-binary' });
  }

  document.getElementById('openGlbModalBtn')?.addEventListener('click', () => openGlbEditor(null));
  document.getElementById('glbModalClose')?.addEventListener('click', () => { glbModal.hidden = true; });
  glbModal?.addEventListener('click', (e) => { if (e.target === glbModal) glbModal.hidden = true; });

  glbAdminForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const titleInput = document.getElementById('glbModelTitleInput').value.trim();
    const rawFile = document.getElementById('glbAdminFileInput').files?.[0];
    const urlInput = document.getElementById('glbAdminUrlInput').value.trim();
    const setDefault = document.getElementById('glbSetDefaultInput').checked;
    const submitBtn = document.getElementById('glbSaveSubmitBtn');
    const existing = editingGlbId ? (state.showcaseModels || []).find((m) => m.id === editingGlbId) : null;
    if (!rawFile && !urlInput && !existing) {
      if (glbFormFeedback) glbFormFeedback.textContent = 'Please select a .ZIP (FBX + textures), .FBX, .GLB, or .GLTF file.';
      return;
    }

    let file = rawFile;
    if (rawFile && /\.(zip|fbx)$/i.test(rawFile.name)) {
      if (submitBtn) submitBtn.disabled = true;
      try {
        file = await convertFbxOrZipToGlbFile(rawFile, (msg) => {
          if (glbFormFeedback) glbFormFeedback.textContent = msg;
        });
      } catch (err) {
        if (glbFormFeedback) glbFormFeedback.textContent = `Conversion error: ${err.message}`;
        if (submitBtn) submitBtn.disabled = false;
        return;
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    }

    const id = existing ? existing.id : 'glb-' + Date.now();
    const safeName = file
      ? file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-')
      : (existing?.filename || '');
    const displayTitle = titleInput || (rawFile ? rawFile.name.replace(/\.(glb|gltf|fbx|zip)$/i, '') : (existing?.title || 'Custom 3D Model'));

    let srcVal = urlInput || existing?.src || '';
    let sessionUrl = existing?.sessionUrl || '';
    let clearPoster = false;

    if (file) {
      // Check if a .gltf relies on external .bin or image URIs that would fail when uploaded solo
      if (file.name.toLowerCase().endsWith('.gltf')) {
        try {
          const textSample = await file.text();
          const parsedGltf = JSON.parse(textSample);
          const externalRefs = [
            ...(parsedGltf.buffers || []),
            ...(parsedGltf.images || [])
          ].filter((item) => item && item.uri && !item.uri.startsWith('data:'));
          if (externalRefs.length > 0) {
            if (glbFormFeedback) {
              glbFormFeedback.textContent = `This .gltf references external file "${externalRefs[0].uri}". Please bundle it in a .ZIP or export as .glb!`;
            }
            return;
          }
        } catch {
          if (glbFormFeedback) glbFormFeedback.textContent = 'Invalid .gltf file. Please upload a valid .glb, .zip, or embedded .gltf.';
          return;
        }
      }

      if (sessionUrl && sessionUrl.startsWith('blob:')) URL.revokeObjectURL(sessionUrl);
      sessionUrl = makeTypedModelBlobUrl(file, safeName);
      clearPoster = true;
      await idbPutGlb(id, safeName, file);

      if (file.size <= 1_400_000) {
        srcVal = await new Promise((resolve) => {
          const r = new FileReader();
          r.onload = () => resolve(String(r.result));
          r.readAsDataURL(file);
        });
      } else {
        srcVal = `assets/models/${safeName}`;
        pendingGlbFiles.set(id, { filename: safeName, file });
      }
    }

    const entry = {
      ...(existing || {}),
      id,
      title: displayTitle,
      filename: safeName || displayTitle,
      src: srcVal,
      ...(sessionUrl ? { sessionUrl } : {})
    };
    if (clearPoster) delete entry.poster;

    if (existing) {
      const idx = state.showcaseModels.findIndex((m) => m.id === existing.id);
      if (idx !== -1) state.showcaseModels[idx] = entry;
    } else {
      state.showcaseModels.unshift(entry);
    }
    if (setDefault) state.activeShowcaseId = id;
    editingGlbId = null;
    saveState();
    activateShowcaseModel(setDefault ? id : (state.activeShowcaseId || id));
    glbModal.hidden = true;
  });

  // Alt + Left-Click + Drag rotates HDR studio lighting in real time (Sketchfab style)
  let altLightingDrag = false;
  let altLastX = 0;
  viewportDropZone.addEventListener('pointerdown', (e) => {
    if (e.altKey && e.button === 0) {
      altLightingDrag = true;
      altLastX = e.clientX;
      e.preventDefault();
      e.stopImmediatePropagation();
      viewportDropZone.setPointerCapture(e.pointerId);
    }
  }, true);
  viewportDropZone.addEventListener('pointermove', (e) => {
    if (!altLightingDrag) return;
    const dx = e.clientX - altLastX;
    altLastX = e.clientX;
    e.preventDefault();
    e.stopImmediatePropagation();
    applyEnvLightingRotation(envLightAngle + dx * 0.015);
  }, true);
  viewportDropZone.addEventListener('pointerup', (e) => {
    if (!altLightingDrag) return;
    altLightingDrag = false;
    e.stopImmediatePropagation();
  }, true);

  viewportDropZone.addEventListener('dblclick', () => {
    document.getElementById('resetCameraBtn')?.click();
  });

  // Canvas Resize & Render Loop
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.max(240, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeCanvas);
  document.addEventListener('fullscreenchange', () => {
    setTimeout(resizeCanvas, 60);
    if (useModelViewer) syncViewerPerformance();
  });
  resizeCanvas();

  function project3DPoint(vx, vy, vz, cosY, sinY, cosX, sinX, cx, cy, scale) {
    const x1 = vx * cosY - vz * sinY;
    const z1 = vx * sinY + vz * cosY;
    const y2 = vy * cosX - z1 * sinX;
    const z2 = vy * sinX + z1 * cosX;
    const persp = 3.2 / Math.max(0.6, 3.2 - z2);
    return {
      x: x1,
      y: y2,
      z: z2,
      sx: cx + x1 * scale * persp,
      sy: cy - y2 * scale * persp
    };
  }

  function drawStudioGrid(cosY, sinY, cosX, sinX, cx, cy, scale) {
    const gridColor = activeStage === 'ivory'
      ? 'rgba(28, 25, 23, 0.14)'
      : (activeStage === 'blueprint' ? 'rgba(96, 165, 250, 0.25)' : 'rgba(255, 255, 255, 0.12)');
    const floorY = -0.78;
    const span = 1.6;
    const step = 0.32;

    ctx.lineWidth = 1;
    ctx.strokeStyle = gridColor;
    for (let g = -span; g <= span + 0.001; g += step) {
      const a = project3DPoint(g, floorY, -span, cosY, sinY, cosX, sinX, cx, cy, scale);
      const b = project3DPoint(g, floorY, span, cosY, sinY, cosX, sinX, cx, cy, scale);
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();

      const c = project3DPoint(-span, floorY, g, cosY, sinY, cosX, sinX, cx, cy, scale);
      const d = project3DPoint(span, floorY, g, cosY, sinY, cosX, sinX, cx, cy, scale);
      ctx.beginPath();
      ctx.moveTo(c.sx, c.sy);
      ctx.lineTo(d.sx, d.sy);
      ctx.stroke();
    }

    // Glowing turntable pedestal ring
    ctx.beginPath();
    const ringSegs = 40;
    for (let i = 0; i <= ringSegs; i++) {
      const ang = (i / ringSegs) * Math.PI * 2;
      const p = project3DPoint(Math.cos(ang) * 1.05, floorY, Math.sin(ang) * 1.05, cosY, sinY, cosX, sinX, cx, cy, scale);
      if (i === 0) ctx.moveTo(p.sx, p.sy);
      else ctx.lineTo(p.sx, p.sy);
    }
    ctx.strokeStyle = activeStage === 'ivory' ? 'rgba(200, 150, 62, 0.55)' : 'rgba(232, 199, 123, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  function drawAxisGizmo(cosY, sinY, cosX, sinX) {
    const gx = 46;
    const gy = 48;
    const len = 24;
    const axes = [
      { label: 'X', vec: [1, 0, 0], color: '#ef4444' },
      { label: 'Y', vec: [0, 1, 0], color: '#22c55e' },
      { label: 'Z', vec: [0, 0, 1], color: '#3b82f6' }
    ];
    axes.forEach((ax) => {
      const x1 = ax.vec[0] * cosY - ax.vec[2] * sinY;
      const z1 = ax.vec[0] * sinY + ax.vec[2] * cosY;
      const y2 = ax.vec[1] * cosX - z1 * sinX;
      const ex = gx + x1 * len;
      const ey = gy - y2 * len;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = ax.color;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = ax.color;
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText(ax.label, ex + 4, ey + 3);
    });
  }

  function render3DFrame() {
    fpsCount += 1;
    const now = performance.now();
    if (now - fpsLastTs >= 600) {
      const fps = Math.round((fpsCount * 1000) / (now - fpsLastTs));
      const fpsEl = document.getElementById('telemetryFps');
      if (fpsEl) fpsEl.textContent = `${fps} FPS`;
      fpsCount = 0;
      fpsLastTs = now;
    }

    if (!useModelViewer) {
      const w = canvas.parentElement.clientWidth;
      const h = canvas.parentElement.clientHeight;
      ctx.clearRect(0, 0, w, h);

      if (autoRotate && !dragging) rotY += 0.008;

      const mesh = activeMesh();
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const scale = Math.min(w, h) * 0.34 * zoom;
      const cx = w * 0.5, cy = h * 0.5;

      if (showGrid) {
        drawStudioGrid(cosY, sinY, cosX, sinX, cx, cy, scale);
      }

      const transformed = mesh.verts.map(([vx, vy, vz]) =>
        project3DPoint(vx, vy, vz, cosY, sinY, cosX, sinX, cx, cy, scale)
      );

      const lightDir = [0.48, 0.76, 0.55];
      const lLen = Math.hypot(...lightDir);
      const lx = lightDir[0] / lLen, ly = lightDir[1] / lLen, lz = lightDir[2] / lLen;

      const drawFaces = [];
      const maxFacesToDraw = Math.min(mesh.faces.length, 4500);
      for (let i = 0; i < maxFacesToDraw; i++) {
        const [ia, ib, ic] = mesh.faces[i];
        const a = transformed[ia], b = transformed[ib], c = transformed[ic];
        if (!a || !b || !c) continue;

        const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z;
        const wx = c.x - a.x, wy = c.y - a.y, wz = c.z - a.z;
        let nx = uy * wz - uz * wy;
        let ny = uz * wx - ux * wz;
        let nz = ux * wy - uy * wx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen; ny /= nLen; nz /= nLen;

        if (activeShader !== 'wireframe' && nz < -0.15) continue;
        drawFaces.push({ a, b, c, z: (a.z + b.z + c.z) / 3, nx, ny, nz, i });
      }

      drawFaces.sort((p, q) => p.z - q.z);

      drawFaces.forEach((f) => {
        ctx.beginPath();
        ctx.moveTo(f.a.sx, f.a.sy);
        ctx.lineTo(f.b.sx, f.b.sy);
        ctx.lineTo(f.c.sx, f.c.sy);
        ctx.closePath();

        if (activeShader === 'wireframe') {
          ctx.strokeStyle = activeStage === 'ivory'
            ? 'rgba(30, 58, 138, 0.85)'
            : 'rgba(232, 199, 123, 0.85)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
          return;
        }

        const diff = Math.max(0.22, f.nx * lx + f.ny * ly + f.nz * lz) * exposure;
        const rim = Math.pow(1 - Math.max(0, f.nz), 2.2) * 0.35;
        const spec = Math.pow(Math.max(0, f.nz * 0.85 + f.ny * 0.45), 14) * 0.55 * exposure;

        let base = [215, 198, 174];
        if (activeShader === 'jewel') {
          base = CLASSIC_FACE_COLORS[f.i % CLASSIC_FACE_COLORS.length];
        }

        const r = Math.min(255, Math.round(base[0] * diff + spec * 255 + rim * 90));
        const g = Math.min(255, Math.round(base[1] * diff + spec * 245 + rim * 140));
        const b = Math.min(255, Math.round(base[2] * diff + spec * 220 + rim * 240));
        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.fill();
        ctx.strokeStyle = wireOverlay ? 'rgba(232, 199, 123, 0.65)' : 'rgba(255,255,255,0.08)';
        ctx.lineWidth = wireOverlay ? 0.9 : 0.6;
        ctx.stroke();
      });

      drawAxisGizmo(cosY, sinY, cosX, sinX);
    }

    requestAnimationFrame(render3DFrame);
  }

  // Pause offscreen turntable rotation on mobile/desktop so WebGL doesn't drain FPS during page scroll
  if (modelViewer && 'IntersectionObserver' in window) {
    const mvObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!useModelViewer) return;
        modelViewer.autoRotate = entry.isIntersecting ? autoRotate : false;
      });
    }, { threshold: 0.08 });
    mvObserver.observe(modelViewer);
  }

  // Viewport Controls
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    rotY += (e.clientX - lastX) * 0.01;
    rotX = Math.max(-1.35, Math.min(1.35, rotX + (e.clientY - lastY) * 0.01));
    lastX = e.clientX;
    lastY = e.clientY;
  });
  canvas.addEventListener('pointerup', () => { dragging = false; });

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoom = Math.max(0.65, Math.min(1.75, zoom - Math.sign(e.deltaY) * 0.06));
  }, { passive: false });

  document.querySelectorAll('[data-shader]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-shader]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeShader = btn.dataset.shader;
      if (activeShowcaseModel && useModelViewer && modelViewer) {
        modelViewer.style.filter = activeShader === 'clay' ? 'grayscale(1) contrast(1.12) brightness(1.06)' : '';
        updateTelemetry();
      } else {
        if (modelViewer) modelViewer.style.filter = '';
        setViewerMode(false);
      }
    });
  });

  const wireOverlayBtn = document.getElementById('wireOverlayBtn');
  if (wireOverlayBtn) {
    wireOverlayBtn.addEventListener('click', () => {
      wireOverlay = !wireOverlay;
      wireOverlayBtn.classList.toggle('active', wireOverlay);
      setViewerMode(false);
    });
  }

  const gridToggleBtn = document.getElementById('gridToggleBtn');
  if (gridToggleBtn) {
    gridToggleBtn.addEventListener('click', () => {
      showGrid = !showGrid;
      gridToggleBtn.classList.toggle('active', showGrid);
      gridToggleBtn.textContent = `3D Grid: ${showGrid ? 'ON' : 'OFF'}`;
    });
  }

  document.getElementById('zoomSlider')?.addEventListener('input', (e) => {
    zoom = parseFloat(e.target.value);
    if (useModelViewer && modelViewer) {
      modelViewer.fieldOfView = `${Math.round(50 / zoom)}deg`;
    }
  });

  document.getElementById('exposureSlider')?.addEventListener('input', (e) => {
    exposure = parseFloat(e.target.value);
    modelViewer.exposure = exposure;
  });

  document.getElementById('resetCameraBtn').addEventListener('click', () => {
    resetShowcaseCameraView(true);
  });

  document.getElementById('fullscreenViewportBtn').addEventListener('click', () => {
    const shell = viewportDropZone.closest('.viewport-shell');
    if (!document.fullscreenElement) {
      shell?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  const autoRotateBtn = document.getElementById('autoRotateBtn');
  autoRotateBtn.addEventListener('click', () => {
    autoRotate = !autoRotate;
    autoRotateBtn.classList.toggle('active', autoRotate);
    autoRotateBtn.textContent = `Auto-Turntable: ${autoRotate ? 'ON' : 'OFF'}`;
    modelViewer.autoRotate = autoRotate;
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Init + Hydrate IndexedDB uploads BEFORE initial activation so selected model loads directly without flashing Cinema Drone
  renderProfile();
  renderTimeline();
  renderCraft();
  renderWorks();
  renderLinks();
  renderResumeStatus();
  renderShowcaseModelPills();
  applyHdriPreset(state.activeHdri || DEFAULT_ACTIVE_HDRI, false);

  const idbHydratePromise = idbGetAllGlb().then((records) => {
    if (!records.length) return false;
    let updated = false;
    records.forEach((rec) => {
      const m = (state.showcaseModels || []).find((x) => x.id === rec.id);
      if (m && rec.blob) {
        m.sessionUrl = makeTypedModelBlobUrl(rec.blob, rec.filename || m.filename);
        if (m.src && m.src.startsWith('assets/models/')) {
          pendingGlbFiles.set(m.id, { filename: rec.filename || m.filename, file: rec.blob });
        }
        updated = true;
      }
    });
    return updated;
  });

  Promise.race([
    idbHydratePromise,
    new Promise((resolve) => setTimeout(() => resolve('timeout'), 180))
  ]).then((res) => {
    activateShowcaseModel(state.activeShowcaseId || DEFAULT_ACTIVE_SHOWCASE);
    if (res === 'timeout') {
      idbHydratePromise.then((updated) => {
        if (updated && state.activeShowcaseId) {
          activateShowcaseModel(state.activeShowcaseId);
        }
      });
    }
  });
  requestAnimationFrame(render3DFrame);
})();
