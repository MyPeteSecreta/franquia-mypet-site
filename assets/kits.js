// Kits = SUGESTÃO de pedido, sem desconto (Luis, 04/12). O preço é a soma dos produtos.
// Nomes ainda a aprovar pelo Luis (proposta v2 de 04/12).
(function () {
  const P = window.PRODUTOS;
  const ids = (re) => P.filter((p) => re.test(p.id)).map((p) => p.id);
  const add = (list, re, q) => ids(re).forEach((id) => list.push([id, q]));
  const one = (list, id, q) => list.push([id, q]);

  const flormed = /^mp-flormed-pet-/, bicho = /^mp-cool-pet-/, snack = /^mp-snack-flowers-/, cat = /^mp-the-cat-colty-/;
  const magico = "mp-magico-redutor-magico-redutor-de-odores", disfarca = "mp-disfarca-frances-disfarca-frances", seco = "mp-the-cat-colty-banho-a-seco";
  const perf120 = /^bio-cosmeticos-pet-perfume-spray-(agressividade|ansiedade|filhotes)$/;
  const amb = /^bio-cosmeticos-pet-floral-de-ambiente-/, sh = /^bio-cosmeticos-pet-shampoo-/, co = /^bio-cosmeticos-pet-cond/;
  const desemb = "bio-cosmeticos-pet-spray-spray-desembaracante", fin = "bio-cosmeticos-pet-finalizador-silicone-finalizador", halito = "bio-cosmeticos-pet-spray-para-halito-menta";

  const stellina = [];
  add(stellina, /^mp-flormed-pet-(ansiedade|medo|stress|rescue|agressividade|filhotes)$/, 1);
  add(stellina, /^mp-cool-pet-body-pet-(dog-lord|dog-lady|cat-mister|cat-bella)$/, 1);
  add(stellina, /^mp-snack-flowers-snack-flower-(ansiedade|medo|filhotes)$/, 1);
  one(stellina, seco, 1); one(stellina, magico, 1); one(stellina, disfarca, 1);
  add(stellina, perf120, 1);
  add(stellina, /^bio-cosmeticos-pet-shampoo-(ansiedade-pelos-claros|filhotes)$/, 1);
  add(stellina, /^bio-cosmeticos-pet-floral-de-ambiente-(ansiedade|filhotes)$/, 1);
  one(stellina, desemb, 1); one(stellina, halito, 1);

  const luna = [];
  add(luna, flormed, 1); add(luna, bicho, 1); add(luna, snack, 1); add(luna, cat, 1);
  one(luna, magico, 2); one(luna, disfarca, 2);
  add(luna, perf120, 2);
  add(luna, /^bio-cosmeticos-pet-shampoo-(ansiedade-pelos-claros|ansiedade-pelos-escuros|filhotes)$/, 1);
  add(luna, /^bio-cosmeticos-pet-(cond-ansiedade-pelos-claros|condicionador-filhotes)$/, 1);
  add(luna, amb, 1); one(luna, desemb, 2); one(luna, halito, 2);

  const aurora = [];
  add(aurora, flormed, 2); add(aurora, bicho, 2); add(aurora, snack, 2); add(aurora, cat, 1);
  one(aurora, magico, 3); one(aurora, disfarca, 3);
  add(aurora, /^bio-pet-floral-em-gotas-(adaptacao-a-um-novo-lar|aceitando-um-novo-animal|adestramento|aversao-a-banho|fase-do-cio|indisciplina|marcacao-de-territorio|medo-de-fogos|o-bebe-chegou|reequilibrio-alimentar|s-o-s|viagens)$/, 1);
  add(aurora, perf120, 2);
  add(aurora, /^bio-cosmeticos-pet-perfume-spray-(ansiedade|filhotes)-500ml$/, 1);
  add(aurora, sh, 1); add(aurora, co, 1); add(aurora, amb, 1);
  one(aurora, desemb, 2); one(aurora, fin, 2); one(aurora, halito, 3);

  const nuvem = [];
  add(nuvem, /^mp-cool-pet-body-pet-cat-/, 4);
  add(nuvem, cat, 2); one(nuvem, seco, 1); one(nuvem, magico, 4);

  const brisa = [];
  add(brisa, bicho, 1);
  add(brisa, /^mp-the-cat-colty-perfume-/, 1);
  add(brisa, perf120, 1);

  window.KITS = [
    { slug: "stellina", nome: "Kit Stellina", tag: "Para começar", para: "Para quem quer começar com pouco: banhista ou tosador que quer oferecer algo aos clientes, quem vende pelo WhatsApp ou ainda está abrindo o MEI.", itens: stellina },
    { slug: "luna", nome: "Kit Luna", tag: "Vitrine média", para: "Para quem já tem MEI e vai abrir a loja no iFood com todas as linhas da My Pet e o principal da Bio.", itens: luna },
    { slug: "aurora", nome: "Kit Aurora", tag: "Pet shop completo", para: "Para quem quer vitrine cheia, com reposição das mais pedidas: espaços de banho e tosa com balcão e pontos de coleta.", itens: aurora },
    { slug: "nuvem", nome: "Kit Nuvem", tag: "Gatos", para: "Para quem atende muitos tutores de gatos.", itens: nuvem, aviso: "A conferir: se os produtos The Cat & Colty são indicados para gatos." },
    { slug: "brisa", nome: "Kit Brisa", tag: "Banho e tosa", para: "Para quem dá banho: produtos para vender na saída do banho.", itens: brisa, aviso: "Os galões de 5 L da Bio para usar no serviço entram depois: versões e preço a confirmar pelo Luis. Sozinha, esta parte fica abaixo do pedido mínimo: complete em Monte seu pedido." }
  ];
})();
