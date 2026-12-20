# Items UI walkthrough

Build a small Angular frontend for `code/backend-api`. Follow the steps in order. Each step uses the matching handbook lesson.

`hello-world` stays as the handbook example. This walkthrough creates a new app, `code/items-ui`.

Start the API first. From `code/backend-api`:

```bash
docker build -t backend-api .
docker run --rm -p 8000:8000 backend-api
```

| Step | Handbook lesson | What you build |
| --- | --- | --- |
| [01](./01-create-app.md) | Getting started | Create `items-ui` |
| [02](./02-app-folder.md) | The `src/app` folder | Item files and folders |
| [03](./03-install-libraries.md) | Install a library | Confirm `HttpClient` is already there |
| [04](./04-build-and-nginx.md) | Build and nginx | Build the frontend |
| [05](./05-core-foundations.md) | Core foundations | Show the item list |
| [06](./06-component-communication.md) | Component communication | Item card input and delete output |
| [07](./07-dependency-injection.md) | Dependency injection | `ItemsApi` service |
| [08](./08-routing.md) | Routing and navigation | List page and item page |
| [09](./09-forms.md) | Forms and validation | Add-item form |
| [10](./10-http.md) | HTTP and API integration | GET, POST, DELETE |
| [11](./11-reactive-programming.md) | Reactive programming | Read the Observable responses |
| [12](./12-state-management.md) | State management | Keep items in a store |
| [13](./13-change-detection.md) | Change detection | `OnPush` and `track` |
| [14](./14-advanced.md) | Advanced Angular | `@defer`, pipe, accessibility |
| [15](./15-testing.md) | Testing | Unit-test the card and API |
