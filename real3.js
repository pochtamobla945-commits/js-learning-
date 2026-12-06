const portfolio = [
  { symbol: "BTC", amount: 0.5 },
  { symbol: "ETH", amount: 2 },
  { symbol: "SOL", amount: 10 },
  { symbol: "XXXX", amount: 1 }
]

const getPrice = async (symbol) => {
    try {
  const response = await fetch(`https://api.coinbase.com/v2/prices/${symbol}-USD/spot`)
  const data = await response.json()
  return Number(data.data.amount)
} catch (error) {
  console.log("Не удалось получить цену для " + symbol)
  return null
    }
}

const main = async () => {
  const values = []
  let total = 0

  for (let i = 0; i < portfolio.length; i++) {
    const coin = portfolio[i]
    const price = await getPrice(coin.symbol)
    const value = coin.amount * price
    values.push(value)
    total += value
  }

  console.log("Всего:", total.toFixed(2))
const rows = []
for (let i = 0; i < portfolio.length; i++) {
  rows.push({ symbol: portfolio[i].symbol, value: values[i] })
}
rows.sort((a, b) => b.value - a.value)
for (let i = 0; i < rows.length; i++) {
  const share = rows[i].value / total * 100
  console.log(rows[i].symbol, rows[i].value.toFixed(2), share.toFixed(1) + "%")
}
}

main()