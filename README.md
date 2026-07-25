# xhuf
simple involution hash
```ts
import { xhuf } from "https://gnlow.dev/xhuf"

console.log(xhuf(0.123)(0.789)) // 0.7107
console.log(xhuf(0.123)(xhuf(0.123)(0.789))) // 0.789
```
