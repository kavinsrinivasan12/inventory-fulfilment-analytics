# Inventory & Fulfilment Analytics — Portfolio Case Study

Static documentation website built with **Vite + React + Tailwind CSS** presenting an end-to-end e-commerce supply chain analytics case study (**warehouse operations data, 01 Oct 2026 to 30 Nov 2026**) across **PostgreSQL (Supabase + pgAdmin)**, **Power BI (Power Query + Star Schema + DAX)**, and **n8n + Google Gemini + Gmail** automation.

## Site Structure
- **Main Page (`/`):** Concise recruiter-friendly walkthrough — Hero, The Problem, What I Built, SQL Analysis (4 tabbed blocks + "More queries" accordion), Power BI Dashboard (real screenshots + compact "Model & DAX" row), n8n Automation (5-node pipeline, screenshots, `workflow.json` download), Key Takeaways and Actions, and Footer.
- **Technical Documentation (`#/details`):** Full dataset table cards & ER map, SQL setup, Power BI & Power Query steps, full data modeling & relationships, full DAX measures list, n8n setup & `reorder_trigger.sql`, and tools/skills grid.

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

### Option A: GitHub Actions (Recommended)
1. Push this project to your GitHub repository (`main` branch).
2. In GitHub: **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, builds `dist/`, and publishes to GitHub Pages.

### Option B: Manual CLI Deploy (`gh-pages`)
```bash
$env:VITE_BASE_PATH="/inventory-fulfilment-analytics/"
npm run deploy
```

## How to Edit Content Without Touching React Components

All copy, links, metrics, and configurations live in `src/content/*.json`:
- `src/content/siteConfig.json` — Title, tagline, author info, `liveDashboardUrl`, GitHub repo link, top nav items, "What I Built" cards, and tools/skills.
- `src/content/overview.json` — Problem statement, objectives, and supply chain flow line.
- `src/content/sqlMetrics.json` — 4 SQL metric blocks, primary/extra query line ranges, and 4 takeaway/action pairs.
- `src/content/dashboard.json` — Power BI dashboard pages, Model & DAX summary, and 4 headline DAX measures.
- `src/content/n8nAutomation.json` — 5-node pipeline labels, summary sentences, prerequisites, setup steps, and screenshot captions.
- `src/content/dataset.json`, `src/content/sqlSetup.json`, `src/content/powerbiSetup.json`, `src/content/dataModel.json`, `src/content/daxMeasures.json` — Full technical documentation for `#/details`.
