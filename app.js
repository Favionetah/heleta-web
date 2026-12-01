/* HELETA - static site interactions: i18n, menu rendering, GSAP animations */
(() => {
  'use strict';

  const PRODUCTS = {
    clasicas: [
      { name: 'Chocochips', price: 14, desc: { es: 'Heleta de vainilla con chispas de chocolate.', en: 'Vanilla Heleta with chocolate chips.' } },
      { name: 'Red Velvet', price: 14, desc: { es: 'Heleta red velvet, perfecto equilibrio entre la vainilla y el cacao, con chips de chocolate blanco y topping de cheesecake.', en: 'Red velvet Heleta, the perfect balance of vanilla and cocoa, with white chocolate chips and cheesecake topping.' } },
      { name: 'Pie de Limón', price: 14, desc: { es: 'Heleta de limón, relleno de brigadeiro de limón y topping de cheesecake de limón.', en: 'Lemon Heleta, filled with lemon brigadeiro and lemon cheesecake topping.' } },
      { name: 'Brownie', price: 14, desc: { es: 'Heleta de chocolate con chispas de chocolate semi amargas.', en: 'Chocolate Heleta with semi-sweet chocolate chips.' } }
    ],
    premium: [
      { name: 'Tiramisú', price: 16, desc: { es: 'Heleta de café, con chispas de chocolate y topping de cheesecake con cocoa en polvo.', en: 'Coffee Heleta with chocolate chips and cheesecake topping dusted with cocoa powder.' } },
      { name: 'Apple Pie', price: 16, desc: { es: 'Heleta de manzana y topping de mermelada de manzana casera y cheesecake.', en: 'Apple Heleta with homemade apple jam topping and cheesecake.' } },
      { name: 'Carrot Cake', price: 16, desc: { es: 'Heleta estilo torta de zanahoria, con chispas de chocolate y topping de cheesecake.', en: 'Carrot cake-style Heleta with chocolate chips and cheesecake topping.' } },
      { name: 'Cookies & Cream', price: 16, badge: 'bestseller', desc: { es: 'Heleta de vainilla con pedazos de galleta negra, topping de cheesecake de oreo y trozos de oreo.', en: 'Vanilla Heleta with dark cookie pieces, Oreo cheesecake topping, and Oreo chunks.' } },
      { name: 'Snicker', price: 15, desc: { es: 'Heleta de chocochips con maní y topping de manjar con mantequilla de maní y chocolate rallado.', en: 'Chocochip Heleta with peanuts, dulce de leche topping with peanut butter, and grated chocolate.' } },
      { name: "S'more", price: 16, desc: { es: 'Heleta de chocochips con marshmallow encima y una pieza de chocolate derretido.', en: 'Chocochip Heleta topped with marshmallow and a piece of melted chocolate.' } },
      { name: "M&M's", price: 16, badge: 'bestseller', desc: { es: 'Heleta de vainilla con M&M\'s.', en: "Vanilla Heleta with M&M's." } },
      { name: 'Blueberry', price: 16, desc: { es: 'Heleta de arándano con chips de chocolate blanco y topping de cheesecake de arándano con ralladura de limón.', en: 'Blueberry Heleta with white chocolate chips and blueberry cheesecake topping with lemon zest.' } }
    ]
  };

  const LOCATIONS = [
    { city: 'La Paz', name: 'Multicine', address: { es: 'Av. Aniceto Arce #2631 (patio de comidas / planta baja, diagonal a los ascensores).', en: 'Av. Aniceto Arce #2631 (food court / ground floor, diagonal to the elevators).' }, meta: { es: 'Consulta horarios en redes', en: 'Check hours on social media' } },
    { city: 'La Paz', name: 'San Miguel', address: { es: 'Esquina de Calle Gabriel René Moreno y Calle Claudio Aliaga.', en: 'Corner of Gabriel René Moreno St. and Claudio Aliaga St.' }, meta: { es: 'Consulta horarios en redes', en: 'Check hours on social media' } },
    { city: 'La Paz', name: 'Miraflores', address: { es: 'Av. Saavedra, entre Díaz Romero y Villalobos.', en: 'Av. Saavedra, between Díaz Romero and Villalobos.' }, meta: { es: 'Consulta horarios en redes', en: 'Check hours on social media' } },
    { city: 'La Paz', name: 'Teleférico Morado', address: { es: 'Punto reportado en la estación del teleférico (Obelisco).', en: 'Reported location at the cable car station (Obelisco).' }, meta: { es: 'Consulta horarios en redes', en: 'Check hours on social media' } },
    { city: 'La Paz', name: 'Calacoto', address: { es: 'Sucursal reportada en la zona de Calacoto.', en: 'Reported branch in the Calacoto area.' }, meta: { es: 'Consulta horarios en redes', en: 'Check hours on social media' } },
    { city: 'El Alto', name: 'Ciudad Satélite', address: { es: 'Cerca de Plaza del Tingo / frente al mercado Satélite y en las inmediaciones del Hospital Holandés (Teleférico Amarillo).', en: 'Near Plaza del Tingo / in front of Satélite market and around Hospital Holandés (Yellow Cable Car).' }, meta: { es: 'Consulta horarios en redes', en: 'Check hours on social media' } },
    { city: 'El Alto', name: 'Multicine El Alto', address: { es: 'Punto reportado en el complejo Multicine El Alto.', en: 'Reported location at the Multicine El Alto complex.' }, meta: { es: 'Consulta horarios en redes', en: 'Check hours on social media' } },
    { city: 'Oruro', name: 'Av. 6 de Octubre', address: { es: 'Al menos dos sucursales en el eje de Av. 6 de Octubre (esquina Calle Junín).', en: 'At least two branches along Av. 6 de Octubre (corner of Junín St.).' }, meta: { es: 'Consulta horarios en redes', en: 'Check hours on social media' } },
    { city: 'Cochabamba', name: 'Av. Santa Cruz', address: { es: 'Av. Santa Cruz esq. Buenos Aires.', en: 'Av. Santa Cruz corner Buenos Aires.' }, meta: { es: 'Consulta horarios en redes', en: 'Check hours on social media' } }
  ];

  const I18N = {
    es: {
      skip: 'Saltar al contenido',
      'nav.home': 'Inicio', 'nav.menu': 'Menú', 'nav.about': 'Nosotros', 'nav.locations': 'Ubicaciones',
      'hero.slogan': 'SO B*OKING GOOD',
      'hero.eyebrow': 'Franquicia boliviana • Since 2020',
      'hero.title1': 'GALLETAS', 'hero.title2': 'NY STYLE', 'hero.title3': 'HECHAS EN BOLIVIA',
      'hero.lead': 'Grandotas, suaves por dentro y crujientes por fuera. No se dice galleta, se dice <strong>Heleta</strong>.',
      'hero.ctaMenu': 'Ver menú', 'hero.ctaLocations': 'Ubicaciones',
      'hero.statClassic': 'Clásicas', 'hero.statPremium': 'Premium', 'hero.statPacks': 'Packs',
      'hero.badgeTop': 'RECIÉN', 'hero.badgeMid': 'HORNEADAS', 'hero.badgeBottom': 'NY STYLE',
      'menu.kicker': 'El antojo empieza aquí', 'menu.title': 'NUESTRO MENÚ',
      'menu.lead': 'Elige tu favorita entre nuestras Heletas Clásicas y Premium. Los packs son por la misma categoría.',
      'menu.classicTab': 'Heletas Clásicas', 'menu.premiumTab': 'Heletas Premium',
      'menu.packsKicker': 'Arma tu pack',
      'menu.packsClassicTitle': 'Packs Clásicos', 'menu.packsRule': 'Misma categoría, sin mezclar.',
      'menu.pack3Classic': 'Pack 3 Clásicas', 'menu.pack3ClassicDesc': '3 galletas clásicas a elección.',
      'menu.pack6Classic': 'Pack 6 Clásicas', 'menu.pack6ClassicDesc': '6 galletas clásicas para compartir.',
      'menu.packClassicStub': 'CLÁSICAS',
      'menu.packsPremiumTitle': 'Packs Premium', 'menu.packsPremiumRule': 'Misma categoría. El precio depende de las galletas elegidas.',
      'menu.pack3Premium': 'Pack 3 Premium', 'menu.pack3PremiumDesc': '3 galletas premium a elección, misma categoría.',
      'menu.pack6Premium': 'Pack 6 Premium', 'menu.pack6PremiumDesc': '6 galletas premium para compartir, misma categoría.',
      'menu.packPremiumStub': 'PREMIUM',
      'menu.from': 'Desde', 'menu.classicLabel': 'Clásica', 'menu.premiumLabel': 'Premium', 'menu.bestseller': 'Más vendido',
      'about.kicker': 'Nosotros', 'about.title': 'NO SE DICE GALLETA.<br>SE DICE HELETA.',
      'about.lead': 'Galletas estilo New York, horneadas en Bolivia, con actitud de barrio y corazón grandote.',
      'about.p1': 'En HELETA horneamos galletas estilo New York: grandotas, suaves por dentro y con ese toque crujiente que te hace querer otra. Nacimos en Bolivia en 2020 con una idea simple: hacer galletas que se sientan como un plan, no solo como un postre.',
      'about.p2': 'Hoy somos una franquicia boliviana que lleva el antojo a otro nivel. Cada Heleta está hecha para compartirse, regalarse o comerse sin culpa... bueno, con poquita culpa.',
      'locations.kicker': 'Dónde encontrarnos', 'locations.title': 'UBICACIONES',
      'locations.lead': 'Pasa por tu sucursal más cercana y llévate tu Heleta favorita. Para horarios actualizados, consulta nuestras redes.',
      'locations.note': 'También tenemos presencia en Sucre y Potosí. Síguenos en redes para novedades y nuevas aperturas.',
      'footer.text': 'Galletas estilo New York, horneadas en Bolivia.',
      'footer.nav': 'Navegación', 'footer.social': 'Síguenos',
      'footer.rights': 'Todos los derechos reservados.',
      'footer.note': 'Heletas Clásicas y Premium. Packs por misma categoría.'
    },
    en: {
      skip: 'Skip to content',
      'nav.home': 'Home', 'nav.menu': 'Menu', 'nav.about': 'About Us', 'nav.locations': 'Locations',
      'hero.slogan': 'SO B*OKING GOOD',
      'hero.eyebrow': 'Bolivian franchise • Since 2020',
      'hero.title1': 'NEW YORK', 'hero.title2': 'STYLE COOKIES', 'hero.title3': 'BAKED IN BOLIVIA',
      'hero.lead': 'Big, soft in the middle, and crispy on the outside. Don\'t call it a cookie, call it a <strong>Heleta</strong>.',
      'hero.ctaMenu': 'View menu', 'hero.ctaLocations': 'Locations',
      'hero.statClassic': 'Classic', 'hero.statPremium': 'Premium', 'hero.statPacks': 'Packs',
      'hero.badgeTop': 'FRESHLY', 'hero.badgeMid': 'BAKED', 'hero.badgeBottom': 'NY STYLE',
      'menu.kicker': 'The craving starts here', 'menu.title': 'OUR MENU',
      'menu.lead': 'Pick your favorite from our Classic and Premium Heletas. Packs must be from the same category.',
      'menu.classicTab': 'Classic Heletas', 'menu.premiumTab': 'Premium Heletas',
      'menu.packsKicker': 'Build your pack',
      'menu.packsClassicTitle': 'Classic Packs', 'menu.packsRule': 'Same category, no mixing.',
      'menu.pack3Classic': '3 Classic Pack', 'menu.pack3ClassicDesc': '3 classic cookies of your choice.',
      'menu.pack6Classic': '6 Classic Pack', 'menu.pack6ClassicDesc': '6 classic cookies to share.',
      'menu.packClassicStub': 'CLASSIC',
      'menu.packsPremiumTitle': 'Premium Packs', 'menu.packsPremiumRule': 'Same category. Final price depends on the cookies you choose.',
      'menu.pack3Premium': '3 Premium Pack', 'menu.pack3PremiumDesc': '3 premium cookies of your choice, same category.',
      'menu.pack6Premium': '6 Premium Pack', 'menu.pack6PremiumDesc': '6 premium cookies to share, same category.',
      'menu.packPremiumStub': 'PREMIUM',
      'menu.from': 'From', 'menu.classicLabel': 'Classic', 'menu.premiumLabel': 'Premium', 'menu.bestseller': 'Best seller',
      'about.kicker': 'About Us', 'about.title': 'DON\'T CALL IT A COOKIE.<br>CALL IT A HELETA.',
      'about.lead': 'New York–style cookies, baked in Bolivia, with neighborhood attitude and a big heart.',
      'about.p1': 'At HELETA we bake New York–style cookies: big, soft in the middle, and with that crispy edge that makes you want another one. We were born in Bolivia in 2020 with a simple idea: make cookies that feel like a plan, not just a dessert.',
      'about.p2': 'Today we\'re a Bolivian franchise taking cravings to the next level. Every Heleta is made to be shared, gifted, or enjoyed guilt-free... well, with just a little guilt.',
      'locations.kicker': 'Where to find us', 'locations.title': 'LOCATIONS',
      'locations.lead': 'Stop by your nearest branch and grab your favorite Heleta. For updated hours, check our social media.',
      'locations.note': 'We also have presence in Sucre and Potosí. Follow us on social media for news and new openings.',
      'footer.text': 'New York–style cookies, baked in Bolivia.',
      'footer.nav': 'Navigation', 'footer.social': 'Follow us',
      'footer.rights': 'All rights reserved.',
      'footer.note': 'Classic and Premium Heletas. Packs by same category.'
    }
  };

  let currentLang = localStorage.getItem('heleta-lang') || 'es';
  let refreshTimer;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function refreshAnimations() {
    if (!window.ScrollTrigger) return;
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => window.ScrollTrigger.refresh(), 160);
  }

  function t(key) { return (I18N[currentLang] && I18N[currentLang][key]) || I18N.es[key] || key; }

  function applyI18n() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val.includes('<')) el.innerHTML = val;
      else el.textContent = val;
    });
    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('is-active', opt.dataset.lang === currentLang);
    });
    document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
      btn.setAttribute('aria-label', currentLang === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish');
    });
    updateNavToggleLabel();
    renderProducts();
    renderLocations();
  }

  function updateNavToggleLabel(open) {
    const toggle = document.getElementById('nav-toggle');
    if (!toggle) return;
    const isOpen = typeof open === 'boolean' ? open : document.body.classList.contains('nav-open');
    toggle.setAttribute('aria-label', currentLang === 'es'
      ? (isOpen ? 'Cerrar menú' : 'Abrir menú')
      : (isOpen ? 'Close menu' : 'Open menu'));
  }

  function renderProducts() {
    ['clasicas', 'premium'].forEach(cat => {
      const grid = document.getElementById('grid-' + cat);
      const label = cat === 'clasicas' ? t('menu.classicLabel') : t('menu.premiumLabel');
      grid.innerHTML = PRODUCTS[cat].map((p, i) => `
        <article class="product-card" style="--i:${i}">
          ${p.badge ? `<span class="product-badge">${t('menu.bestseller')}</span>` : ''}
          <div class="product-media">
            <img src="imagenes/galletaSinFondo_PlaceHolder.png" alt="${p.name}" loading="lazy" width="3000" height="3000">
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span class="product-cat">${label}</span>
              <span class="product-index">0${i + 1}</span>
            </div>
            <h3 class="product-name">${p.name}</h3>
            <p class="product-desc">${p.desc[currentLang]}</p>
            <div class="product-foot">
              <div class="product-price"><span class="price-seal">Bs ${p.price}</span><span class="price-unit">c/u</span></div>
            </div>
          </div>
        </article>
      `).join('');
    });
  }

  function renderLocations() {
    const grid = document.getElementById('locations-grid');
    const groups = LOCATIONS.reduce((acc, loc) => {
      (acc[loc.city] = acc[loc.city] || []).push(loc);
      return acc;
    }, {});
    const hoursLabel = currentLang === 'es' ? 'Horario' : 'Hours';
    grid.innerHTML = Object.entries(groups).map(([city, locs]) => `
      <section class="location-group">
        <div class="location-group-head">
          <span class="location-city-tag">${city}</span>
          <span class="location-count">${locs.length} ${currentLang === 'es' ? (locs.length === 1 ? 'sucursal' : 'sucursales') : (locs.length === 1 ? 'location' : 'locations')}</span>
        </div>
        <div class="location-list">
          ${locs.map(loc => `
            <article class="location-item">
              <div class="location-main">
                <h3 class="location-name">${loc.name}</h3>
                <p class="location-address">${loc.address[currentLang]}</p>
              </div>
              <div class="location-meta"><span class="meta-label">${hoursLabel}</span><span class="meta-value">${loc.meta[currentLang]}</span></div>
            </article>
          `).join('')}
        </div>
      </section>
    `).join('');
  }

  function setupTabs() {
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        buttons.forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        document.querySelectorAll('.menu-panel').forEach(panel => {
          const active = panel.dataset.panel === tab;
          panel.classList.toggle('is-active', active);
          panel.hidden = !active;
        });
        if (!reduceMotion && window.gsap) {
          gsap.fromTo('#panel-' + tab + ' .product-card', { y: 28, opacity: 0, rotate: -1 }, { y: 0, opacity: 1, rotate: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out', overwrite: true });
          gsap.fromTo('#panel-' + tab + ' .ticket-card', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.45, ease: 'power3.out', overwrite: true });
        }
      });
    });
  }

  function setupLang() {
    document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentLang = currentLang === 'es' ? 'en' : 'es';
        localStorage.setItem('heleta-lang', currentLang);
        applyI18n();
        refreshAnimations();
      });
    });
  }

  function setupMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('mobile-menu');
    if (!toggle || !menu) return;

    const setOpen = open => {
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      updateNavToggleLabel(open);
    };

    toggle.addEventListener('click', () => {
      setOpen(!document.body.classList.contains('nav-open'));
    });
    menu.querySelectorAll('a[href^="#"], [data-lang-toggle]').forEach(el => {
      el.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && document.body.classList.contains('nav-open')) setOpen(false);
    });
    setOpen(false);
  }

  function setupHeader() {
    const header = document.getElementById('site-header');
    const syncHeaderHeight = () => {
      document.documentElement.style.setProperty('--header-h', Math.round(header.getBoundingClientRect().height) + 'px');
    };
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 20);
    onScroll();
    syncHeaderHeight();
    window.addEventListener('scroll', onScroll, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(syncHeaderHeight).observe(header);
    else window.addEventListener('resize', syncHeaderHeight);

    const links = document.querySelectorAll('.nav-link[href^="#"], .mobile-link[href^="#"]');
    const sections = [...links].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id));
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
    sections.forEach(s => obs.observe(s));
  }

  function splitWords(el) {
    if (!el || el.dataset.split === '1') return [];
    const text = el.textContent.trim();
    const words = text.split(/\s+/);
    el.setAttribute('aria-label', text);
    el.innerHTML = words.map(w => `<span class="sw"><span class="sw-i">${w}</span></span>`).join(' ');
    el.dataset.split = '1';
    return el.querySelectorAll('.sw-i');
  }

  function injectSplitStyles() {
    const style = document.createElement('style');
    style.textContent = `.sw{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em}.sw-i{display:inline-block;will-change:transform}`;
    document.head.appendChild(style);
  }

  function setupAnimations() {
    if (reduceMotion || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);
    injectSplitStyles();

    const heroLines = document.querySelectorAll('.hero-title .line');
    const allWords = [];
    heroLines.forEach(line => allWords.push(...splitWords(line)));

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.site-header', { y: -30, opacity: 0, duration: 0.6 })
      .from('.sticker', { y: 20, opacity: 0, rotation: -8, duration: 0.5 }, '-=0.25')
      .from('.eyebrow', { y: 16, opacity: 0, duration: 0.45 }, '-=0.3')
      .from(allWords, { yPercent: 110, opacity: 0, stagger: 0.045, duration: 0.8 }, '-=0.25')
      .from('.hero-lead', { y: 20, opacity: 0, duration: 0.55 }, '-=0.45')
      .from('.hero-actions .btn', { y: 18, opacity: 0, stagger: 0.1, duration: 0.45 }, '-=0.35')
      .from('.hero-stats .stat', { y: 16, opacity: 0, stagger: 0.08, duration: 0.4 }, '-=0.25')
      .from('.hero-cookie', { x: 50, opacity: 0, rotation: 8, duration: 0.9, ease: 'power2.out' }, 0.3)
      .from('.price-badge', { scale: 0.7, opacity: 0, rotation: -8, duration: 0.5, ease: 'back.out(1.5)' }, '-=0.4');

    gsap.to('.hero-cookie', { y: -10, rotation: 1.5, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });

    gsap.utils.toArray('.section-head, .about-copy, .about-poster').forEach(el => {
      gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 82%' }, y: 36, opacity: 0, duration: 0.7, ease: 'power3.out' });
    });

    gsap.utils.toArray('.menu-grid').forEach(grid => {
      gsap.from(grid.querySelectorAll('.product-card'), {
        scrollTrigger: { trigger: grid, start: 'top 80%' },
        y: 36, opacity: 0, stagger: 0.07, duration: 0.55, ease: 'power3.out'
      });
    });
    gsap.utils.toArray('.packs-grid').forEach(grid => {
      gsap.from(grid.querySelectorAll('.ticket-card'), {
        scrollTrigger: { trigger: grid, start: 'top 84%' },
        y: 24, opacity: 0, stagger: 0.1, duration: 0.5, ease: 'power3.out'
      });
    });
    gsap.utils.toArray('.location-group').forEach(group => {
      gsap.from(group, {
        scrollTrigger: { trigger: group, start: 'top 84%' },
        y: 28, opacity: 0, duration: 0.55, ease: 'power3.out'
      });
    });

    window.addEventListener('resize', refreshAnimations, { passive: true });
    window.addEventListener('orientationchange', refreshAnimations);
  }

  function init() {
    document.getElementById('year').textContent = new Date().getFullYear();
    applyI18n();
    setupTabs();
    setupLang();
    setupHeader();
    setupMobileNav();
    setupAnimations();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();