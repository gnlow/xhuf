const M = 2**53-1
const U = 2**27-1

export const int =
(x: number) =>
    BigInt(Math.floor(x*M))

export const tni =
(y: BigInt) =>
    Number(y)/M
    
export const bi =
(x: BigInt) =>
    x.toString(2)

export const ib =
(y: string) =>
    BigInt("0b"+y)

export const reverse =
(xy: BigInt) =>
    ib(bi(xy)
        .padStart(53, "0")
        .split("")
        .reverse()
        .join("")
    )

export const sym =
(xy: BigInt) =>
    ib(
        (bi(xy)+"").slice(0, 27)
        +(bi(xy)+"").slice(0, 26)
            .split("").reverse().join("")
    )
    
export const xhuf =
(key: number) =>
(seed: number) =>
    tni(sym(int(key)) ^ reverse(int(seed)))
    
export const fuhx = xhuf
