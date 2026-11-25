# Na Tra: Defy Fate — website

Website giới thiệu game, dựng bằng **Astro 7** (static, không cần server). Port từ bản thiết kế
`natra-website-design` (Claude Design, 25/11/2026) — giữ nguyên giao diện, thêm SEO và dữ liệu thật của game.

```zsh
npm install
npm run dev        # http://localhost:4321
npm run build      # build vào dist/ + kiểm tra SEO/link (scripts/check-dist.mjs)
npm run preview    # xem bản build
npm run check      # type-check
npm run assets     # tạo lại ảnh OG và press kit (sau khi đổi art / logo)
```

## Trước khi launch — điền các chỗ `[...]`

`npm run build` in ra danh sách mọi chỗ `[PLACEHOLDER]` còn sót, theo từng trang.

| Ở đâu | Điền gì |
|---|---|
| `SITE_URL` (biến môi trường khi build) | domain thật, vd `SITE_URL=https://natra.game npm run build`. Canonical, sitemap, OG đều dựa vào nó |
| `src/config.ts` → `SITE` | developer, year, email hỗ trợ / liên hệ / báo chí, response time, `newsletterAction`, `supportFormAction` |
| `src/config.ts` → `STORES` | link App Store / Google Play — nút tự đổi từ "Coming soon" sang link thật |
| `src/config.ts` → `SOCIALS` | YouTube, TikTok, Facebook (đưa luôn vào `sameAs` của schema) |
| `src/config.ts` → `TRAILER` | YouTube ID — khối trailer ở trang chủ / Media / Press tự hiện + VideoObject schema |
| `src/pages/index.astro`, `support.astro` | câu trả lời FAQ về giá (`faqs` ở đầu file) |
| `src/pages/press.astro` | ngày phát hành, giá, team |
| `src/pages/support.astro` | yêu cầu cấu hình Android / RAM |
| `src/pages/privacy.astro`, `terms.astro` | nội dung pháp lý đã duyệt, rồi đặt `FINAL = true` (đang `noindex`) |
| `src/pages/media.astro` | `SHOW_WALLPAPERS = true` khi có wallpaper |
| `src/lib/schema.ts` → `videoGame()` | thêm `offers` (giá) khi chốt |

## SEO đã có

- Mỗi trang: `<title>`, meta description, canonical, robots, Open Graph + Twitter card (ảnh 1200×630 riêng từng mục trong `public/og/`).
- JSON-LD: `Organization`, `WebSite`, `VideoGame`/`MobileApplication`, `FAQPage` (tự bỏ câu còn placeholder),
  `BreadcrumbList` mọi trang con, `ItemList` 20 chương, `ProfilePage` Na Tra, `NewsArticle`/`BlogPosting`, `VideoObject`.
- `sitemap-index.xml` (tự loại trang `noindex`), `robots.txt`, `rss.xml`, `site.webmanifest`, favicon đủ cỡ.
- URL sạch có `/` cuối, 404 riêng, CSS inline (không request chặn render), preload font + ảnh hero, ảnh dưới màn hình lazy-load,
  trailer YouTube chỉ tải khi bấm play.
- Staging: build với `NOINDEX=1` → mọi trang `noindex` và robots.txt chặn hết.
- 6 ngôn ngữ như trong game: `/` (English), `/vi/`, `/zh/`, `/ko/`, `/es/`, `/ru/` — `hreflang` đủ, sitemap có alternate từng ngôn ngữ.

## Đa ngôn ngữ

Trang chỉ viết một lần bằng tiếng Anh. `/<lang>/…` render đúng trang đó (`src/pages/[lang]/[...slug].astro`) rồi
`src/middleware.ts` thay chữ theo từ điển `src/i18n/<lang>.json` (key = câu tiếng Anh, thẻ inline thành `<0>…</0>`).
Tên chương, trùm, chiêu, nhân vật lấy theo bản dịch trong game (`src/i18n/glossary.json`, từ `strings.txt`).

Sau khi sửa chữ trên trang tiếng Anh:

```zsh
npm run i18n      # build + liệt kê chuỗi: thêm key mới (giá trị "") vào mọi src/i18n/<lang>.json, bỏ key không còn dùng
```

rồi dịch các giá trị còn trống. `npm run build` báo số chuỗi chưa dịch của từng ngôn ngữ; chuỗi chưa dịch hiện bằng tiếng Anh.

## Nội dung

- **Tin tức:** mỗi bài là một file `src/content/news/<slug>.md` (frontmatter xem `src/content.config.ts`).
  `draft: true` chỉ hiện ở `npm run dev`. Trang `/news/` để `noindex` khi chưa có bài nào.
  Bài mẫu `announcing-na-tra-defy-fate.md` đang là draft — sửa rồi bỏ draft.
- **Chương & trùm:** `src/data/chapters.json`, lấy từ `ChapterCatalog.cs` + `strings.txt` của repo game (tiếng Anh + Việt).
- **Asset:** `public/assets/` (từ bản thiết kế), `assets-src/` (ảnh gốc cho press kit), `public/press-kit/` và `public/og/` do `npm run assets` tạo.

## Cấu trúc

```
src/config.ts              thông tin chung, store, mạng xã hội, ngôn ngữ, trailer
src/layouts/Base.astro     <head> + header + footer
src/components/            SEO, Header, Footer, Faq, NewsCard, CategoryTag, SocialInline
src/lib/                   schema.ts (JSON-LD), news.ts, trailer.ts
src/pages/                 các trang; CSS riêng của trang nằm cuối file (<style is:global>)
integrations/              sitemap-noindex
scripts/                   check-dist.mjs (audit sau build), build-assets.mjs (OG + press kit)
```

## Deploy

Static: Cloudflare Pages / Netlify / Vercel / GitHub Pages. Build command `npm run build`, output `dist`,
đặt biến `SITE_URL`. Sau khi lên domain: khai báo sitemap trong Google Search Console và Bing Webmaster Tools.
