# 04. Build the frontend

Handbook: [Build and nginx](../../handbook/04-build-and-nginx.md)

`ng serve` is for development. After the later steps work, build the production files:

```bash
cd demo/frontend
ng build
```

The output is `dist/frontend/browser`. nginx can serve that folder the same way it serves `hello-world`. The API stays on port 8000. nginx does not replace `backend`.

During this walkthrough, keep using:

- Angular: [http://localhost:4200](http://localhost:4200)
- API: [http://localhost:8000](http://localhost:8000)
