(() => {
  'use strict';

  const STORAGE_KEY = 'zaczusantos_portfolio_lang';

  const I18N = {
    pt: {
      page_title: 'Isaac Santos (@zaczusantos-ops) — Astrofísica, Olimpíadas Científicas & Simulações',
      skip: 'Pular para o conteúdo principal',
      nav_honors: 'Olimpíadas',
      nav_projects: 'Projetos',
      nav_leadership: 'Liderança',
      nav_observation: 'Observação',
      hero_pill: 'IOAA 2026 · Equipe Nacional Brasileira (Top 5)',
      hero_lead:
        'Estudante do Ensino Médio em Fortaleza (CE), dedicado a Astrofísica, Física, Olimpíadas Científicas, simulações computacionais e ferramentas abertas de educação científica.',
      cta_projects: 'Explorar Projetos Interativos',
      cta_github: 'Ver Perfil no GitHub ↗',
      stat_ioaa: 'Top 5 Brasil',
      stat_apps: 'Apps Web ao Vivo',
      stat_physics: 'Tópicos de Física',
      stat_initiatives: 'Iniciativas & Guias',
      honors_tag: 'TRAJETÓRIA ACADÊMICA',
      honors_title: 'Olimpíadas Científicas & Reconhecimentos',
      honors_desc:
        'Formação olímpica interdisciplinar em Astronomia, Astrofísica, Física, Química, Matemática e Linguística no Colégio Ari de Sá Aldeota (Fortaleza/CE).',
      h1_domain: 'Astronomia & Astrofísica',
      h1_title: 'IOAA 2026 — Equipe Oficial do Brasil',
      h1_desc:
        'Selecionado entre os 5 estudantes que representaram o Brasil na equipe nacional oficial da International Olympiad on Astronomy and Astrophysics (IOAA 2026).',
      h2_domain: 'Química',
      h2_title: 'Olimpíada Ibero-Americana de Química (OIAQ)',
      h2_desc:
        'Conquistou convocação oficial para representar o Brasil na Olimpíada Ibero-Americana de Química de 2026, não podendo comparecer devido a uma colisão de datas.',
      h3_domain: 'Exploração Espacial',
      h3_title: 'NASA Space Apps Challenge',
      h3_desc:
        'Desenvolvimento de navegador 3D de locais de pouso no Polo Sul Lunar com topografia NASA LRO/LOLA, efemérides SPICE, iluminação solar e janelas de comunicação.',
      h4_badge: 'Contínuo',
      h4_domain: 'Domínios Olímpicos',
      h4_title: 'Física, Matemática & Linguística',
      h4_desc:
        'Preparação ativa e multidisciplinar em Física (TBF, OBF/IPhO, OCF, SOIF), Astronomia (OBA/IOAA), Química, Matemática e Olimpíada de Linguística (OBL/IOL).',
      projects_tag: 'LABORATÓRIO & CÓDIGO ABERTO',
      projects_title: 'Simulações Interativas & Projetos',
      projects_desc:
        'Aplicações científicas rodando direto no navegador via GitHub Pages e utilitários de engenharia em Python, TypeScript e WebGL/Three.js.',
      projects_showing: 'projetos',
      filter_all: 'Todos',
      filter_astro: 'Astrofísica & Espaço',
      filter_physics: 'Física & Olimpíadas',
      filter_engineering: 'Imagem, Broadcast & Sistemas',
      lead_tag: 'IMPACTO & COMUNIDADE',
      lead_title: 'Liderança, Divulgação Científica & Projetos Editoriais',
      l1_role: 'Vice-Presidente',
      l1_desc:
        'Organização educacional dedicada a democratizar o acesso às olimpíadas científicas no Brasil. Coordenação de processos seletivos em 5 departamentos (Física, Astronomia, Matemática, Química e Mídia) e laboratórios virtuais (Astrolab e Chemlab).',
      l2_role: 'Astronomia & Mídia',
      l2_desc:
        'Atuação nos departamentos de Astronomia e Mídia, incluindo autoria de problemas olímpicos inéditos de cosmologia, materiais acadêmicos e divulgação científica para estudantes em todo o país.',
      l3_role: 'Coordenador Geral',
      l3_desc:
        'Coordenação geral da edição trilíngue em LaTeX (português, inglês e espanhol) e da revisão colaborativa da versão em português (224 páginas) com equipe de 12 revisores no Overleaf.',
      l4_role: 'Colaborador Editorial',
      l4_desc:
        'Colaboração na construção de guias estruturados de preparação olímpica, organizando trilhas de estudo progressivas e referências bibliográficas para estudantes autodidatas.',
      l5_role: 'Fundador & Líder',
      l5_desc:
        'Coletivo nacional de fotografia documental e fotojornalismo voltado a jovens fotógrafos com menos de 20 anos no Brasil, esteticamente inspirado em The Americans, de Robert Frank.',
      obs_tag: 'ASTRONOMIA OBSERVACIONAL & ASTROFOTOGRAFIA',
      obs_title: 'Do Cálculo Teórico ao Telescópio',
      obs_desc:
        'Além da modelagem computacional e da preparação olímpica, pratico astronomia observacional e astrofotografia com telescópio — registrando a Lua, Júpiter e suas luas galileanas, e objetos de céu profundo como a Nebulosa de Órion (M42) e a Nebulosa da Lagoa (M8).',
      t_moon: 'Lua',
      t_jupiter: 'Júpiter & Luas',
      t_m42: 'Nebulosa de Órion',
      t_m8: 'Nebulosa da Lagoa',
      footer_sub: 'Fortaleza, Ceará, Brasil · Per Aspera Ad Astra',
      back_top: 'Voltar ao topo ↑',
      btn_live: 'Abrir App ao Vivo ↗',
      btn_demo: 'Demo Local (?demo=1) ↗',
      btn_source: 'Código-Fonte',
      badge_flagship: 'DESTAQUE · NASA SPACE APPS',
      badge_collab: 'COLABORAÇÃO EM EQUIPE',
      cat_astro: 'Astrofísica & Espaço',
      cat_physics: 'Física & Olimpíadas',
      cat_engineering: 'Imagem & Sistemas',
    },
    en: {
      page_title: 'Isaac Santos (@zaczusantos-ops) — Astrophysics, Scientific Olympiads & Simulations',
      skip: 'Skip to main content',
      nav_honors: 'Olympiads',
      nav_projects: 'Projects',
      nav_leadership: 'Leadership',
      nav_observation: 'Observation',
      hero_pill: 'IOAA 2026 · Brazil National Team (Top 5)',
      hero_lead:
        'High school student from Fortaleza, Brazil, focused on Astrophysics, Physics, Scientific Olympiads, computational simulations, and open scientific education tools.',
      cta_projects: 'Explore Interactive Projects',
      cta_github: 'View GitHub Profile ↗',
      stat_ioaa: 'Top 5 Brazil',
      stat_apps: 'Live Web Apps',
      stat_physics: 'Physics Subtopics',
      stat_initiatives: 'Initiatives & Guides',
      honors_tag: 'ACADEMIC TRACK',
      honors_title: 'Scientific Olympiads & Honors',
      honors_desc:
        'Interdisciplinary olympiad training across Astronomy, Astrophysics, Physics, Chemistry, Mathematics, and Linguistics at Colégio Ari de Sá Aldeota (Fortaleza, CE).',
      h1_domain: 'Astronomy & Astrophysics',
      h1_title: 'IOAA 2026 — Team Brazil National Representative',
      h1_desc:
        'Selected as one of 5 students representing Brazil on the official national team at the International Olympiad on Astronomy and Astrophysics (IOAA 2026).',
      h2_domain: 'Chemistry',
      h2_title: 'Ibero-American Chemistry Olympiad (OIAQ)',
      h2_desc:
        'Earned official national selection to represent Brazil at the 2026 Ibero-American Chemistry Olympiad; unable to attend due to a scheduling conflict.',
      h3_domain: 'Space Exploration',
      h3_title: 'NASA Space Apps Challenge',
      h3_desc:
        'Built an interactive 3D Lunar South Pole landing-site navigator using NASA LRO/LOLA elevation models, SPICE ephemerides, solar illumination, and comms windows.',
      h4_badge: 'Ongoing',
      h4_domain: 'Olympiad Domains',
      h4_title: 'Physics, Mathematics & Linguistics',
      h4_desc:
        'Active multidisciplinary olympiad preparation in Physics (TBF, OBF/IPhO, OCF, SOIF), Astronomy (OBA/IOAA), Chemistry, Mathematics, and Linguistics (OBL/IOL).',
      projects_tag: 'OPEN LAB & CODE',
      projects_title: 'Interactive Simulations & Projects',
      projects_desc:
        'Scientific web applications running live in the browser on GitHub Pages alongside systems and computational engineering tools in Python, TypeScript, and Three.js.',
      projects_showing: 'projects',
      filter_all: 'All',
      filter_astro: 'Astrophysics & Space',
      filter_physics: 'Physics & Olympiads',
      filter_engineering: 'Imaging, Broadcast & Systems',
      lead_tag: 'IMPACT & COMMUNITY',
      lead_title: 'Leadership, Outreach & Editorial Initiatives',
      l1_role: 'Vice-President',
      l1_desc:
        'Educational organization democratizing access to scientific olympiads across Brazil. Leading selection processes across 5 departments (Physics, Astronomy, Math, Chemistry, Media) and virtual science labs (Astrolab, Chemlab).',
      l2_role: 'Astronomy & Media',
      l2_desc:
        'Active in the Astronomy and Media departments, authoring original olympiad-level cosmology problems, academic study materials, and scientific outreach nationwide.',
      l3_role: 'General Coordinator',
      l3_desc:
        'General coordinator of the trilingual LaTeX edition (Portuguese, English, and Spanish) and collaborative Portuguese review (224 pages) with a 12-reviewer Overleaf team.',
      l4_role: 'Editorial Collaborator',
      l4_desc:
        'Collaborating on structured scientific olympiad study guides, organizing progressive learning tracks and curated references for self-taught students.',
      l5_role: 'Founder & Leader',
      l5_desc:
        'Brazilian national documentary photography and photojournalism collective for photographers under 20, inspired by Robert Frank’s The Americans.',
      obs_tag: 'OBSERVATIONAL ASTRONOMY & ASTROPHOTOGRAPHY',
      obs_title: 'From Equations to the Eyepiece',
      obs_desc:
        'Beyond computational simulations and olympiad theory, I practice observational astronomy and telescope astrophotography — capturing the Moon, Jupiter and its Galilean moons, and deep-sky targets including the Orion Nebula (M42) and Lagoon Nebula (M8).',
      t_moon: 'The Moon',
      t_jupiter: 'Jupiter & Moons',
      t_m42: 'Orion Nebula',
      t_m8: 'Lagoon Nebula',
      footer_sub: 'Fortaleza, Ceará, Brazil · Per Aspera Ad Astra',
      back_top: 'Back to top ↑',
      btn_live: 'Launch Live App ↗',
      btn_demo: 'Instant Demo (?demo=1) ↗',
      btn_source: 'Source Code',
      badge_flagship: 'FLAGSHIP · NASA SPACE APPS',
      badge_collab: 'TEAM COLLABORATION',
      cat_astro: 'Astrophysics & Space',
      cat_physics: 'Physics & Olympiads',
      cat_engineering: 'Imaging & Systems',
    },
  };

  const PROJECTS = [
    {
      id: 'aistudiolandingguide',
      slug: 'zaczusantos-ops/aistudiolandingguide',
      category: 'astro',
      featured: true,
      liveUrl: 'https://zaczusantos-ops.github.io/aistudiolandingguide/',
      repoUrl: 'https://github.com/zaczusantos-ops/aistudiolandingguide',
      stack: ['React 19', 'TypeScript', 'Three.js', 'Vite 7', 'Python', 'NASA LRO/LOLA', 'SPICE'],
      pt: {
        title: 'Lunar Landing Site Navigator (NASA Space Apps)',
        desc: 'Plataforma científica e explorador 3D interativo do Polo Sul Lunar com visão orbital Lua/Sol/Terra e modo Caminhada Lunar em Primeira Pessoa (FPV) sobre topografia real NASA LRO/LOLA.',
        highlight: 'Engine Python com DEM LOLA (ldem_80s_80m), efemérides SPICE (de421) validadas contra Skyfield/JPL Horizons, horizontes geodésicos 360° (120 km), comunicação DTE/LunaNet e Landing Score (0–100) em 10 sítios.',
      },
      en: {
        title: 'Lunar Landing Site Navigator (NASA Space Apps)',
        desc: 'Two-layer scientific platform and interactive 3D Lunar South Pole explorer featuring orbital Moon/Sun/Earth views and a First-Person Lunar Walk (FPV) terrain engine built on NASA LRO/LOLA topography.',
        highlight: 'Python science engine using LOLA DEM (ldem_80s_80m), SPICE ephemeris (de421) validated against Skyfield/JPL Horizons, 360° geodesic horizons (120 km), DTE/LunaNet relay links, and 0–100 Landing Scores across 10 sites.',
      },
    },
    {
      id: 'planetariumsimullation',
      slug: 'zaczusantos-ops/planetariumsimullation',
      category: 'astro',
      featured: false,
      liveUrl: 'https://zaczusantos-ops.github.io/planetariumsimullation/',
      repoUrl: 'https://github.com/zaczusantos-ops/planetariumsimullation',
      stack: ['Three.js', 'Web/Cardboard VR', 'HYG 3.8', 'Stellarium', 'Python', 'Blender'],
      pt: {
        title: 'AstroVR Studio — Planetário 360° IOAA',
        desc: 'Planetário interativo 360° Web/Cardboard VR e criador de simulações celestes voltado a provas práticas da IOAA/OBA, acompanhado de pipeline headless Python/Blender para renderização estéreo.',
        highlight: 'Catálogos astronômicos reais (HYG 3.8 com 5.071 estrelas, Stellarium, constelações IAU, Messier) e problemas oficiais da prova de planetário da IOAA 2019 (Keszthely, latitude, eclipse lunar).',
      },
      en: {
        title: 'AstroVR Studio — IOAA 360° Planetarium',
        desc: 'Interactive 360° Web/Cardboard VR planetarium and sky simulation maker tailored for IOAA/OBA practical rounds, paired with a headless Python/Blender stereo VR video pipeline.',
        highlight: 'Powered by real astronomical catalogs (HYG 3.8 with 5,071 stars, Stellarium, IAU constellations, Messier objects) plus interactive IOAA 2019 planetarium round challenges.',
      },
    },
    {
      id: 'gravitacionallens',
      slug: 'zaczusantos-ops/gravitacionallens',
      category: 'astro',
      featured: false,
      liveUrl: 'https://zaczusantos-ops.github.io/gravitacionallens/',
      repoUrl: 'https://github.com/zaczusantos-ops/gravitacionallens',
      stack: ['HTML5 Canvas', 'Vanilla JS', 'General Relativity', 'Schwarzschild'],
      pt: {
        title: 'Simulador de Lentes Gravitacionais (Schwarzschild)',
        desc: 'Simulador interativo sem dependências em HTML5 Canvas que visualiza a deflexão relativística da luz em torno de uma massa de Schwarzschild com controles em tempo real.',
        highlight: 'Traça a geodésica de campo fraco u(θ) = sin(θ)/b + (M/b²)(1 + cos²θ), o raio de Schwarzschild Rₛ = 2M e o ângulo teórico de Einstein Δφ = 4M/b.',
      },
      en: {
        title: 'Schwarzschild Gravitational Lensing Simulator',
        desc: 'Zero-dependency HTML5 Canvas simulator visualizing General Relativistic light deflection around a Schwarzschild mass (G = c = 1) with real-time impact parameter and mass controls.',
        highlight: 'Plots the weak-field geodesic u(θ) = sin(θ)/b + (M/b²)(1 + cos²θ), undeflected reference path, Schwarzschild radius Rₛ = 2M, and Einstein deflection angle Δφ = 4M/b.',
      },
    },
    {
      id: 'physics-tracker2',
      slug: 'zaczusantos-ops/physics-tracker2',
      category: 'physics',
      featured: false,
      liveUrl: 'https://zaczusantos-ops.github.io/physics-tracker2/',
      repoUrl: 'https://github.com/zaczusantos-ops/physics-tracker2',
      stack: ['HTML5', 'Tailwind CSS', 'Vanilla JS', 'LocalStorage'],
      pt: {
        title: 'Physics Olympiad Proficiency Tracker',
        desc: 'Aplicação web dark-mode para autoavaliação e mapeamento contínuo de domínio olímpico em Física (OBF, TBF, IPhO, ITA) com indicadores visuais por área e persistência local.',
        highlight: 'Cobre 11 grandes domínios e 164 subtópicos: Mecânica, Relatividade Especial, Métodos Matemáticos, Óptica, Eletromagnetismo, Termodinâmica, Ondulatória e Física Quântica.',
      },
      en: {
        title: 'Physics Olympiad Proficiency Tracker',
        desc: 'Dark-mode glassmorphism web app for tracking olympiad and university-level physics mastery (OBF, TBF, IPhO, ITA) with live color-coded domain averages and LocalStorage persistence.',
        highlight: 'Spans 11 core domains and 164 subtopics: Mechanics, Special Relativity, Math Methods, Optics, Electromagnetism, Circuits, Thermodynamics, Waves, and Quantum Physics.',
      },
    },
    {
      id: 'lunar-collab',
      slug: 's4m256/lunar-landing-site-navigator',
      category: 'astro',
      featured: false,
      isCollab: true,
      liveUrl: 'https://lunar-landing-site-navigator-theta.vercel.app',
      repoUrl: 'https://github.com/s4m256/lunar-landing-site-navigator',
      stack: ['Python', 'TypeScript', 'NASA Data', 'Vercel'],
      pt: {
        title: 'Lunar Landing Site Navigator (Repositório da Equipe)',
        desc: 'Repositório colaborativo do NASA Space Apps Challenge 2026 dedicado à análise de iluminação solar, visibilidade da Terra e condições de pouso lunar com dados da NASA.',
        highlight: 'Colaboração em equipe publicada em produção na Vercel, integrando ciência de dados lunares e interface web interativa.',
      },
      en: {
        title: 'Lunar Landing Site Navigator (Team Repository)',
        desc: 'Collaborative NASA Space Apps Challenge 2026 repository analyzing lunar solar illumination, Earth visibility, and landing conditions from NASA datasets.',
        highlight: 'Team collaboration deployed live on Vercel, bridging lunar geospatial modeling with an interactive web interface.',
      },
    },
    {
      id: 'enhacepics',
      slug: 'zaczusantos-ops/enhacepics',
      category: 'engineering',
      featured: false,
      liveUrl: 'https://zaczusantos-ops.github.io/enhacepics/',
      repoUrl: 'https://github.com/zaczusantos-ops/enhacepics',
      stack: ['FastAPI', 'OpenCV', 'Gemini API', 'Next.js', 'Canvas', 'DSLR RAW'],
      pt: {
        title: 'ChurchPhoto Pro — Colorimetria DSLR & Triagem IA',
        desc: 'Estúdio web e backend Python determinístico para pós-produção fotográfica em palcos com iluminação LED e funil de curadoria assistido por IA (Gemini Structured Outputs).',
        highlight: 'Motor determinístico OpenCV/NumPy/SciPy com balanço de branco planckiano, atenuação de PAR LED, proteção de tons de pele HSV/Lab, suporte RAW (.CR2/.NEF/.ARW/.DNG) e exportação em lote.',
      },
      en: {
        title: 'ChurchPhoto Pro — DSLR Colorimetry & AI Culling Studio',
        desc: 'Hybrid web studio and deterministic Python post-processing engine built for stage-lit photography with a 3-stage AI culling funnel powered by Gemini Structured Outputs.',
        highlight: 'OpenCV/NumPy/SciPy optics & colorimetry pipeline: Planckian Kelvin/Tint WB, PAR LED suppression, HSV/Lab skin-tone protection, DSLR RAW loader, and batch Canvas/JSZip export.',
      },
    },
    {
      id: 'morsecodesimpli',
      slug: 'zaczusantos-ops/morsecodesimpli',
      category: 'engineering',
      featured: false,
      liveUrl: 'https://zaczusantos-ops.github.io/morsecodesimpli/',
      demoUrl: 'https://zaczusantos-ops.github.io/morsecodesimpli/?demo=1',
      repoUrl: 'https://github.com/zaczusantos-ops/morsecodesimpli',
      stack: ['PWA', 'ES Modules', 'OBS WebSocket', 'Firebase RTDB', 'Node.js'],
      pt: {
        title: 'Tally Live + Intercom (Multi-Câmera & OBS Studio)',
        desc: 'PWA mobile-first sem build para sinalização Tally Light multi-câmera em tempo real e intercom silencioso de estúdio integrado ao OBS Studio.',
        highlight: 'Sincronização via Firebase RTDB, Custom Browser Dock para OBS (dock.html), cliente OBS WebSocket direto e modo demo local instantâneo via BroadcastChannel (?demo=1).',
      },
      en: {
        title: 'Tally Live + Intercom (Multi-Camera & OBS Studio)',
        desc: 'Zero-build mobile-first PWA for real-time multi-camera Tally Light signaling and silent studio intercom integrated directly with OBS Studio live broadcasts.',
        highlight: 'Features Firebase RTDB sync, OBS Custom Browser Dock (dock.html), direct OBS WebSocket client, optional Node.js bridge, and instant local demo mode (?demo=1).',
      },
    },
    {
      id: 'keyboard',
      slug: 'zaczusantos-ops/keyboard',
      category: 'engineering',
      featured: false,
      isCli: true,
      repoUrl: 'https://github.com/zaczusantos-ops/keyboard',
      stack: ['Python 3', 'Linux evdev', 'fcntl.ioctl', 'Hardware Telemetry', 'CLI'],
      pt: {
        title: 'Keyboard Matrix Short-Circuit Diagnostic CLI',
        desc: 'Ferramenta CLI de baixo nível em Python 3 puro (zero dependências externas) que interage diretamente com Linux evdev para diagnosticar curtos elétricos em matriz de teclado.',
        highlight: 'Usa struct + fcntl.ioctl (EVIOCGRAB, EVIOCGKEY, MSC_SCAN) para detectar chatter (<35 ms), teclas mortas e curtos em ABNT2/US, com trava de segurança SIGALRM (≤60s) e relatórios JSON/Markdown.',
      },
      en: {
        title: 'Keyboard Matrix Short-Circuit Diagnostic CLI',
        desc: 'Zero-dependency Python 3 low-level Linux hardware diagnostic CLI interfacing directly with kernel evdev input devices to detect keyboard matrix electrical shorts.',
        highlight: 'Uses struct + fcntl.ioctl (EVIOCGRAB, EVIOCGKEY, MSC_SCAN) to flag chatter (<35 ms), dead keys, and matrix shorts (ABNT2/US) with SIGALRM safety timeouts and JSON/Markdown telemetry.',
      },
    },
  ];

  let currentLang = detectInitialLang();
  let currentFilter = 'all';

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'pt' || saved === 'en') return saved;
    } catch (_) {
      // Ignore storage access errors in restricted modes
    }
    const navLang = (navigator.language || 'pt').toLowerCase();
    return navLang.startsWith('pt') ? 'pt' : 'en';
  }

  function setLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'pt';
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {
      // Ignore storage errors
    }

    document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en';
    document.title = I18N[currentLang].page_title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && I18N[currentLang][key]) {
        el.textContent = I18N[currentLang][key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === currentLang;
      btn.setAttribute('aria-pressed', String(isActive));
    });

    renderProjects();
  }

  function categoryLabel(cat, dict) {
    if (cat === 'astro') return dict.cat_astro;
    if (cat === 'physics') return dict.cat_physics;
    return dict.cat_engineering;
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const countEl = document.getElementById('visible-count');
    if (!grid) return;

    const dict = I18N[currentLang];
    const filtered =
      currentFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === currentFilter);

    if (countEl) {
      countEl.textContent = String(filtered.length);
    }

    grid.innerHTML = '';

    filtered.forEach((proj) => {
      const copy = proj[currentLang];
      const card = document.createElement('article');
      card.className = 'project-card' + (proj.featured && currentFilter === 'all' ? ' is-featured' : '');

      const stackHtml = proj.stack.map((tech) => `<li>${escapeHtml(tech)}</li>`).join('');

      let topBadges = `<span class="cat-badge">${escapeHtml(categoryLabel(proj.category, dict))}</span>`;
      if (proj.featured) {
        topBadges = `<span class="flagship-badge">${escapeHtml(dict.badge_flagship)}</span>` + topBadges;
      } else if (proj.isCollab) {
        topBadges = `<span class="flagship-badge">${escapeHtml(dict.badge_collab)}</span>` + topBadges;
      }

      let actionsHtml = '';
      if (proj.liveUrl) {
        actionsHtml += `<a class="action-live" href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.btn_live)}</a>`;
      } else if (proj.isCli) {
        actionsHtml += `<span class="cli-pill">CLI · Linux evdev</span>`;
      }
      if (proj.demoUrl) {
        actionsHtml += `<a class="action-secondary" href="${proj.demoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.btn_demo)}</a>`;
      }
      actionsHtml += `<a class="action-secondary" href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.btn_source)} ↗</a>`;

      card.innerHTML = `
        <div class="project-header">
          <div class="project-badges">${topBadges}</div>
          <span class="repo-slug">${escapeHtml(proj.slug)}</span>
        </div>
        <h3 class="project-title">${escapeHtml(copy.title)}</h3>
        <p class="project-desc">${escapeHtml(copy.desc)}</p>
        <p class="project-highlight">${escapeHtml(copy.highlight)}</p>
        <ul class="stack-list">${stackHtml}</ul>
        <div class="project-actions">${actionsHtml}</div>
      `;

      grid.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initControls() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setLang(btn.getAttribute('data-lang'));
      });
    });

    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        currentFilter = pill.getAttribute('data-filter') || 'all';
        document.querySelectorAll('.filter-pill').forEach((p) => {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-pressed', String(active));
        });
        renderProjects();
      });
    });
  }

  function initStarfield() {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let stars = [];
    let rafId = null;

    function buildStars() {
      const area = width * height;
      const count = Math.max(55, Math.min(140, Math.floor(area / 13500)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.35 + 0.35,
        baseAlpha: Math.random() * 0.55 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.012 + 0.004,
        tint: Math.random() > 0.85 ? '#38BDF8' : Math.random() > 0.9 ? '#F59E0B' : '#E2E8F0',
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
      draw(0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const twinkle = reduceMotion ? 1 : 0.72 + 0.28 * Math.sin(time * s.speed + s.phase);
        ctx.globalAlpha = s.baseAlpha * twinkle;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function animate(t) {
      draw(t * 0.06);
      rafId = requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();

    if (!reduceMotion) {
      rafId = requestAnimationFrame(animate);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && !rafId) {
          rafId = requestAnimationFrame(animate);
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initControls();
    setLang(currentLang);
    initStarfield();
  });
})();
