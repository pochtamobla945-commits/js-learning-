const nums = [30, 5, 100, 20]
nums.sort((a, b) => b - a)
console.log(nums)

const phones = [
    { brand: "iPhone", price: 1000 },
    { brand: "Samsung", price: 700 },
    { brand: "Xiaomi", price: 300 }
]
phones.sort((a, b) => b.price - a.price)
console.log(phones)