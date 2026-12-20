# 04. Build and serve with nginx

`ng serve` is for development. Production uses the compiled files from `ng build`.

In this lesson we deploy two apps: **hello-world** and **bye-world**. Each build lands in its own `dist/<app-name>/browser` folder. nginx does not keep the name `browser`. Copy each app’s files into a folder you choose.

```bash
cd code/hello-world && ng build && cd ..
cd bye-world && ng build && cd ../..
```

```text
code/hello-world/dist/hello-world/browser   ->  /usr/share/nginx/html/hello-world
code/bye-world/dist/bye-world/browser       ->  /usr/share/nginx/html/bye-world
```

Node.js is not needed on the server.

## nginx

Each app gets its own `server` block and web root. Angular is a single-page app, so unknown routes must fall back to that app’s `index.html`.

```nginx
server {
  listen 8081;
  root /usr/share/nginx/html/hello-world;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }
}

server {
  listen 8082;
  root /usr/share/nginx/html/bye-world;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

Without `try_files`, refreshing `/about` returns 404. Do not open `index.html` as a file; use an HTTP server.

## Docker

Save the config above as `code/web-server/nginx.conf`, then from the repo root:

```bash
docker run --rm -p 8081:8081 -p 8082:8082 \
  -v "$PWD/code/hello-world/dist/hello-world/browser:/usr/share/nginx/html/hello-world:ro" \
  -v "$PWD/code/bye-world/dist/bye-world/browser:/usr/share/nginx/html/bye-world:ro" \
  -v "$PWD/code/web-server/nginx.conf:/etc/nginx/conf.d/default.conf:ro" \
  nginx:alpine
```

- Hello World: [http://localhost:8081](http://localhost:8081)
- Bye World: [http://localhost:8082](http://localhost:8082)
