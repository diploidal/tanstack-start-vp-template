# TanStack Start Vite+ Template

Simple starter for [TanStack Start](https://tanstack.com/start) apps, deployed to Cloudflare Workers.

## Stack

| Area      | Tool                                                                                          |
| --------- | --------------------------------------------------------------------------------------------- |
| Framework | [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) |
| Toolchain | [Vite+](https://viteplus.dev) (`vp`) - dev, build, lint, format, test                         |
| UI        | [Kumo UI](https://kumo-ui.com) + Tailwind CSS v4, [Phosphor](https://phosphoricons.com) icons |
| Theming   | [`@wrksz/themes`](https://themes.wrksz.dev) - light / dark / system via `[data-mode]`         |
| Data      | [TanStack Query](https://tanstack.com/query) - cached server state, SSR hydration             |
| Env vars  | Vite `import.meta.env` (client) + Cloudflare Worker `env` (server)                            |
| Deploy    | Cloudflare Workers (`@cloudflare/vite-plugin` + Wrangler)                                     |
| Compiler  | React Compiler                                                                                |

## Create a new project from this template

```bash
vp create github:diploidal/tanstack-start-vp-template --package-manager pnpm --git --no-agent --no-editor -- my-app
```

- `-- my-app` - folder for the new project (`--directory` only works for built-in templates)
- `--package-manager pnpm` - same package manager as the template
- `--git` - start a git repo
- `--no-agent` / `--no-editor` - skip `vp`'s own agent files and editor settings; the template already has `AGENTS.md`, `.vscode/` and `.zed/`
- Add `--no-interactive` to skip all prompts

### After creating a project

1. Rename it in `package.json`
2. Rename it in `wrangler.jsonc` - this is the Worker name, so a leftover template name would overwrite the template's Worker on deploy
3. Change the browser tab title in `src/routes/__root.tsx`
4. Change the app name and icon in `src/components/app-sidebar.tsx`
5. Replace the favicons in `public/`
6. Delete the query example: `src/routes/query-example.tsx`, `src/lib/queries/server-time.ts` and its link in `src/components/app-sidebar.tsx`

## Getting started

```bash
vp install
vp dev
```

App runs on http://localhost:5173.

## Commands

| Command          | What it does                                    |
| ---------------- | ----------------------------------------------- |
| `vp dev`         | Start dev server                                |
| `vp check`       | Format check, lint and type check               |
| `vp check --fix` | Same, but fix what it can                       |
| `vp test`        | Run tests once (`vp test watch` for watch mode) |
| `vp build`       | Production build                                |
| `vpr deploy`     | Build and deploy to Cloudflare Workers          |
| `vpr cf-typegen` | Regenerate Worker types from `wrangler.jsonc`   |

- `vp <name>` runs a built-in Vite+ command
- `vpr <name>` (same as `vp run <name>`) runs a `package.json` script
- Git hooks (`.vite-hooks/`) block the commit on errors and never edit files - run `vp check --fix` yourself
  - `pre-commit` - `vp check` on the whole project, since a change can break lint or types in other files; unstaged changes are hidden during the check, so only what you commit is checked
  - `commit-msg` - message must follow [Conventional Commits](https://www.conventionalcommits.org): `type(scope): description`

## Project structure

```
src/
  components/    app components; app-shell.tsx is the layout, kumo-provider.tsx sets up Kumo
  lib/           shared helpers (theme config)
    queries/     `queryOptions` factories + their server functions
  routes/        file-based routes; __root.tsx is the HTML document and providers
  globals.css    Kumo + Tailwind imports, base styles
  vite-env.d.ts  client env var types
public/                     static files (favicons)
worker-configuration.d.ts   generated Worker types (gitignored, made on `vp install`)
```

Imports use the `@/` alias for `src/`.

## UI components

Components come from [Kumo UI](https://kumo-ui.com), Cloudflare's React library:

```tsx
import { Button } from "@cloudflare/kumo";
import { PlusIcon } from "@phosphor-icons/react";

<Button variant="primary" icon={PlusIcon}>
  Create
</Button>;
```

Browse components from the terminal:

```bash
pnpm exec kumo ls          # list all components
pnpm exec kumo doc Button  # props and examples
pnpm exec kumo blocks      # bigger ready-made blocks, copied in with `kumo add <name>`
```

- `KumoProvider` in `__root.tsx` makes Kumo links (`Link`, `LinkButton`) navigate through TanStack Router and turns on toasts (`useKumoToastManager()`)
- Use Kumo color classes (`bg-kumo-base`, `text-kumo-subtle`), not raw Tailwind colors
- Merge class names with `cn` from `@cloudflare/kumo`
- The `kumo-design` [skill](https://kumo-ui.com/skill/) in `.agents/skills/` teaches coding agents Kumo's design rules - update it with `vpx skills update`
- Charts need one extra package, left out by default to keep apps light - run `vp add echarts` when you add the first chart, then see `pnpm exec kumo doc TimeseriesChart`

### App shell

`AppShell` wraps every page: sidebar, top bar with the theme selector and page content.

- Add a page to the sidebar in `navItems` in `src/components/app-sidebar.tsx` - paths are type-checked against your routes
- Change the app name and icon in `Sidebar.Header` in the same file
- On desktop the sidebar collapses to icons; below 768px it opens as a slide-in menu

## Theming

- Theme lives on `<html data-mode="light|dark">`
- Defaults to `system` until the user picks one; the choice is saved in `localStorage`
- `ThemeScript` in `<head>` sets the theme before first paint - no flash
- Shared config is in `src/lib/theme.ts`
- Kumo color classes switch with the theme on their own - don't use `dark:` variants

## Data fetching

TanStack Query is wired into the router with `@tanstack/react-router-ssr-query`:

- `getRouter()` in `src/router.tsx` makes a new `QueryClient` per request - never create one at module level, the Worker would share cache between users
- Data loaded on the server is sent with the HTML and reused on the client - no refetch after hydration
- Default `staleTime` is 60s; loaders always run (`defaultPreloadStaleTime: 0`) and Query decides what to refetch
- Query devtools are a panel in the TanStack devtools

Pattern - see `src/routes/query-example.tsx` and `src/lib/queries/server-time.ts`:

```ts
// src/lib/queries/todos.ts
const getTodos = createServerFn({ method: "GET" }).handler(() => db.todos.list());

export function todosQueryOptions() {
  return queryOptions({ queryKey: ["todos"], queryFn: () => getTodos() });
}

// src/routes/todos.tsx
export const Route = createFileRoute("/todos")({
  loader: ({ context }) => context.queryClient.query(todosQueryOptions()),
  component: Todos,
});

function Todos() {
  const { data } = useSuspenseQuery(todosQueryOptions());
  // ...
}
```

- Loader starts the fetch on the server or on link hover (preload); the component reads the cache
- Use `queryClient.query()` - `ensureQueryData` / `fetchQuery` / `prefetchQuery` are deprecated

## Env vars

### Client (`VITE_*`)

- Readable in browser code, inlined at build time - never put secrets here
- Local values go in `.env`
- Add types in `src/vite-env.d.ts`

```ts
import.meta.env.VITE_APP_TITLE;
```

### Server (secrets, vars, bindings)

- Local values go in `.dev.vars`
- Production: `vars` in `wrangler.jsonc` and `wrangler secret put MY_VAR`
- Types are in `worker-configuration.d.ts`, generated by `wrangler types` on `vp install` and in CI - not committed
- Rerun `vpr cf-typegen` after changing `wrangler.jsonc`

```ts
import { env } from "cloudflare:workers";

env.MY_VAR;
```

## Deploy

Cloudflare Workers, deployed by the GitLab pipeline (`.gitlab-ci.yml`) on every push to `main`. Jobs use Vite+'s official [`setup-vp`](https://viteplus.dev/guide/ci#gitlab-ci-cd) template, so they run the same `vp` commands as locally:

1. `check` + `test` - run in parallel
2. `build:validate` (branches) / `build:production` (`main`)
3. `deploy:production` - `wrangler deploy` (`main` only)

Other branches stop after `build:validate` - only `main` deploys.

Variables live in **GitLab CI/CD** (Settings → CI/CD → Variables):

| Variable                | Scope             | Used by                            |
| :---------------------- | :---------------- | :--------------------------------- |
| `VITE_*`                | not protected     | build (inlined), branch builds too |
| Worker secrets          | masked, protected | pushed to the Worker on deploy     |
| `CLOUDFLARE_API_TOKEN`  | masked, protected | wrangler auth (`main` only)        |
| `CLOUDFLARE_ACCOUNT_ID` | masked, protected | wrangler auth (`main` only)        |

- List secret names in `WORKER_SECRET_NAMES` in `.gitlab-ci.yml` (e.g. `"API_KEY DATABASE_URL"`)
- The deploy job writes them to a temp JSON file and passes it to `wrangler deploy --secrets-file`, so secrets ship together with the new version
- A listed name without a matching CI/CD variable fails the deploy
- `--secrets-file` only adds/updates - to retire a secret, delete it once in the dashboard
- The API token needs **Workers Scripts: Edit** on the account
- Worker settings and non-secret `vars` are in `wrangler.jsonc`
- Bindings (KV, D1, R2, ...): see [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/)

Manual deploy from your machine:

```bash
wrangler login
vpr deploy
```

## Updating dependencies

Use `vp`, not manual edits in `package.json`:

```bash
vp outdated                                   # what is behind
vp update vite-plus --latest                  # Vite+ itself
./node_modules/.bin/vp migrate                # line up Vite, Vitest and the catalog with it
vp update --latest '!@cloudflare/vite-plugin' '!@types/node' '!vite' '!vite-plus'
vp update @cloudflare/vite-plugin @types/node # newest inside the current range
vp env pin pnpm@<version>                     # package manager in `devEngines`
```

Then run `vp check`, `vp test` and `vp build`.

- `vite` and `vite-plus` are catalog entries in `pnpm-workspace.yaml` - `vp migrate` keeps them in sync, don't bump them by hand
- `@cloudflare/vite-plugin` stays on 1.x - 2.x replaces `wrangler.jsonc` with `cloudflare.config.ts` and deploys with the `cf` CLI instead of Wrangler; move once the TanStack Start and Cloudflare guides do
- `@types/node` follows the Node major in `.node-version`
- CI: bump the `setup-vp` URL tag and `setup-ref` together in `.gitlab-ci.yml` - versions are on the [releases page](https://github.com/voidzero-dev/setup-vp/releases)
