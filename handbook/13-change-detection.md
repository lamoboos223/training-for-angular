# 13. Change detection and rendering

Change detection is how Angular decides what to update on the screen.

When state changes, Angular checks components and refreshes bindings that changed. Unnecessary checks cost performance.

## Strategies

```ts
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  ...
})
export class User {}
```

- Default: check more often
- `OnPush`: check when inputs change, events fire, or signals update

Signals work well with `OnPush` because Angular knows which templates read which signals.

## Zoneless Angular

Older Angular used Zone.js to notice async work. Zoneless apps rely on signals, the router, and explicit updates. New projects can run without Zone.js.

## track in @for

```html
@for (skill of skills; track skill) {
  <li>{{ skill }}</li>
}
```

`track` tells Angular which item is which. Without a stable identity, Angular may recreate DOM nodes.

## Cleanup

When a component is destroyed, stop timers and unsubscribe from long-lived Observables in `ngOnDestroy`. Otherwise work continues after the page is gone.
