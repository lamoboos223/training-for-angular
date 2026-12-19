# 10. HTTP and API integration

Use `HttpClient` to call the backend. Enable it in `app.config.ts`:

```ts
providers: [provideHttpClient()]
```

```ts
private readonly http = inject(HttpClient);

loadUser(id: string) {
  return this.http.get<ApiResponse<UserProfile>>(`/api/users/${id}`);
}
```

| Method | Use |
| --- | --- |
| GET | Read |
| POST | Create |
| PUT | Replace |
| PATCH | Update part |
| DELETE | Remove |

Type the request and response, for example `ApiResponse<UserProfile>`.

## Loading and errors

Keep UI state for loading and failure:

```ts
this.loading.set(true);
this.http.get<UserProfile>('/api/users/1').subscribe({
  next: (user) => this.user.set(user),
  error: () => this.error.set('Could not load user'),
  complete: () => this.loading.set(false),
});
```

## Interceptors

An interceptor runs for every request. Use it to attach an auth token, similar in purpose to ASP.NET Core middleware.

```ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;
  return next(authReq);
};
```

```ts
provideHttpClient(withInterceptors([authInterceptor]))
```

Also plan for retry, cancellation, and typed error handling.
