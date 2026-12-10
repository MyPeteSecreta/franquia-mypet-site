// Páginas "Aprenda sobre <linha>" (item 27d, 09/12/2026). Uma entrada por linha, na ordem pedida pelo Luis:
// Flormed, Florais, Bicho Cool, Mágico e depois as demais. Sem promessa de saúde: o nome do produto e a situação do dia a dia.
// 10/12 (Luis, itens 22-29): textos "O que é" da Marketing Franquia (pasta 37). Nos florais, oque tem 2 blocos:
// [o que é terapia floral, o que tem na linha]. Disfarça Francês logo depois do Mágico (item 17: os dois lado a lado no pedido).
// Item 24: saiu "os nomes chamam atenção". 10/12 Rodada 2: o banco existe (banco.html); o app.js põe "Use nossas fotos e postagens prontas" no topo do Como vender.
(function () {
  const TERAPIA = "A terapia floral é um cuidado natural e complementar, usado no mundo todo para acompanhar as emoções, os sentimentos e as fases da vida do pet. Não tem contraindicações e pode ser usada junto com os outros cuidados do dia a dia. Não substitui o veterinário.";
  window.LINHAS = [
    { slug: "flormed", linha: "Flormed Pet", marca: "My Pet & Me",
      oque: [TERAPIA, "Na linha Flormed Pet, da My Pet & Me, cada floral vem em gotas, em frasco de 31 ml, com o nome de uma situação do dia a dia do pet: filhotes, medo, latido excessivo, lambedura, stress, carência e outras."],
      quem: "Tutores que notam o pet agitado com mudanças na rotina: visita em casa, viagem, chegada de outro bicho, barulho. É um produto pequeno, fácil de explicar e de levar.",
      vender: ["Deixe os frascos no balcão, perto do caixa: é compra de impulso.", "Pergunte ao tutor como foi a semana do pet e mostre o floral com o nome da situação.", "No iFood e no WhatsApp, use foto do frasco e o nome da situação no título."] },
    { slug: "florais", linha: "Florais Pet", marca: "Bio Florais",
      oque: [TERAPIA, "Os Florais Pet da Bio Florais vêm em gotas, em frascos de 31 ml, com mais de 20 opções para as fases e os momentos do pet: adaptação a um novo lar, medo de fogos, viagens, o bebê chegou, aceitando um novo animal e muitas outras."],
      quem: "Tutores que querem um cuidado a mais em momentos marcados: fim de ano com fogos, mudança de casa, viagem de férias, chegada de um bebê.",
      vender: ["Aproveite as datas: fogos no fim de ano, férias, mudança.", "Tenha os mais pedidos sempre à vista e o resto sob encomenda.", "Explique com calma: é um cuidado do dia a dia e não substitui o veterinário."] },
    { slug: "bicho-cool", linha: "Bicho Cool", titulo: "Body Splash para Cães e Gatos", marca: "My Pet & Me",
      oque: "Body Splash para Cães e Body Splash para Gatos, da linha BICHO COOL, em frascos de 100 ml. Deliciosos, com fragrâncias de longa fixação e baixa irritabilidade, que conquistam e encantam. Para cães: Dog Lord, Dog Lady e Dog Petit. Para gatos: Cat Mister, Cat Bella e Cat Kitten.",
      quem: "Banhistas, tosadores e tutores que gostam do pet cheiroso entre um banho e outro. Ótimo para presente.",
      vender: ["Borrife no pet na saída do banho e conte que é vendido ali.", "Monte duplas (um de cão e um de gato) para presente.", "Deixe um frasco aberto para o cliente sentir o cheiro: a fragrância vende sozinha."] },
    { slug: "magico", linha: "Mágico Redutor de Odores", marca: "My Pet & Me",
      oque: "O Mágico é um redutor de odores para a caixa de xixi dos gatos, em pote de 200 g. É um polímero de alta densidade que absorve e encapsula o xixi e reduz o odor. Deixa a casa mais agradável e ajuda a espaçar a troca da areia.",
      quem: "Quem tem gato com caixa de areia, principalmente em apartamento ou casa pequena.",
      vender: ["É produto de reposição: quem gosta volta a comprar. Avise quando chegar de novo.", "Ofereça a quem compra areia ou produtos para gatos.", "No iFood, cadastre como produto de casa e limpeza do pet."] },
    { slug: "disfarca", linha: "Disfarça Francês", marca: "My Pet & Me",
      oque: "Higienizador a seco de 250 ml da My Pet & Me. Saiu para passear e o pet vai subir no sofá ou na cama? É só pegar o Disfarça Francês e um papel-toalha e limpar as patinhas rapidinho, sem água.",
      quem: "Tutores com pouco tempo e quem leva o pet para passear e quer uma limpeza rápida na volta.",
      vender: ["Ofereça para quem compra Mágico e banho a seco: é o mesmo público.", "Explique o uso rápido, sem água.", "No iFood, cadastre como produto de higiene do pet."] },
    { slug: "cosmeticos", linha: "Cosméticos Pet", marca: "Bio Florais",
      oque: "Shampoos, condicionadores, perfumes em spray, florais de ambiente, desembaraçante, finalizador e spray para o hálito, da Bio Florais. Enriquecidos com terapia floral, feitos com água termal e livres de parabenos. Os shampoos são sem sal. Shampoos e condicionadores em frascos de 500 ml.",
      quem: "Banhistas e tosadores (para usar e para vender) e tutores que dão banho em casa.",
      vender: ["Use no banho e venda o mesmo produto na saída: o tutor já sentiu o cheiro.", "Venda shampoo e condicionador juntos.", "O floral de ambiente é bom para a sala de espera do banho e tosa."] },
    { slug: "snack-flowers", linha: "Snack Flowers", marca: "My Pet & Me",
      oque: "Petiscos funcionais em pacotes de 40 g, enriquecidos com terapia floral. Sem farinha, feitos com colágeno e gelatina: como aquelas balinhas que todo mundo ama, mas sem açúcar.",
      quem: "Tutores que gostam de agradar o pet com petisco. Bom para treino e para presente.",
      vender: ["Deixe perto do caixa: é barato e vende por impulso.", "Ofereça como mimo na saída do banho.", "Combine com o floral do mesmo nome."] },
    { slug: "the-cat-colty", linha: "The Cat & Colty", marca: "My Pet & Me",
      oque: "A linha premium para gatos que merecem o melhor. Shampoos, condicionadores, perfumes como o incrível Perfume Cat Nip e Banho a Seco. Conquista o coração de gatos e tutores.",
      quem: "Tutores de gatos que querem o pelo bonito e cheiroso, com produtos premium.",
      vender: ["O banho a seco é ótimo para quem não pode dar banho toda semana.", "Os perfumes vão bem junto com o Body Splash para Gatos.", "Mostre o produto em uso, numa foto ou num vídeo curto."] },
  ];
})();
