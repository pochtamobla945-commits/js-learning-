const num = [8, 3, 20, 5]
let total = 0
for (let i = 0; i < num.length; i++) {
    console.log(num[i])
    total += num[i]
}
console.log(total)

let max = num[0]
for (let i = 1; i < num.length; i++) {
    if (num[i] < min) {
        max = num[i]
    }
}
console.log(max)