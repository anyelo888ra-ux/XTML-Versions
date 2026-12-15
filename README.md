# XTML Versions

**Explore the evolution of Visual Studio Code and Microsoft Visual Studio — right in your browser.**

XTML Versions is an independent, free, web-based project for exploring educational recreations of development-environment interfaces across selected releases.

> This project is not affiliated with or endorsed by Microsoft. It does not distribute Microsoft software or include the complete original IDEs, proprietary engines, or licensed binaries.

## Project structure

The project keeps exactly three main XTML source files:

| File | Purpose |
| --- | --- |
| `index.xtml` | Product and version selector |
| `vscode.xtml` | Visual Studio Code experience; adapts to the selected version |
| `vs.xtml` | Microsoft Visual Studio experience; adapts to the selected generation |

The selected version is application state, not a separate source file. Browser preferences and local demo data are intended to use `localStorage`.

## Technology

- XTML, HTML, CSS and JavaScript.
- React, Next.js and Svelte integrations may be explored where supported by the actual XTML compiler.
- GitHub Actions and GitHub Pages for static deployment.
- GitHub Copilot may assist with implementation, tests, documentation and debugging. All suggestions must be reviewed and validated.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the static site from the repository root. Set **Settings → Pages → Build and deployment → Source → GitHub Actions**.

The static website is served from `index.html`. GitHub Pages does not compile XTML by itself; the three XTML files remain source documents until a reproducible compiler step is added.

## Run locally

Open `index.html` in a browser or serve the repository root with a static file server. No package installation is required for the initial static prototype.

## Principles

- Free to explore in a browser; no IDE download is required.
- Simulated features must be labeled honestly.
- Do not claim mock terminals, debuggers, compilers or extension systems behave like their original counterparts.
- Version names, release dates and feature histories must be verified before being presented as exhaustive.

## License

MIT. See [LICENSE](LICENSE).
