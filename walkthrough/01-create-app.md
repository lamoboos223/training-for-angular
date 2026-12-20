# 01. Create the app

Handbook: [Getting started](../handbook/01-getting-started.md)

Keep `backend-api` running on [http://localhost:8000](http://localhost:8000). Then create the frontend next to it.

From `code/`:

```bash
ng new items-ui
cd items-ui
ng serve
```

When prompted:

- Stylesheet: **Tailwind CSS**
- SSR / SSG: **No**
- AI tools: **None**

Open [http://localhost:4200](http://localhost:4200). You should see the default Angular page.

The finished app will list items, add an item, delete an item, and open one item by id.
