const nums = [3, 8, 11, 6, 15, 20]
const big = nums.filter((n) => n > 5)
console.log(big)
const double = nums.map((n) => n * 2)
console.log(double)
const future = nums.filter((n) => n > 5).map ((n) => n * 2)
console.log(future)