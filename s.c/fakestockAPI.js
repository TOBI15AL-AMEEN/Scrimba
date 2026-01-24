export function getStockData() {
   // const price = Number((Math.random() * 3).toFixed(2));

    //const now = new Date();
   // const hh = String(now.getHours()).padStart(2, '0');
   // const mm = String(now.getMinutes()).padStart(2, '0');
   // const ss = String(now.getSeconds()).padStart(2, '0');
  //  const time = `${hh}/${mm}/${ss}`;

    return {
        name: 'QtechAI',
        sym: 'QTA',
        price: ((Math.random()*3).toFixed(2)),
        time: new Date().toLocaleTimeString(),
    };
}

