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

`user/user.ts` from `ng generate component user` is a **component class**. Add page fields there:

```ts
export class User {
  protected name = 'Ada';
}
```

Use an interface when you are describing data, not the component:

```ts
export interface UserProfile {
  name: string;
  email: string;
}
```

Put that in `user-profile.ts`. The component can then hold a `UserProfile` value. If the template must refresh when the value changes, store it in a signal.

A sibling of `src/app` is uncommon. Static files go in `public/`, not in a new `src` folder.
