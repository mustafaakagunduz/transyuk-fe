# TRANSYÜK Frontend

React 19 + [Vite](https://vite.dev) + [React Router](https://reactrouter.com) + Tailwind CSS 4.

## Geliştirme

```bash
cp .env.example .env.local   # değerleri düzenleyin
npm install
npm run dev                  # http://localhost:3000
```

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Vite geliştirme sunucusu |
| `npm run build` | Tip kontrolü + production build (`dist/`) |
| `npm run preview` / `npm start` | Build çıktısını yerelde sunar |
| `npm run typecheck` | Yalnızca TypeScript kontrolü |

## Yapı

- **Yönlendirme:** `src/app/**/page.tsx` dosyaları `src/router.tsx` içinde otomatik olarak route'a
  dönüşür (`[id]` → `:id`). `/dashboard` altındaki sayfalar `src/app/dashboard/layout.tsx` içinde render edilir.
- **Kimlik kontrolü:** `/dashboard` route'unun loader'ı `accessToken` cookie'si yoksa `/login`'e yönlendirir
  (eski Next.js middleware'inin karşılığı).
- **Ortam değişkenleri:** İstemciye açık değişkenler `VITE_` önekiyle tanımlanır ve `import.meta.env.VITE_*`
  ile okunur. Önek taşımayanlar bundle'a girmez.
- **API proxy:** Production'da istekler `/api/v1` üzerinden gider. Geliştirmede Vite (`vite.config.ts`,
  `API_PROXY_TARGET`), Vercel'de `vercel.json`, Docker'da `nginx.conf` bu yolu backend'e yönlendirir.
- **SEO:** Meta etiketleri ve JSON-LD `index.html` içinde; `robots.txt` ve `sitemap.xml` `public/` altında.

## Deploy

- **Vercel:** `vercel.json` hazır (SPA fallback, API rewrite, güvenlik header'ları).
- **Docker:** `docker build -t transyuk-frontend . && docker run -p 3000:3000 transyuk-frontend` (nginx).
