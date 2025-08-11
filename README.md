# Marketplace Web (React + TypeScript + Vite)

Feito por: MuriloFP

Aplicação web do painel do vendedor do Marketplace, seguindo 100% o design do Figma e integrada à API de referência.

Tecnologias principais: Vite, React, TypeScript, Tailwind CSS, React Router DOM, React Hook Form, Zod, React Query, Recharts, Axios.

Requisitos implementados:
- Cadastro, login e logout
- Upload de imagem
- Dashboard com métricas (vendidos, anunciados, visitantes) e gráfico diário
- Listagem de produtos com filtros (texto e status) persistidos via query params
- Formulário de criação/edição de produto e mudança de status (anunciado, vendido, desativado)

Como rodar
1. Backend (pasta `server-ref`):
   - `npm i`
   - `npx prisma migrate dev`
   - `npm run start:prod`

2. Frontend (pasta `marketplace-web`):
   - Crie `.env.local` com `VITE_API_URL=http://localhost:3333`
   - `npm i`
   - `npm run dev`

Login seed: `seller@mba.com` / `123456`

Estrutura
- `src/services` clientes da API (auth, products, metrics, upload)
- `src/app` contexto de auth, rotas e layout
- `src/pages` páginas (Login, Register, Dashboard, Products, ProductForm)
- `src/components` componentes reutilizáveis (ex.: Dropdown)
- `public` assets estáticos (imagens e ícones)
