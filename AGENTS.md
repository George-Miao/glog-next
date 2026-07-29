# Repository guide

Glog is a statically prerendered personal site built with React 19, React Router
7, Vite, TypeScript, and UnoCSS. Use `pnpm`; a Nix development shell is also
available through `nix develop`.

## Where things live

- `app/pages/` contains route modules; register routes in `app/routes.ts`.
- `app/components/`, `app/styles/`, `app/types/`, and `app/utils/` contain shared
  UI, CSS, types, and helpers.
- `app/build/` is source code for the custom Vite plugin that renders Markdown
  and supplies virtual modules for posts, feeds, changelog, and categories.
- `content/posts/` holds published posts. `content/hidden/` is excluded from the
  public post list, and `content/changelog.md` drives the changelog.
- `public/` contains assets copied as-is. Production output is `build/client/`.

## Commands

```sh
pnpm install
pnpm dev
pnpm check:type
pnpm format
pnpm build
pnpm preview
```

There is currently no automated test suite. For code changes, run
`pnpm check:type`; run `pnpm build` when changing routes, Markdown processing,
feeds, prerendering, or deployment behavior. Note that `check:format` is
currently an alias of the type check, not a formatting check.

## Conventions

- Follow `biome.json`: 2-space indentation, single quotes, no semicolons,
  80-column lines. Let `pnpm format` handle mechanical formatting.
- Prefer the TypeScript path aliases in `tsconfig.json` (`@comps`, `@pages`,
  `@types`, `@utils`, `@styles`, and `@vendor`) over long relative imports.
- Keep browser code in route/component modules and build-time Markdown/feed
  logic in `app/build/`.
- New public routes must be added to `app/routes.ts`. If they should be emitted
  as static HTML, also add them to `react-router.config.ts`.
- Posts are named `<slug>.md` and require YAML front matter with `title`,
  `created`, `categories`, and `tags`. Use `<!-- more -->` to define an excerpt.
- Do not edit generated `.react-router/` types or `build/` output.

## Change discipline

Keep changes scoped and preserve the site's static-export model (`ssr: false`).
Do not modify unrelated local work. In particular, inspect `git status` before
editing and avoid committing generated output or environment files.
