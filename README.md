# Srishti Sagar · Portfolio

The portfolio website of Srishti Sagar, a digital marketer and short-form content creator based in London.

It's a static website: plain HTML, CSS and JavaScript, with no build step, no framework and no server. It runs on any static host, including GitHub Pages, Vercel and Netlify.

---

## Folder structure

```
srishti-portfolio/
├── index.html            Entry point: page structure and all sections
├── css/
│   └── styles.css        All styling (colour palette, layout, animations, responsive rules)
├── js/
│   └── main.js           All interactivity and content (projects, photos, videos, credentials)
├── assets/
│   ├── images/           Photos, carousels, posters, case-study pages, certificates (WebP/JPG)
│   ├── videos/           Short-form reels (MP4, H.264, web-optimised)
│   └── icons/
│       └── favicon.svg   Browser-tab icon
├── vercel.json           Vercel settings (clean URLs, caching)
├── .nojekyll             Tells GitHub Pages to serve the files as-is
├── .gitignore
└── README.md
```

Every image and video the site uses is inside `assets/`. Nothing is loaded from Canva.

---

## Run it on your computer

**Quickest:** double-click `index.html`. It opens in your browser.

**Like a real host** (recommended before you deploy), from inside the project folder:

```bash
# macOS / Linux / Windows with Python installed
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

---

## Deploy to GitHub Pages (free)

### Option A: in the browser (no coding tools needed)

1. Sign in at <https://github.com> and click **+ → New repository**.
2. Name it **`<your-username>.github.io`** (for example `srishtisagar.github.io`). This gives you the shortest web address. Any other name also works, but the site will be at `https://<your-username>.github.io/<repo-name>/`.
3. Set it to **Public**, then click **Create repository**.
4. Click **uploading an existing file**. Open this project folder, select **everything inside it** (`index.html`, `css`, `js`, `assets`, `vercel.json`, `README.md`) and drag it onto the page.
   > Upload the *contents* of the folder, not the folder itself, so that `index.html` sits at the top level of the repository.
   > `.nojekyll` and `.gitignore` are hidden files. On a Mac, press **Cmd + Shift + .** in Finder to show them. They're optional for this site.
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, set the branch to **main** and the folder to **/ (root)**, then click **Save**.
7. After 1–2 minutes the site is live at `https://<your-username>.github.io`.

### Option B: with Git on the command line

```bash
cd srishti-portfolio
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
git push -u origin main
```

Then turn on Pages as in step 6 above.

**To update the site later:** upload or push the changed files again. GitHub Pages republishes automatically within a minute or two.

---

## Deploy to Vercel (free)

### Option A: import from GitHub (recommended)

1. Push the project to GitHub first (see above).
2. Sign in at <https://vercel.com> with your GitHub account.
3. Click **Add New… → Project** and **Import** your portfolio repository.
4. On the configuration screen:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./` (leave as is)
   - **Build Command:** leave empty
   - **Output Directory:** leave empty (or `.`)
5. Click **Deploy**. You'll get a link such as `https://srishti-portfolio.vercel.app`.

From then on, every change you push to GitHub redeploys automatically.

### Option B: Vercel CLI (no GitHub needed)

```bash
npm i -g vercel
cd srishti-portfolio
vercel          # first deploy (answer the prompts; no build command)
vercel --prod   # publish to your production URL
```

### Custom domain (optional)

- **Vercel:** Project → **Settings → Domains → Add**, then follow the DNS instructions.
- **GitHub Pages:** **Settings → Pages → Custom domain**, then add the DNS records GitHub shows you.

---

## External dependencies

The site works without these, but they're loaded from the internet:

| Dependency | Used for | If it's unavailable |
|---|---|---|
| Google Fonts: **Epilogue** and **Baskervville** | All typography | The browser uses a similar fallback font |
| Instagram `embed.js` | The live Instagram post in **Work → Videos** | A plain "View on Instagram" link shows instead |
| `mailto:srishti.sagarconnect@gmail.com` | Email and contact buttons | — |
| linkedin.com/in/srishtisagar · instagram.com | Profile links | — |

No API keys, environment variables or server code are needed.

---

## Editing content

- **Text in sections** (hero, About, Skills, Toolkit, AI workflow, Contact): edit `index.html`.
- **Projects, case studies, photos, videos, credentials and stats:** edit the `CONTENT` object in `js/main.js`.
- **Colours:** the palette is listed in the comment at the top of `css/styles.css`:
  - Floral White `#FFF9F2`
  - Pastel Pink `#FFCAD0`
  - Racing Red `#F10222`
  - Crushed Berry `#892325`
  - Rich Mahogany `#250202`

  The colours are used as hex values throughout the stylesheet, so to change one, find and replace its hex code in `css/styles.css` (and in `js/main.js` for a few accent colours).
- **Swapping an image:** replace the file in `assets/images/` with one of the same name, or add a new file and update its path in `js/main.js`. WebP or JPG at 1000–1600 px wide keeps the site fast.
- **Adding a video:** put an MP4 (H.264, under about 5 MB) in `assets/videos/` and add it to `CONTENT.videos` in `js/main.js`.

---

## Notes

- Cecii Health results are shown as percentages only, to protect the brand's data.
- `assets/images/desk-prop-*.webp` are only used by an optional "desk props" feature that is turned off in the current design. They're harmless and can be deleted along with the desk-prop code in `js/main.js`.
- The site has been tested at 360, 390, 430, 768, 820, 1024, 1280, 1440 and 1920 px wide, with no missing assets, no JavaScript errors and no broken in-page links.
