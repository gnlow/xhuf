import { xhuf } from "./mod.ts"

console.log(xhuf(0.123)(0.789)) // 0.7107
console.log(xhuf(0.123)(xhuf(0.123)(0.789))) // 0.789
