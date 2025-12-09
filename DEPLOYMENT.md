# SV Performance - Deployment Guide

## Live URLs
- **Production**: [To be configured after deployment]
- **Vercel**: [To be assigned after first deploy]

## Vercel Project Info
- **Project ID**: [To be assigned]
- **GitHub Repo**: Bense222002/SAFitness
- **Token**: Stored in `.env` file (VERCEL_TOKEN)

---

## How to Deploy

### Option 1: Manual (Vercel Dashboard)
1. Go to https://vercel.com/benjamins-projects-d979d387
2. Click **"Add New Project"** → **"Upload"** (for first deploy)
3. Drag and drop the `sv-performance` folder
4. For subsequent deploys: Click **"Deployments"** tab → **3 dots (...)** → **"Redeploy"**

### Option 2: API Deployment
```bash
# Load token and deploy
source .env && curl -X POST "https://api.vercel.com/v13/deployments" \
  -H "Authorization: Bearer $VERCEL_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name": "sv-performance", "target": "production", "gitSource": {"type": "github", "repo": "Bense222002/SAFitness", "ref": "main"}}'
```

### Option 3: Git Push (after linking to GitHub)
```bash
git add .
git commit -m "Your commit message"
git push origin main
```

---

## Full Workflow (Making Changes)

1. **Make code changes** in `sv-performance/src/`

2. **Test locally**:
   ```bash
   cd sv-performance
   npm run dev
   ```

3. **Commit and push**:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push origin main
   ```

4. **Deploy** (use Option 1 or 2 above)

5. **Verify** at your Vercel URL

---

## Project Structure

```
sv-performance/
├── src/
│   ├── assets/          # Images (logo2.jpg, samprofile.webp)
│   ├── components/      # Header, Footer
│   ├── pages/           # Home, About, Schedule, Gallery, Register
│   ├── App.jsx          # Main app with routes
│   ├── index.css        # All styles
│   └── main.jsx         # Entry point
├── vercel.json          # Vercel config for React Router
└── package.json
```

---

## DNS Configuration (if using custom domain)

| Type | Name | Value |
|------|------|-------|
| A | @ | 76.76.21.21 |
| CNAME | www | cname.vercel-dns.com |

---

## Troubleshooting

### SSL Certificate Error
- Wait 15-30 minutes for SSL to propagate
- Check Vercel Dashboard → Domains for status

### Images Loading Slowly
- Compress images before adding (keep under 500KB)
- Use `.jpg` for photos, `.png` for logos

### Build Fails
- Check Vercel Dashboard → Deployments → View logs
- Ensure all imports are correct in components

### 404 on Page Refresh
- Make sure `vercel.json` exists with rewrites config
- This handles React Router client-side routing
