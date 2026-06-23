# DigDefLab – SOC Analyst Portfolio

A static, secure personal portfolio built for SOC Analyst job applications.

## File Structure

```
portfolio/
├── index.html        ← Main page (all sections)
├── css/
│   └── styles.css    ← All styling (dark theme, responsive)
├── js/
│   └── script.js     ← Typewriter, nav toggle, scroll animations
├── _headers          ← Cloudflare Pages security headers (CRITICAL)
├── robots.txt        ← Search engine crawl instructions
├── sitemap.xml       ← Sitemap for faster indexing
└── README.md         ← This file
```

---

## Before You Deploy – Personalise These

Open each file and replace the placeholder values:

### index.html
| Find | Replace with |
|------|-------------|
| `your-email@example.com` | Your real email address |
| `https://linkedin.com/in/your-profile` | Your LinkedIn URL |
| `https://github.com/digdeflab-bsd` | Your GitHub URL |

### robots.txt & sitemap.xml
| Find | Replace with |
|------|-------------|
| `https://your-domain-here.com` | Your Cloudflare Pages URL |

---

## Deployment: Step-by-Step (Cloudflare Pages – Free)

### Prerequisites
- A free GitHub account (github.com)
- A free Cloudflare account (cloudflare.com)

---

### Step 1: Create a GitHub Repository

1. Go to **github.com** and sign in.
2. Click the **+** button (top right) → **New repository**.
3. Name it: `soc-portfolio` (or any name you prefer).
4. Set it to **Public**.
5. Click **Create repository**.

---

### Step 2: Upload Your Files to GitHub

**Option A – GitHub web interface (no Git needed):**

1. On your new repository page, click **uploading an existing file**.
2. Drag and drop ALL the files and folders from your `portfolio/` directory.
   - Include: `index.html`, `css/`, `js/`, `_headers`, `robots.txt`, `sitemap.xml`
3. Scroll down and click **Commit changes**.

**Option B – Git command line (if you have Git installed):**

```bash
# In your portfolio folder:
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/soc-portfolio.git
git push -u origin main
```

---

### Step 3: Connect to Cloudflare Pages

1. Go to **cloudflare.com** and sign in (create a free account if needed).
2. In the left sidebar: **Workers & Pages** → **Pages**.
3. Click **Create a project** → **Connect to Git**.
4. Authorise Cloudflare to access your GitHub account.
5. Select your `soc-portfolio` repository.
6. Click **Begin setup**.

---

### Step 4: Configure the Build Settings

On the "Set up builds and deployments" screen:

| Setting | Value |
|---------|-------|
| **Project name** | `soc-portfolio` (or your preferred name) |
| **Production branch** | `main` |
| **Framework preset** | **None** (this is plain HTML/CSS/JS) |
| **Build command** | *(leave empty)* |
| **Build output directory** | *(leave empty or type `/`)* |

Click **Save and Deploy**.

---

### Step 5: Wait for Deployment

Cloudflare will show a deployment log. It takes 1–2 minutes.

When complete, you will see a URL like:
```
https://soc-portfolio.pages.dev
```

Click it — your portfolio is live.

---

### Step 6: Verify Security Headers

After deployment, test your security headers:

1. Go to: **https://securityheaders.com**
2. Enter your Cloudflare Pages URL.
3. Run the scan.
4. You should see an **A or A+** rating if `_headers` was deployed correctly.

---

### Step 7 (Optional): Add a Custom Domain

1. In Cloudflare Pages → your project → **Custom domains**.
2. Click **Set up a custom domain**.
3. Enter your domain (e.g. `digdeflab.com`).
4. Follow the DNS instructions.
5. HTTPS is automatic — Cloudflare handles the TLS certificate.

---

## Updating the Site

Whenever you make changes:
- Upload the updated file to GitHub.
- Cloudflare Pages automatically redeploys in 1–2 minutes.

---

## Security Notes

- The `_headers` file applies HTTP security headers to every page.
- The CSP (Content Security Policy) in both `_headers` AND `index.html` must match.
- No contact form is used — forms on static sites require backend processing which introduces security complexity. Use mailto links instead.
- All external links use `rel="noopener noreferrer"` to prevent tab-napping attacks.

---

## Customisation Guide

### Change the colour palette
Open `css/styles.css` and edit the `:root` block at the top.
All colours are CSS variables — change them once, they update everywhere.

### Add a new project
Copy an existing `<article class="project-card">` block in `index.html`
and update the title, tag, bullet points, and tool tags.

### Change typewriter phrases
Open `js/script.js` and edit the `phrases` array near the top.
