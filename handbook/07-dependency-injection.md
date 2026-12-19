# 07. Dependency injection

Angular creates services and gives them to components. This is dependency injection.

```ts
@Injectable({ providedIn: 'root' })
export class UserApi {
  getUser(): UserProfile {
    return { name: 'John Doe', email: 'john.doe@example.com', age: 30 };
  }
}
```

```ts
export class User {
  private readonly api = inject(UserApi);
}
```

`inject()` asks Angular for the service. Constructor injection also works:

```ts
constructor(private readonly api: UserApi) {}
```

## Providers and scopes

| Provider | Lifetime |
| --- | --- |
| `providedIn: 'root'` | One instance for the whole app |
| Component `providers` | One instance for that component and its children |
| Route `providers` | One instance for that route |

Root-level is the default for shared services. Component-level is for state that should reset when the component is destroyed.

## Tokens

Use an injection token when the dependency is not a class, such as an API URL:

```ts
export const API_URL = new InjectionToken<string>('API_URL');
```

```ts
providers: [{ provide: API_URL, useValue: '/api' }]
```

## Hierarchical DI

A child injector can override a parent provider. The nearest provider wins. This is how component-level services stay local.
