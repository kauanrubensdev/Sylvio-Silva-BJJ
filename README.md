# Projeto Social Sylvio Silva

Site institucional em página única do **Projeto Social Sylvio Silva** (Brazilian Jiu-Jitsu — São Benedito, Santa Luzia — MG).
Produção: https://sylvio-silva-bjj.vercel.app/

Stack: Next.js (App Router), React, Tailwind CSS 4, Oxlint e TypeScript.

> Esta versão do Next.js possui mudanças em relação às anteriores. Consulte `node_modules/next/dist/docs/` antes de alterar convenções do framework.

## Execução local

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:3000
npm run typecheck  # verificação TypeScript (tsc --noEmit)
npm run lint       # análise estática (Oxlint: React, Next.js, jsx-a11y, TypeScript)
npm run build      # build de produção
npm start          # servidor de produção local (após o build)
```

Antes de publicar, execute sempre `typecheck`, `lint` e `build`.

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `lib/config.ts` | Dados institucionais, contatos, navegação e URLs de contato |
| `lib/fotos.ts` | Catálogo de fotografias, enquadramentos e ordem da galeria |
| `app/globals.css` | Tokens visuais, botões, faixa dourada e animações de rolagem |
| `app/layout.tsx` | Metadados, SEO, Open Graph e dados estruturados (JSON-LD) |
| `app/robots.ts`, `app/sitemap.ts` | `robots.txt` e `sitemap.xml` |
| `components/sections/` | Seções da página (Hero, Sobre, Missão, Vitória, Apoiar, Contato, Rodapé) |
| `components/Gallery.tsx` | Galeria e lightbox |
| `components/ScrollReveal.tsx` | Animações de entrada por rolagem (respeitam `prefers-reduced-motion`) |
| `public/fotos/`, `public/marca/` | Fotografias e logo publicados |
| `assets/originais/` | Material original fornecido pelo projeto (não é publicado; não excluir) |

## Atualizar informações institucionais

Tudo é centralizado em [`lib/config.ts`](lib/config.ts). Campos vazios não geram blocos provisórios no site.

- **`whatsapp`**: somente números com DDI e DDD (ex.: `"5531999999999"`). Quando preenchido, os botões de participar e apoiar passam a abrir o WhatsApp com mensagem pronta (`mensagensWhatsApp`). Enquanto vazio, o site direciona ao Instagram oficial.
- **`instagram` / `instagramHandle`**: perfil oficial do projeto.
- **`institucional`**: responsável, história, ano de fundação, faixa etária, horários, endereço, link do Google Maps, orientações de contribuição e parceiros. Preencha apenas com informações confirmadas pelo projeto.
- **`site.url`**: usa `VERCEL_PROJECT_PRODUCTION_URL` quando disponível; ao adotar domínio próprio, altere o fallback em `lib/config.ts`.

### Fotografias e marca

1. Salve o arquivo em `public/fotos/` (remova metadados EXIF, como GPS).
2. Importe-o em [`lib/fotos.ts`](lib/fotos.ts), adicione ao `catalogo` (texto alternativo, categoria e `posicao` do enquadramento) e inclua em `fotos` e/ou `galeria`.
3. Logo oficial: `public/marca/logo.png`.

## Publicação (Vercel)

1. Faça commit e envie para a branch `main` (`git push origin main`): a Vercel publica automaticamente.
2. Alternativa manual: painel da Vercel › Deployments › Redeploy.
3. Após o deploy, confira `/robots.txt`, `/sitemap.xml`, o canonical, o Open Graph (`/opengraph-image`) e execute um Lighthouse em produção.

## Google Search Console

1. Adicione a propriedade `https://sylvio-silva-bjj.vercel.app/` em [Search Console](https://search.google.com/search-console).
2. Conclua a verificação (DNS ou `metadata.verification.google` em `app/layout.tsx`).
3. Envie `https://sylvio-silva-bjj.vercel.app/sitemap.xml` em **Sitemaps** e solicite indexação em **Inspeção de URL**.

## Privacidade e direito de imagem

- As fotografias exibem crianças e adolescentes: mantenha autorização formal de uso de imagem assinada pelos responsáveis legais.
- Não publique nomes completos, telefones, endereços residenciais ou dados pessoais de menores.
