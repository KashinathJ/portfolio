# Deploy to Netlify and get your live URL

Follow these steps **in order**. Netlify will give you a **live URL** (e.g. `https://your-site-name.netlify.app`) after deploy.

---

## Step 1: Install dependencies and build

Open a terminal in the **portfolio** folder and run:

```bash
cd C:\Users\Kashinath\Desktop\Kashinath\portfolio
npm install
npm run build
```

You should see `dist` folder created. This is what Netlify will publish.

---

## Step 2: Install Netlify CLI and log in

```bash
npm install -g netlify-cli
netlify login
```

A browser window will open. Sign in (or create a free Netlify account), then return to the terminal.

---

## Step 3: Deploy and get your URL

**First time (create site):**

```bash
netlify deploy --prod --dir=dist
```

When asked:
- **Create & configure a new site?** → Yes  
- **Team** → Choose your team (usually your account)  
- **Site name** → Type a name (e.g. `kashinath-portfolio`). This becomes part of your URL.

**Your live URL will look like:**
`https://kashinath-portfolio.netlify.app`  
(or whatever name you chose). Netlify prints it at the end of the command.

**Next times (same site):**

```bash
npm run deploy:netlify
```

Or:

```bash
npm run build
netlify deploy --prod --dir=dist
```

---

## One-line deploy (after first-time setup)

From the **portfolio** folder:

```bash
npm run deploy:netlify
```

This builds and deploys. The URL is the same every time (your site’s Netlify URL).

---

## Change your site URL / custom domain

- **Netlify dashboard:** [app.netlify.com](https://app.netlify.com) → your site → **Domain management**.
- You can change the auto-generated name or add a **custom domain** (e.g. `portfolio.yourname.com`).

Your live URL is **dynamic** in the sense that Netlify hosts it and you can update the site by running `netlify deploy --prod --dir=dist` again anytime.
