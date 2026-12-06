const portfolio = [
  { symbol: "BTC", amount: 0.5 },
  { symbol: "ETH", amount: 2 },
  { symbol: "SOL", amount: 10 },
  { symbol: "XXXX", amount: 1}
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
  const prices = await Promise.all(
    portfolio.map((coin) => getPrice(coin.symbol))
  )

  const rows = []
  let total = 0
  for (let i = 0; i < portfolio.length; i++) {
    if (prices[i] === null) {
      continue
    }
    const value = portfolio[i].amount * prices[i]
    rows.push({ symbol: portfolio[i].symbol, value: value })
    total += value
  }

  rows.sort((a, b) => b.value - a.value)
  console.log("Всего:", total.toFixed(2))

  for (let i = 0; i < rows.length; i++) {
    const share = rows[i].value / total * 100
    console.log(rows[i].symbol, rows[i].value.toFixed(2), share.toFixed(1) + "%")
  }
}

main()