# 01. Getting started

## What is Angular?

Angular is a framework for building web apps with TypeScript. You split the UI into **components**: each component has a class (logic), an HTML template (view), and styles. Angular then updates the page when the data changes.

You use the **Angular CLI** (`ng`) to create projects, generate files, run the app, and build it.

## Install on Mac

Node.js includes npm. npm installs Angular CLI. Install **Node 26.13.1** from the [Node.js 26.13.1 macOS installer](https://nodejs.org/dist/v26.13.1/node-v26.13.1.pkg). `brew install node` currently installs a newer Node 26 release.

```bash
node --version
npm --version

npm install -g @angular/cli@20.3.17
ng version
```

`node --version` should print `v26.13.1`. `ng version` should print `Angular CLI: 20.3.17`.

Angular 20 officially supports Node 20, 22, and 24. CLI 20.3.17 can run on Node 26.13.1, and `ng version` will mark Node 26 as unsupported.

## Create a hello world project

```bash
ng new hello-world
cd hello-world
ng serve
```

When prompted:

- Stylesheet: **Tailwind CSS**
- SSR / SSG: **No**
- AI tools: **None**

Open [http://localhost:4200](http://localhost:4200). Stop the server with `Ctrl+C`.

## Clone a project and restore packages

`node_modules/` is usually not committed to Git. After you clone a repo, restore the packages from `package.json` and `package-lock.json`.

```bash
git clone <repo-url>
cd code/hello-world
npm install
ng serve
```

`npm install` downloads Angular, RxJS, Tailwind, and the other dependencies into `node_modules/`.

If the repo has more than one Angular app, install each one:

```bash
cd code/hello-world && npm install
cd ../bye-world && npm install
```

You need Node.js and npm first. Do not copy `node_modules` from another machine. Reinstall it.

## Folder and file structure

```text
hello-world/
├── src/
│   ├── app/
│   │   ├── app.ts           # root component logic
│   │   ├── app.html         # root component template
│   │   ├── app.css          # root component styles
│   │   ├── app.config.ts    # app-wide providers
│   │   ├── app.routes.ts    # URL routes
│   │   └── app.spec.ts      # unit tests
│   ├── index.html           # the single HTML page
│   ├── main.ts              # starts the app
│   └── styles.css           # global styles + Tailwind
├── public/                  # static files, e.g. favicon.ico
├── angular.json             # CLI build/serve config
├── package.json             # dependencies and scripts
├── package-lock.json        # exact installed versions
├── tsconfig*.json           # TypeScript settings
├── .postcssrc.json          # Tailwind/PostCSS config
├── node_modules/            # installed packages (do not edit)
└── .angular/                # CLI cache (do not edit)
```

### How the files work together

1. The browser loads `src/index.html`.
2. `src/main.ts` starts Angular and loads the root `App` component.
3. Angular renders `app.html` inside `<app-root>`.
4. `styles.css` applies global styles. It imports Tailwind with `@import 'tailwindcss';`.
5. `app.css` styles only the root component.

### Files you will edit most

| File | Use |
| --- | --- |
| `src/app/app.ts` | Component data and behavior |
| `src/app/app.html` | What the user sees |
| `src/app/app.css` | Component styles |
| `src/styles.css` | Global styles and Tailwind |
| `src/app/app.routes.ts` | Pages and URLs, later |

### Files you rarely edit

| File | Use |
| --- | --- |
| `src/app/app.config.ts` | Registers router and other app services |
| `angular.json` | Tells the CLI where source, styles, and assets live |
| `package.json` | `npm start` runs `ng serve`; `npm test` runs tests |
| `public/` | Images and icons served as-is |

A component is usually three files: `.ts`, `.html`, and `.css`. New components go under `src/app/`.
