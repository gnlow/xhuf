const M = 2**53-1

const MAGIC = 0xF2A0C26EEFFECn

export const int =
(x: number) =>
    BigInt(Math.floor(x*M))

export const tni =
(y: bigint) =>
    Number(y)/M
    
export const bi =
(x: bigint) =>
    x.toString(2)

export const ib =
(y: string) =>
    BigInt("0b"+y)

export const reverse =
(xy: bigint) =>
    ib(bi(xy)
        .padStart(53, "0")
        .split("")
        .reverse()
        .join("")
    )

export const sym =
(xy: bigint) =>
    ib(
        (bi(xy)+"").padStart(53, "0").slice(0, 27)
        +(bi(xy)+"").padStart(53, "0").slice(0, 26)
            .split("").reverse().join("")
    )
    
export const xhuf =
(key: number) =>
(seed: number) =>
    tni(sym(int(key) ^ MAGIC) ^ reverse(int(seed)))
    
export const fuhx = xhuf
