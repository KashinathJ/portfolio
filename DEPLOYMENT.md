# Deploy Portfolio to Cloudflare Pages, Netlify, or Vercel

This project is a Vite + React SPA. Below are commands to run locally and to deploy to each platform.

---

## Prerequisites

- **Node.js** 18+ (recommend 20 LTS)
- **Git** (repo pushed to GitHub/GitLab/Bitbucket for connected deploys)
- **npm** (comes with Node)

---

## Local: Run the project

```bash
# Install dependencies (first time only)
cd portfolio
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production (output in dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## 1. Vercel

### Option A: Deploy with Vercel CLI

```bash
# Install Vercel CLI globally (one time)
npm install -g vercel

# From project root (portfolio/)
cd portfolio
npm run build
vercel

# Follow prompts: link to existing project or create new, confirm settings.
# Production deploy:
vercel --prod
```

### Option B: Deploy via GitHub (no CLI)

1. Push your code to GitHub.
2. Go to [vercel.com](https://vercel.com) → Sign in → **Add New Project**.
3. Import your repo; Vercel detects Vite.
4. **Build Command:** `npm run build`  
   **Output Directory:** `dist`  
   **Install Command:** `npm install`
5. Click **Deploy**. Future pushes to main branch auto-deploy.

### Vercel – one-off from terminal (no Git)

```bash
cd portfolio
npm run build
npx vercel --yes
npx vercel --prod
```

---

## 2. Netlify

### Option A: Deploy with Netlify CLI

```bash
# Install Netlify CLI globally (one time)
npm install -g netlify-cli

# From project root
cd portfolio
npm run build
netlify deploy

# When prompted: "Publish directory" → dist
# Production deploy:
netlify deploy --prod
```

### Option B: Deploy via GitHub (no CLI)

1. Push your code to GitHub.
2. Go to [netlify.com](https://netlify.com) → Sign in → **Add new site** → **Import an existing project**.
3. Connect your repo. Netlify reads `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy**. Auto-deploys on push.

### Netlify – one-off from terminal (no Git)

```bash
cd portfolio
npm run build
npx netlify-cli deploy --dir=dist --prod
```

---

## 3. Cloudflare Pages

### Option A: Deploy with Wrangler CLI

```bash
# Install Wrangler globally (one time)
npm install -g wrangler

# From project root
cd portfolio
npm run build
wrangler pages deploy dist --project-name=portfolio

# First time: you'll be asked to log in and create the "portfolio" project.
```

### Option B: Deploy via GitHub (no CLI)

1. Push your code to GitHub.
2. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repo. Configure build:
   - **Framework preset:** None (or Vite if listed)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** leave blank (or `portfolio` if repo is monorepo and app is in `portfolio/`)
4. Click **Save and Deploy**. Auto-deploys on push.

### Cloudflare – one-off from terminal (no Git)

```bash
cd portfolio
npm run build
npx wrangler pages deploy dist --project-name=portfolio
```

---

## Summary of commands (copy-paste)

| Action | Command |
|--------|--------|
| Install deps | `npm install` |
| Dev server | `npm run dev` |
| Production build | `npm run build` |
| Preview build | `npm run preview` |
| **Vercel** (CLI) | `npx vercel` then `npx vercel --prod` |
| **Netlify** (CLI) | `npm run build` then `netlify deploy --dir=dist --prod` |
| **Cloudflare** (CLI) | `npm run build` then `npx wrangler pages deploy dist --project-name=portfolio` |

---

## SPA routing

All three setups send every path to `index.html` so client-side routing (e.g. `#skills`, `#projects`) works. No extra config needed for your current hash or in-app nav.

If you later use non-hash routes (e.g. `/projects`), the `rewrites` / `redirects` in `vercel.json` and `netlify.toml` (and Cloudflare’s default for Pages) already handle that.

---

## Custom domain (all platforms)

- **Vercel:** Project → Settings → Domains → Add.
- **Netlify:** Site → Domain management → Add custom domain.
- **Cloudflare Pages:** Project → Custom domains → Set up.

Point your domain’s DNS to the host each platform shows (A/CNAME or nameservers).
