(() => {
  const STORAGE_KEY = 'karthick_3d_portfolio_v8';

  const DEFAULT_PROFILE = {
    brandName: 'Karthick_MS',
    artistName: 'Karthick_MS',
    roleTag: '3D Generalist & 3D Artist',
    availabilityBadge: 'Classic Elegance • Open for 3D Commissions',
    heroBio:
      'Creative and detail-oriented 3D Generalist with 3+ years of experience in 3D modeling, texturing, realistic rendering, and cinematic lighting using Blender, ZBrush, Substance Painter, Photoshop, and Unreal Engine 5.',
    contactEmail: 'karthick9159093247@gmail.com',
    contactPhone: '+91 9159093247',
    contactLocation: 'Tiruchirappalli, Tamilnadu, India - 621214',
    resumeSummary:
      'Creative and detail-oriented 3D Generalist with 3+ years of experience in 3D modeling, texturing, realistic rendering, and cinematic lighting. Skilled in Blender, ZBrush, Substance Painter, Photoshop, and Unreal Engine 5.',
    photoDataUrl: ''
  };

  const DEFAULT_RESUME = {
    name: 'Karthick_MS_Resume.jpg',
    type: 'image/jpeg',
    dataUrl: 'assets/karthick-resume.jpg'
  };

  const DEFAULT_LINKS = [
    { id: 'lnk-0', title: 'GitHub Portfolio Repo', url: 'https://github.com/karthick13052003-cyber/Karthick-3D-Artist-Portfolio', tag: 'GitHub' },
    { id: 'lnk-1', title: 'ArtStation Portfolio', url: 'https://ms_karthick.artstation.com/', tag: '3D Gallery' },
    { id: 'lnk-2', title: 'Behance Showcase', url: 'https://www.behance.net/', tag: 'Case Studies' },
    { id: 'lnk-3', title: 'Sketchfab 3D Models', url: 'https://sketchfab.com/', tag: 'GLB / Web3D' },
    { id: 'lnk-4', title: 'LinkedIn Profile', url: 'https://www.linkedin.com/in/karthick-ms-b44b96297/', tag: 'Network' }
  ];

  const DEFAULT_PROJECTS = [
    {
      id: 'proj-police-bear',
      title: 'Stylized Police Bear Character – 3D Game Asset',
      category: 'sculpture',
      badgeClass: 'badge-cobalt',
      badgeLabel: 'Character & Game Asset',
      year: '2026',
      engine: 'Blender • Substance Painter • UE5',
      polycount: 'Game-Ready Character Asset',
      lighting: 'Stylized Patrol Scene Lighting',
      desc: 'Stylized Police Bear character designed with a tactical police uniform, detailed accessories, and realistic patrol vehicles in the background.',
      image: 'assets/proj-police-bear.jpg',
      images: [
        'assets/proj-police-bear.jpg',
        'assets/proj-police-bear-2.jpg',
        'assets/proj-police-bear-3.jpg',
        'assets/proj-police-bear-4.jpg',
        'assets/proj-police-bear-5.jpg'
      ],
      url: 'https://ms_karthick.artstation.com/projects/V8goZR',
      palette: ['#1E3A8A', '#C8963E', '#136F63', '#1C1917'],
      custom: false
    },
    {
      id: 'proj-the-relic',
      title: 'The Relic | A Real-Time Environment Story',
      category: 'architecture',
      isVideoPost: true,
      badgeClass: 'badge-emerald',
      badgeLabel: 'UE5 Environment Video',
      year: '2026',
      engine: 'Unreal Engine 5 • Lumen GI • Nanite',
      polycount: 'Full Modular Nordic Harbor',
      lighting: 'Lumen GI & Atmospheric Fog',
      desc: 'A Nordic harbor town frozen in time, built entirely in Unreal Engine 5—featuring modular layout, lantern street lighting, snow scatter, and the golden antler skull relic.',
      image: 'assets/proj-the-relic.jpg',
      video: 'assets/proj-the-relic.mp4',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7452269358480904192/',
      palette: ['#1E3A8A', '#C8963E', '#0F172A', '#136F63'],
      custom: false
    },
    {
      id: 'proj-frozen-docks',
      title: 'Frozen Docks | Real-Time Environment',
      category: 'architecture',
      isVideoPost: true,
      badgeClass: 'badge-terracotta',
      badgeLabel: 'UE5 Cinematic Video',
      year: '2026',
      engine: 'Unreal Engine 5 • Lumen • Nanite',
      polycount: 'Real-Time Harbor Scene',
      lighting: 'Winter Night Mood & Lantern Glow',
      desc: 'Cinematic real-time Nordic harbor environment crafted to tell a story through weathered wood, lantern glow, and snow-dusted rooftops.',
      image: 'assets/proj-frozen-docks.jpg',
      video: 'assets/proj-frozen-docks.mp4',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7451847029766402048/',
      palette: ['#254EDB', '#C8963E', '#136F63', '#D95D39'],
      custom: false
    },
    {
      id: 'proj-wooden-wagon',
      title: 'Vintage Wooden Wagon | Realistic Wooden Cart',
      category: 'hard-surface',
      badgeClass: 'badge-gold',
      badgeLabel: 'Game-Ready Prop',
      year: '2025',
      engine: 'Blender • Substance Painter • UE5',
      polycount: 'Game-Ready 3D Model',
      lighting: 'PBR Cycles & Real-Time Lookdev',
      desc: 'Vintage wooden wagon and realistic wooden cart asset crafted with weathered timber grain, iron fittings, and game-ready PBR textures.',
      image: 'assets/proj-wooden-wagon.jpg',
      images: [
        'assets/proj-wooden-wagon-3.jpg',
        'assets/proj-wooden-wagon-4.jpg',
        'assets/proj-wooden-wagon.jpg',
        'assets/proj-wooden-wagon-2.jpg'
      ],
      url: 'https://ms_karthick.artstation.com/projects/Jr1qPv',
      palette: ['#C8963E', '#78350F', '#136F63', '#1C1917'],
      custom: false
    },
    {
      id: 'proj-ambulance',
      title: 'Realistic Ambulance Design – Game Ready Asset',
      category: 'hard-surface',
      badgeClass: 'badge-terracotta',
      badgeLabel: 'Vehicle Hard-Surface',
      year: '2025',
      engine: 'Blender • Substance Painter • UE5',
      polycount: 'Game-Ready Vehicle Asset',
      lighting: 'Studio PBR & Reflections',
      desc: 'Detailed emergency ambulance vehicle built as a game-ready hard-surface asset with clean exterior paneling, emergency lighting, and PBR materials.',
      image: 'assets/proj-ambulance.jpg',
      images: [
        'assets/proj-ambulance.jpg',
        'assets/proj-ambulance-2.jpg',
        'assets/proj-ambulance-3.jpg',
        'assets/proj-ambulance-4.jpg',
        'assets/proj-ambulance-5.jpg',
        'assets/proj-ambulance-6.jpg'
      ],
      url: 'https://ms_karthick.artstation.com/projects/P6R4a1',
      palette: ['#D95D39', '#254EDB', '#F8FAFC', '#1C1917'],
      custom: false
    },
    {
      id: 'proj-retro-neighborhood',
      title: 'Retro Neighborhood – 3D Environment Rendering',
      category: 'architecture',
      badgeClass: 'badge-cobalt',
      badgeLabel: '3D Environment',
      year: '2025',
      engine: 'Blender • Substance Painter • UE5',
      polycount: 'Architectural Street Scene',
      lighting: 'Warm Retro Daylight',
      desc: 'Atmospheric retro neighborhood environment featuring modular building facades, street props, and warm architectural lighting.',
      image: 'assets/proj-retro-neighborhood.jpg',
      images: [
        'assets/proj-retro-neighborhood.jpg',
        'assets/proj-retro-neighborhood-2.jpg'
      ],
      url: 'https://ms_karthick.artstation.com/projects/0lbYvY',
      palette: ['#D95D39', '#C8963E', '#1E3A8A', '#136F63'],
      custom: false
    },
    {
      id: 'proj-artstation-anim',
      title: '3D Animation Project for ArtStation Showcase',
      category: 'hard-surface',
      isVideoPost: true,
      badgeClass: 'badge-emerald',
      badgeLabel: '3D Animation Video',
      year: '2025',
      engine: 'Blender • Substance Painter • UE5',
      polycount: 'Animated Showcase Piece',
      lighting: 'Cinematic Rim Lighting',
      desc: 'Realistic 3D animation project crafted for ArtStation showcase, combining detailed hard-surface modeling, lookdev, and motion.',
      image: 'assets/proj-artstation-anim.jpg',
      video: 'assets/proj-artstation-anim.mp4',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7378257719427854336/',
      palette: ['#136F63', '#C8963E', '#254EDB', '#1C1917'],
      custom: false
    },
    {
      id: 'proj-env-blender',
      title: 'Two Types of Environmental Project Work in Blender',
      category: 'architecture',
      badgeClass: 'badge-terracotta',
      badgeLabel: 'Blender Environment',
      year: '2025',
      engine: 'Blender • Substance Painter • ZBrush',
      polycount: 'Dual Environment Study',
      lighting: 'Naturalistic Studio Lighting',
      desc: 'Comparative environment study built in Blender exploring distinct lighting moods, terrain composition, and material shaders.',
      image: 'assets/proj-env-blender.jpg',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7322266323873316864/',
      palette: ['#136F63', '#D95D39', '#C8963E', '#1E3A8A'],
      custom: false
    },
    {
      id: 'proj-frog-anim',
      title: 'Frog Animation in Blender Creation',
      category: 'sculpture',
      badgeClass: 'badge-emerald',
      badgeLabel: 'Character & Animation',
      year: '2025',
      engine: 'Blender 3D',
      polycount: 'Rigged & Animated Character',
      lighting: 'Studio Character Lighting',
      desc: 'Organic character modeling, texturing, and animation study created inside Blender 3D.',
      image: 'assets/proj-frog-anim.jpg',
      images: [
        'assets/proj-frog-anim.jpg',
        'assets/proj-frog-anim-2.jpg'
      ],
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7317590772336185344/',
      palette: ['#136F63', '#C8963E', '#254EDB', '#1C1917'],
      custom: false
    },
    {
      id: 'proj-toolkit',
      title: 'Blender Modeling & Texturing Toolkit',
      category: 'hard-surface',
      badgeClass: 'badge-gold',
      badgeLabel: 'Modeling & Texturing',
      year: '2025',
      engine: 'Blender 3D',
      polycount: 'Prop & Asset Collection',
      lighting: 'Clean Lookdev Turntable',
      desc: 'Comprehensive modeling and texturing toolkit workflow built within Blender for advanced 3D production assets.',
      image: 'assets/proj-toolkit.jpg',
      images: [
        'assets/proj-toolkit.jpg',
        'assets/proj-toolkit-2.jpg',
        'assets/proj-toolkit-3.jpg'
      ],
      url: 'https://ms_karthick.artstation.com/projects/zxR84L',
      palette: ['#C8963E', '#254EDB', '#D95D39', '#136F63'],
      custom: false
    },
    {
      id: 'proj-tv-stand',
      title: 'TV Stand (Famous One Style) 3D Model',
      category: 'architecture',
      badgeClass: 'badge-cobalt',
      badgeLabel: 'Product & Furniture',
      year: '2025',
      engine: 'Blender 3D',
      polycount: 'Interior Furniture Asset',
      lighting: 'Interior Studio Render',
      desc: 'Modern TV stand 3D furniture model designed in the Famous One style, equipped with twin storage cupboards and wood-grain shading.',
      image: 'assets/proj-tv-stand.jpg',
      images: [
        'assets/proj-tv-stand.jpg',
        'assets/proj-tv-stand-2.jpg',
        'assets/art-tvstand-3.jpg'
      ],
      url: 'https://ms_karthick.artstation.com/projects/YG2moX',
      palette: ['#C8963E', '#78350F', '#1E3A8A', '#1C1917'],
      custom: false
    },
    {
      id: 'proj-interior-design',
      title: 'Three-Dimensional Models for Interior Design',
      category: 'architecture',
      badgeClass: 'badge-terracotta',
      badgeLabel: 'Interior Visualization',
      year: '2025',
      engine: 'Blender 3D',
      polycount: 'Interior Architectural Assets',
      lighting: 'Warm Interior Illumination',
      desc: 'Inaugural 3D interior design asset collection featuring architectural props, balanced lighting, and realistic interior textures.',
      image: 'assets/proj-interior-design.jpg',
      images: [
        'assets/proj-interior-design.jpg',
        'assets/proj-interior-design-2.jpg',
        'assets/proj-interior-design-3.jpg',
        'assets/proj-interior-design-4.jpg',
        'assets/proj-interior-design-5.jpg'
      ],
      url: 'https://ms_karthick.artstation.com/projects/WX0w3J',
      palette: ['#D95D39', '#C8963E', '#136F63', '#1E3A8A'],
      custom: false
    },
    {
      id: 'art-vader-bot',
      title: 'Imaginext Darth Vader BOT',
      category: 'hard-surface',
      badgeClass: 'badge-cobalt',
      badgeLabel: 'Character Hard-Surface',
      year: '2025',
      engine: 'Blender • Substance 3D Painter • Photoshop',
      polycount: '5 Angles & Lookdev',
      lighting: 'Studio Character Turntable',
      desc: 'Stylized hard-surface Imaginext Darth Vader BOT character model with multi-angle studio renders and PBR material detailing.',
      image: 'assets/art-vader-1.jpg',
      images: [
        'assets/art-vader-1.jpg',
        'assets/art-vader-2.jpg',
        'assets/art-vader-3.jpg',
        'assets/art-vader-4.jpg',
        'assets/art-vader-5.jpg'
      ],
      url: 'https://ms_karthick.artstation.com/projects/dyWADX',
      palette: ['#1C1917', '#D95D39', '#254EDB', '#C8963E'],
      custom: false
    },
    {
      id: 'art-desert-oasis',
      title: 'Desert Oasis Old Temple',
      category: 'architecture',
      badgeClass: 'badge-gold',
      badgeLabel: 'Environment & Sculpt',
      year: '2025',
      engine: 'Blender • ZBrush • Substance 3D Painter',
      polycount: '5 Environment Views',
      lighting: 'Warm Desert Sunlight',
      desc: 'Ancient desert oasis temple ruins sculpted in ZBrush and assembled in Blender with weathered stone architecture and lush palm greenery.',
      image: 'assets/art-oasis-1.jpg',
      images: [
        'assets/art-oasis-1.jpg',
        'assets/art-oasis-2.jpg',
        'assets/art-oasis-3.jpg',
        'assets/art-oasis-4.jpg',
        'assets/art-oasis-5.jpg'
      ],
      url: 'https://ms_karthick.artstation.com/projects/bgvJQa',
      palette: ['#C8963E', '#D95D39', '#136F63', '#1E3A8A'],
      custom: false
    },
    {
      id: 'art-rattan-daybed',
      title: 'Rattan Kids Twin Daybed',
      category: 'architecture',
      badgeClass: 'badge-terracotta',
      badgeLabel: 'Product & Furniture',
      year: '2025',
      engine: 'Blender • Substance 3D Painter • Photoshop',
      polycount: '3 Product Renders',
      lighting: 'Soft Interior Studio',
      desc: 'Woven rattan kids twin daybed 3D product asset featuring natural wicker weaving, plush bedding, and clean furniture topology.',
      image: 'assets/art-rattan-1.jpg',
      images: [
        'assets/art-rattan-1.jpg',
        'assets/art-rattan-2.jpg',
        'assets/art-rattan-3.jpg'
      ],
      url: 'https://ms_karthick.artstation.com/projects/1NgBN8',
      palette: ['#C8963E', '#FBF7F0', '#136F63', '#78350F'],
      custom: false
    },
    {
      id: 'art-base-char-anim',
      title: 'Base Character Animation',
      category: 'sculpture',
      badgeClass: 'badge-emerald',
      badgeLabel: 'Character & Rigging',
      year: '2025',
      engine: 'Blender • ZBrush • Photoshop',
      polycount: '5 Character Renders',
      lighting: 'Studio Character Rig View',
      desc: 'Stylized base character sculpt and animation poses developed in Blender and ZBrush for game and animation workflows.',
      image: 'assets/art-basechar-1.jpg',
      images: [
        'assets/art-basechar-1.jpg',
        'assets/art-basechar-2.jpg',
        'assets/art-basechar-3.jpg',
        'assets/art-basechar-4.jpg',
        'assets/art-basechar-5.jpg'
      ],
      url: 'https://ms_karthick.artstation.com/projects/qJn4dP',
      palette: ['#136F63', '#254EDB', '#C8963E', '#1C1917'],
      custom: false
    },
    {
      id: 'art-ghost-skeleton',
      title: 'Ghost Skeleton',
      category: 'sculpture',
      badgeClass: 'badge-cobalt',
      badgeLabel: 'Sculpt & Character',
      year: '2025',
      engine: 'Blender • ZBrush • Substance 3D Painter',
      polycount: 'Sculpted Character Asset',
      lighting: 'Moody Rim Lighting',
      desc: 'Detailed stylized skeleton character model sculpted in ZBrush with bone texturing in Substance 3D Painter.',
      image: 'assets/art-ghost-1.jpg',
      images: ['assets/art-ghost-1.jpg'],
      url: 'https://ms_karthick.artstation.com/projects/DL8mNy',
      palette: ['#1E3A8A', '#136F63', '#E2E8F0', '#1C1917'],
      custom: false
    },
    {
      id: 'art-sofa-indoor-2',
      title: 'Sofa Indoor 2',
      category: 'architecture',
      badgeClass: 'badge-gold',
      badgeLabel: 'Interior Furniture',
      year: '2025',
      engine: 'Blender • Substance 3D Painter • Photoshop',
      polycount: '2 Interior Angles',
      lighting: 'Warm Daylight Interior',
      desc: 'Contemporary indoor sofa furniture visualization with realistic fabric folds, cushions, and PBR interior shading.',
      image: 'assets/art-sofa2-1.jpg',
      images: ['assets/art-sofa2-1.jpg', 'assets/art-sofa2-2.jpg'],
      url: 'https://ms_karthick.artstation.com/projects/L4y8K0',
      palette: ['#C8963E', '#D95D39', '#1E3A8A', '#FBF7F0'],
      custom: false
    },
    {
      id: 'art-sofa-indoor-1',
      title: 'Sofa Indoor 1',
      category: 'architecture',
      badgeClass: 'badge-terracotta',
      badgeLabel: 'Interior Furniture',
      year: '2025',
      engine: 'Blender • Substance 3D Painter • Photoshop',
      polycount: 'Furniture Asset',
      lighting: 'Clean Interior Studio',
      desc: '3D lounge sofa interior asset built in Blender with tailored upholstery and warm interior lookdev.',
      image: 'assets/art-sofa1-1.jpg',
      images: ['assets/art-sofa1-1.jpg'],
      url: 'https://ms_karthick.artstation.com/projects/Jr5Omn',
      palette: ['#D95D39', '#C8963E', '#136F63', '#1C1917'],
      custom: false
    },
    {
      id: 'art-outdoor',
      title: 'Outdoor Environment Scene',
      category: 'architecture',
      badgeClass: 'badge-emerald',
      badgeLabel: 'Outdoor ArchViz',
      year: '2025',
      engine: 'Blender • Substance 3D Painter • Photoshop',
      polycount: 'Exterior Visualization',
      lighting: 'Natural Exterior Daylight',
      desc: 'Exterior 3D architectural and outdoor environment visualization crafted in Blender.',
      image: 'assets/art-outdoor-1.jpg',
      images: ['assets/art-outdoor-1.jpg'],
      url: 'https://ms_karthick.artstation.com/projects/mA45ya',
      palette: ['#136F63', '#254EDB', '#C8963E', '#D95D39'],
      custom: false
    },
    {
      id: 'work-drone',
      title: 'Valkyrie X4: Cinema Quadcopter Drone',
      category: 'hard-surface',
      badgeClass: 'badge-emerald',
      badgeLabel: 'Drone & Hard-Surface',
      year: '2026',
      engine: 'Blender • Substance • UE5',
      polycount: '112,400 tris (Game/GLB Ready)',
      lighting: 'Volumetric rim + cobalt studio bounce',
      desc: 'Carbon-fiber cinema drone with 3-axis stabilized titanium gimbal, aerodynamic rotor shrouds, and PBR wear shaders.',
      image: 'assets/work-drone.jpg',
      url: '',
      palette: ['#136F63', '#254EDB', '#C8963E', '#1C1917'],
      custom: false
    }
  ];

  let state = loadState();
  let currentFilter = 'all';
  let activeModalWorkId = null;
  let resumeSessionUrl = null;
  let glbSessionUrl = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return {
          profile: { ...DEFAULT_PROFILE },
          links: [...DEFAULT_LINKS],
          projects: [...DEFAULT_PROJECTS],
          resume: { ...DEFAULT_RESUME }
        };
      }
      const parsed = JSON.parse(raw);
      return {
        profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
        links: Array.isArray(parsed.links) ? parsed.links : [...DEFAULT_LINKS],
        projects: Array.isArray(parsed.projects) && parsed.projects.length ? parsed.projects : [...DEFAULT_PROJECTS],
        resume: parsed.resume || { ...DEFAULT_RESUME }
      };
    } catch {
      return {
        profile: { ...DEFAULT_PROFILE },
        links: [...DEFAULT_LINKS],
        projects: [...DEFAULT_PROJECTS],
        resume: { ...DEFAULT_RESUME }
      };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // If quota exceeded due to large binary DataURL, still keep session working
    }
  }

  // ===== THEME TOGGLE =====
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  themeToggle.addEventListener('click', () => {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'classic' ? 'studio' : 'classic';
    html.setAttribute('data-theme', next);
    themeLabel.textContent = next === 'classic' ? 'Studio Dark' : 'Classic Ivory';
  });

  // ===== BIND PROFILE DATA =====
  function renderProfile() {
    const p = state.profile;
    document.querySelectorAll('[data-bind]').forEach((el) => {
      const key = el.getAttribute('data-bind');
      if (p[key] !== undefined) el.textContent = p[key];
    });

    const emailLink = document.getElementById('contactEmailLink');
    emailLink.href = `mailto:${p.contactEmail}`;
    emailLink.textContent = p.contactEmail;

    const phoneLink = document.getElementById('contactPhoneLink');
    phoneLink.href = `tel:${p.contactPhone.replace(/\s+/g, '')}`;
    phoneLink.textContent = p.contactPhone;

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
        </div>
      `;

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
      const thumbSrc = item.poster || item.src;
      btn.innerHTML = `<img src="${thumbSrc}" alt="Slide ${idx + 1}" />`;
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

    const delBtn = document.getElementById('modalDeleteWorkBtn');
    delBtn.hidden = !work.custom;
    workModal.hidden = false;
  }

  document.getElementById('modalClose').addEventListener('click', closeWorkModal);
  document.getElementById('modalCommissionBtn').addEventListener('click', closeWorkModal);
  workModal.addEventListener('click', (e) => { if (e.target === workModal) closeWorkModal(); });
  document.getElementById('modalDeleteWorkBtn').addEventListener('click', () => {
    if (!activeModalWorkId) return;
    state.projects = state.projects.filter((w) => w.id !== activeModalWorkId);
    saveState();
    renderWorks();
    closeWorkModal();
  });

  // Add Project Image or Video Modal
  const addProjectModal = document.getElementById('addProjectModal');
  document.getElementById('openAddProjectBtn').addEventListener('click', () => { addProjectModal.hidden = false; });
  document.getElementById('addProjectClose').addEventListener('click', () => { addProjectModal.hidden = true; });
  addProjectModal.addEventListener('click', (e) => { if (e.target === addProjectModal) addProjectModal.hidden = true; });

  document.getElementById('addProjectForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const files = Array.from(document.getElementById('newWorkImageFile').files || []);
    const videoUrlInput = document.getElementById('newWorkVideoUrl').value.trim();
    if (!files.length && !videoUrlInput) return;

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
    saveState();
    renderWorks();
    e.target.reset();
    addProjectModal.hidden = true;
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
          <button class="remove-link-btn" type="button" title="Remove Link" aria-label="Remove Link">✕</button>
        </div>
      `;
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
    quickAddLinkForm.hidden = !quickAddLinkForm.hidden;
  });

  quickAddLinkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('newLinkTitle').value.trim();
    const url = document.getElementById('newLinkUrl').value.trim();
    const tag = document.getElementById('newLinkTag').value.trim() || 'Website';
    if (!title || !url) return;

    state.links.push({ id: 'lnk-' + Date.now(), title, url, tag });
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
    const projectType = String(data.get('projectType') || '').trim();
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
          projectType,
          message,
          _subject: `New 3D Portfolio Inquiry from ${senderName} — Karthick_MS`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const result = await response.json().catch(() => ({}));
      if (response.ok && (result.success === true || result.success === 'true')) {
        feedback.textContent = `Message sent directly to ${targetEmail}! (First-time setup: check your Gmail inbox once to click Activate Form.)`;
        form.reset();
      } else {
        throw new Error(result.message || 'Email relay pending activation');
      }
    } catch {
      const subject = encodeURIComponent(`3D Commission Inquiry (${projectType}) from ${senderName}`);
      const body = encodeURIComponent(`Name: ${senderName}\nEmail: ${senderEmail}\nProject Type: ${projectType}\n\nMessage:\n${message}`);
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
    document.getElementById('custHeroBio').value = p.heroBio;
    document.getElementById('custEmail').value = p.contactEmail;
    document.getElementById('custPhone').value = p.contactPhone;
    document.getElementById('custLocation').value = p.contactLocation;
    document.getElementById('custResumeSummary').value = p.resumeSummary;
    customizerDrawer.hidden = false;
  }

  document.getElementById('openCustomizerBtn').addEventListener('click', openCustomizer);
  document.getElementById('closeCustomizerBtn').addEventListener('click', () => { customizerDrawer.hidden = true; });
  customizerDrawer.addEventListener('click', (e) => { if (e.target === customizerDrawer) customizerDrawer.hidden = true; });

  document.getElementById('customizerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.profile.brandName = document.getElementById('custBrandName').value.trim() || DEFAULT_PROFILE.brandName;
    state.profile.artistName = document.getElementById('custArtistName').value.trim() || DEFAULT_PROFILE.artistName;
    state.profile.roleTag = document.getElementById('custRoleTag').value.trim() || DEFAULT_PROFILE.roleTag;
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
    renderWorks();
    renderLinks();
    renderResumeStatus();
    customizerDrawer.hidden = true;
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
  let exposure = 1.1;
  let useModelViewer = false;
  let customGlbMesh = null;
  let autoRotate = true;
  let zoom = 1.05;
  let rotX = 0.42;
  let rotY = 0.65;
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

  function activeMesh() {
    if (activeMeshKey === 'custom-glb' && customGlbMesh) return customGlbMesh;
    return MESH_CACHE[activeMeshKey] || MESH_CACHE.gem;
  }

  function updateTelemetry() {
    const m = activeMesh();
    document.getElementById('viewportModelTitle').textContent = m.name;
    document.getElementById('telemetryVerts').textContent = `VERTS: ${m.verts.length.toLocaleString()}`;
    document.getElementById('telemetryFaces').textContent = `FACES: ${m.faces.length.toLocaleString()}`;
    document.getElementById('telemetryMode').textContent = useModelViewer
      ? 'ENGINE: MODEL-VIEWER PBR'
      : `SHADER: ${activeShader.toUpperCase()}`;
  }

  function setViewerMode(enableModelViewer) {
    useModelViewer = enableModelViewer && Boolean(window.customElements?.get('model-viewer'));
    canvas.hidden = useModelViewer;
    modelViewer.hidden = !useModelViewer;
    updateTelemetry();
  }

  async function loadGlbFileOrBlob(blobOrFile, labelName) {
    if (glbSessionUrl) URL.revokeObjectURL(glbSessionUrl);
    glbSessionUrl = URL.createObjectURL(blobOrFile);

    // Parse binary .glb for telemetry + offline Canvas 3D fallback
    if (labelName.toLowerCase().endsWith('.glb')) {
      try {
        const buf = await blobOrFile.arrayBuffer();
        customGlbMesh = parseGlbBinary(buf, labelName);
        activeMeshKey = 'custom-glb';
      } catch {
        // Ignore if file is glTF JSON or complex; model-viewer will handle when online
      }
    } else {
      customGlbMesh = { ...MESH_CACHE.gem, name: labelName };
      activeMeshKey = 'custom-glb';
    }

    if (window.customElements?.get('model-viewer')) {
      modelViewer.src = glbSessionUrl;
      setViewerMode(true);
    } else {
      setViewerMode(false);
    }
    document.getElementById('viewportHint').textContent = `Loaded ${labelName} • Drag to orbit, scroll to zoom`;
  }

  // GLB upload input & drag-and-drop
  document.getElementById('glbUploadInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) loadGlbFileOrBlob(file, file.name);
  });

  document.getElementById('loadSampleGlbBtn').addEventListener('click', () => {
    document.querySelectorAll('[data-mesh]').forEach((b) => b.classList.remove('active'));
    const blob = buildSampleGlbBlob();
    loadGlbFileOrBlob(blob, 'valkyrie_cinema_drone.glb');
  });

  viewportDropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    viewportDropZone.classList.add('drag-over');
  });
  viewportDropZone.addEventListener('dragleave', () => {
    viewportDropZone.classList.remove('drag-over');
  });
  viewportDropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    viewportDropZone.classList.remove('drag-over');
    const file = e.dataTransfer?.files?.[0];
    if (file && /\.(glb|gltf)$/i.test(file.name)) {
      loadGlbFileOrBlob(file, file.name);
    }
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
    document.getElementById('zoomSlider').value = zoom.toFixed(2);
  }, { passive: false });

  document.querySelectorAll('[data-mesh]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-mesh]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeMeshKey = btn.dataset.mesh;
      setViewerMode(false);
    });
  });

  document.querySelectorAll('[data-shader]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-shader]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeShader = btn.dataset.shader;
      setViewerMode(false);
    });
  });

  document.querySelectorAll('[data-stage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-stage]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeStage = btn.dataset.stage;
      viewportDropZone.classList.remove('theme-midnight', 'theme-ivory', 'theme-blueprint');
      viewportDropZone.classList.add(`theme-${activeStage}`);
    });
  });

  const wireOverlayBtn = document.getElementById('wireOverlayBtn');
  wireOverlayBtn.addEventListener('click', () => {
    wireOverlay = !wireOverlay;
    wireOverlayBtn.classList.toggle('active', wireOverlay);
    setViewerMode(false);
  });

  const gridToggleBtn = document.getElementById('gridToggleBtn');
  gridToggleBtn.addEventListener('click', () => {
    showGrid = !showGrid;
    gridToggleBtn.classList.toggle('active', showGrid);
    gridToggleBtn.textContent = `3D Grid: ${showGrid ? 'ON' : 'OFF'}`;
  });

  document.getElementById('zoomSlider').addEventListener('input', (e) => {
    zoom = parseFloat(e.target.value);
  });

  document.getElementById('exposureSlider').addEventListener('input', (e) => {
    exposure = parseFloat(e.target.value);
    modelViewer.exposure = exposure;
  });

  document.getElementById('resetCameraBtn').addEventListener('click', () => {
    rotX = 0.42;
    rotY = 0.65;
    zoom = 1.05;
    document.getElementById('zoomSlider').value = '1.05';
    if (useModelViewer && typeof modelViewer.resetTurntableRotation === 'function') {
      modelViewer.cameraOrbit = 'auto auto auto';
    }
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

  // Init
  renderProfile();
  renderWorks();
  renderLinks();
  renderResumeStatus();
  updateTelemetry();
  requestAnimationFrame(render3DFrame);
})();
