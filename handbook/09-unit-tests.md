# 09. Unit tests

`*.spec.ts` files are **unit tests**. They are not used by the running app. Angular CLI creates them with `ng generate component`.

Example: `hello-world/src/app/user/user.spec.ts`

Run the tests with:

```bash
ng test
```

## What the file checks

```ts
it('should create', () => {
  expect(component).toBeTruthy();
});
```

This test checks that Angular can create the `User` component.

```ts
it('should render the user name and skills', async () => {
  const compiled = fixture.nativeElement as HTMLElement;
  expect(compiled.textContent).toContain('John Doe');
});
```

This test checks that the HTML contains `John Doe`.

- `describe('User')` groups the tests
- `it(...)` is one test
- `expect(...)` is the assertion. If it fails, the test fails
- `beforeEach` builds the component in memory with `TestBed`, without opening the browser

If you change `user.html` and remove the name, the second test should fail. That is the point: catch broken UI behavior early.
