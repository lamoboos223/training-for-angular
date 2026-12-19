# 06. Observables

Angular `HttpClient` traditionally returns **Observables**, not Promises.

```ts
this.http.get<UserProfile>('/api/users/1');
```

This returns `Observable<UserProfile>`. Observables come from **RxJS**, which is already in `package.json`.

## Promise vs Observable

| | Promise | Observable |
| --- | --- | --- |
| Values | One eventual result | Zero, one, or many values over time |
| Start | Starts immediately | Starts when you subscribe |
| Cancel | Not built for cancel | Unsubscribe to cancel |
| Tools | `then`, `async/await` | operators such as `map`, `filter` |

A Promise is one HTTP response. An Observable can also be a stream, such as messages arriving over time.

```ts
const user$ = this.http.get<UserProfile>('/api/users/1');

user$.subscribe((user) => {
  console.log(user.name);
});
```

The `$` suffix is a common RxJS naming hint: this value is an Observable.

## Do not confuse them

- `Promise<UserProfile>`: wait once with `await`
- `Observable<UserProfile>`: subscribe, or convert with `firstValueFrom`

```ts
import { firstValueFrom } from 'rxjs';

const user = await firstValueFrom(this.http.get<UserProfile>('/api/users/1'));
```

You will see Observables often in Angular. Treat them as streams, not as Promises.
