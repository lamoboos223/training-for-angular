# 14. Pipe and text binding

Handbook: [Advanced Angular](../../handbook/14-advanced.md)

The card uses Angular’s built-in `uppercase` pipe:

```html
<p>{{ item().id }}: {{ item().name | uppercase }}</p>
```

Import `UpperCasePipe` in `ItemCard`.

Show item names as text. Do not bind API text with `innerHTML`.
