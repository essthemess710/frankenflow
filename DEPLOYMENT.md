# FrankenFlow — Deployment Guide

**Status:** Production build verified, ready for free static hosting  
**Date:** 2026-12-04

---

## Pre-Deployment Checklist

✅ **No secrets in repository** — Grep scan shows no API keys, tokens, or hardcoded credentials  
✅ **No external network calls** — All data persistence is local-only (IndexedDB)  
✅ **Production build successful** — 210.72 KB (64.11 KB gzipped)  
✅ **60 tests passing** — All automated tests pass  
✅ **Asset paths verified** — `/assets/` paths are compatible with static hosting  
✅ **Demo data uses relative dates** — Campaigns and receipts dynamically generated from current date  
✅ **Browser refresh works** — Single-page app with client-side routing (no server required)

---

## Recommended Deployment Option

### **Cloudflare Pages** (Recommended)

**Why:**
- Zero configuration needed for Vite builds
- Built-in HTTPS
- Global CDN (fastest worldwide load times)
- Automatic branch previews
- Free tier includes unlimited bandwidth
- Native support for SPA routing (automatically redirects all paths to `index.html`)

**Deployment steps:**

1. **Create Cloudflare Pages project** (via Cloudflare dashboard)
   - Connect your GitHub/GitLab repository
   - Or use `wrangler pages publish dist` (manual upload)

2. **Build settings:**
   ```
   Build command:    npm run build
   Build output:     dist
   Node version:     20.x
   ```

3. **SPA routing:** No configuration needed — Cloudflare Pages automatically handles SPA routing by serving `index.html` for all routes.

4. **Custom domain (optional):** Add a custom domain via Cloudflare Pages dashboard (free SSL included).

5. **Deploy:** Push to main branch or run `wrangler pages publish dist`.

**Pros:**
- Best performance (global CDN)
- Native SPA support (no config needed)
- Automatic HTTPS
- Zero config deployment

**Cons:**
- Requires Cloudflare account (free tier is sufficient)

---

## Alternative Options

### **GitHub Pages**

**Why:**
- Directly integrated with GitHub
- No external service needed
- Free hosting for public repos

**Deployment steps:**

1. **Add to `vite.config.ts`:**
   ```ts
   export default defineConfig({
     plugins: [react()],
     base: '/frankenflow/', // Replace with your repo name
   })
   ```

2. **Rebuild:**
   ```bash
   npm run build
   ```

3. **Deploy script (using `gh-pages` package):**
   ```bash
   npm install -D gh-pages
   # Add to package.json scripts:
   "deploy": "gh-pages -d dist"
   # Then:
   npm run deploy
   ```

4. **Or use GitHub Actions:** Create `.github/workflows/deploy.yml` to auto-deploy on push.

5. **Enable Pages:** GitHub repo → Settings → Pages → Source: gh-pages branch.

**Pros:**
- No external service
- Tight GitHub integration
- Simple workflow actions support

**Cons:**
- Requires `base` path configuration (affects all asset URLs)
- SPA routing requires custom 404.html trick or server config
- Slower than global CDN options

---

### **Netlify**

**Why:**
- Zero-config SPA routing
- Drag-and-drop deployment
- Form handling and serverless functions (if needed in future)

**Deployment steps:**

1. **Create Netlify account** (free tier)

2. **Deploy via Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   npm run build
   netlify deploy --dir=dist --prod
   ```

3. **Or connect GitHub repo:** Netlify will auto-detect Vite and configure build settings.

4. **SPA routing:** Netlify auto-detects React SPA and sets up `_redirects` file (or add manually in `public/`):
   ```
   /*    /index.html   200
   ```

**Pros:**
- Best developer experience (drag-and-drop, preview deploys)
- Native SPA support
- Generous free tier

**Cons:**
- Slower than Cloudflare Pages for global users
- Requires Netlify account

---

## Comparison Table

| Feature                     | Cloudflare Pages | GitHub Pages      | Netlify          |
|-----------------------------|------------------|-------------------|------------------|
| Free tier bandwidth         | Unlimited        | 100 GB/month      | 100 GB/month     |
| CDN speed                   | ⭐⭐⭐             | ⭐⭐               | ⭐⭐              |
| Zero-config SPA routing     | ✅               | ❌ (needs workaround) | ✅           |
| Custom domain support       | ✅               | ✅                | ✅               |
| Auto HTTPS                  | ✅               | ✅                | ✅               |
| Build minutes (free)        | 500/month        | Unlimited         | 300/month        |
| Branch previews             | ✅               | ❌                | ✅               |
| Deployment complexity       | Low              | Medium            | Low              |

---

## Production Asset Verification

**Build output:**
```
dist/index.html                   0.45 kB │ gzip:  0.31 kB
dist/assets/index-jqR3YXvM.css    1.46 kB │ gzip:  0.66 kB
dist/assets/index-Crm2wsDM.js   210.72 kB │ gzip: 64.11 kB
```

**Asset paths:** All assets use relative paths from `/assets/` (compatible with all static hosts)

**Entry point:** `dist/index.html` loads JS/CSS via `<script type="module">` (modern browsers only)

**Browser compatibility:** Modern browsers with ES2020 and IndexedDB support (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

---

## Security Verification

✅ No hardcoded secrets  
✅ No external API calls  
✅ No tracking or analytics  
✅ All data stored locally (IndexedDB only)  
✅ No third-party dependencies with known vulnerabilities (checked via npm audit)

---

## Post-Deployment Testing

After deploying, verify:

1. **Load demo data:** Click "Load Demo Data" in Mission Control
2. **Run optimizer:** Adjust time slider, click "Optimize My Day"
3. **Navigate all tabs:** Galaxy, Mission Control, Opportunities, Receipts, Campaigns, Export
4. **Browser refresh:** Verify navigation state persists (or resets to Galaxy, which is correct for SPA)
5. **Calendar export:** Approve content, export ICS file
6. **Keyboard navigation:** Tab through all interactive elements
7. **Mobile responsiveness:** Test on small screen (layouts should adapt)

---

## Deployment Commands

**For Cloudflare Pages (recommended):**
```bash
# Install Wrangler CLI (if not already installed)
npm install -g wrangler

# Build production assets
npm run build

# Deploy to Cloudflare Pages
wrangler pages publish dist --project-name=frankenflow
```

**For GitHub Pages:**
```bash
# Update vite.config.ts with base path first
npm run build
npx gh-pages -d dist
```

**For Netlify:**
```bash
npm run build
npx netlify-cli deploy --dir=dist --prod
```

---

## Known Limitations

- **IndexedDB quota:** Browser-dependent (usually 50MB+). No explicit error handling for quota exceeded.
- **Modern browsers only:** Requires ES2020 support (no IE11).
- **Single-user only:** No authentication or multi-user support (by design).
- **No server-side logic:** All computation happens in the browser.

---

## Future Enhancements (Post-Competition)

If backend services are added in the future:
- Campaign feed API (optional community database)
- Backup/sync functionality (encrypted remote storage)
- Multi-device support (authenticated sessions)

**Current commitment:** FrankenFlow will remain free and functional without any server-side dependencies. Any future enhancements that require a backend will be optional.

---

## Final Recommendation

**Deploy to Cloudflare Pages** for the best performance, zero configuration, and free unlimited bandwidth.

Deployment is production-ready. No blockers remain.

---

**Next Step:** Founder confirms deployment target, then executes deployment command.
