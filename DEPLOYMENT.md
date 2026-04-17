# Kingsford Consulting Group — Deployment Guide

This site is a fully self-contained, platform-agnostic single-page web application. The production build emits **one file**: `dist/index.html` (with all CSS, JS, and SVG inlined). There are **no third-party build-platform badges, telemetry, or runtime dependencies** — only Google Fonts (loaded from the public Google CDN).

## Build

```bash
npm install
npm run build
```

The resulting `dist/` folder contains:

| File             | Purpose                                                 |
| ---------------- | ------------------------------------------------------- |
| `index.html`     | The entire site — HTML + CSS + JS + SVG, fully inlined. |
| `robots.txt`     | Search-engine crawl directive.                          |
| `sitemap.xml`    | XML sitemap pointing to all major sections.             |
| `_redirects`     | Netlify / Cloudflare Pages SPA fallback.                |
| `.htaccess`      | Apache / cPanel / Hostinger SPA fallback + gzip + cache. |

## Hosting Options

The output works on **any** static host. Pick whichever matches your stack:

### 1. Netlify / Cloudflare Pages / Vercel
Drag the `dist/` folder into the dashboard, or connect this repo and set:
- **Build command:** `npm run build`
- **Publish directory:** `dist`

The included `_redirects` file handles SPA routing automatically.

### 2. AWS S3 + CloudFront
```bash
aws s3 sync dist/ s3://your-bucket-name/ --delete
aws cloudfront create-invalidation --distribution-id XXXXXXX --paths "/*"
```
Configure the bucket for static website hosting with `index.html` as both the index and error document.

### 3. Hostinger / cPanel / shared hosting
Upload the contents of `dist/` (not the `dist/` folder itself) to your `public_html/` directory via FTP / File Manager. The included `.htaccess` enables gzip, long-cache headers, security headers, and SPA fallback automatically.

### 4. Nginx (VPS / dedicated server)
```nginx
server {
  listen 443 ssl http2;
  server_name www.kingsfordcg.com kingsfordcg.com;

  root /var/www/kingsfordcg/dist;
  index index.html;

  # Long-cache the hashed bundle
  location ~* \.(js|css|svg|woff2)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }

  # SPA fallback
  location / {
    try_files $uri $uri/ /index.html;
  }

  # Gzip
  gzip on;
  gzip_types text/css application/javascript image/svg+xml;
}
```

### 5. GitHub Pages
```bash
npm run build
# push dist/ to the gh-pages branch (or use the actions/deploy-pages workflow)
```

## Domain & DNS

Point `www.kingsfordcg.com` (and the apex `kingsfordcg.com`) to your host:

| Record | Type   | Value                                |
| ------ | ------ | ------------------------------------ |
| @      | A      | (your host's IP)                     |
| www    | CNAME  | (your host's domain, e.g. netlify.app) |

Enable HTTPS via your host's free Let's Encrypt integration.

## Verification Checklist

After deployment, verify:
- [ ] Site loads at https://www.kingsfordcg.com/
- [ ] All anchor navigation (`#about`, `#suite`, etc.) works
- [ ] "Book Diagnostic" form opens the user's mail client targeting `info@kingsfordcg.com`
- [ ] LinkedIn and X icons open the correct profiles in new tabs
- [ ] Mobile responsive layout renders on iOS & Android
- [ ] Lighthouse score ≥ 90 on Performance / SEO / Best Practices

## Notes

- **No build-platform branding** of any kind is embedded in the source or output.
- The site is fully **GDPR / DPDP-friendly** — no analytics, cookies, or third-party trackers are loaded by default. If you later add Google Analytics, place the snippet in `index.html`.
- All form submissions are routed via `mailto:` to `info@kingsfordcg.com` — no backend server is required to receive enquiries.
