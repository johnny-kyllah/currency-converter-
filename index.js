const currencyFirst = document.getElementById('currency-first');
const currencySecond = document.getElementById('currency-second');
const worthFirst = document.getElementById('worth-first');
const worthSecond = document.getElementById('worth-second');
const exchangeRate = document.getElementById('exchange-rate');

updateExchangeRate();

function updateExchangeRate() {
   fetch(`https://v6.exchangerate-api.com/v6/0ea297b3549cbe4f65a8ee10/latest/${currencyFirst.value}`)
      .then(res => res.json())
      .then(data => {
         const rate = data.conversion_rates[currencySecond.value];
         exchangeRate.innerText = `1 ${currencyFirst.value} = ${rate} ${currencySecond.value}`;
         worthSecond.value = (worthFirst.value * rate).toFixed(2);
      });
};

currencyFirst.addEventListener('change', updateExchangeRate);
currencySecond.addEventListener('change', updateExchangeRate);
worthFirst.addEventListener('input', updateExchangeRate);
worthSecond.addEventListener('input', updateExchangeRate);