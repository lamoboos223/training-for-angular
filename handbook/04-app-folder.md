# 04. The `src/app` folder

`src/app` is the **application folder**. It holds the Angular app: the root component, routes, config, and later your other components and services.

`src` is the wider source folder. Next to `app` you have files such as `main.ts`, `index.html`, and `styles.css`.

```text
hello-world/src/
├── app/                 # application folder
│   ├── app.ts
│   ├── app.html
│   ├── app.css
│   ├── greeting.ts
│   └── greeter.ts
├── index.html
├── main.ts
└── styles.css
```

You usually do **not** create another folder next to `src/app`. New UI code goes **inside** `src/app`.

Create a new folder inside `src/app` when a feature has several files of its own:

```text
src/app/
├── app.ts
├── greeting.ts
├── greeter.ts
├── header/              # one component
│   ├── header.ts
│   ├── header.html
│   └── header.css
└── user/                # one feature
    ├── user.ts
    ├── user.service.ts
    └── user.model.ts
```

Create a folder when:

- you add a component: `ng generate component header`
- a feature grows beyond one or two files
- you want related files grouped, such as `user/`

Keep small helpers such as `greeting.ts` directly in `src/app` until the folder gets crowded.

A sibling of `src/app` is uncommon. Static files go in `public/`, not in a new `src` folder.
