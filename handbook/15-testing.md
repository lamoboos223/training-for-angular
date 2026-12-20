# 15. Testing

Do not leave testing until the end. `*.spec.ts` files are unit tests. They are not used by the running app.

```bash
ng test
```

Example: `code/hello-world/src/app/user/user.spec.ts`

```ts
it('should create', () => {
  expect(component).toBeTruthy();
});
```

- `describe` groups tests
- `it` is one test
- `expect` is the assertion
- `TestBed` builds the component in memory

## What to learn

- Unit testing
- Component testing
- Service testing
- Dependency mocking
- HTTP testing
- Testing asynchronous operations
- End-to-end testing with Playwright

Test a component independently from its real dependencies. Replace services with fakes.

```ts
TestBed.configureTestingModule({
  imports: [User],
  providers: [{ provide: UserApi, useValue: fakeApi }],
});
```

For HTTP, use `provideHttpClientTesting()` and `HttpTestingController` instead of a real backend.
