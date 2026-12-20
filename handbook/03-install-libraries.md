# 03. Install a library

If you cloned the project and `node_modules/` is missing, restore every dependency first:

```bash
cd code/hello-world
npm install
```

Then install a new library with **npm**, from inside the Angular project folder.

```bash
cd code/hello-world
npm install package-name
```

Example:

```bash
npm install date-fns
```

That does three things:

- downloads the package into `node_modules/`
- adds it to `dependencies` in `package.json`
- updates `package-lock.json`

Then import it in TypeScript:

```ts
import { format } from 'date-fns';
```

## Useful commands

```bash
npm install -D package-name     # dev-only tool
npm install package-name@1.2.3  # exact version
npm uninstall package-name      # remove it
```

`-D` writes the package to `devDependencies`. Use it for tools you need only while developing.

## Angular libraries

Some Angular packages also need a provider in `app.config.ts`. Follow that package’s install notes.

RxJS is already installed in this project. You do not need to install it again.
