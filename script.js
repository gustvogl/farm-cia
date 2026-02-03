const estoqueFarmacia = [
    { id: 101, nome: "Amoxicilina 500mg", preco: 60.00, controlado: true },
    { id: 102, nome: "Vitamina C", preco: 25.00, controlado: false },
    { id: 103, nome: "Rivotril 2mg", preco: 90.00, controlado: true },
    { id: 104, nome: "Protetor Solar SPF 30", preco: 55.00, controlado: false },
    { id: 105, nome: "Sertralina 50mg", preco: 110.00, controlado: true }
];


 //1. FILTER: O "Filtro de Seleção"
 //O filter percorre o array e cria um NOVO array apenas com os itens 
 //que atendem à condição (controlado === true).
 //Regra de Negócio: Separar apenas medicamentos que exigem retenção de receita.

const remediosControlados = estoqueFarmacia.filter(remedio => remedio.controlado);



 //2. MAP: A "Transformação"
 //O map percorre o array filtrado e transforma cada objeto.
 //Utilizamos o operador SPREAD (...) para copiar os dados originais e 
 //adicionar novas propriedades (precoFinal e economiaGerada).
 //Regra de Negócio: Aplicar o desconto de 20% do convênio apenas nos produtos selecionados.

const produtosComDesconto = remediosControlados.map(remedio => {
    const valorDesconto = remedio.preco * 0.20;
    return {
        ...remedio, // Mantém ID, Nome, etc.
        precoFinal: remedio.preco - valorDesconto,
        economiaGerada: valorDesconto
    };
});




//3. REDUCE: O "Acumulador"
//O reduce reduz todo o array a um único valor (neste caso, uma soma).
//O '0' no final é o valor inicial do acumulador.
//Regra de Negócio: Somar quanto a farmácia deixou de ganhar (economia do cliente) 
//e quanto ela vai receber de fato (faturamento).

const economiaTotal = produtosComDesconto.reduce((acumulador, item) => {
    return acumulador + item.economiaGerada;
}, 0);

const faturamentoPrevisto = produtosComDesconto.reduce((acumulador, item) => {
    return acumulador + item.precoFinal;
}, 0);


//4. SAÍDA FORMATADA
//Utilizamos Template Literals (crases e ${}) para facilitar a leitura das variáveis.
//O .toFixed(2) garante que o preço sempre tenha duas casas decimais.
 
console.log(`---RELATÓRIO DE VENDAS (FARMÁCIA)---`);
console.log(`Remédios analisados (Controlados): ${produtosComDesconto.length}`);
console.log(`Faturamento Previsto: R$ ${faturamentoPrevisto.toFixed(2)}`);
console.log(`Economia Total Gerada para Clientes: R$ ${economiaTotal.toFixed(2)}`);