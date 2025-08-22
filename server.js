const ccxt = require('ccxt');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function getCotaocaoDolar() {
    const binance = new ccxt.binance();
    const ticker = await binance.fetchTicker('USDT/BRL');
    console.log(`Cotação atual do dólar (USDT/BRL): R$ ${ticker.last}`);
    return ticker.last;
};

async function getCotacaoBitcoin() {
    const binance = new ccxt.binance();
    const ticker = await binance.fetchTicker('BTC/USDT');
    console.log(`Cotação atual do bitcoin (BTC/USDT): $ ${ticker.last}`);
    return ticker.last;
};
async function main() {
    const cotacaoDolar = await getCotaocaoDolar();
    const cotacaoBitcoin = await getCotacaoBitcoin();
            rl.question('Quantidade de bitcoins tem sua carteira: ', (quantidadeBitcoin) => {

                if(!isNaN(cotacaoDolar) && !isNaN(cotacaoBitcoin) && !isNaN(quantidadeBitcoin)) {
                    const valorEmReais = (parseFloat(cotacaoBitcoin) * parseFloat(cotacaoDolar)) * parseFloat(quantidadeBitcoin);
                    console.log(`O valor total em reais dos seus bitcoins é: R$ ${valorEmReais.toFixed(2)}`);
                } else {
                    console.log('Por favor, insira valores numéricos válidos.');
                }   
                rl.close();
            });
    };
    
main();
