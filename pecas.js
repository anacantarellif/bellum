// Tudo o que muda no dia a dia da loja fica neste arquivo.

const LOJA = {
  nome: "Bellum",
  instagram: "bellum.br",  // as encomendas chegam pelo direct deste perfil
};

// Cada coleção com peças vira uma seção do site, nesta ordem.
const COLECOES = [
  { id: "verao", nome: "Coleção de verão" },
  { id: "everyday", nome: "Coleção Everyday" },
  { id: "y2k", nome: "Coleção Y2K" },
  // { id: "brecho", nome: "Brechó" },
];

// colecao: uma coleção, ou uma lista quando a peça está em mais de uma: ["everyday", "y2k"]
// tipo "nova"   -> botão Encomendar
// tipo "brecho" -> botão Reservar, e pode ter estado: "Seminova, sem marcas de uso"
// tamanhos e material são opcionais. Sem eles, o site não mostra o campo.
// Se uma cor tiver tamanhos diferentes, coloque tamanhos dentro da cor.
// medidas: tabela de medidas do corpo em cm. Aparece embaixo dos tamanhos.
// opcoes: para conjuntos, o que a cliente pode levar e o preço de cada opção.
// fundo: cor atrás da foto, para mostrar a foto inteira no quadro.
const PECAS = [
  { id: "blusa-boho", colecao: "verao", tipo: "nova", nome: "Blusa boho", categoria: "Blusas", preco: 79.9,
    texto: "Modelo tube top, com faixa de acessório no mesmo tecido estampado.",
    tamanhos: ["PP", "P", "M", "G", "GG"],
    cores: [
      { nome: "Turquesa", cor: "#3fa9b8", fotos: ["fotos/boho-turquesa-1.jpg", "fotos/boho-turquesa-2.jpg", "fotos/boho-turquesa-3.jpg", "fotos/boho-turquesa-4.jpg"] },
      { nome: "Vinho", cor: "#6a1f30", fotos: ["fotos/boho-vinho-1.jpg"] },
      { nome: "Marrom", cor: "#6e4a3c", fotos: ["fotos/boho-marrom-1.jpg"] },
    ] },
  { id: "top-amarracao", colecao: "verao", tipo: "nova", nome: "Top com amarração", categoria: "Blusas", preco: 69.9,
    texto: "Modelo tube top, com cordão e amarração lateral.",
    tamanhos: ["PP", "P", "M", "G", "GG"],
    cores: [
      { nome: "Amarelo", cor: "#f8dc8c", fotos: ["fotos/top-amarelo-1.jpg", "fotos/top-amarelo-2.jpg", "fotos/top-amarelo-3.jpg", "fotos/top-amarelo-4.jpg", "fotos/top-amarelo-5.jpg"] },
      { nome: "Azul-marinho", cor: "#0b1a45", fotos: ["fotos/top-marinho-1.jpg"] },
      { nome: "Vinho", cor: "#5a000c", fotos: ["fotos/top-vinho-1.jpg"] },
    ] },
  { id: "cropped-drapeado", colecao: "verao", tipo: "nova", nome: "Cropped drapeado", categoria: "Blusas", preco: 45.5,
    texto: "Cropped assimétrico drapeado.",
    tamanhos: ["Único"],
    cores: [
      { nome: "Bege", cor: "#e0c9ac", fotos: ["fotos/drapeado-bege-1.jpg", "fotos/drapeado-bege-2.jpg", "fotos/drapeado-bege-3.jpg", "fotos/drapeado-bege-4.jpg"] },
      { nome: "Marrom", cor: "#68392d", fotos: ["fotos/drapeado-marrom-1.jpg", "fotos/drapeado-marrom-2.jpg", "fotos/drapeado-marrom-3.jpg", "fotos/drapeado-marrom-4.jpg"] },
    ] },
  { id: "cropped-renda", colecao: "verao", tipo: "nova", nome: "Cropped de renda", categoria: "Blusas", preco: 79.9,
    material: "Renda", texto: "Cropped de renda branco, com franjas.",
    tamanhos: ["PP", "P", "M", "G"],
    cores: [{ nome: "Branco", cor: "#fbf8f2", fotos: ["fotos/renda-branco-1.jpg", "fotos/renda-branco-2.jpg", "fotos/renda-branco-3.jpg", "fotos/renda-branco-4.jpg"] }] },
  { id: "top-lenco", colecao: "verao", tipo: "nova", nome: "Top lenço de renda", categoria: "Blusas", preco: 69.9,
    material: "Renda, com forro no busto", texto: "Modelo lenço, em renda marrom.",
    tamanhos: ["PP", "P", "M", "G"],
    cores: [{ nome: "Marrom", cor: "#54302b", fotos: ["fotos/lenco-marrom-1.jpg", "fotos/lenco-marrom-2.jpg", "fotos/lenco-marrom-3.jpg", "fotos/lenco-marrom-4.jpg", "fotos/lenco-marrom-5.jpg", "fotos/lenco-marrom-6.jpg"] }] },
  { id: "top-tubo", colecao: "verao", tipo: "nova", nome: "Top tubo assimétrico", categoria: "Blusas", preco: 69.9,
    texto: "Modelo tubo, com cordão e bainha assimétrica na lateral. Tem forro no busto e transparência no restante da blusa.",
    tamanhos: ["PP", "P", "M", "G"],
    cores: [
      { nome: "Lilás", cor: "#d3bfe4", fotos: ["fotos/tubo-lilas-1.jpg", "fotos/tubo-lilas-2.jpg", "fotos/tubo-lilas-3.jpg", "fotos/tubo-lilas-4.jpg", "fotos/tubo-lilas-5.jpg"] },
      { nome: "Branco", cor: "#eeeef0", fotos: ["fotos/tubo-branco-1.jpg"] },
      { nome: "Amarelo", cor: "#f3e48e", fotos: ["fotos/tubo-amarelo-1.jpg"] },
      { nome: "Cinza-azulado", cor: "#a9b0c2", fotos: ["fotos/tubo-cinza-azulado-1.jpg"] },
      { nome: "Verde-oliva", cor: "#7a7650", fotos: ["fotos/tubo-verde-oliva-1.jpg"] },
      { nome: "Verde-petróleo", cor: "#1d4a50", fotos: ["fotos/tubo-verde-petroleo-1.jpg"] },
      { nome: "Azul-marinho", cor: "#1f2750", fotos: ["fotos/tubo-azul-marinho-1.jpg"] },
      { nome: "Vinho", cor: "#6d0f22", fotos: ["fotos/tubo-vinho-1.jpg"] },
      { nome: "Ameixa", cor: "#4c1a3c", fotos: ["fotos/tubo-ameixa-1.jpg"] },
      { nome: "Preto", cor: "#1d1d1f", fotos: ["fotos/tubo-preto-1.jpg"] },
    ] },
  { id: "top-onca", colecao: "verao", tipo: "nova", nome: "Top de onça", categoria: "Blusas", preco: 69.9,
    texto: "Modelo tubo, com amarração e cordão lateral, em estampa de onça.",
    tamanhos: ["PP", "P", "M", "G"],
    cores: [{ nome: "Onça", cor: "#8a5a3c", fotos: ["fotos/onca-1.jpg", "fotos/onca-2.jpg", "fotos/onca-3.jpg", "fotos/onca-4.jpg"] }] },
  { id: "oculos-mason", colecao: "verao", tipo: "nova", nome: "Mason", categoria: "Óculos", preco: 65,
    texto: "Óculos retangular com hastes prata ou dourada.",
    rotuloCor: "Hastes", fundo: "#eae1da",
    cores: [
      { nome: "Prata", cor: "#c3c6ca", fotos: ["fotos/mason-prata-1.jpg", "fotos/mason-prata-2.jpg"] },
      { nome: "Dourada", cor: "#d9ae4f", fotos: ["fotos/mason-dourado-1.jpg"] },
    ] },
  { id: "oculos-lou", colecao: "verao", tipo: "nova", nome: "Lou", categoria: "Óculos", preco: 65,
    texto: "Óculos modelo oval, com onça na haste dourada ou prata.",
    rotuloCor: "Hastes", fundo: "#eae1da",
    cores: [
      { nome: "Dourada", cor: "#d9ae4f", fotos: ["fotos/lou-dourado-1.jpg"] },
      { nome: "Prata", cor: "#c3c6ca", fotos: ["fotos/lou-prata-1.jpg"] },
    ] },
  { id: "calca-cargo", colecao: "everyday", tipo: "nova", nome: "Calça cargo", categoria: "Calças", preco: 135,
    texto: "Calça modelo cargo, do 34 ao 46.",
    tamanhos: ["34", "36", "38", "40", "42", "44", "46"],
    aviso: "Algumas cores não têm todos os tamanhos. A gente confirma o seu na conversa.",
    cores: [
      { nome: "Preta", cor: "#1d1d1f", fotos: ["fotos/cargo-preta-1.jpg"] },
      { nome: "Verde-militar", cor: "#4a4a2e", fotos: ["fotos/cargo-verde-militar-1.jpg"] },
      { nome: "Off-white", cor: "#ece4d6", fotos: ["fotos/cargo-off-white-1.jpg"] },
      { nome: "Marrom", cor: "#5b3423", fotos: ["fotos/cargo-marrom-1.jpg"] },
      { nome: "Jeans claro", cor: "#8fb2dc", fotos: ["fotos/cargo-jeans-claro-1.jpg"] },
      { nome: "Jeans escuro", cor: "#1c2850", fotos: ["fotos/cargo-jeans-escuro-1.jpg"] },
      { nome: "Cinza", cor: "#5a5b5e", fotos: ["fotos/cargo-cinza-1.jpg"] },
      { nome: "Cinza marmorizada", cor: "#8d8f90", fotos: ["fotos/cargo-cinza-marmorizada-1.jpg"] },
    ] },
  { id: "calca-jeans-envelhecida", colecao: "everyday", tipo: "nova", nome: "Calça jeans envelhecida", categoria: "Calças", preco: 135,
    material: "Jeans", texto: "Calça jeans modelo wide leg, com lavagem envelhecida.",
    tamanhos: ["36", "38", "40", "42", "44", "46"],
    cores: [{ nome: "Lavagem envelhecida", cor: "#33506a", fotos: ["fotos/envelhecida-1.jpg", "fotos/envelhecida-2.jpg", "fotos/envelhecida-3.jpg", "fotos/envelhecida-4.jpg"] }] },
  { id: "jeans-pantalona", colecao: "everyday", tipo: "nova", nome: "Jeans pantalona premium", categoria: "Calças", preco: 180,
    texto: "Calça jeans premium, modelo pantalona.",
    tamanhos: ["36", "38", "40", "42", "44", "46"],
    cores: [
      { nome: "Azul-escuro", cor: "#25395a", fotos: ["fotos/pantalona-azul-escuro-1.jpg"] },
      { nome: "Azul-médio", cor: "#4a75a3", fotos: ["fotos/pantalona-azul-medio-1.jpg"] },
    ] },
  { id: "wide-leg-colorida", colecao: "y2k", tipo: "nova", nome: "Calça wide leg colorida", categoria: "Calças", preco: 140,
    texto: "Calça modelo wide leg colorida.",
    tamanhos: ["36", "38", "40", "42", "44", "46"],
    cores: [
      { nome: "Rosa", cor: "#e58fb4", fotos: ["fotos/colorida-rosa-1.jpg"] },
      { nome: "Verde-claro", cor: "#93a698", fotos: ["fotos/colorida-verde-claro-1.jpg"] },
      { nome: "Off-white", cor: "#ece6da", fotos: ["fotos/colorida-off-white-1.jpg"] },
      { nome: "Caqui", cor: "#b39a76", fotos: ["fotos/colorida-caqui-1.jpg"] },
      { nome: "Bordô", cor: "#64182a", fotos: ["fotos/colorida-bordo-1.jpg"] },
      { nome: "Verde-escuro", cor: "#38432a", fotos: ["fotos/colorida-verde-escuro-1.jpg"] },
      { nome: "Marrom", cor: "#432c29", fotos: ["fotos/colorida-marrom-1.jpg"] },
    ] },
  { id: "calca-pilates", colecao: "everyday", tipo: "nova", nome: "Calça pilates", categoria: "Calças", preco: 95,
    texto: "Modelo pantalona de cintura média, estilosa, com boca de sino larga.",
    tamanhos: ["P", "M", "G", "GG"],
    medidas: { titulos: ["Tamanho", "Cintura", "Quadril"], linhas: [["P", 64, 82], ["M", 72, 90], ["G", 80, 98], ["GG", 84, 102]] },
    cores: [
      { nome: "Marrom", cor: "#523429", fotos: ["fotos/pilates-marrom-1.jpg", "fotos/pilates-marrom-2.jpg"] },
      { nome: "Preta", cor: "#1d1d1f", fotos: ["fotos/pilates-preta-1.jpg"] },
      { nome: "Bordô", cor: "#581a2b", fotos: ["fotos/pilates-bordo-1.jpg"] },
    ] },
  { id: "calca-wide-leg", colecao: "everyday", tipo: "nova", nome: "Calça wide leg", categoria: "Calças", preco: 140,
    texto: "Calça modelo wide leg. Consulte os tamanhos na conversa.",
    cores: [
      { nome: "Jeans", cor: "#7f90b8", fotos: ["fotos/wide-jeans-1.jpg"] },
      { nome: "Grafite", cor: "#4b4b51", fotos: ["fotos/wide-grafite-1.jpg"] },
      { nome: "Preta", cor: "#1d1d1f", fotos: ["fotos/wide-preta-1.jpg"] },
    ] },
  { id: "conjunto-3-pecas", colecao: "y2k", tipo: "nova", nome: "Conjunto 3 peças", categoria: "Conjuntos", preco: 189.9,
    texto: "Casaquinho cropped, cropped de decote retangular e calça modelo flare. Leve o conjunto ou só a peça que você quiser.",
    tamanhos: ["Único"],
    opcoes: [
      { nome: "Conjunto completo", preco: 189.9 },
      { nome: "Só a calça", preco: 90 },
      { nome: "Só o cropped", preco: 45 },
      { nome: "Só o casaquinho", preco: 65 },
    ],
    cores: [
      { nome: "Bordô", cor: "#4f1420", fotos: ["fotos/conjunto-bordo-1.jpg"] },
      { nome: "Preto", cor: "#1d1d1f", fotos: ["fotos/conjunto-preto-1.jpg", "fotos/conjunto-preto-2.jpg", "fotos/conjunto-preto-3.jpg", "fotos/conjunto-preto-4.jpg"] },
    ] },
  { id: "blusa-boca", colecao: "y2k", tipo: "nova", nome: "Blusa boca", categoria: "Blusas", preco: 79.9,
    texto: "Modelo ombro a ombro. Atitude estampada no look.",
    tamanhos: ["PP", "P", "M", "G", "GG"],
    cores: [
      { nome: "Preta", cor: "#1d1d1f", fotos: ["fotos/blusa-boca-1.jpg", "fotos/blusa-boca-2.jpg", "fotos/blusa-boca-3.jpg"] },
      { nome: "Branca", cor: "#fff", fotos: ["fotos/blusa-boca-branca-1.jpg"] },
    ] },
  { id: "blusa-98", colecao: "y2k", tipo: "nova", nome: "Blusa 98", categoria: "Blusas", preco: 69.9,
    texto: "Modelo ombro a ombro.",
    tamanhos: ["PP", "P", "M", "G", "GG"],
    cores: [{ nome: "Preta", cor: "#1d1d1f", fotos: ["fotos/blusa-98-1.jpg", "fotos/blusa-98-2.jpg"] }] },
  { id: "blusa-assimetrica", colecao: "y2k", tipo: "nova", nome: "Blusa assimétrica", categoria: "Blusas", preco: 79.9,
    texto: "Modelo assimétrico, com ilhós no decote.",
    tamanhos: ["PP", "P", "M", "G"],
    cores: [
      { nome: "Preta", cor: "#1d1d1f", fotos: ["fotos/assimetrica-preta-1.jpg", "fotos/assimetrica-preta-2.jpg"] },
      { nome: "Marrom", cor: "#5e3a31", fotos: ["fotos/assimetrica-marrom-1.jpg"] },
    ] },
  { id: "calca-moletom", colecao: "y2k", tipo: "nova", nome: "Calça de moletom", categoria: "Calças", preco: 140,
    material: "Moletom", texto: "Calça de moletom modelo wide leg.",
    tamanhos: ["P", "M", "G", "GG"],
    cores: [{ nome: "Cinza", cor: "#9a9b9c", fotos: ["fotos/moletom-cinza-1.jpg", "fotos/moletom-cinza-2.jpg"] }] },
  { id: "colar-de-cruz", colecao: "y2k", tipo: "nova", nome: "Colar de cruz", categoria: "Acessórios", preco: 12,
    texto: "Uma tendência dos anos 2000.",
    cores: [{ nome: "Prata", cor: "#c3c6ca", fotos: ["fotos/colar-cruz-1.jpg", "fotos/colar-cruz-2.jpg"] }] },
  { id: "braceletes-dourados", colecao: "y2k", tipo: "nova", nome: "Braceletes dourados", categoria: "Acessórios", preco: 29.9,
    texto: "Conjunto com 2 braceletes. O toque final que falta no seu look.",
    cores: [{ nome: "Dourado", cor: "#d9ae4f", fotos: ["fotos/braceletes-1.jpg"] }] },
];

// Peças que combinam. Ao abrir uma, o site sugere as outras do mesmo grupo em "Que tal completar o conjunto?".
// Uma peça pode estar em mais de um grupo.
const CONJUNTOS = [
  ["top-lenco", "calca-jeans-envelhecida"],
  ["blusa-98", "calca-moletom", "oculos-mason", "colar-de-cruz"],
  ["blusa-boca", "calca-wide-leg", "colar-de-cruz"],
  ["blusa-assimetrica", "calca-wide-leg", "braceletes-dourados"],
  ["cropped-drapeado", "calca-cargo"],
  ["top-tubo", "wide-leg-colorida"],
  ["conjunto-3-pecas", "oculos-mason"],
];

// Capa: as fotos trocam a cada visita e de tempos em tempos.
// No meio entram só estas fotos (blusas com a modelo no jardim).
// Embaixo à esquerda o site sorteia um óculos ou acessório, e à direita outra peça
// da coleção da capa (a última foto da cor sorteada).
const CAPA = {
  colecao: "verao",
  segundos: 7,
  meio: [
    "fotos/boho-turquesa-1.jpg",
    "fotos/top-amarelo-1.jpg",
    "fotos/drapeado-bege-1.jpg",
    "fotos/drapeado-marrom-1.jpg",
    "fotos/renda-branco-1.jpg",
    "fotos/lenco-marrom-1.jpg",
    "fotos/tubo-lilas-1.jpg",
  ],
};
