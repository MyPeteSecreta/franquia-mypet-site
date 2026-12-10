// Banco de imagens e postagens (Luis 10/12, Rodada 2: "quem faz são as janelas"). Uma entrada por linha, na ordem do site.
// Imagem = foto oficial do produto (sites My Pet e Bio, mesmas do pedido). Legenda = adaptada das postagens já prontas
// para o Metricool da My Pet (dez/26–jan/27), trocando link/cupom do site pelo contato da loja do revendedor.
// Regras: sem % de campanha, sem preço (cada loja põe o seu), sem promessa de saúde; floral e petisco: "não substitui o veterinário".
(function () {
  const FIM = "\n\n📲 Peça pelo WhatsApp ou aqui na loja.";
  const TAG = "\n\n#PetShop #CaesEGatos #AmoMeuPet";
  const VET = " Composto floral: não substitui o médico veterinário.";
  const L = (t) => t + FIM + TAG;
  window.BANCO = {
    "flormed": [
      { p: "mp-flormed-pet-medo", t: "Fogos de fim de ano", l: L("Onde o seu pet vai passar a noite dos fogos? 🎆\nEscolha o cômodo mais silencioso, separe a caminha e deixe o Flormed Pet Medo à mão." + VET) },
      { p: "mp-flormed-pet-stress", t: "Casa agitada", l: L("Sua casa também vira bagunça em dezembro? 💜\nLuz para pendurar, sofá fora do lugar, gente entrando e saindo. Para as semanas de casa agitada: Flormed Pet Stress." + VET) },
      { p: "mp-flormed-pet-carencia-sindrome-abandono", t: "Pet que vira sombra", l: L("Seu pet segue você até o banheiro? 🐾\nTem pet que vira sombra nesta época de saídas e festas. Para essa fase: Flormed Pet Carência." + VET) },
      { p: "mp-flormed-pet-filhotes", t: "Filhote novo", l: L("Primeiro Natal dele: o que não pode faltar? 🐶\nTem filhote estreando em casa? Flormed Pet Filhotes, em gotas, frasco de 31 ml." + VET) }
    ],
    "florais": [
      { p: "bio-pet-floral-em-gotas-viagens", t: "Viagem de férias", l: L("A caixa de transporte aparece e ele some? 🧳\nDeixe a caixa aberta em casa alguns dias antes, com uma mantinha. Na mala dele, o Floral Viagens da Linha Pet Bio Florais." + VET) },
      { p: "bio-pet-floral-em-gotas-medo-de-fogos", t: "Noite dos fogos", l: L("Você fecha a casa antes ou depois do primeiro estouro? 🎆\nJanelas e cortinas fechadas, um som ambiente e o pet escolhendo onde ficar. O Floral Medo de Fogos entra no preparo." + VET) },
      { p: "bio-pet-floral-em-gotas-adaptacao-a-um-novo-lar", t: "Mudança de casa", l: L("Mudou de casa? O pet também está conhecendo tudo de novo. 🏠\nDeixe a caminha e os potes no mesmo cantinho desde o primeiro dia. Floral Adaptação a um Novo Lar, da Linha Pet Bio Florais." + VET) }
    ],
    "bicho-cool": [
      { p: "mp-cool-pet-body-pet-dog-lady", t: "Foto de Natal", l: L("✨ Novidade: Body Splash para Cães!\nLaço no lugar, pose ensaiada e cheirinho de festa: Bicho Cool Lady. 🎀 Mostra aqui a foto de Natal do seu! 📸") },
      { p: "mp-cool-pet-body-pet-cat-bella", t: "A rainha da casa", l: L("✨ Novidade: Body Splash para Gatos!\nPresente para a rainha da casa: Bicho Cool Bella, body splash para gatas. 👑 Quantos gatos mandam aí?") },
      { p: "mp-cool-pet-body-pet-dog-lord", t: "Cão ou gato?", l: L("✨ Body Splash para Cães e Gatos!\nAposta feita: quem abre o presente primeiro, o cachorro ou o gato? 🎁🐶🐱 Bicho Cool tem versão para os dois. Comenta o seu palpite!") }
    ],
    "magico": [
      { p: "mp-magico-redutor-magico-redutor-de-odores", t: "Visita chegando", l: L("Onde fica a caixa de areia quando chega visita? 😸\nVisita nenhuma precisa descobrir onde fica o banheiro do gato. O Mágico Redutor de Odores é para a caixa de areia.") },
      { p: "mp-magico-redutor-magico-redutor-de-odores", t: "Calor", l: L("No calor o cheiro aparece mais. 😺\nLimpe com frequência, deixe o cantinho arejado e use o Mágico Redutor de Odores na caixa de areia.") }
    ],
    "disfarca": [
      { p: "mp-disfarca-frances-disfarca-frances", t: "Patinhas na volta", l: L("Quem limpa essas patinhas antes do tapete? 😅\nChoveu, o passeio aconteceu mesmo assim e o tapete branco está ali esperando. Disfarça Francês com pano ou papel-toalha nas patinhas antes de entrar.") },
      { p: "mp-disfarca-frances-disfarca-frances", t: "Entre os banhos", l: L("Produto da semana: Disfarça Francês. 🐾\nPara limpar patinhas e pelos entre os banhos, com pano ou papel-toalha. Areia, grama, terra: nada de lembrança do passeio no sofá.") }
    ],
    "cosmeticos": [
      { p: "bio-cosmeticos-pet-shampoo-filhotes", t: "Dia de banho", l: L("Dia de banho: paz ou negociação? 🛁\nÁgua morninha, toalha macia e o Shampoo Filhotes da Linha Pet Bio Florais, com fragrância de jabuticaba e vanilla.") },
      { p: "bio-cosmeticos-pet-perfume-spray-filhotes", t: "Cheirinho depois do banho", l: L("Quem aí ganha elogio depois do banho? 😻\nPara fechar com cheirinho: Perfume Spray da Linha Pet Bio Florais. Borrife no pelo, longe dos olhos, sem excessos.") },
      { p: "bio-cosmeticos-pet-spray-spray-desembaracante", t: "Pelo sem nó", l: L("Escovar também é carinho. 🪮\nO Spray Desembaraçante da Linha Pet Bio Florais desembaraça, perfuma e deixa o pelo macio e com brilho, pronto para o colo.") }
    ],
    "snack-flowers": [
      { p: "mp-snack-flowers-snack-flower-filhotes", t: "Ceia de Natal", l: L("O que ele ganha na hora da ceia? 🍗🚫\nComida de gente fica fora do alcance. Para o pet participar, petisco feito para ele: Snack Flower Filhotes. Petisco: não substitui o médico veterinário.") },
      { p: "mp-snack-flowers-snack-flower-medo", t: "Dia quente em casa", l: L("Dia quente demais para sair? 👃🦴\nEsconda petiscos pela sala e deixe o nariz trabalhar. Snack Flower Medo, 40 g. Petisco: não substitui o médico veterinário.") },
      { p: "mp-snack-flowers-snack-flower-ansiedade", t: "Truque novo", l: L("Qual truque ele faz por um petisco? 🦴\nFim de semana é boa hora para ensinar um truque novo, com paciência e recompensa. Snack Flower Ansiedade. Petisco: não substitui o médico veterinário.") }
    ],
    "the-cat-colty": [
      { p: "mp-the-cat-colty-banho-a-seco", t: "Visita de fim de ano", l: L("Seu gato recebe visita ou some? 😻\nEntre um banho e outro, o Banho a Seco The Cat & Colty ajuda na limpeza e no cheirinho, sem água.") },
      { p: "mp-the-cat-colty-shampoo-extra-volume", t: "Banho de gato", l: L("Dia de banho: paz ou negociação? 🛁\nToalha macia, paciência e carinho. Shampoo Extra Volume The Cat & Colty, feito para gatos.") },
      { p: "mp-the-cat-colty-condicionador-reparador-premium", t: "Escovar é carinho", l: L("Seu gato deixa escovar? ✨\nDepois do banho, o Condicionador Reparador Premium The Cat & Colty completa o cuidado da pelagem.") },
      { p: "mp-the-cat-colty-perfume-cat-nip", t: "Cheirinho no pelo", l: L("Cheirinho no pelo, colo e pôr do sol. 🌇\nPerfume Cat Nip The Cat & Colty, feito para gatos.") }
    ]
  };
})();
