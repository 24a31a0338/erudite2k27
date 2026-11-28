# ERUDITE 2K27 — Pragati Engineering College (Mechanical Engineering)

Official event showcase and registration portal for **ERUDITE 2K27** at **Pragati Engineering College**, featuring the **Department of Mechanical Engineering** with a dark futuristic metallic 3D backdrop built with React, Vite, and Three.js.

> **Important Note on Placeholders & Domain**
> - Temporary placeholder posters are currently included in `public/images/`. Replace them with the official JPG/PNG posters before publishing.
> - The Google Form registration URL, contact details, and social media links are currently set to clearly marked placeholder values in `src/config/eventConfig.js`.
> - **No custom domain is currently confirmed or registered.** The desired repository name `erudite2k27` produces a GitHub Pages project URL (`https://YOUR-USERNAME.github.io/erudite2k27/`), **not** a standalone domain like `https://erudite2k27.com`. See [Connecting a Custom Domain Later](#8-how-to-connect-a-custom-domain-later) if you purchase a domain later.

---

## Project Structure

```text
erudite2k27/
├── .github/workflows/deploy.yml            # Automatic GitHub Pages deployment workflow
├── public/
│   ├── favicon.svg                         # Browser tab icon
│   └── images/
│       ├── college-event-poster.jpg        # Replace with college-level poster
│       └── mechanical-department-poster.jpg# Replace with Mechanical dept poster
├── src/
│   ├── components/
│   │   ├── Footer.jsx                      # Compact contact & Back-to-Top footer
│   │   ├── HeaderNav.jsx                   # Top navigation bar
│   │   ├── MechanicalScene3D.jsx           # Three.js procedural 3D gears + fallback
│   │   └── PosterFrame.jsx                 # Metallic frame preserving aspect ratio
│   ├── config/
│   │   └── eventConfig.js                  # Central file for all organizer edits
│   ├── sections/
│   │   ├── CollegePosterSection.jsx        # Section A: Hero college poster
│   │   └── MechanicalPosterSection.jsx     # Section B: Mechanical poster + Register
│   ├── styles/
│   │   └── index.css                       # Dark metallic styling & responsiveness
│   ├── utils/
│   │   └── assetPath.js                    # Base-path resolver & URL validator
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js                          # Configured with base: '/erudite2k27/'
```

---

## 1. Required Software & Installing Dependencies

You need:
- **Node.js** (version 18 LTS or 20 LTS or newer) — includes `npm`. Download from https://nodejs.org/
- **Git** — for pushing code to GitHub. Download from https://git-scm.com/

Verify they are installed:
```bash
node -v
npm -v
git --version
```

Install project dependencies inside the project folder:
```bash
npm install
```

---

## 2. Running the Website Locally

Start the local development server:
```bash
npm run dev
```

Because `vite.config.js` sets `base: '/erudite2k27/'` for GitHub Pages compatibility, Vite will print a URL such as:
```text
http://localhost:5173/erudite2k27/
```
Open that exact URL in your browser.

To test the **production build** locally (recommended before pushing):
```bash
npm run build
npm run preview
```
Then open the printed preview URL (for example `http://localhost:4173/erudite2k27/`).

---

## 3. Where to Replace the College Poster

1. Prepare your official college-level poster as a `.jpg` (or `.png`) image.
2. Save it as:
   ```text
   public/images/college-event-poster.jpg
   ```
   (overwriting the temporary placeholder file).
3. **Important path rule in `src/config/eventConfig.js`:**
   Files inside `public/` are served from the site root in Vite, **not** under `/public/`. Therefore `src/config/eventConfig.js` references the poster as:
   ```js
   imagePath: '/images/college-event-poster.jpg',
   ```
   The helper `resolvePublicAssetPath()` in `src/utils/assetPath.js` automatically turns `/images/...` into `/erudite2k27/images/...` when deployed on GitHub Pages (or `/images/...` if using a custom root domain).
4. If you use a `.png` filename instead of `.jpg`, update `collegePoster.imagePath` in `src/config/eventConfig.js` to match (for example `'/images/college-event-poster.png'`).
5. The frame preserves your poster's natural aspect ratio (`object-fit: contain`) so no logos or text are cropped.

---

## 4. Where to Replace the Mechanical Engineering Poster

1. Prepare the Mechanical Engineering department poster image.
2. Save it as:
   ```text
   public/images/mechanical-department-poster.jpg
   ```
   (overwriting the temporary placeholder file).
3. If you change the file extension or filename, update `mechanicalSection.imagePath` in `src/config/eventConfig.js`.

---

## 5. How to Update the Google Form URL

1. Open `src/config/eventConfig.js`.
2. Find the `registration` block:
   ```js
   registration: {
     buttonLabel: 'REGISTER NOW',
     pendingLabel: 'Registration Link Setup Pending',
     pendingNotice: '...',
     googleFormUrl: 'PENDING_GOOGLE_FORM_URL',
   },
   ```
3. Replace `'PENDING_GOOGLE_FORM_URL'` with your real Google Form link, for example:
   ```js
   googleFormUrl: 'https://forms.gle/yourRealFormCode',
   ```
   (or the full `https://docs.google.com/forms/d/e/.../viewform` URL).
4. Save the file and rebuild/push. Once a valid `https://` URL is entered, the **REGISTER NOW** button automatically switches from the pending state to an active high-contrast button that opens the form in a new tab (`target="_blank" rel="noopener noreferrer"`).

---

## 6. How to Edit Event Name, Department Text & Contact Details

All organizer-editable text lives in **`src/config/eventConfig.js`**:
- `eventTitle` — Event name (`'ERUDITE 2K27'`)
- `collegeName` — Institution (`'Pragati Engineering College'`)
- `departmentName` — Department (`'Mechanical Engineering'`)
- `mechanicalSection.introduction` — Intro sentence above the department poster
- `contact.coordinatorName`, `contact.phone`, `contact.email` — Footer contact details
- `socialLinks` — Instagram and other official social links (`url` and `handle`)

---

## 7. Publishing & Updating on GitHub Pages

### GitHub Pages Project URL vs. Custom Domain
- When you publish a repository named **`erudite2k27`** on GitHub Pages without a custom domain, your live URL will be a **GitHub Pages project site**:
  ```text
  https://<YOUR-GITHUB-USERNAME>.github.io/erudite2k27/
  ```
- The word `erudite2k27` by itself is **not** a public website URL. If you want a standalone domain such as `https://erudite2k27.com` or `https://erudite2k27.in`, you must purchase and register that domain separately from a domain registrar.

### Step-by-Step Deployment Instructions

1. **Create the GitHub repository:**
   - Go to https://github.com/new
   - Repository name: **`erudite2k27`** (if you pick a different name, update `REPO_BASE_PATH` in `vite.config.js` to `'/<your-repo-name>/'`).
   - Visibility: **Public** (required for free GitHub Pages on standard personal accounts).
   - Do **not** initialize with a README (you already have one locally).

2. **Initialize Git and push the project from your project folder:**
   ```bash
   git init
   git add .
   git commit -m "Initial build of ERUDITE 2K27 website"
   git branch -M main
   git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/erudite2k27.git
   git push -u origin main
   ```

3. **Enable GitHub Pages with GitHub Actions:**
   - Open your repository on GitHub.
   - Go to **Settings** → **Pages** (in the left sidebar).
   - Under **Build and deployment → Source**, choose **GitHub Actions**.
   - Go to the **Actions** tab to watch the **"Deploy ERUDITE 2K27 to GitHub Pages"** workflow finish (`.github/workflows/deploy.yml`).

4. **Check the published site:**
   - Once the workflow shows a green checkmark, GitHub Pages displays your live URL (typically `https://<YOUR-GITHUB-USERNAME>.github.io/erudite2k27/`).
   - Open it and verify both posters, the `Explore Mechanical Department` button, and the 3D gears load with zero console errors.

5. **Updating the website later:**
   - Replace posters or edit `src/config/eventConfig.js`.
   - Commit and push:
     ```bash
     git add .
     git commit -m "Update posters and registration form URL"
     git push
     ```
   - GitHub Actions automatically rebuilds and redeploys within ~1 minute.

---

## 8. How to Connect a Custom Domain Later

If Pragati Engineering College or the organizing team purchases a custom domain later:

1. **Configure the domain in GitHub:**
   - Go to repository **Settings** → **Pages** → **Custom domain**.
   - Enter your purchased domain (e.g. `erudite2k27.com` or `www.erudite2k27.com`) and click **Save**.
2. **Configure DNS at your domain registrar:**
   - Follow GitHub's official documentation and enter the **exact DNS records (`A` / `AAAA` / `CNAME`) shown in your GitHub Pages settings or official GitHub docs** for your account/repository. Do not use guessed IP addresses.
3. **Update the Vite base path for a root custom domain:**
   - When serving from a custom root domain (`https://yourdomain.com/`), assets are served from `/` instead of `/erudite2k27/`.
   - Either update `REPO_BASE_PATH` in `vite.config.js` to `'/'`, **or** uncomment `VITE_BASE_PATH: '/'` in `.github/workflows/deploy.yml`.
4. **Enable HTTPS:**
   - Once DNS propagation finishes, return to **Settings** → **Pages** and check **Enforce HTTPS**.

---

## 9. Testing Mobile Layout & Reduced-Motion Fallback

### Mobile Layout
- Run `npm run dev` (or `npm run preview`).
- In Chrome or Edge DevTools (`F12` → **Toggle Device Toolbar** `Ctrl+Shift+M`), test phone widths such as **375px** (iPhone SE) and **390px / 412px** (Android / modern iPhone) as well as **768px** (tablet).
- Confirm:
  - Posters scale cleanly within the viewport with no horizontal scrollbar.
  - Buttons are easy to tap (`>= 48px` height).
  - The 3D scene automatically reduces gear count on viewports `< 768px`.

### Reduced-Motion Fallback
- In Chrome/Edge DevTools: press `Ctrl+Shift+P`, type **`Show Rendering`**, and set **Emulate CSS media feature `prefers-reduced-motion`** to **`reduce`**.
- Confirm that gear rotation and pointer parallax pause immediately, section reveal transitions simplify, and all posters/buttons remain fully usable.

### No-WebGL Fallback
- The app detects WebGL failure automatically and renders a lightweight static/CSS SVG mechanical backdrop so posters, navigation, and registration always remain accessible.
