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

Ao enviar commits para a branch `main` no GitHub (`git push origin main`), a Vercel realiza o deploy automático caso a integração Git esteja ativa; alternativamente, use **Deployments > Redeploy** no painel da Vercel.

## Onde atualizar conteúdos e mídias

- **Contatos, Instagram, WhatsApp e navegação**: [`lib/config.ts`](lib/config.ts)
- **Fotografias das seções e galeria**: adicione as imagens em `public/fotos/` e atualize [`lib/fotos.ts`](lib/fotos.ts)
- **Logo oficial**: [`public/marca/logo.png`](public/marca/logo.png)
