# 15. Test the card and API

Handbook: [Testing](../handbook/15-testing.md)

From `code/items-ui`:

```bash
ng test
```

`item-card.spec.ts` should create the card with an input item:

```ts
fixture.componentRef.setInput('item', { id: 1, name: 'Milk' });
fixture.detectChanges();
expect(fixture.nativeElement.textContent).toContain('Milk');
```

Test `ItemsApi` with a fake HTTP backend, not the real Docker API:

```ts
TestBed.configureTestingModule({
  providers: [
    provideHttpClient(),
    provideHttpClientTesting(),
    { provide: API_URL, useValue: 'http://localhost:8000' },
  ],
});

const api = TestBed.inject(ItemsApi);
const http = TestBed.inject(HttpTestingController);

api.list().subscribe((items) => {
  expect(items).toEqual([{ id: 1, name: 'Milk' }]);
});

http.expectOne('http://localhost:8000/items').flush([{ id: 1, name: 'Milk' }]);
http.verify();
```

`provideHttpClientTesting` and `HttpTestingController` come from `@angular/common/http/testing`.

When these tests pass, the walkthrough is done: the UI lists, adds, deletes, and opens items from `backend-api`.
