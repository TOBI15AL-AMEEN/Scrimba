import { getStockData } from "./fakestockAPI.js";

let previousPrice = null;

setInterval(() => {
    const stockData = getStockData();
    renderStockTicker(stockData);
}, 1500);

function renderStockTicker({ name, sym, price, time }) {
    document.getElementById('name').textContent = name;
    document.getElementById('sym').textContent = `(${sym})`;
    document.getElementById('price').textContent = `$${price}`;
    document.getElementById('time').textContent = `as of ${time}`;

    previousPrice = price;
}
