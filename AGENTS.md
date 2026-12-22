<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Imports

Import `defineConfig` from `vite-plus` in `vite.config.ts`. Import test APIs from `vite-plus/test`, for example `import { describe, expect, it } from 'vite-plus/test'`, not from `vitest`. A single `vite-plus` install provides them.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

## UI (Kumo)

- Use components from `@cloudflare/kumo` and icons from `@phosphor-icons/react` - run `pnpm exec kumo ls` and `pnpm exec kumo doc <Component>` before writing your own
- Style with Kumo tokens (`bg-kumo-base`, `text-kumo-default`), never raw Tailwind colors or `dark:` variants
- Follow the `kumo-design` skill in `.agents/skills/`
- Every page renders inside `AppShell` (`src/components/app-shell.tsx`) - add sidebar links to `navItems` in `src/components/app-sidebar.tsx`
- Charts: `echarts` is left out on purpose to keep apps light. When the first chart is needed, run `vp add echarts` (Kumo needs 6.x) and use Kumo's chart components (`Chart`, `TimeseriesChart`, ...), not another chart library. Import only the needed modules from `echarts/core`, pass them in the `echarts` prop, and set `isDarkMode` from `resolvedTheme` (`useTheme()`)

## Data fetching (TanStack Query)

- `QueryClient` is created per request in `getRouter()` (`src/router.tsx`) and passed as router context - never create one at module level
- Put each query in a `queryOptions()` factory in `src/lib/queries/`; use a `createServerFn` as `queryFn` for server-only code
- In loaders call `context.queryClient.query(options)`; in components use `useSuspenseQuery(options)` with the same factory
- Don't use deprecated `ensureQueryData`, `fetchQuery` or `prefetchQuery` - use `queryClient.query()`

## Dependencies

- Update with `vp` (`vp update`, `vp migrate`, `vp env pin`), never by editing versions by hand - steps are in `README.md` ("Updating dependencies")
- Keep `@cloudflare/vite-plugin` on 1.x - 2.x needs `cloudflare.config.ts` and the `cf` CLI instead of `wrangler.jsonc` and Wrangler
- Keep `@types/node` on the Node major from `.node-version`
