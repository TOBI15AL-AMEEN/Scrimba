import { getStockData } from "./fakestockAPI.js"; // Added .js extension

let previousPrice = null;

setInterval(function() {
    const stockData = getStockData();
    renderStockTicker(stockData);
}, 1500);

function renderStockTicker(stockData) {
    // 1. Get DOM elements
    const stockDisplayName = document.getElementById('name');
    const stockDisplaySymbol = document.getElementById('sym'); // Fixed ID (was 'symbol')
    const stockDisplayPrice = document.getElementById('price');
    const stockDisplayTime = document.getElementById('time');

    // 2. Destructure data
    const { name, sym, price, time } = stockData;

    // 3. Logic for price direction
    let priceDirectionIcon = 'grey.svg';
    if (previousPrice !== null) {
        priceDirectionIcon = price > previousPrice ? 'green.svg' : price < previousPrice ? 'red.svg' : 'grey.svg';
    }

    // 4. Update the UI
    stockDisplayName.textContent = name;
    stockDisplaySymbol.textContent = `(${sym})`;
    stockDisplayPrice.textContent = `$${price}`;
    stockDisplayTime.textContent = `as of ${time}`;

    // Update previousPrice for the next interval
    previousPrice = price;
}
    // Update price color based on direction
    /*
    stockDisplayPrice.style.color = price > previousPrice ? 'green' : price < previousPrice ? 'red' : 'grey';
    */      