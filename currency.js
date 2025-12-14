import Decimal from './lib/decimal.mjs';

const menuIconElem = document.getElementById("menuIcon");
const subMenuElem = document.getElementById("subMenu");
const calculatorMenuItem = document.getElementById("calculatorMenuItem");
const currencyMenuItem = document.getElementById("currencyMenuItem");

const calculatorElem = document.getElementById("calculator");
const currencyCalculatorElem = document.getElementById("currencyCalculator");

const selectCurrSellElem = document.getElementById("selectCurrSell");
const selectCurrBuyElem = document.getElementById("selectCurrBuy");
const currencySellElem = document.getElementById("currencySell");
const currencyBuyElem = document.getElementById("currencyBuy");

let showMenuCurrencySell = false;
let showMenuCurrencyBuy = false;
let showMenu = false;
let ratesMap = new Map();

const nbuRates = [{
    "r030": 840,
    "txt": "Долар США",
    "rate": 41.9559,
    "cc": "USD",
    "exchangedate": "11.11.2025"
}, {
    "r030": 978,
    "txt": "Євро",
    "rate": 48.543,
    "cc": "EUR",
    "exchangedate": "11.11.2025"
}];

const privateRates = [{
    "ccy": "EUR",
    "base_ccy": "UAH",
    "buy": "47.80000",
    "sale": "48.80000"
}, {
    "ccy": "USD",
    "base_ccy": "UAH",
    "buy": "41.55000",
    "sale": "42.15000"
}];

selectCurrSellElem.onclick = function () {
    console.log("selectCurrSellElem.onclick")
    if (showMenuCurrencySell) {
        currencySellElem.style.display = 'none';
        showMenuCurrencySell = false;
    } else {
        currencySellElem.style.display = '';
        showMenuCurrencySell = true;
    }
}

selectCurrBuyElem.onclick = function () {
    if (showMenuCurrencyBuy) {
        currencyBuyElem.style.display = 'none';
        showMenuCurrencyBuy = false;
    } else {
        currencyBuyElem.style.display = '';
        showMenuCurrencyBuy = true;
    }
}

document.addEventListener('click', (event) => {
    console.log(event.target)
    if (!selectCurrSellElem.contains(event.target)) {
        currencySellElem.style.display = 'none';
        showMenuCurrencySell = false;
    }
    if (!selectCurrBuyElem.contains(event.target)) {
        currencyBuyElem.style.display = 'none';
        showMenuCurrencyBuy = false;
    }
    if (!menuIconElem.contains(event.target)) {
        subMenuElem.style.display = "none";
        showMenu = false;
    }
})

menuIconElem.onclick = function () {
    if (showMenu) {
        subMenuElem.style.display = 'none';
        showMenu = false;
    } else {
        subMenuElem.style.display = '';
        showMenu = true;
    }
}

calculatorMenuItem.onclick = function () {
    calculatorElem.style.display = "";
    currencyCalculatorElem.style.display = "none";
    subMenuElem.style.display = "none";
    showMenu = false;
}

currencyMenuItem.onclick = function () {
    currencyCalculatorElem.style.display = "";
    calculatorElem.style.display = "none";
    subMenuElem.style.display = "none";
    showMenu = false;
}

async function getPrivatRates() {
    try {
        const response = await fetch("https://api.privatbank.ua/p24api/pubinfo?exchange&coursid=5", {
            method: 'GET', headers: {
                "Origin": "http://localhost:63342" +
                    "http://localhost:63342" +
                    "http://localhost:63342"
            }
        });
        //https://jsonplaceholder.typicode.com/users
        const data = await response.json();
        console.log(data);
    } catch (error) {

    }
}

getPrivatRates();

class bankRates {
    bankName;
    rates = [];

    bankRates(bank, rates) {
        this.bankName = bank;
        this.rates = rates;
    }
}

class Currency {
    code;
    buy;
    sale;

    constructor(code, buy, sale) {
        this.code = code;
        this.buy = buy;
        this.sale = sale;
    }
}


function getNbuRates() {

}

