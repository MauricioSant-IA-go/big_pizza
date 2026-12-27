# Big Pizza — Ilha Comprida

Site/cardápio digital personalizado para a Big Pizza, a partir do modelo
["Forno da Vila"](https://github.com/MauricioSant-IA-go/modelos-pizzaria)
(MKT Digital Assessoria).

**Ver o site:** https://mauriciosant-ia-go.github.io/big_pizza/roda/

## O que já está pronto

- Identidade visual e logotipo reais da Big Pizza.
- Cardápio real: Marguerita, Mussarela, Calabresa, Portuguesa, 4 Queijos,
  Frango Catupiry e a pizza especial **Borda Pãozinho** (foto real), no
  carrossel giratório.
- Menu de **Esfihas** (carne, queijo, calabresa, brócolis com alho) com foto
  real, em seção própria.
- **Monte sua pizza** ativado, entre "Meio a meio" e "Entrega".
- Navegação: Cardápio, Meio a meio, Monte a sua, Esfihas, Entrega, A casa,
  Reservar.
- Campos fiscais (`preparadoNaCasa`/`bebidaAlcoolica`) já no cadastro do
  cardápio, conforme a reforma tributária 2027.

## Como está organizado

Para não duplicar as ~40 imagens genéricas do modelo (ingredientes do Monte
sua pizza, fotos de pizzas clássicas, texturas), este repositório reaproveita
o acervo público do `modelos-pizzaria` por link direto
(`comum/cardapio.js` → `FOTO_MAP`, `comum/pedido.js` → `foto()` e o bloco do
Monte sua pizza). As fotos exclusivas da Big Pizza (logotipo, Borda
Pãozinho, esfihas) ficam embutidas localmente em `comum/imagens-bp.js`.

## Pendente para a próxima rodada

- Personalizar também os modelos **Massa Brava** e **Pizzaria Dona Lurdes**
  e o **sistema de gestão (painel)** com os mesmos dados (o cardápio real já
  está pronto e é compartilhado por todos).
- Foto real própria de Mussarela e Portuguesa (hoje usam fotos aproximadas
  do acervo do modelo — geração de imagem ficou sem crédito disponível
  nesta rodada).
- Levar o cardápio de Esfihas para dentro do carrinho/WhatsApp integrado
  (hoje cada esfiha tem um botão próprio de pedido pelo WhatsApp).

Nomes, preços e endereço aqui são os dados reais informados pelo
proprietário; mantenha atualizados ao ajustar o cardápio.
