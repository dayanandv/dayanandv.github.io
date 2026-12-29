# Academic Faculty Website — Dr. Dayanand V. (Dayanand Vinod)

A fast, zero-build static academic faculty website built with semantic HTML5, modern CSS, and vanilla JavaScript. All asset paths are relative (`./`), so it deploys cleanly to both user (`https://<username>.github.io/`) and project (`https://<username>.github.io/<repo>/`) GitHub Pages URLs.

## Local Preview

Because `js/app.js` fetches `data/publications.json`, preview the site using any local static HTTP server rather than opening `index.html` over `file://`:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Project Structure

```text
.
├── index.html                  # Semantic HTML5, ARIA tabs & modal, OpenGraph + JSON-LD Person schema
├── css/
│   ├── styles.css              # Minimalist Research Lab theme (light + dark mode)
│   └── print.css               # Print-friendly single-document CV stylesheet
├── js/
│   └── app.js                  # Hash-synced ARIA tabs, publication filters, BibTeX modal
├── data/
│   └── publications.json       # Structured publication & dataset entries
├── assets/                     # Drop profile.jpg and Dayanand_Vinod_CV.pdf here
├── .nojekyll                   # Disables Jekyll processing on GitHub Pages
└── .github/workflows/
    └── deploy.yml              # Automated GitHub Pages deployment workflow
```

## Updating Content & Resolving `TODO` Slots

1. **Add or update publications** (`data/publications.json`):
   - Add a new object to the `"publications"` array — no HTML or JS edits are needed.
   - Populate `"authors"`, `"volume"`, `"issue"`, `"pages"`, `"doi"`, and `"url"` once verified (when `"doi"` is filled in, a `DOI ↗` button and BibTeX `doi` field appear automatically).
   - Remove the `"_todo"` note after verifying an entry.
2. **Education dates, Current AY Courses, and Student Supervision** (`index.html`):
   - Search for `TODO:` in `index.html` to fill in graduation years, current Academic Year courses taught, and supervised students.
3. **Portrait photo & CV PDF** (`assets/` + `index.html`):
   - Place a square headshot at `assets/profile.jpg` and uncomment the `<img>` tag inside `.avatar` in `index.html`.
   - Place your CV PDF at `assets/Dayanand_Vinod_CV.pdf` and replace the disabled CV `<span>` slot in `index.html` with the commented `<a>` link.
4. **Adding future sections (Awards, Patents, Funded Projects):**
   - Empty tabs are intentionally omitted until verified entries are ready.

## Deploying to GitHub Pages

1. Push this repository to GitHub with `main` as the default branch.
2. In your repository on GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` (or manual run via **Actions → Deploy Academic Website to GitHub Pages**) publishes automatically.

### Custom Domain Setup (`CNAME`)

1. Add a file named `CNAME` in the repository root containing only your domain name (for example, `dayanandvinod.com` or `faculty.example.edu`), with no protocol (`https://`) or trailing slash.
2. Configure DNS at your registrar:
   - **Apex domain (`example.com`):** Add `A` records pointing to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
   - **Subdomain (`www.example.com` or `web.example.edu`):** Add a `CNAME` record pointing to `<username>.github.io`.
3. In **Settings → Pages → Custom domain**, enter the same domain and enable **Enforce HTTPS** once DNS verification completes.
4. Update the OpenGraph `og:url` meta tag in `index.html` with your live domain.

## Keeping `amrita.edu/faculty/v-dayanand/` in Sync

To keep your personal GitHub Pages site aligned with the official institutional profile at [amrita.edu/faculty/v-dayanand/](https://www.amrita.edu/faculty/v-dayanand/):

- **Quarterly / Semester Checklist:**
  - Verify designation, department title, and contact email match `amrita.edu/faculty/v-dayanand/`.
  - Add newly published papers/datasets to `data/publications.json` and submit the same bibliographic details to the university portal update cycle.
  - Refresh the KPI snapshot (Citations, Since 2021, h-index, i10-index) and the **"As of …"** snapshot date in `index.html` (Hero KPI strip + Footer) whenever you update metrics from Google Scholar.
  - Update the **Teaching (Current AY)** and **Student Supervision** sections in `index.html` at the start of each Odd/Even semester.
  - Keep prior industry references generic unless you intentionally decide to expand them.

