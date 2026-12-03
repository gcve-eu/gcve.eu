document.addEventListener('DOMContentLoaded', () => {
  const trigger = document.querySelector('.gcve-menu-trigger');
  const dialog = document.getElementById('gcve-menu');
  if (!trigger || !dialog) return;

  function openMenu() {
    trigger.focus({ preventScroll: true });
    dialog.showModal();
    trigger.setAttribute('aria-expanded', 'true');
  }

  trigger.addEventListener('click', openMenu);
  dialog.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
  });

  dialog.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (event.target === dialog) {
      dialog.close();
      return;
    }

    if (!link || link.target || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    dialog.close();

    if (link.closest('.gcve-menu-toc') && link.hash) {
      const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (heading) {
        if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
  });

  const search = dialog.querySelector('.search-input');
  const headerSearch = document.querySelector('.gcve-nav-tools .search-input');
  if (!search) return;

  document.addEventListener('keydown', (event) => {
    const isSearchShortcut = event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey);
    if (event.defaultPrevented || !isSearchShortcut || dialog.open || headerSearch?.getClientRects().length) return;

    event.preventDefault();
    openMenu();
    search.focus();
  });
});
