const main = async () => {
    try {
        const responce = await fetch("https://api.coinbase.com/v2/prices/XXXX-USD/spot")
        const data = await Response.json()
        console.log(data.data.amount)
    }   catch (error) {
        console.log("Не получилось получить цену")
    }
}
main()