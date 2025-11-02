// Lista de produtos da categoria Folhas
const produtos = [
  { nome:"Papel Sulfite", descricao:"Folha comum para desenho e escrita.", imagem:"Imagem Papel Sulfite", link:"https://link-do-produto.com/papel-sulfite" },
  { nome:"Papel Canson", descricao:"Ideal para desenhos a lápis e grafite.", imagem:"Imagem Papel Canson", link:"https://link-do-produto.com/papel-canson" },
  { nome:"Papel Aquarela", descricao:"Papel texturizado para pinturas em aquarela.", imagem:"Imagem Papel Aquarela", link:"1.png" },
  { nome:"Sketchbook A4", descricao:"Perfeito para rascunhos e estudos.", imagem:"Imagem Sketchbook", link:"https://link-do-produto.com/sketchbook" }
];

// Seleciona o container de produtos
const container = document.getElementById("produtos-container");

// Cria os cartões de produto dinamicamente
produtos.forEach(produto => {
  const card = document.createElement("article");
  card.className = "card produto-card";
  card.innerHTML = `
    <div class="img-placeholder">${produto.imagem}</div>
    <h3 class="produto-nome">${produto.nome}</h3>
    <p class="produto-desc">${produto.descricao}</p>
    <a href="${produto.link}" target="_blank" class="btn-outline">Ver Produto</a>
  `;
  container.appendChild(card);
});
