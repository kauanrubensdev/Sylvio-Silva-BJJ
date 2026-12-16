# Projeto Social Sylvio Silva

Site institucional em página única do Projeto Social Sylvio Silva (Brazilian Jiu-Jitsu — São Benedito, Santa Luzia — MG).

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`. Para verificação de tipos e build de produção:

```bash
npm run typecheck
npm run build
npm start
```

## Publicar na Vercel

Ao enviar alterações para a branch `main` no GitHub, a Vercel realiza o deploy automaticamente (caso a integração Git esteja ativa). Também é possível acionar pelo painel da Vercel em **Deployments > Redeploy**.

## Onde editar

- **Contatos, Instagram, WhatsApp e navegação**: [`lib/config.ts`](lib/config.ts)
- **Fotografias das seções e galeria**: adicione os arquivos em `public/fotos/` e registre os imports em [`lib/fotos.ts`](lib/fotos.ts)
- **Logo oficial**: [`public/marca/logo.png`](public/marca/logo.png)
