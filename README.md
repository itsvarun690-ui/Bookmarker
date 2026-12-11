# LinkNest — Private Bookmark Hub

A browser-only design prototype for saving and sorting links. React 19, Vite, Tailwind CSS 4
and Iconsax. In this design phase there is no server, sign-in or database: bookmarks and the
chosen theme live in `localStorage`.

- `pnpm dev:static`: development server on port 3000.
- `pnpm build` / `pnpm start`: build and preview the static app.
- `pnpm check`: TypeScript types.

## Preview mode

Open **Preview redesign** in the sidebar (or the eye button on mobile). The preview bar then
lets you:

- switch between the current UI and three redesign variants (Aurora, Editorial, Swiss);
- preview the app in a 420 px phone frame;
- compare variants, then **Apply design** to keep one, or **Discard** to return to the current UI.

Preview mode is sandboxed. Bookmarks added, favorites toggled or other content changes made
while previewing are temporary and are dropped on **Apply** or **Discard**. The applied design
is stored under `linknest.theme.v1`; bookmark data is stored under `linknest.data.v1`.
The saved design defaults to Aurora when no choice is stored yet.

The design tokens for every variant live in `client/src/index.css` under the `data-variant`
selectors. New variants are added in `VARIANTS` in `client/src/lib/store.tsx`.
