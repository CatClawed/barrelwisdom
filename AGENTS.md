- Do not edit anything within `src/_content/data`
- Do not read `src/_content/posts` at all.

## Project conventions

- This is an Astro site. Follow nearby components and utilities before introducing new patterns or dependencies.
- When creating a component under `src/components/Games`, closely mirror existing components of the same type. For instance, `src/components/Games/ryza2/items` should follow the structure, props, and styling of other `src/components/Games/**/items` components.
- For game pages, use the relevant game's existing components and schemas as the source of truth. Keep game-specific behavior within that game's folder where practical.
- When changing a component, check its related list/detail components and shared helpers so the behavior stays consistent across the page.
- Keep user-facing text localized using the existing translation files; don't add English-only labels when a shared translation already exists.
- Keep types and schemas in sync with the data shape the components consume. Don't silently coerce or hide missing required data.

## Validation

- Run the narrowest relevant check for the change, then run `npm run build` when practical.
- Report validation failures accurately; don't fix unrelated pre-existing failures as part of an unrelated task.
- Run `git diff --check` before finishing, and fix any flagged whitespace or conflict-marker errors.
