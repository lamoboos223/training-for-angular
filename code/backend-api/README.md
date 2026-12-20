# backend-api

Small items API for trying an Angular frontend. Items are kept in memory, so restarting the app resets the list.

## Start with Docker

From `code/backend-api`:

```bash
docker build -t backend-api .
docker run --rm -p 8000:8000 backend-api
```

The API is at [http://localhost:8000](http://localhost:8000).

## Endpoints

| Method | URL | Body |
| --- | --- | --- |
| GET | `/items` | |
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
