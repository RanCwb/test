# ai-prompt-app — Project Overview

## Tech Stack
- **Frontend**: React 19, TypeScript ~5.9, Vite 7, `@vitejs/plugin-react`
- **Backend**: Node.js + Express 4 (planejado via `api/server.js`)
- **Linting**: ESLint 9 + TypeScript ESLint

## Estrutura de Diretórios
```
ai-prompt-app/
├── src/
│   ├── App.tsx          # Componente principal: botão → fetch /api/message → exibe resultado
│   ├── main.tsx         # createRoot + StrictMode
│   ├── App.css
│   └── index.css
├── public/
│   └── vite.svg
├── index.html           # Monta <div id="root">
├── vite.config.ts       # Plugin React + proxy /api → localhost:3001
├── package.json
├── tsconfig.json
├── tsconfig.app.json    # Frontend: ES2022, strict, react-jsx
├── tsconfig.node.json   # Build tools: ES2023
└── eslint.config.js
```

## Endpoints de API
- `GET /api/message` → `{ message: string }` — chamado pelo botão no frontend

## Scripts npm
| Script | Descrição |
|---|---|
| `npm run dev` | Vite dev server (porta 5173) |
| `npm run dev:api` | Express backend (porta 3001) — arquivo ainda não existe |
| `npm run build` | tsc + vite build |
| `npm run lint` | ESLint |
| `npm run preview` | Preview do build de produção |

## Proxy Vite
```ts
server: {
  proxy: {
    '/api': 'http://localhost:3001'
  }
}
```

## Estado Atual
- Frontend shell completo
- **Backend (`api/`) ainda não existe** — precisa ser criado
- Sem banco de dados, sem `.env`, sem tratamento de erros
