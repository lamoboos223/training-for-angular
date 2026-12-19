# 11. Reactive programming

RxJS provides Observables. Angular `HttpClient` returns an Observable, not a Promise.

```ts
this.http.get<UserProfile>('/api/users/1'); // Observable<UserProfile>
```

## Promise vs Observable

| | Promise | Observable |
| --- | --- | --- |
| Values | One eventual result | Zero, one, or many values over time |
| Start | Starts immediately | Starts when you subscribe |
| Cancel | Not built for cancel | Unsubscribe to cancel |

```ts
const user$ = this.http.get<UserProfile>('/api/users/1');
user$.subscribe((user) => console.log(user.name));
```

The `$` suffix means “this is an Observable”.

## Core pieces

- **Observable**: the stream
- **Observer**: `next`, `error`, `complete`
- **Subscription**: the running stream; call `unsubscribe()` to stop
- **Subject**: a stream you can push values into
- **BehaviorSubject**: a Subject that remembers the latest value

## Operators

Operators transform a stream. Learn what they do to subscription and timing:

| Operator | Use |
| --- | --- |
| `map` | Transform each value |
| `filter` | Keep some values |
| `switchMap` | Switch to a new inner request; cancel the previous one |
| `mergeMap` | Run inner requests in parallel |
| `concatMap` | Run inner requests one after another |
| `combineLatest` | Combine the latest values from several streams |
| `debounceTime` | Wait until input pauses, useful for search |

Do not only memorize names. Watch when the inner work starts and when it is cancelled.

## Signals vs Observables

- **Signals**: reactive application state
- **Observables**: asynchronous streams of events and data

Convert when needed:

```ts
const user = await firstValueFrom(this.http.get<UserProfile>('/api/users/1'));
```
