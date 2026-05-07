const produtos = [
  {
    nome: "Camisa Preta",
    preco: 59.90,
    imagem: "0LL-0191-006_zoom1.webp"
  },
  {
    nome: "Tênis Esportivo",
    preco: 199.90,
    imagem: "kd_18.webp"
  },
  {
    nome: "Boné Vermelho",
    preco: 39.90,
    imagem: "bone.jpg"
  }
];

let carrinho = [];

const listaCarrinho = document.getElementById("lista-carrinho");
const totalCarrinho = document.getElementById("total");

function adicionarProduto(indice) {
  carrinho.push(produtos[indice]);
  atualizarCarrinho();
}

function removerProduto(indice) {
  carrinho.splice(indice, 1);
  atualizarCarrinho();
}

function atualizarCarrinho() {
  listaCarrinho.innerHTML = "";

  if (carrinho.length === 0) {
    listaCarrinho.innerHTML = '<p class="carrinho-vazio">O carrinho está vazio.</p>';
  }

  carrinho.forEach(function(produto, indice) {
    const item = document.createElement("div");

    item.classList.add("item-carrinho");

    item.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}">

      <div>
        <h3>${produto.nome}</h3>
        <p>R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>
      </div>

      <button onclick="removerProduto(${indice})">Remover</button>
    `;

    listaCarrinho.appendChild(item);
  });

  calcularTotal();
}

function calcularTotal() {
  const total = carrinho.reduce(function(soma, produto) {
    return soma + produto.preco;
  }, 0);

  totalCarrinho.textContent = `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
}