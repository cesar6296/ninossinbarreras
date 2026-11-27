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

  function cleanPath(path = '/') {
    const raw = String(path).split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
    return raw === '/es' || raw === '/en' ? '/' : raw.replace(/^\/(es|en)(?=\/)/, '') || '/';
  }

  function localizedPath(path = '/', targetLocale = locale) {
    const suffix = String(path).match(/[?#].*$/)?.[0] || '';
    const clean = cleanPath(path);
    return `${targetLocale === 'en' ? `/en${clean === '/' ? '' : clean}` || '/en' : clean}${suffix}`;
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
  }

  window.__nsbLocale = locale;
  window.NSB_I18N = { locale, cleanPath, path: localizedPath, applyShell, dictionary };

  document.addEventListener('change', (event) => {
    if (event.target.id !== 'locale-switcher') return;
    const targetLocale = event.target.value === 'en' ? 'en' : 'es';
    window.location.href = `${localizedPath(window.location.pathname, targetLocale)}${window.location.search}`;
  });

  document.addEventListener('DOMContentLoaded', applyShell);
})();
