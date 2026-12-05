const main = async () => {
    const response = await fetch("https://api.coinbase.com/v2/prices/BTC-USD/spot")
    const data = await response.json()
    const price = Number(data.data.amount)
    console.log("Цена BTC:", price)
    const portfolio = [
    { name: "Bitcoin", amount: 0.5, price: 90000},
    ]
    const amount = portfolio[0].amount
    console.log("Мой Биткойн стоит:", amount * price)


}
main()
