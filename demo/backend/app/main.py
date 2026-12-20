from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:4200",
        "http://localhost:8081",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)


class ItemCreate(BaseModel):
    name: str = Field(min_length=1)


class Item(BaseModel):
    id: int
    name: str


items: list[Item] = []
next_id = 1


def reset_items() -> None:
    global next_id
    items.clear()
    items.extend(
        [
            Item(id=1, name="Milk"),
            Item(id=2, name="Bread"),
        ]
    )
    next_id = 3


reset_items()


@app.get("/items", response_model=list[Item])
def list_items() -> list[Item]:
    return items


@app.get("/items/{item_id}", response_model=Item)
def get_item(item_id: int) -> Item:
    for item in items:
        if item.id == item_id:
            return item
    raise HTTPException(status_code=404, detail="Item not found")


@app.post("/items", response_model=Item, status_code=201)
def create_item(payload: ItemCreate) -> Item:
    global next_id
    item = Item(id=next_id, name=payload.name)
    next_id += 1
    items.append(item)
    return item


@app.delete("/items/{item_id}", status_code=204)
def delete_item(item_id: int) -> None:
    for index, item in enumerate(items):
        if item.id == item_id:
            items.pop(index)
            return
    raise HTTPException(status_code=404, detail="Item not found")
