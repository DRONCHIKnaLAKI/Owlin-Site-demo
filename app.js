(() => {
  const tabs = [...document.querySelectorAll('[data-tab]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const valid = new Set(panels.map((panel) => panel.dataset.panel));

  function activate(name, updateHash = true) {
    if (!valid.has(name)) name = 'home';
    tabs.forEach((tab) => {
      const active = tab.dataset.tab === name;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      const active = panel.dataset.panel === name;
      panel.hidden = !active;
    });
    if (updateHash && location.hash !== `#${name}`) history.replaceState(null, '', `#${name}`);
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    document.title = `${name === 'home' ? 'Owlin' : `${tabs.find((tab) => tab.dataset.tab === name)?.textContent} · Owlin`} — Rust Community`;
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab.dataset.tab));
    tab.addEventListener('keydown', (event) => {
      let next = null;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        tabs[next].focus();
        activate(tabs[next].dataset.tab);
      }
    });
  });

  document.querySelectorAll('[data-open-tab]').forEach((button) => {
    button.addEventListener('click', () => activate(button.dataset.openTab));
  });

  window.addEventListener('hashchange', () => activate(location.hash.slice(1), false));
  const initial = location.hash.slice(1);
  activate(valid.has(initial) ? initial : 'home', Boolean(initial));
})();
