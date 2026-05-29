# Site Pedro Augusto

Landing page de alta conversão (one-page) feita em **Astro + Tailwind CSS**.
Foco em performance máxima: HTML estático, **zero JavaScript**, CSS crítico inline
e fonte auto-hospedada → nota máxima no Google PageSpeed Insights.

## Rodar localmente

```bash
npm install      # primeira vez
npm run dev      # http://localhost:4321
npm run build    # gera a pasta dist/ (pronta para publicar)
npm run preview  # pré-visualiza o build de produção
```

## Onde editar o conteúdo

| O que | Arquivo |
|---|---|
| WhatsApp, e-mail, nome | `src/config.ts` |
| Domínio (SEO) | `astro.config.mjs` → `site` |
| Hero (frase principal) | `src/components/Hero.astro` |
| Soluções (3 cards) | `src/components/Solutions.astro` |
| Velocidade + métricas | `src/components/Speed.astro` |
| Portfólio (seus cases) | `src/components/Portfolio.astro` |
| FAQ | `src/components/Faq.astro` |
| Rodapé + CTA final | `src/components/Footer.astro` |
| Cores do tema | `src/styles/global.css` |

## Publicar no GitHub Pages (automático)

O deploy é automático via GitHub Actions a cada `push` na branch `main`.

1. Suba o projeto para um repositório no GitHub.
2. No GitHub: **Settings → Pages → Build and deployment → Source = GitHub Actions**.
3. (Domínio próprio) Em **Settings → Pages → Custom domain**, confirme `pedroaugusto.com`
   e marque **Enforce HTTPS**. O arquivo `public/CNAME` já cuida disso no deploy.
4. No seu provedor de DNS, aponte o domínio para o GitHub Pages:
   - Registro **A** para `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Ou um **CNAME** de `www` para `SEU-USUARIO.github.io`

A cada novo `push` na `main`, o site é reconstruído e publicado sozinho.
