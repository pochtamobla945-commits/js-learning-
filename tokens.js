const tokens = [
    { name: "Bitcoin", price: 90000 },
    { name: "Ethereum", price: 3000 }, 
    { name: "Solana", price: 150 }, 
]
console.log(tokens[1].name)
console.log(tokens.length)

const expensive = tokens.filter((t) => t.price > 1000)
console.log(expensive)

const names = tokens.map((t) => t.name)
console.log(names)

const prices = tokens.map((t) => t.price)
console.log(prices)