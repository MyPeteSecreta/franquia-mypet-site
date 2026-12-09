# Imagens e vídeos do site (atualizado 09/12/2026 noite)
Ponha aqui os arquivos com **exatamente** estes nomes. O site troca sozinho o espaço marcado pela imagem (não precisa mexer no código).
Roteiro e prompts: `PROMPTS_B2B\MANUAL\34_VIDEOS_FRANQUIA_MYPET\ROTEIRO_SITE_LUDICO_ITEM27_09_12.md`. Originais (JPG 1600x1205): `PROMPTS_B2B\MANUAL\34_VIDEOS_FRANQUIA_MYPET\IMAGENS_MYPETSHOP_09_12`.
Mascotes (Luis, 09/12): o Pipoca (vira-lata caramelo, lenço roxo) e a gata Aliria (a Bella oficial; neste site o nome é Aliria). Os dois aparecem juntos em todas as imagens.
Tamanho: imagens .webp com até ~200 KB (1200 px no lado maior); vídeos .mp4 curtos e leves (até ~3 MB). Disco apertado: não guardar originais grandes aqui.
Nada de foto provisória (Luis, 09/12 noite): espaço sem arquivo fica escondido no site publicado.

| Arquivo | Onde aparece | O que mostra | Situação |
|---|---|---|---|
| hero-poster.webp | Início, topo | Cena 7 (cópia de cena-7-sonho-realizado) | No ar |
| cena-1-sonho.webp | Início, história parte 1 | O dono, o Pipoca e a Aliria dormem no sofá e sonham com a lojinha | No ar |
| cena-2-despertador.webp | Início, parte 2 | O despertador toca; o sonho estoura em confete | No ar |
| cena-3-anuncio.webp | Início, parte 3 | O Pipoca pula com o celular (rabo de hélice); a Aliria se surpreende | No ar |
| cena-4-mostra.webp | Início, parte 4 | No banheiro, o Pipoca mostra o celular ao dono com espuma de pasta | No ar |
| cena-5-montam.webp | Início, parte 5 | Montam a loja; Pipoca de capacete, Aliria com carimbo de pata | No ar |
| (cena 6) | Início, parte 6 | Sem imagem: são os cartões de preço, feitos no código | — |
| cena-7-sonho-realizado.webp | Início, parte 7 | Loja pronta; o dono faz toca aqui com o entregador | No ar |
| passo-escolha.webp | Início, Como funciona | Pipoca com lupa, Aliria apontando os kits | No ar |
| passo-receba.webp | Início, Como funciona | Os dois abrindo uma caixa que brilha | No ar |
| passo-venda.webp | Início, Como funciona | Pipoca com sacolinha na boca, Aliria acenando | No ar |
| passo-reponha.webp | Início, Como funciona | Pipoca com prancheta, Aliria mostrando a prateleira | No ar |
| kit-stellina.webp | Início e Kits | Pipoca de coroa de estrela e Aliria no céu estrelado | No ar |
| kit-luna.webp | Início e Kits | Aliria dormindo na lua, Pipoca ao lado | No ar |
| kit-aurora.webp | Início e Kits | Os dois se espreguiçando no jardim ao nascer do sol | No ar |
| kit-nuvem.webp | Início e Kits | Os dois sentados numa nuvem | No ar |
| kit-brisa.webp | Início e Kits | Os dois com as orelhas ao vento | No ar |
| publico-banhista.webp | Início, Para quem é | Banhista dando banho de espuma no Pipoca; Aliria nas toalhas | No ar |
| publico-tosador.webp | Início, Para quem é | Tosador com poodle de topete engraçado + Pipoca e Aliria | **FALTA**: vai ser refeito no Kling; até lá o cartão "Tosadores" aparece só com o texto |
| publico-em-casa.webp | Início, Para quem é | Moça vendendo pelo celular com os dois no sofá | No ar |
| pagina-ifood.webp | Vender pelo iFood | Pipoca pilotando a moto de entrega, Aliria na garupa (feita de `pagina-ifood-retocada.jpg`, sem emblema) | No ar |
| pagina-outras-formas.webp | Outras formas de vender | Os dois com celulares e balões de conversa | No ar |
| pagina-pedido.webp | Monte seu pedido | Pipoca empurrando o carrinho, Aliria em cima das caixas | No ar |
| pagina-perguntas.webp | Perguntas | Pipoca acenando com "?", Aliria ao lado | No ar |

## Vídeos (fora do site até existirem)
- **hero-historia.mp4** (topo do Início): hoje o topo mostra a imagem `hero-poster.webp`. Quando o filme existir, trocar no `index.html` o `data-arquivo="hero-poster.webp"` por `data-arquivo="hero-historia.mp4" data-poster="hero-poster.webp"` e voltar a classe `v16x9` se o filme for 16:9.
- **historia-completa.mp4** (Início, depois da história, com som): o espaço foi tirado (09/12 noite). Quando existir, recolocar no `index.html`, no comentário que marca o lugar: `<figure class="vaga v16x9" style="margin-top:22px" data-arquivo="historia-completa.mp4" data-som="sim" data-poster="hero-poster.webp" data-alt="A história completa em vídeo, com som"></figure>`.
