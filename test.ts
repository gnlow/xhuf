import { xhuf } from "./mod.ts"

console.log(xhuf(0.123)(0.789)) // 0.1571..
console.log(xhuf(0.123)(xhuf(0.123)(0.789))) // 0.789
