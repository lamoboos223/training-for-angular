# 07. ItemsApi service

Handbook: [Dependency injection](../../handbook/07-dependency-injection.md)

Put HTTP calls in a service. Components ask Angular for that service with `inject()`.

`src/app/items/api-url.ts`:

```ts
import { InjectionToken } from '@angular/core';

export const API_URL = new InjectionToken<string>('API_URL');
```

In `app.config.ts`, add:

```ts
{ provide: API_URL, useValue: 'http://localhost:8000' }
```

`src/app/items/items-api.ts`:

```ts
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './api-url';
import { Item } from './item';

@Injectable({ providedIn: 'root' })
export class ItemsApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(API_URL);

  list() {
    return this.http.get<Item[]>(`${this.apiUrl}/items`);
  }

  create(name: string) {
    return this.http.post<Item>(`${this.apiUrl}/items`, { name });
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/items/${id}`);
  }
}
```

`providedIn: 'root'` means the whole app shares one `ItemsApi`.
