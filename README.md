# CCR

Helper tools for working with gomer: forms that turn pasted columns of IDs into gomer links (opened in new tabs) or reformatted text (copied to the clipboard).

Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Base UI), zustand.

## Commands

```bash
npm run dev        # http://localhost:3000
npm test           # vitest: form logic
npm run lint
npm run typecheck
npm run build
```

## How forms work

- `lib/forms/actions/*` holds the logic: pure functions `(input, { option, settings }) => { type: 'open', links } | { type: 'copy', text }`. They throw `ActionError` with a message for the user.
- `lib/forms/registry.ts` holds every form (title, placeholder, button, options, action) and the page layouts (`pages`).
- `components/action-form.tsx` and `components/settings-form.tsx` render any form from its config. To add a form, write an action, register it in `forms`, and put its key into a page in `pages`.
- Settings live in `store/settings.ts` (zustand `persist`, key `ccr-app-settings`). On first load, values from the old app's keys are migrated.
- Tabs open with `noopener,noreferrer`: gomer resets connections that carry a Referer from this app.
