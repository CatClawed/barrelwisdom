import { initSearchableSelects } from '@components/Games/_common/Filter/dropdown_client';
import { initPopovers } from '@components/Games/_common/popover_client';

interface PaneControllerOptions {
  withMap?: boolean;
}

export async function initPaneController({
  withMap = false,
}: PaneControllerOptions = {}) {
  const list = document.getElementById('item-list')!;
  const lang = list.dataset.lang!;
  const game = list.dataset.game!;
  const section = list.dataset.section!;
  const pane = document.getElementById('detail-pane')!;
  const wrapper = document.querySelector<HTMLElement>('.layout-wrapper');
  const mobileQuery = window.matchMedia('(max-width: 50em)');
  const listUrl = window.location.href;
  let hasDetailHistoryEntry = false;
  let detailRequest = 0;
  const isCompactLayout = () => getComputedStyle(pane).position === 'fixed';

  const willStayCompactWithoutSidebar = () => {
    if (mobileQuery.matches || !wrapper) return true;
    const containerBreakpointPx =
      50 * parseFloat(getComputedStyle(wrapper).fontSize);
    return (
      document.documentElement.getBoundingClientRect().width <=
      containerBreakpointPx
    );
  };

  function ensureCloseButton() {
    if (!pane.querySelector('.close-btn')) {
      pane.insertAdjacentHTML(
        'afterbegin',
        `<button class="close-btn"><svg><use href="/spritesheets/main.svg?v=1#fa-arrow-left" /></svg></button>`,
      );
      pane
        .querySelector('.close-btn')!
        .addEventListener('click', () => window.history.back());
    }
  }

  function openCompactModalIfNeeded() {
    if (!isCompactLayout()) return;
    if (wrapper?.dataset.sidebar === 'open') {
      window.dispatchEvent(new CustomEvent('sidebar:set', { detail: { open: false } }));
    }
    if (willStayCompactWithoutSidebar()) {
      pane.classList.add('is-open');
      ensureCloseButton();
    } else {
      pane.classList.remove('is-open');
    }
  }

  let destroyMap: (() => void) | undefined;
  let initMap: ((el: Element | null) => void) | undefined;
  if (withMap) {
    if (game === 'ryza2') {
      const mapClient = await import(
        '@components/Games/ryza2/items/ryza2_map_client'
      );
      destroyMap = mapClient.destroyMap;
      initMap = (el) => {
        if (el instanceof HTMLDivElement) mapClient.initMap(el);
      };
    } else if (game === 'ryza') {
      const mapClient = await import(
        '@components/Games/ryza/items/map_client'
      );
      destroyMap = mapClient.destroyMap;
      initMap = (el) => {
        if (el instanceof HTMLDivElement) mapClient.initMap(el);
      };
    } else {
      ({ destroyMap, initMap } = await import(
        `@components/Games/${game}/map/map_client.ts`
      ));
    }
  }

  const parser = new DOMParser();

  async function showDetail(paneSection: string, id: string) {
    const request = ++detailRequest;
    pane.classList.add('hide-placeholder');
    destroyMap?.();
    pane.querySelector('.content-area')?.remove();

    const response = await fetch(`/${game}/${paneSection}/${id}/${lang}`);
    if (!response.ok) {
      throw new Error(
        `Could not load detail ${game}/${paneSection}/${id}/${lang}: ${response.status}`,
      );
    }

    const doc = parser.parseFromString(await response.text(), 'text/html');
    if (request !== detailRequest) return;

    const cardEl = doc.querySelector('.card');
    cardEl?.classList.remove('card');

    pane.insertAdjacentHTML(
      'beforeend',
      `<div class="content-area">${cardEl?.outerHTML ?? ''}</div>`,
    );
    initMap?.(
      pane.querySelector(
        game === 'ryza2'
          ? '.r2-map[data-areas]'
          : game === 'ryza'
            ? '.ryza-map[data-areas]'
            : '.a26-map[data-points]',
      ),
    );
    initSearchableSelects(pane);
    initPopovers(pane);
  }

  function closeDetailPane() {
    hasDetailHistoryEntry = false;
    detailRequest += 1;
    destroyMap?.();
    pane.classList.remove('is-open', 'hide-placeholder');
    pane.querySelector('.content-area')?.remove();
  }

  function syncPaneToUrl() {
    const currentUrl = new URL(window.location.href);
    const originalUrl = new URL(listUrl);
    const normalizePath = (pathname: string) =>
      pathname.replace(/\/+$/, '') || '/';
    if (normalizePath(currentUrl.pathname) === normalizePath(originalUrl.pathname)) {
      closeDetailPane();
      return;
    }

    const parts = currentUrl.pathname.split('/').filter(Boolean);
    if (
      parts.length !== 4 ||
      parts[0] !== game ||
      parts[3] !== lang ||
      !parts[2]
    ) {
      return;
    }

    hasDetailHistoryEntry = true;
    openCompactModalIfNeeded();
    void showDetail(parts[1], parts[2]);
  }

  window.addEventListener('popstate', syncPaneToUrl);
  window.addEventListener('pageshow', syncPaneToUrl);
  window.addEventListener('sidebar:opened', () => {
    if (!pane.classList.contains('is-open')) return;
    if (hasDetailHistoryEntry) {
      window.history.back();
    } else {
      closeDetailPane();
    }
  });
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => {
      if (!isCompactLayout()) pane.classList.remove('is-open');
    }).observe(pane);
  }

  list.addEventListener('click', async (e) => {
    const anchor = (e.target as HTMLElement).closest('a');
    if (anchor && !anchor.classList.contains('pane-trigger')) {
      return; // real link inside the card
    }

    const card = (e.target as HTMLElement).closest<HTMLElement>(
      '.list-container',
    );
    if (!card) return;

    if (e.button === 0 && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      openCompactModalIfNeeded();

      const id = card.getAttribute('data-id');
      if (!id) return;
      const paneSection = card.dataset.paneSection || section;
      const detailUrl =
        anchor?.href ?? `/${game}/${paneSection}/${id}/${lang}`;
      if (hasDetailHistoryEntry) {
        window.history.replaceState(window.history.state, '', detailUrl);
      } else {
        window.history.pushState(window.history.state, '', detailUrl);
        hasDetailHistoryEntry = true;
      }

      await showDetail(paneSection, id);
    }
  });
}
