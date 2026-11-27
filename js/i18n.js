(function () {
  const english = window.location.pathname === '/en' || window.location.pathname.startsWith('/en/');
  const locale = english ? 'en' : 'es';
  const dictionary = {
    es: {
      'nav.home': 'Inicio', 'nav.explore': 'Explorar', 'nav.resources': 'Recursos', 'nav.project': 'El proyecto', 'nav.community': 'Comunidad', 'nav.search': 'Buscar',
      'footer.project': 'El proyecto', 'footer.partners': 'Alianzas', 'footer.privacy': 'Privacidad', 'footer.terms': 'Términos', 'footer.accessibility': 'Accesibilidad', 'footer.login': 'Acceso a la comunidad',
      'auth.login': 'Iniciar sesión', 'auth.register': 'Crear cuenta', 'locale.label': 'Idioma'
    },
    en: {
      'nav.home': 'Home', 'nav.explore': 'Explore', 'nav.resources': 'Resources', 'nav.project': 'About the project', 'nav.community': 'Community', 'nav.search': 'Search',
      'footer.project': 'About the project', 'footer.partners': 'Partnerships', 'footer.privacy': 'Privacy', 'footer.terms': 'Terms', 'footer.accessibility': 'Accessibility', 'footer.login': 'Community access',
      'auth.login': 'Sign in', 'auth.register': 'Create account', 'locale.label': 'Language'
    }
  };

  const contentTranslations = [
    ['Construyendo puentes,', 'Building bridges,'], ['no muros.', 'not walls.'],
    ['INFORMACIÓN · APOYO · COMUNIDAD', 'INFORMATION · SUPPORT · COMMUNITY'],
    ['UN ESPACIO PARA TODAS LAS FAMILIAS', 'A SPACE FOR EVERY FAMILY'], ['UN ESPACIO PARA FAMILIAS', 'A SPACE FOR FAMILIES'],
    ['Encuentra orientación, ejercicios y redes de apoyo para acompañar a tu niña, niño o adolescente con más claridad.', 'Find guidance, activities and support networks to accompany your child with more clarity.'],
    ['Explorar recursos', 'Explore resources'], ['Crear mi cuenta', 'Create my account'], ['Orientación por necesidades', 'Guidance by need'], ['Perfil personalizado', 'Personalized profile'],
    ['Un camino claro para acompañar.', 'A clear path for support.'], ['Selecciona un punto de partida y después personaliza los recursos desde tu perfil.', 'Choose a starting point, then personalize resources from your profile.'],
    ['Recursos y ejercicios', 'Resources and activities'], ['Actividades organizadas por tema, etapa y necesidad.', 'Activities organized by topic, age and need.'], ['Conoce las secciones', 'Explore the sections'], ['Participa', 'Get involved'],
    ['PERSONALIZA TU ESPACIO', 'PERSONALIZE YOUR SPACE'], ['Responde unas preguntas y recibe recomendaciones más útiles.', 'Answer a few questions and receive more useful recommendations.'], ['Crear perfil', 'Create profile'],
    ['Encuentra un punto de partida', 'Find a starting point'], ['Recursos para acompañar', 'Resources for support'], ['BIBLIOTECA PARA FAMILIAS', 'FAMILY LIBRARY'],
    ['Explora ejercicios guiados, actividades lúdicas y herramientas para conversar con tu familia.', 'Explore guided activities, playful exercises and tools for family conversations.'],
    ['EJERCICIOS CORRESPONDIENTES', 'RELATED ACTIVITIES'], ['Elige una actividad para comenzar.', 'Choose an activity to begin.'], ['Continúa explorando.', 'Keep exploring.'],
    ['Construyamos en comunidad', 'Let us build community'], ['Hay muchas maneras de tender un puente', 'There are many ways to build a bridge'], ['Comunidad de familias', 'Family community'],
    ['El proyecto', 'About the project'], ['SOBRE NIÑOS SIN BARRERAS', 'ABOUT NIÑOS SIN BARRERAS'], ['Privacidad y cuidado', 'Privacy and care'],
    ['Tu perfil empieza con una cuenta', 'Your profile starts with an account'], ['Inicia sesión para ver los ejercicios', 'Sign in to view activities'],
    ['Crea tu espacio para ver este ejercicio', 'Create your space to view this activity'], ['Inicia sesión', 'Sign in'], ['Crear cuenta', 'Create account']
  ];

  function cleanPath(path = '/') {
    const raw = String(path).split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
    return raw === '/es' || raw === '/en' ? '/' : raw.replace(/^\/(es|en)(?=\/)/, '') || '/';
  }

  function localizedPath(path = '/', targetLocale = locale) {
    const suffix = String(path).match(/[?#].*$/)?.[0] || '';
    const clean = cleanPath(path);
    const prefixed = targetLocale === 'en' || (targetLocale === 'es' && /^(\/es|\/en)(\/|$)/.test(window.location.pathname));
    return `${prefixed ? `/${targetLocale}${clean === '/' ? '' : clean}` : clean}${suffix}` || `/${targetLocale}`;
  }

  function translateNode(node) {
    const value = node.nodeValue?.trim();
    if (!value) return;
    const replacements = {
      'Iniciar sesión': 'Sign in', 'Crear cuenta': 'Create account', 'Mi perfil': 'My profile', 'Cerrar sesión': 'Sign out',
      'Buscar': 'Search', 'Inicio': 'Home', 'Explorar': 'Explore', 'Recursos': 'Resources', 'Comunidad': 'Community', 'El proyecto': 'About the project'
    };
    if (locale === 'en' && replacements[value]) node.nodeValue = node.nodeValue.replace(value, replacements[value]);
  }

  function applyShell() {
    document.documentElement.lang = locale === 'en' ? 'en' : 'es-MX';
    const description = document.querySelector('meta[name="description"]');
    if (description && locale === 'en') description.content = 'Guidance, activities and support networks for families at Niños Sin Barreras.';
    const select = document.querySelector('#locale-switcher');
    if (select) select.value = locale;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const value = dictionary[locale][element.dataset.i18n];
      if (value) element.textContent = value;
    });
    if (locale === 'en') {
      document.querySelectorAll('#header-actions button, .account-dropdown a, .account-dropdown button').forEach((element) => {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(translateNode);
      });
    }
    if (locale === 'en') {
      const main = document.querySelector('#main-content');
      if (main) {
        const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach((node) => {
          let value = node.nodeValue;
          contentTranslations.forEach(([from, to]) => { value = value.replaceAll(from, to); });
          node.nodeValue = value;
        });
      }
      document.documentElement.setAttribute('data-locale', 'en');
    } else {
      document.documentElement.setAttribute('data-locale', 'es');
    }
  }

  window.__nsbLocale = locale;
  window.NSB_I18N = { locale, cleanPath, path: localizedPath, applyShell, dictionary };

  document.addEventListener('change', (event) => {
    if (event.target.id !== 'locale-switcher') return;
    const targetLocale = event.target.value === 'en' ? 'en' : 'es';
    window.location.href = localizedPath(`${window.location.pathname}${window.location.search}`, targetLocale);
  });

  document.addEventListener('DOMContentLoaded', applyShell);
})();
