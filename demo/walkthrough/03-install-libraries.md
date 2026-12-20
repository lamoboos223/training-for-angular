# 03. Libraries

Handbook: [Install a library](../../handbook/03-install-libraries.md)

If `node_modules/` is missing:

```bash
cd demo/frontend
npm install
```

This frontend does not need an extra HTTP library. Angular already includes `HttpClient` and RxJS.

You would install a package only if you need something Angular does not ship, for example:

```bash
npm install date-fns
```

Skip that unless you want a date library. The items API returns only `id` and `name`.
