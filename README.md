# Na Tra: Defy Fate — website

Website giới thiệu game, dựng bằng **Astro 7** (static, không cần server). Port từ bản thiết kế
`natra-website-design` (Claude Design, 25/11/2026) — giữ nguyên giao diện, thêm SEO và dữ liệu thật của game.

```zsh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # build vào dist/ + kiểm tra SEO/link (scripts/check-dist.mjs)
pnpm preview    # xem bản build
pnpm check      # type-check
pnpm assets     # tạo lại ảnh OG và press kit (sau khi đổi art / logo)
```

## Trước khi launch — điền các chỗ `[...]`

`pnpm build` in ra danh sách mọi chỗ `[PLACEHOLDER]` còn sót, theo từng trang.

| Ở đâu | Điền gì |
|---|---|
| `SITE_URL` (biến môi trường khi build) | domain thật, hiện là `https://nezhadefyfate.com`. Canonical, sitemap, OG đều dựa vào nó |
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
pnpm i18n      # build + liệt kê chuỗi: thêm key mới (giá trị "") vào mọi src/i18n/<lang>.json, bỏ key không còn dùng
```

rồi dịch các giá trị còn trống. `pnpm build` báo số chuỗi chưa dịch của từng ngôn ngữ; chuỗi chưa dịch hiện bằng tiếng Anh.

## Nội dung

- **Tin tức:** mỗi bài là một file `src/content/news/<slug>.md` (frontmatter xem `src/content.config.ts`).
  `draft: true` chỉ hiện ở `pnpm dev`. Cách viết và hẹn ngày: xem mục "Bài tin tức" bên dưới.
- **Chương & trùm:** `src/data/chapters.json`, lấy từ `ChapterCatalog.cs` + `strings.txt` của repo game (tiếng Anh + Việt).
- **Asset:** `public/assets/` (từ bản thiết kế), `assets-src/` (ảnh gốc cho press kit), `public/press-kit/` và `public/og/` do `pnpm assets` tạo.

## Bài tin tức: viết, dịch, hẹn ngày

**Hẹn ngày:** đặt `date` ở tương lai là bài tự lên từ 00:00 UTC ngày đó (07:00 giờ Việt Nam). Trước ngày đó bài không có trong
bản build (URL trả 404), và link từ bài khác trỏ tới nó hiện thành chữ thường, tới ngày thì tự thành link.
Web được build lại mỗi ngày bằng hai đường: Vercel Schedule (`vercel.json` + `api/publish.js`, 00:05 UTC, biến `DEPLOY_HOOK_URL`)
và GitHub Actions (`.github/workflows/daily-publish.yml`, chạy mỗi giờ, secret `VERCEL_DEPLOY_HOOK`, chỉ build khi bài tới hạn chưa lên).

**Thêm bài mới:**

1. Viết `src/content/news/<slug>.md` bằng tiếng Anh, ảnh bìa để ở `public/assets/img/blog/`, `ogImage: /og/news-<slug>.jpg`.
2. `pnpm assets news` tạo ảnh chia sẻ còn thiếu.
3. `pnpm i18n` thêm chuỗi mới, rồi dịch các giá trị `""` trong 5 file `src/i18n/<lang>.json`.
   Sửa một câu tiếng Anh là đổi key: phải dịch lại câu đó.
4. Kiểm tra: `NEWS_ALL=1 pnpm build` (gồm cả bài chưa tới ngày) và `NEWS_NOW=2027-03-01 pnpm build` (web đúng như ngày đó).

**SEO của bài:** mô tả khoảng 120–160 ký tự; `<title>` nên tối đa 65 ký tự (chữ Trung, Hàn tính là 2), `pnpm build` cảnh báo khi dài hơn.
Trang tiếng Anh tự đổi đuôi `— Nezha: Defy Fate` thành `— Nezha`, hoặc bỏ đuôi, khi tiêu đề quá dài; ở bản dịch thì tự rút gọn trong file `<lang>.json`.

**Nội dung phải khớp game:** đối chiếu code và `strings.txt` của repo game trước khi viết. Hỗn Thiên Lăng chỉ **trói** địch, không kéo địch lại
(chữ trong game hiện còn ghi là kéo); nó chỉ kéo được khối đá, từ Chương 11.

**Lịch hiện có:** 135 bài, bài cuối ngày 06/10/2027. Từ 01/03 đến 30/06/2027 mỗi tuần 3 bài (thứ 2, 4, 6),
sau đó chỉ còn bài Trung thu (13/09) và sinh nhật Na Tra (06/10).

## Cấu trúc

```
src/config.ts              thông tin chung, store, mạng xã hội, ngôn ngữ, trailer
src/layouts/Base.astro     <head> + header + footer
src/components/            SEO, Header, Footer, Faq, NewsCard, CategoryTag, SocialInline
src/lib/                   schema.ts (JSON-LD), news.ts, trailer.ts
src/pages/                 các trang; CSS riêng của trang nằm cuối file (<style is:global>)
integrations/              sitemap-noindex
api/publish.js             hàm Vercel Schedule gọi build lại mỗi ngày
scripts/                   check-dist.mjs (audit sau build), build-assets.mjs (OG + press kit), i18n-extract.mjs
```

## Deploy

Static: Cloudflare Pages / Netlify / Vercel / GitHub Pages. Build command `pnpm build`, output `dist`,
đặt biến `SITE_URL`. Sau khi lên domain: khai báo sitemap trong Google Search Console và Bing Webmaster Tools.
