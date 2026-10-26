<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Structure

This is a Next.js 16 App Router application using React 19, TypeScript, Bun,
`next-intl`, Better Auth, Base UI/shadcn-style components, and Tailwind CSS.

```text
qct-frontend/
├── .agents/
│   └── skills/
├── .github/
├── .husky/
├── public/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── (non-translate)/
│   │   │   └── (translate)/
│   │   └── global.css
│   ├── components/
│   │   ├── ...
│   │   └── ui/
│   ├── config/
│   │   ├── font.ts
│   │   └── site.ts
│   ├── hooks/
│   │   └── ...
│   ├── i18n/
│   │   ├── navigation.ts
│   │   ├── request.ts
│   │   ├── routing.ts
│   │   └── messages/
│   │       ├── en.json
│   │       ├── ja.json
│   │       ├── ko.json
│   │       ├── vi.json
│   │       └── zh-CN.json
│   ├── lib/
│   │   ├── auth.ts
│   │   └── utils.ts
│   ├── styles/
│   │   └── globals.css
│   ├── typings/
│   │   └── global.d.ts
│   └── proxy.ts
├── components.json
├── Dockerfile
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
├── tsconfig.json
├── tsconfig.worker.json
├── bun.lock
└── skills-lock.json
```

## Directory Responsibilities

- `src/app/`: App Router layouts and pages. Translated routes are under
  `(translated)/[locale]`; administrative and owner routes are under
  `(non-translated)`.
- `src/components/`: Shared application components and reusable UI primitives.
- `src/config/`: Site metadata and font configuration.
- `src/hooks/`: Reusable React hooks.
- `src/i18n/`: Locale routing, navigation, request configuration, and messages.
- `src/lib/`: Shared utilities and the Better Auth client.
- `src/styles/`: Global CSS and theme styles.
- `src/typings/`: Global TypeScript declarations.
- `src/proxy.ts`: `next-intl` locale middleware/proxy.
- `public/`: Static assets served directly by Next.js.

## Skills

Skills are defined in `.agents/skills` folder and are used to extend the capabilities of the agents. Each skill is a self-contained module that can be imported and used by the agents to perform specific tasks.

## Common Commands

```bash
bun dev
bun run build
bun run lint
bun run typecheck
bun run format
```

# Development Guidelines

- Use `next-intl` for all translations. Do not hardcode strings in components. Execption for static text in the `(non-translated)` routes.
- Use `src/components/ui/` for shared UI primitives. Avoid creating new UI primitives unless necessary. If need to create a new UI primitive, consider contributing to the `shadcn-ui` library instead of creating a new one in this project.
- Maximize the use of reusable components in `src/components/` and avoid creating new components unless necessary.
- Use Tailwind CSS for styling. Avoid inline styles and CSS modules unless absolutely necessary.
- Use TypeScript for all new code. Avoid using `any` type; prefer explicit types or generics.
- Use `src/hooks/` for reusable logic. Avoid duplicating logic across components.
- Use `src/lib/` for shared utilities and the Better Auth client. Avoid duplicating utility functions across components.
- Use `src/config/` for site metadata and font configuration. Avoid hardcoding values in components.
- Each component should have a clear purpose and be as small as possible. Avoid creating large, monolithic components.
- Each file has a maximum of 500 lines. If a file exceeds this limit, consider splitting it into smaller files while maintaining the overall structure and functionality.
- Use `src/typings/` for global TypeScript declarations. Avoid polluting the global namespace with unnecessary types.
- Use `src/styles/` for global CSS and theme styles. Avoid using inline styles or CSS modules unless absolutely necessary.
- If you need create a form, please mind that we are using `react-hook-form`, `zod`, `@hookform/resolvers` for form validation. Avoid using other form libraries unless absolutely necessary.
