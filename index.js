const Produtos = [
    { id: "1", nome: "Produto A", preco: 10, estoque: 5, categoria: "Categoria 1", ativo: true },
    { id: "2", nome: "Produto B", preco: 20, estoque: 0, categoria: "Categoria 1", ativo: true },
    { id: "3", nome: "Produto C", preco: 15, estoque: 10, categoria: "Categoria 2", ativo: true },
];

const Vendas = [];

function listarProdutosAtivos() {
    return Produtos.filter(produto => produto.ativo);
}

function obterProdutoPorId(idProduto) {
    return Produtos.find(produto => produto.id === idProduto) || null;
}

function realizarVenda(produtoId, quantidade) {
    const produto = obterProdutoPorId(produtoId);

    if (!produto) return { sucesso: false, mensagem: "Produto não encontrado" };
    if (quantidade > produto.estoque) 
        return { sucesso: false, mensagem: "Estoque insuficiente, realize outra venda!" };

    produto.estoque -= quantidade;

    const venda = {
        id: String(Vendas.length + 1),
        data: new Date().toISOString(),
        itens: [{ produtoId, quantidade }]
    };

    Vendas.push(venda);

    return { sucesso: true, mensagem: `Venda realizada com sucesso, estoque atual ${produto.estoque}` };
}

function calcularValorTotalDoPedido(itens) {
    return itens.reduce((total, item) => {
        const produto = obterProdutoPorId(item.produtoId);
        if (produto) total += produto.preco * item.quantidade;
        return total;
    }, 0);
}

const NovoPedido = {
    id: "1",
    data: "2024-02-22",
    itens: [
        { produtoId: "1", quantidade: 1 },
        { produtoId: "3", quantidade: 2 }
    ]
};

const valorTotal = calcularValorTotalDoPedido(NovoPedido.itens);
console.log(`Valor total do pedido: R$${valorTotal}`);

const resultadoVenda = realizarVenda("1", 1);
console.log(resultadoVenda.mensagem);

if (resultadoVenda.sucesso) {
    const produtoAtualizado = obterProdutoPorId("1");
    console.log(`Estoque atualizado do produto ${produtoAtualizado.nome}: ${produtoAtualizado.estoque}`);
}

console.log("Vendas registradas:", Vendas);
