const getPrice = (car) => car.price
console.log(getPrice({ brand: "bmw", price: 15000 }))

const describe = (car) => `${car.brand} стоит ${car.price}`
console.log(describe({ brand: "bmw", price: 15000 }))
console.log(describe({ brand: "subaru", price: 8000 }))

const isExpensive = (car) => car.price > 10000
console.log(isExpensive({ brand: "bmw", price: 15000}))
console.log(isExpensive({ brand: "subaru", price: 8000}))

const cars = [
    { brand: "bmw", price: 15000 },
    { brand: "subaru", price: 8000},
    { brand: "mercedes", price: 11000 }
]
const result = cars.filter(isExpensive)
console.log(result)

const isCheap = (car) => car.price < 10000
console.log(isCheap({ brand: "bmw", price: 15000}))
console.log(isCheap({ brand: "subaru", price: 8000 }))
console.log(isCheap({ brand: "mercedes", price: 11000 }))

const cheap = cars.filter(isCheap)
console.log(cheap)