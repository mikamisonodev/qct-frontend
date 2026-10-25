<!-- BEGIN:nextjs-agent-rules -->

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth.

<!-- END:nextjs-agent-rules -->

# Project Structure

This is a Next.js 16 App Router application using React 19, TypeScript, Bun,
`next-intl`, Better Auth, Base UI/shadcn-style components, and Tailwind CSS.

```text
qct-frontend/
├── .agents/
│   └── AGENTS.md
├── .github/
├── .husky/
├── public/
├── src/
│   ├── app/
│   │   ├── (non-translated)/
│   │   │   ├── layout.tsx
│   │   │   ├── admin/
│   │   │   └── owner/
│   │   └── (translated)/
│   │       ├── layout.tsx
│   │       └── [locale]/
│   │           ├── page.tsx
│   │           └── ...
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

## Common Commands

```bash
bun dev
bun run build
bun run lint
bun run typecheck
bun run format
```
