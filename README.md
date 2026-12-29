# Academic Faculty Website — Dr. Dayanand V.

Built on [`sbryngelson/academic-website-template`](https://github.com/sbryngelson/academic-website-template) (Jekyll + `jekyll-scholar`, warm editorial parchment palette with `#1a7a6d` deep teal accent, dark mode, and `Cmd+K` search) and deployed to [https://dayanandv.github.io/](https://dayanandv.github.io/).

## Active Pages
- **Home** (`/`) — Research overview, topic chips, selected publications, and updates sidebar
- **About** (`/about/`) — Biography and Education & Background
- **Publications** (`/publications/`) — Filterable journal articles, conference proceedings, datasets, and copyable BibTeX from `assets/ref.bib`
- **Talks** (`/talks/`) — Driven by `_data/talks.yml`
- **Research** (`/research/`) — Core research themes & prospective student/collaborator guidance
- **Software** (`/software/`) — Driven by `_data/software.yml`
- **Team** (`/team/`) — Principal investigator, advisees (`_data/team_members.yml`), and alumni (`_data/alumni.yml`)
- **Teaching** (`/teaching/`) — Driven by `_data/teaching.yml`

*(Blog posts and RSS feed are intentionally omitted.)*

## How to Update Content
- **Add or verify publications (`assets/ref.bib`):** Add verified co-authors, volume/pages, and DOIs directly in `assets/ref.bib`. Add `selected={true}` to feature a paper on the Home page.
- **Add courses, talks, students, awards, or grants:** Uncomment and fill in entries inside `_data/teaching.yml`, `_data/talks.yml`, `_data/team_members.yml`, `_data/alumni.yml`, `_data/awards.yml`, or `_data/grants.yml`.
- **Portrait photo & CV PDF:**
  - Portrait photo is stored at `images/headshot.jpg` (`photo: headshot.jpg` in `_config.yml`).
  - Place your CV at `papers/cv.pdf` and set `cv: "papers/cv.pdf"` under `links:` in `_config.yml`.
- **Privacy note:** `email` is kept blank so no raw `mailto:` link is emitted; the human-readable masked contact string is configured via `email_masked` in `_config.yml`.

## Deployment (GitHub Actions)
This site uses `jekyll-scholar`, which requires **GitHub Actions** rather than GitHub's legacy branch builder:
1. Ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions** at `https://github.com/dayanandv/dayanandv.github.io/settings/pages`.
2. Every push to `main` automatically runs `.github/workflows/deploy.yml` to build the Jekyll site, rasterize favicons, and deploy to `https://dayanandv.github.io/`.

## Custom Domain (`CNAME`)
Add a `CNAME` file in the repo root with your domain, configure DNS (`A` records for apex or `CNAME` to `dayanandv.github.io` for subdomains), and enable **Enforce HTTPS** in **Settings → Pages**.

## Keeping `amrita.edu/faculty/v-dayanand/` in Sync
- Mirror new publications between `assets/ref.bib` and your University Profile.
- Keep designation, department title, and generic prior industry wording aligned across both pages.
