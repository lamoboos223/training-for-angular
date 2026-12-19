# 14. Advanced Angular concepts

Study these after the earlier lessons.

| Concept | Why it matters |
| --- | --- |
| Lazy loading | Load features when needed |
| `@defer` | Defer expensive UI rendering |
| SSR | Render HTML on the server |
| Hydration | Reuse server-rendered HTML in the browser |
| Animations | UI transitions |
| Custom directives | Reusable DOM behavior |
| Custom pipes | Reusable transformations |
| Web Workers | Offload CPU-intensive work |
| Security | XSS, sanitization, trusted values |
| Accessibility | Build accessible applications |
| Internationalization | Support multiple languages |

## @defer

```html
@defer (on viewport) {
  <app-chart />
} @placeholder {
  <p>Loading chart...</p>
}
```

## SSR and hydration

SSR sends HTML first. Hydration attaches Angular to that HTML instead of rendering from scratch. This project was created with SSR off.

## Security

Angular sanitizes template values. Do not bypass that unless you fully trust the HTML. Prefer text binding over `innerHTML`.
