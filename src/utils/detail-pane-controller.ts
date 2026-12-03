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
    } else {
      ({ destroyMap, initMap } = await import(
        `@components/Games/${game}/map/map_client.ts`
      ));
    }
  }

  const parser = new DOMParser();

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

      if (window.innerWidth <= 760) {
        pane.classList.add('is-open');
        if (!pane.querySelector('.close-btn')) {
          pane.insertAdjacentHTML(
            'afterbegin',
            `<button class="close-btn"><svg><use href="/spritesheets/main.svg?v=1#fa-arrow-left" /></svg></button>`,
          );
          pane
            .querySelector('.close-btn')!
            .addEventListener('click', () => pane.classList.remove('is-open'));
        }
      }

      pane.classList.add('hide-placeholder');
      destroyMap?.();
      const id = card.getAttribute('data-id');
      const paneSection = card.dataset.paneSection || section;
      pane.querySelector('.content-area')?.remove();

      const response = await fetch(`/${game}/${paneSection}/${id}/${lang}`);
      const doc = parser.parseFromString(await response.text(), 'text/html');
      const cardEl = doc.querySelector('.card');
      const mapWrapper = game === 'ryza2'
        ? null
        : doc.querySelector('.a26-map-wrapper');
      cardEl?.classList.remove('card');

      pane.insertAdjacentHTML(
        'beforeend',
        `<div class="content-area">${cardEl?.outerHTML ?? ''}${mapWrapper?.outerHTML ?? ''}</div>`,
      );
      initMap?.(
        pane.querySelector(
          game === 'ryza2' ? '.r2-map[data-areas]' : '.a26-map[data-points]',
        ),
      );
      initSearchableSelects(pane);
      initPopovers(pane);
    }
  });
}
