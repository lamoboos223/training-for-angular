# 08. Routing and navigation

The router maps a URL to a component. Routes live in `app.routes.ts`. The template shows the active page with `<router-outlet />`.

```ts
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'users', component: Users }, // http://localhost:4200/users
  { path: 'messages/:id', component: Message }, // http://localhost:4200/messages/18
];
```

```html
<a routerLink="/users">Users</a>
<router-outlet />
```

## Parameters

- Route param: `/messages/42` → `id = 42`
- Query param: `/users?page=2` → `page = 2`

```ts
private readonly route = inject(ActivatedRoute);
readonly id = this.route.snapshot.paramMap.get('id');
```

## Child routes

A parent route can render a layout, and child routes render inside it.

## Lazy loading

Load a feature only when the user opens it:

```ts
{
  path: 'users',
  loadComponent: () => import('./users/users').then((m) => m.Users),
}
```

This matters when the app grows.

## Guards, resolvers, navigation

- **Guard**: allow or block a route, such as login
- **Resolver**: load data before the page opens
- **Programmatic navigation**: `inject(Router).navigate(['/users'])`
- **Route-level providers**: services that live only while that route is active
