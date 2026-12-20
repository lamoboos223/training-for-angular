# backend

Small items API for trying an Angular frontend. Items are kept in memory, so restarting the app resets the list.

## Start with Docker

From `demo/backend`:

```bash
docker build -t backend .
docker run --rm -p 8000:8000 backend
```

The API is at [http://localhost:8000](http://localhost:8000).

## Endpoints

| Method | URL | Body |
| --- | --- | --- |
| GET | `/items` | |
| GET | `/items/{id}` | |
| POST | `/items` | `{ "name": "Eggs" }` |
| DELETE | `/items/{id}` | |

`GET /items` returns each item with its `id`:

```json
[
  { "id": 1, "name": "Milk" },
  { "id": 2, "name": "Bread" }
]
```

Interactive docs: [http://localhost:8000/docs](http://localhost:8000/docs)
