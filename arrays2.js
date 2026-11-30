const prices = [50, 120, 80, 200, 300]

const discounted = prices.map((p) => p *0.9)
console.log(discounted)

const cheap = prices.filter((p) => p < 150)
console.log(cheap)

let total = 0
for (let i = 0; i < prices.length; i++) {
    total += prices[i]
}
console.log(total)