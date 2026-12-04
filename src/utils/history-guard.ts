/**
 * Keeps standalone pages in sync when Back or Forward changes their URL.
 *
 * A detail opened from a list shares that list document's history entries.
 * If navigation leaves the list and the detail URL is later loaded as its own
 * document, returning to the earlier list URL would otherwise leave the detail
 * document visible at the list URL.
 */
export function initHistoryGuard() {
  if (document.querySelector('meta[name="astro-view-transitions-enabled"]')) {
    return;
  }

  const loadedPath = window.location.pathname;
  window.addEventListener('popstate', () => {
    if (document.getElementById('item-list')) return;
    if (window.location.pathname !== loadedPath) window.location.reload();
  });
}
