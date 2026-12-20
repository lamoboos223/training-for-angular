from fastapi.testclient import TestClient

from app.main import app, reset_items

client = TestClient(app)


def setup_function() -> None:
    reset_items()


def test_list_items_returns_id_and_name() -> None:
    response = client.get("/items")

    assert response.status_code == 200
    assert response.json() == [
        {"id": 1, "name": "Milk"},
        {"id": 2, "name": "Bread"},
    ]


def test_create_item_returns_item_with_id() -> None:
    response = client.post("/items", json={"name": "Eggs"})

    assert response.status_code == 201
    assert response.json() == {"id": 3, "name": "Eggs"}
    assert client.get("/items").json()[-1] == {"id": 3, "name": "Eggs"}


def test_delete_item_by_id() -> None:
    response = client.delete("/items/1")

    assert response.status_code == 204
    assert client.get("/items").json() == [{"id": 2, "name": "Bread"}]


def test_delete_missing_item_returns_404() -> None:
    response = client.delete("/items/99")

    assert response.status_code == 404


def test_get_item_by_id() -> None:
    response = client.get("/items/1")

    assert response.status_code == 200
    assert response.json() == {"id": 1, "name": "Milk"}


def test_get_missing_item_returns_404() -> None:
    response = client.get("/items/99")

    assert response.status_code == 404
