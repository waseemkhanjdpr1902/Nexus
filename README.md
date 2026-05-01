# NEXUS — Dark Futuristic SaaS Landing Page

A fully responsive, production-ready SaaS landing page with dark futuristic aesthetic. Zero dependencies, pure HTML/CSS/JS.

## 📁 File Structure

```
/
├── index.html      ← Main page (all sections)
├── style.css       ← Full stylesheet with animations
├── script.js       ← Interactions, typewriter, counters
└── README.md       ← This file
```

## 🚀 Deploy to GitHub Pages (Free Hosting)

### Step 1 — Create a GitHub Repository
1. Go to [github.com](https://github.com) and sign in
2. Click **New repository** (top right `+` button)
3. Name it: `nexus-landing` (or anything you like)
4. Set to **Public**
5. Click **Create repository**

### Step 2 — Upload Your Files
**Option A — Drag & Drop (Easiest)**
1. On your repo page, click **uploading an existing file**
2. Drag all 4 files (`index.html`, `style.css`, `script.js`, `README.md`) into the upload area
3. Click **Commit changes**

**Option B — Git CLI**
```bash
git init
git add .
git commit -m "Initial commit — NEXUS landing page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nexus-landing.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. In your repo, go to **Settings** → **Pages** (left sidebar)
2. Under **Source**, select **Deploy from a branch**
3. Branch: `main` / Folder: `/ (root)` → Click **Save**
4. Wait ~60 seconds, then visit:

```
https://YOUR_USERNAME.github.io/nexus-landing/
```

✅ Your site is live!

---

## ✏️ Customization Guide

### Change Brand Name
Search and replace `NEXUS` / `NXVS` in `index.html` with your product name.

### Change Colors
Edit CSS variables in `style.css` (top of file):
```css
--cyan:   #00f5c4;   /* Primary accent */
--purple: #7b61ff;   /* Secondary accent */
--red:    #ff6b6b;   /* Tertiary accent */
```

### Update Content Sections
All sections are clearly commented in `index.html`:
- `<!-- HERO -->` — Main headline + terminal
- `<!-- ABOUT -->` — Company stats + text
- `<!-- SERVICES -->` — 6 service cards
- `<!-- PORTFOLIO -->` — 4 case study cards
- `<!-- TESTIMONIALS -->` — Auto-scrolling carousel
- `<!-- CONTACT -->` — Working form (add backend or Formspree)

### Connect the Contact Form
Replace the simulated submit in `script.js` with a real service:

**Using Formspree (Free):**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form, get your endpoint (e.g. `https://formspree.io/f/xyzabc`)
3. In `index.html`, change: `<form class="contact-form" id="contactForm">`
   to: `<form class="contact-form" id="contactForm" action="https://formspree.io/f/xyzabc" method="POST">`
4. Remove the fake submit handler from `script.js`

### Update Terminal Commands
Edit the `lines` array in `script.js` to match your product's CLI or workflow.

---

## 🌐 Custom Domain (Optional)
1. In GitHub Pages settings, enter your domain under **Custom domain**
2. Add a `CNAME` file to your repo with your domain name
3. Update your DNS registrar's CNAME record to point to `YOUR_USERNAME.github.io`

---

## 📱 Browser Support
- Chrome 88+ ✅
- Firefox 85+ ✅
- Safari 14+ ✅
- Edge 88+ ✅
- Mobile (iOS/Android) ✅

## 📄 License
MIT — free to use for personal and commercial projects.
