const phones = [
    {brand: "iPhone", price: 1000},
    {brand: "Samsung", price: 700},
    {brand: "Xiaomi", price: 300}
    ]
console.log(phones[1].brand)
console.log(phones.length)

const cheap = phones.filter((p) => p.price < 800)
console.log(cheap)

const brands = phones.map((p) => p.brand)
console.log(brands)

const expensive = phones.filter((p) => p.price > 500) 
console.log(expensive)

const prices = phones.map((p) => p.price) 
console.log(prices)

const cheapBrands = phones.filter((p) => p.price < 800) .map ((p) => p.brand) 
console.log(cheapBrands)

const even = phones.filter((p) => p.price > 500) 
console.log(even)

const even1 = even.map((p) => p.price) 
console.log(even1)