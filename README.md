# Baruch Comercial

Site da Baruch Comercial, revenda autorizada Autofix de adesivos, selantes e espumas por caixa, com entrega em todo o Brasil.

No ar em https://baruch-comercial.pages.dev

## Como funciona

- Site estático em HTML, CSS e JavaScript puro, sem build e sem dependências. Tudo fica em `public/`.
- O cliente monta o pedido (mínimo de 3 caixas) e envia pronto pelo WhatsApp. Não há preço no site nem servidor.
- Segurança: cabeçalhos em `public/_headers` (CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy).

## Publicação

Todo push na `main` publica no Cloudflare Pages pelo GitHub Actions (`.github/workflows/publicar.yml`) e confere o site no ar pelo conteúdo. Precisa do segredo `CLOUDFLARE_API_TOKEN` (token só com "Cloudflare Pages: Editar").

## Rodar localmente

```
python -m http.server 5530 --directory public
```

Fotos dos produtos: catálogo Autofix 2026, usadas com autorização da revenda.

Site desenvolvido por Nickolas Berg ([@dev.nickolasberg](https://www.instagram.com/dev.nickolasberg/)).
