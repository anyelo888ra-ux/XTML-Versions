# XTML Versions

**Explore the evolution of Visual Studio Code and Microsoft Visual Studio — directly in your browser.**

XTML Versions is a free, independent educational recreation of selected development-environment interfaces. It uses the real XTML compiler from [anyelo888ra-ux/XTML](https://github.com/anyelo888ra-ux/XTML).

> This is not Microsoft software, is not affiliated with Microsoft, and does not include the original IDE engines, proprietary binaries, compilers, debuggers or extension systems.

## The three XTML source files

| Source | Purpose | Compiled output |
| --- | --- | --- |
| `index.xtml` | Product and version selector | `index.html` |
| `vscode.xtml` | Version-adaptive VS Code interface | `vscode.html` |
| `vs.xtml` | Generation-adaptive Visual Studio interface | `vs.html` |

A version is application state, not a separate source file. The two IDE experiences read the selected version from the URL and browser storage.

## How the build works

GitHub Pages does not understand XTML source files by itself. The GitHub Actions workflow therefore:

1. Checks out this repository and the XTML compiler repository.
2. Installs and builds the TypeScript XTML compiler.
3. Compiles all three source files into standalone HTML pages.
4. Publishes the compiled `site/` directory to GitHub Pages.

The generated HTML is a build artifact; the three `.xtml` files remain the editable source of truth.

## Run locally

Requirements: Node.js 20 or newer.

Clone both repositories side by side, then run:

```bash
git clone https://github.com/anyelo888ra-ux/XTML-Versions.git
git clone https://github.com/anyelo888ra-ux/XTML.git
cd XTML
npm install
npm run build
cd ../XTML-Versions
mkdir -p site
node ../XTML/dist/cli.js build index.xtml -o site/index.html
node ../XTML/dist/cli.js build vscode.xtml -o site/vscode.html
node ../XTML/dist/cli.js build vs.xtml -o site/vs.html
```

Open `site/index.html` in a browser.

## Included interactions

- Choose a VS Code release or Visual Studio generation.
- Open the corresponding simulated IDE page.
- Switch version without creating additional XTML source files.
- VS Code: switch sidebar panels, change the open-file preview and show or hide the simulated terminal.
- Visual Studio: show or hide the output panel and display a simulated build message.
- Preserve the selected version in browser storage.

**Important:** terminal and build panels are visual demonstrations. They do not execute commands, compile projects, debug programs or load real extensions. The catalog currently contains selected milestones, not every release.

## Technology

- XTML, HTML, CSS and JavaScript.
- The current XTML TypeScript compiler.
- GitHub Actions and GitHub Pages.

React, Next.js and Svelte are not required for this prototype.

## License

MIT. See [LICENSE](LICENSE).
