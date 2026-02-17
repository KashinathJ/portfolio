# Push Portfolio to GitHub

Follow these steps to push your entire portfolio code to GitHub.

---

## Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com) and sign in (or create an account).
2. Click the **+** icon (top right) → **New repository**.
3. Fill in:
   - **Repository name:** `portfolio` (or `kashinath-portfolio`, `ai-engineer-portfolio`, etc.)
   - **Description:** "Premium AI Engineer Portfolio - React, Tailwind CSS, Framer Motion"
   - **Visibility:** Public (or Private if you prefer)
   - **DO NOT** check "Initialize with README" (we already have one)
4. Click **Create repository**.

You'll see a page with setup instructions. **Don't follow those yet** — use the commands below instead.

---

## Step 2: Initialize Git and Push (First Time)

Open a terminal (PowerShell or Command Prompt) in your **portfolio** folder and run:

```bash
# Navigate to project folder
cd C:\Users\Kashinath\Desktop\Kashinath\portfolio

# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Premium AI Engineer Portfolio"

# Add your GitHub repository as remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub (main branch)
git branch -M main
git push -u origin main
```

**Replace:**
- `YOUR_USERNAME` → Your GitHub username (e.g. `KashinathJ`)
- `REPO_NAME` → The repository name you created (e.g. `portfolio`)

**Example:**
```bash
git remote add origin https://github.com/KashinathJ/portfolio.git
```

---

## Step 3: Authentication

If you're asked for credentials:

- **Username:** Your GitHub username
- **Password:** Use a **Personal Access Token** (not your GitHub password)

### Create a Personal Access Token:

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token (classic)
3. Name it (e.g., "Portfolio Push")
4. Select scopes: **repo** (full control)
5. Generate token → **Copy it** (you won't see it again)
6. Use this token as your password when pushing

---

## Step 4: Verify Push

After `git push`, refresh your GitHub repository page. You should see all your files there.

Your repository URL will be:
`https://github.com/YOUR_USERNAME/REPO_NAME`

---

## Step 5: Future Updates (Push Changes)

Whenever you make changes and want to push:

```bash
cd C:\Users\Kashinath\Desktop\Kashinath\portfolio
git add .
git commit -m "Update: describe your changes"
git push
```

---

## Quick Reference Commands

| Action | Command |
|--------|---------|
| Check status | `git status` |
| Add all files | `git add .` |
| Commit | `git commit -m "Your message"` |
| Push | `git push` |
| Pull latest | `git pull` |
| View remotes | `git remote -v` |

---

## Troubleshooting

### "Remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

### "Failed to push"
- Make sure you're authenticated (use Personal Access Token)
- Check that the repository exists on GitHub
- Verify the remote URL: `git remote -v`

### "Nothing to commit"
- Make sure you've saved your files
- Check `git status` to see what's changed

---

## Connect Netlify/Vercel to GitHub (Optional)

After pushing to GitHub, you can connect your deployment platforms:

- **Netlify:** Import from Git → Select your repo → Auto-detects settings
- **Vercel:** Import Project → Select your repo → Auto-detects Vite
- **Cloudflare Pages:** Connect to Git → Select your repo → Configure build

This enables **automatic deployments** on every push!
