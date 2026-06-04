# SemiScope

SemiScope is a Japan-focused semiconductor strategy intelligence map built as an MBA transition project.

The goal is not to collect the most headlines. The goal is to make strategic judgment visible: value-chain control points, bottlenecks, dependencies, company positioning, and working theses that can be updated over time.

## What This Version Contains

- Japanese-first interface with English and Chinese language switching
- SVG bubble map across upstream, core chain, and downstream demand
- Hover tooltips with company role, segment, and control point
- Japan Focus section covering 10 priority companies for Japan-focused recruiting
- Bottleneck map with severity, scarcity type, exposed companies, and signals to watch
- Company strategy cards for 16 representative companies
- Thesis tracker with evidence, counter-evidence, and what would change the view
- Weekly signal table for ongoing industry tracking

## Local Preview

You can open `index.html` directly in a browser. The page includes a generated `assets/data.js` file so the first version works without a local server.

For a server-based preview, from this folder:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

The direct-open version uses `assets/data.js`; regenerate it after editing the JSON database.

## Project Structure

```text
semiscope/
  index.html
  assets/
    app.js
    data.js
    styles.css
  data/
    semiscope-v0.json
```

## Content Model

The database is intentionally structured around MBA-relevant strategy questions.

Company cards include:

- Value chain position
- Strategic control point
- Dependencies
- Pricing power
- Substitution risk
- AI exposure
- China / geopolitical exposure
- Why it matters
- My read
- Source links

Thesis cards include:

- Claim
- Why I believe this
- Evidence supporting it
- Evidence against it
- What would change my mind
- Companies affected
- Last updated

## First-Pass Roadmap

1. Expand Japan Focus from 10 companies to 20.
2. Add a deep-dive page for AI accelerator supply chain.
3. Add a deep-dive page for advanced packaging and HBM.
4. Expand company cards from 16 to 50.
5. Add source quality labels: official filing, investor day, earnings call, news, analyst report.
6. Move map node data into the structured database when the visualization model stabilizes.
7. Deploy the static site publicly.

## Suggested Deployment Path

V0 should stay simple:

- Build locally
- Push to GitHub
- Deploy static site with GitHub Pages, Firebase Hosting, or Google Cloud Run

V1 can add a cloud data layer:

- Firestore for company, thesis, signal, and source records
- Cloud Run Jobs or Cloud Functions for scheduled information collection
- Cloud Storage for screenshots, PDFs, charts, and reference assets
- Manual review before publishing AI-generated summaries
