# Projeto Social Sylvio Silva

Site institucional em página única do **Projeto Social Sylvio Silva** (Brazilian Jiu-Jitsu — São Benedito, Santa Luzia — MG).

## Comandos principais

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:3000
npm run typecheck  # verificação TypeScript (tsc --noEmit)
npm run lint       # análise estática via Oxlint (React, Next.js, jsx-a11y, TypeScript)
npm run build      # build de produção
npm start          # servidor de produção
```

## Publicação na Vercel

Ao enviar commits para a branch `main` no GitHub (`git push origin main`), a Vercel realiza o deploy automático quando a integração Git está ativa. Também é possível publicar manualmente em **Deployments > Redeploy** no painel da Vercel.

## Como atualizar informações futuras

Todas as informações institucionais e canais de contato ficam centralizados em [`lib/config.ts`](lib/config.ts). Campos ainda não preenchidos permanecem ocultos sem gerar espaços vazios no layout:

- **`whatsapp`**: preencha somente com números (DDI + DDD + número, ex.: `"5531999999999"`). Quando informado, os botões de participação e apoio passam a abrir o WhatsApp automaticamente com mensagens iniciais contextualizadas (`mensagensWhatsApp.participar` e `mensagensWhatsApp.apoiar`).
- **`instagram` / `instagramHandle`**: perfil oficial do projeto (utilizado como canal principal enquanto não houver WhatsApp cadastrado).
- **`institucional.responsavel`**: `nome` e `bio` do fundador ou professor responsável.
- **`institucional.historia`** e **`institucional.anoFundacao`**: histórico e ano de início da iniciativa.
- **`institucional.faixaEtaria`** e **`institucional.horarios`**: público atendido e dias/horários das aulas.
- **`institucional.endereco`** e **`institucional.googleMaps`**: endereço completo confirmado e link oficial do Google Maps.
- **`institucional.contribuicao`**: orientações oficiais para doações ou contribuições.
- **`institucional.parceiros`**: lista de apoiadores e patrocinadores no formato `{ nome, url? }`.

### Fotografias e marca

- **Fotografias**: adicione os arquivos em `public/fotos/` e registre os imports estáticos em [`lib/fotos.ts`](lib/fotos.ts).
- **Logo oficial**: [`public/marca/logo.png`](public/marca/logo.png).

## Privacidade e direito de imagem

- As fotografias exibem crianças e adolescentes; o responsável pelo projeto deve manter **autorização formal de uso de imagem assinada pelos pais ou responsáveis legais** para todos os registros publicados.
- Não publique nomes completos, telefones, endereços residenciais ou dados pessoais de menores.
- Antes de adicionar novas fotografias em `public/fotos/`, remova metadados EXIF sensíveis (como coordenadas GPS).

## Google Search Console e indexação

Para acompanhar a indexação do site no Google:

1. Acesse [Google Search Console](https://search.google.com/search-console) e adicione a propriedade `https://sylvio-silva-bjj.vercel.app/`.
2. Conclua a verificação de propriedade (via registro DNS caso utilize domínio próprio, ou via meta tag de verificação em `metadata.verification.google` no arquivo [`app/layout.tsx`](app/layout.tsx)).
3. No menu **Sitemaps**, envie o endereço `https://sylvio-silva-bjj.vercel.app/sitemap.xml`.
4. Utilize a ferramenta **Inspeção de URL** na página inicial para solicitar indexação após novos deploys.
