import { onCompositionSafeInput } from "@app/utils/composition-safe-input";

const RESET_VALUE = '-1';
const SVG_NS = 'http://www.w3.org/2000/svg';

function createIcon(href: string, className?: string): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  if (className) svg.setAttribute('class', className);

  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', href);
  svg.appendChild(use);
  return svg;
}

function enhance(root: HTMLElement) {
  if (root.dataset.enhanced === 'true') return;
  root.dataset.enhanced = 'true';
  root.classList.add('is-enhanced');

  const select = root.querySelector<HTMLSelectElement>('.ss-native')!;
  const options = Array.from(select.options).filter((o) => o.value !== '');

  const trigger = root.querySelector<HTMLButtonElement>('.ss-trigger') ?? document.createElement('button');
  if (!trigger.isConnected) {
    trigger.type = 'button';
    trigger.className = 'ss-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    root.appendChild(trigger);
  }

  const fieldName = root.dataset.name ?? '';

    function renderTrigger() {
      const opt = select.options[select.selectedIndex];
      const icon = opt?.dataset.icon;
      const isPlaceholder = !opt || opt.value === '';
      const labelText = isPlaceholder
        ? (select.querySelector('option[value=""]')?.textContent ?? '')
        : opt.value === RESET_VALUE
          ? fieldName   // show placeholder value when reset option is selected
          : opt.textContent;

      const children: Node[] = [];
      if (icon) children.push(createIcon(icon));

      const label = document.createElement('span');
      label.className = 'ss-label';
      label.textContent = labelText ?? '';
      children.push(label);

      const caret = document.createElementNS(SVG_NS, 'svg');
      caret.setAttribute('class', 'ss-caret');
      caret.setAttribute('viewBox', '0 0 12 8');
      caret.setAttribute('width', '10');
      caret.setAttribute('height', '8');
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', 'M1 1l5 5 5-5');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'currentColor');
      path.setAttribute('stroke-width', '1.5');
      caret.appendChild(path);
      children.push(caret);

      trigger.replaceChildren(...children);
    }
  renderTrigger();

  let listbox: HTMLUListElement | null = null;
  let searchInput: HTMLInputElement | null = null;
  let activeIndex = -1;

  function open() {
    if (listbox) return;
    root.dataset.open = 'true';
    trigger.setAttribute('aria-expanded', 'true');

    searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'ss-search';
    searchInput.placeholder = 'Type to search…';
    searchInput.setAttribute('role', 'combobox');
    searchInput.setAttribute('aria-expanded', 'true');

    listbox = document.createElement('ul');
    listbox.className = 'ss-listbox';
    listbox.setAttribute('role', 'listbox');

    trigger.replaceWith(searchInput);
    root.appendChild(listbox);
    searchInput.focus();

    renderOptions('');

    onCompositionSafeInput(searchInput, () => renderOptions(searchInput!.value))

    searchInput.addEventListener('keydown', onKeydown);
    searchInput.addEventListener('blur', () => {
      setTimeout(() => {
        if (!root.contains(document.activeElement)) finishClose();
      }, 100);
    });
  }

  function finishClose() {
    listbox?.remove();
    searchInput?.replaceWith(trigger);
    listbox = null;
    searchInput = null;
    activeIndex = -1;
    root.dataset.open = 'false';
    trigger.setAttribute('aria-expanded', 'false');
    renderTrigger();
  }

  function renderOptions(term: string) {
    const t = term.toLowerCase();
    const matches = options.filter((o) => o.value === '-1' || o.textContent!.toLowerCase().includes(t));
      activeIndex = -1;

    const optionElements = matches.map((option) => {
      const li = document.createElement('li');
      li.className = 'ss-option';
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(option.value === select.value));
      li.dataset.value = option.value;

      if (option.dataset.icon) li.appendChild(createIcon(option.dataset.icon));

      const label = document.createElement('span');
      label.textContent = option.textContent ?? '';
      li.appendChild(label);
      return li;
    });

    if (optionElements.length) {
      listbox!.replaceChildren(...optionElements);
    } else {
      const empty = document.createElement('li');
      empty.className = 'ss-empty';
      empty.textContent = 'No matches';
      listbox!.replaceChildren(empty);
    }

     listbox!.querySelectorAll<HTMLLIElement>('.ss-option').forEach((li) => {
       li.addEventListener('mousedown', (e) => {
         e.preventDefault();
         select.value = li.dataset.value!;
         select.dispatchEvent(new Event('change', { bubbles: true }));
         finishClose();
       });
     });
  }

  function onKeydown(e: KeyboardEvent) {
    const items = Array.from(
      listbox?.querySelectorAll<HTMLLIElement>('.ss-option') ?? [],
    );
    if (items.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = (activeIndex === -1) ? 0 : (activeIndex + 1) % items.length;
        updateActive(items);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = (activeIndex === -1) ? items.length - 1 : (activeIndex - 1 + items.length) % items.length;
        updateActive(items);
      }  else if (e.key === 'Enter') {
      e.preventDefault();
      items[activeIndex]?.dispatchEvent(new Event('mousedown'));
    } else if (e.key === 'Escape') {
      finishClose();
    }
  }

  function updateActive(items: HTMLLIElement[]) {
    items.forEach((li, i) => li.classList.toggle('is-active', i === activeIndex));
    items[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }

  trigger.addEventListener('click', open);
}

export function initSearchableSelects(scope: ParentNode = document) {
  scope.querySelectorAll<HTMLElement>('.searchable-select').forEach(enhance);
}

initSearchableSelects();
(window as any).initSearchableSelects = initSearchableSelects;
