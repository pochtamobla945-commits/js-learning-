const portfolio = [
  { symbol: "BTC", amount: 0.5 },
  { symbol: "ETH", amount: 2 },
  { symbol: "SOL", amount: 10 }
]

const getPrice = async (symbol) => {
  const response = await fetch(`https://api.coinbase.com/v2/prices/${symbol}-USD/spot`)
  const data = await response.json()
  return Number(data.data.amount)
}

const main = async () => {
    const prices = await Promise.all(
        portfolio.map((coin) => getPrice(coin.symbol))
    )
    console.log(prices)
    let total = 0
    for (let i = 0; i < portfolio.length; i++) {
        total += portfolio[i].amount * prices[i]
    }
    console.log("Всего:", total.toFixed(2))
}
main()