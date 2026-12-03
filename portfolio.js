const portfolio = [
    { name: "Bitcoin", amount: 0.5, price: 90000},
    { name: "Ethereum", amount: 2, price: 3000},
    { name: "Solana", amount: 10, price: 150}
]
console.log(portfolio)

const value = ((t)=> t.amount * t.price)
console.log(value(portfolio[0]))

const price = portfolio.map(value)
console.log(price)

const expensive = portfolio.filter((t) => value(t) > 5000).map((t) => t.name)
console.log(expensive)

const values = portfolio.map(value)
let total = 0
for (let i = 0; i < values.length; i++) {
    console.log(values[i])
    total += values[i]}
console.log(total)
