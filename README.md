# Sweep Assignment — Ski Patrol

This folder contains a small static web app that generates sweep assignments and downloads them as CSV.

Quick start (local):

- Open `sweep-assignment/index.html` in a browser.
- Paste dispatched people (one per line) or upload a CSV with a single column of names.
- Choose number of runs and whether to assign a lead per run, then click `Generate CSV`.

Publish to GitHub Pages (recommended):

1. Push this repository to GitHub.
2. The repository contains a GitHub Actions workflow that will publish the contents of the `sweep-assignment` folder to GitHub Pages whenever you push to `main`.
3. In your repository settings > Pages, ensure GitHub Pages is enabled and the Pages build is using GitHub Actions (this is automatic when the workflow runs).

If you prefer manual publishing, copy the contents of this folder to the `docs/` folder at the repo root or to the `gh-pages` branch.
