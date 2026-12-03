const cars = [
     {brand: "tayota", price: 9000},
     {brand: "bmw", price: 15000},
     {brand: "mercedes", price: 11000},
     {brand: "subaru", price: 8000} 
]
console.log(cars)

const expensive = cars.filter((c) => c.price > 10000)
console.log(expensive)

const brands = cars.map ((c) => c.brand)
console.log(brands)

const cheap = cars.filter((c) => c.price < 12000).map ((c) => c.brand)
console.log(cheap)