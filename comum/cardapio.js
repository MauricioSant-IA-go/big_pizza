// Cardápio real da Big Pizza (Ilha Comprida). Preços e descrições informados pelo proprietário.
// Campos preparadoNaCasa/bebidaAlcoolica seguem a reforma tributária 2027 (CBS/IBS) — não aparecem para o cliente.

// Fotos reaproveitadas do acervo público do modelo (mesmo sabor/estilo); "borda-paozinho" usa foto real própria (comum/imagens-bp.js).
window.FOTO_MAP = {
  marguerita: "https://mauriciosant-ia-go.github.io/modelos-pizzaria/comum/fotos/margherita",
  mussarela: "https://mauriciosant-ia-go.github.io/modelos-pizzaria/comum/fotos/margherita",
  calabresa: "https://mauriciosant-ia-go.github.io/modelos-pizzaria/comum/fotos/calabresa",
  "quatro-queijos": "https://mauriciosant-ia-go.github.io/modelos-pizzaria/comum/fotos/quatro-queijos",
  "frango-catupiry": "https://mauriciosant-ia-go.github.io/modelos-pizzaria/comum/fotos/frango-catupiry",
  portuguesa: "https://mauriciosant-ia-go.github.io/modelos-pizzaria/comum/fotos/parma-burrata"
};

window.CARDAPIO = [
  { id: "marguerita", nome: "Marguerita", grupo: "Pizzas", preco: 55, desc: "Molho de tomate, mussarela, tomate e manjericão fresco.", contem: ["glúten", "laticínios"], frase: "A clássica italiana", preparadoNaCasa: true, bebidaAlcoolica: false },
  { id: "mussarela", nome: "Mussarela", grupo: "Pizzas", preco: 50, desc: "Molho de tomate e bastante mussarela derretida.", contem: ["glúten", "laticínios"], frase: "A queridinha de todo mundo", preparadoNaCasa: true, bebidaAlcoolica: false },
  { id: "calabresa", nome: "Calabresa", grupo: "Pizzas", preco: 50, desc: "Calabresa fatiada, cebola e mussarela.", contem: ["glúten", "laticínios"], frase: "Favorita da casa", preparadoNaCasa: true, bebidaAlcoolica: false },
  { id: "portuguesa", nome: "Portuguesa", grupo: "Pizzas", preco: 70, desc: "Presunto, ovo, cebola, azeitona, mussarela e orégano.", contem: ["glúten", "laticínios", "ovo"], frase: "Pedida completa", preparadoNaCasa: true, bebidaAlcoolica: false },
  { id: "quatro-queijos", nome: "4 Queijos", grupo: "Pizzas", preco: 80, desc: "Mussarela, provolone, parmesão e gorgonzola.", contem: ["glúten", "laticínios"], frase: "Para quem ama queijo", preparadoNaCasa: true, bebidaAlcoolica: false },
  { id: "frango-catupiry", nome: "Frango Catupiry", grupo: "Pizzas", preco: 70, desc: "Frango desfiado com catupiry original.", contem: ["glúten", "laticínios"], frase: "Clássica recheada", preparadoNaCasa: true, bebidaAlcoolica: false },
  { id: "borda-paozinho", nome: "Borda Pãozinho", grupo: "Especiais", preco: 85, desc: "Nossa borda recheada com bolinhas de pão, coberta com bacon, brócolis e calabresa.", contem: ["glúten", "laticínios"], frase: "A mais pedida por aqui", preparadoNaCasa: true, bebidaAlcoolica: false, fotoPropria: true }
];

// Esfihas: vendidas à parte do cardápio de pizzas, com foto única (ver seção própria no site).
window.ESFIHAS = [
  { id: "esfiha-carne", nome: "Esfiha de Carne", preco: 6.5, desc: "Carne temperada, aberta, assada na hora.", preparadoNaCasa: true, bebidaAlcoolica: false },
  { id: "esfiha-queijo", nome: "Esfiha de Queijo", preco: 6.5, desc: "Recheio generoso de queijo derretido.", preparadoNaCasa: true, bebidaAlcoolica: false },
  { id: "esfiha-calabresa", nome: "Esfiha de Calabresa", preco: 6.5, desc: "Calabresa moída com cebola.", preparadoNaCasa: true, bebidaAlcoolica: false },
  { id: "esfiha-brocolis", nome: "Esfiha de Brócolis com Alho", preco: 6.5, desc: "Brócolis refogado no alho, bem temperado.", preparadoNaCasa: true, bebidaAlcoolica: false }
];

window.BEBIDAS = [
  { id: "refri-lata", nome: "Refrigerante lata", preco: 6, preparadoNaCasa: false, bebidaAlcoolica: false },
  { id: "agua", nome: "Água mineral", preco: 4, preparadoNaCasa: false, bebidaAlcoolica: false },
  { id: "cerveja", nome: "Cerveja long neck", preco: 9, preparadoNaCasa: false, bebidaAlcoolica: true }
];

window.TAMANHOS = [
  { id: "broto", nome: "Broto", fator: 0.6, info: "4 fatias" },
  { id: "grande", nome: "Grande", fator: 1, info: "8 fatias" },
  { id: "familia", nome: "Família", fator: 1.35, info: "12 fatias" }
];

window.BORDAS = [
  { id: "sem", nome: "Sem recheio", preco: 0 },
  { id: "catupiry", nome: "Catupiry", preco: 8 },
  { id: "cheddar", nome: "Cheddar", preco: 8 }
];
