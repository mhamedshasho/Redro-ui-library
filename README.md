# REDRO UI Library

A curated, searchable discovery hub for reusable UI components, design systems, dashboards, landing pages, mobile UI kits, animation libraries and full project starters.

## Website deployment

The website is published with **GitHub Actions**, not a deployment branch. The workflow at `.github/workflows/deploy.yml` deploys the root `index.html` to GitHub Pages whenever changes are pushed to `main`.

## Local preview

Open `index.html` directly in a browser. No build tools or package installation are required.

## Adding a resource

Edit the `resources` array in `index.html`. Each entry contains a name, category, framework, description, tags, original repository URL, official demo URL and a short preview mark.

Use official project links. Verify demo URLs and current maintenance status before featuring a resource.

## Reuse and licensing

This repository is a discovery index. It does not own the projects listed here. Before copying code into another product, check the original repository's current license, attribution requirements, trademark rules, dependencies and commercial-use restrictions. A public GitHub repository is not automatically open source.

## Contributing

Open a pull request with the project name, source repository, official demo, framework, category, concise description and license information when verified.

---

Built by **REDRO**.
