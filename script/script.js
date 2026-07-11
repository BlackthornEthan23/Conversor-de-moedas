const convertButton = document.querySelector(".convert-button");



function converterMoedas(){
    const url = "https://economia.awesomeapi.com.br/json/last/USD-BRL";
    const inputValue = document.querySelector(".input-value").value
    const moedaConvert = document.querySelector(".moeda-valor")
    const moedaConverted = document.querySelector("#valor-moeda")
    

    const dollarDay = 5.2
    const convertedValue = inputValue / dollarDay

    moedaConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputValue)

    moedaConverted.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USDgit"
    }).format(convertedValue)

    
    console.log(convertedValue)
}

convertButton.addEventListener("click", )