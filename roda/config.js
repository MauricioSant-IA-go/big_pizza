// DADOS DA BIG PIZZA (Ilha Comprida). O cardápio fica em ../comum/cardapio.js
window.CONFIG = {
  nome: "Big Pizza",
  titulo: "pizza no forno a lenha em Ilha Comprida",
  cidade: "Ilha Comprida",
  endereco: "Av. São Paulo, 84 — Balneário Adriana",
  whatsapp: "5513981080555",
  dias: [0, 1, 2, 3, 4, 5, 6],
  diasTexto: "Todos os dias",
  abre: "18:00",
  fecha: "23:30",
  bairros: [
    { nome: "Balneário Adriana", taxa: 0, tempo: "30 a 40 min" },
    { nome: "Centro", taxa: 6, tempo: "35 a 50 min" },
    { nome: "Boqueirão", taxa: 8, tempo: "40 a 55 min" },
    { nome: "Demais bairros", taxa: 10, tempo: "45 a 60 min" }
  ],
  taxa: 8,
  pedidoMinimo: 0,
  gratisAcima: 100,
  tempo: "40 a 55 min",
  meioAMeio: "media",
  cupons: [
    { codigo: "VOLTA10", tipo: "porcento", valor: 10, texto: "10% de desconto para quem já pediu com a gente antes" }
  ],
  fidelidade: { selos: 10, premio: 50 },
  sistema: true,
  montador: true,
  demo: true
};
