# MyPetShop: o que falta e de quem depende
Site novo montado em 05/12/2026 pela janela Construção Site Franquia My Pet. **Testado só no computador (localhost).** Nada foi publicado: não há GitHub, Vercel nem domínio.

## O que está pronto (6 páginas)
- **Início:** chamada "Tenha seu pet shop com um micro mínimo investimento", como funciona e os kits em destaque.
- **Kits:** Stellina, Luna, Aurora, Nuvem e Brisa, com o botão "Colocar este kit no meu pedido".
- **Monte seu pedido:** 80 produtos (31 da My Pet e 49 da linha pet da Bio), com foto, "Você paga" e "Preço sugerido". Tem filtro por marca, busca, botões de mais e menos, a barra do pedido mínimo (R$ 250) e do frete grátis (R$ 450), e o envio do pedido pelo WhatsApp (21) 3955-3713.
- **Vender pelo iFood:** passo a passo, MEI exigido pelo iFood e o aviso de conferir as condições da sua região.
- **Outras formas de vender:** WhatsApp, amigos, clientes do banho e outras plataformas.
- **Perguntas:** sem taxa para participar, mínimo, MEI, sem promessa de ganho nem de saúde.

## O que foi conferido
- **Produtos e preço sugerido (= preço do site):** feeds no ar da My Pet e da Bio em 05/12.
- **Contas dos kits e do pedido:** testadas no navegador. Kits: Stellina R$ 455,50, Luna R$ 954,80, Aurora R$ 1.940,90, Nuvem R$ 466,10 e Brisa R$ 216,70 (abaixo do mínimo, com aviso).
- **Celular:** nada sai da tela, 2 produtos por linha.
- **Texto:** não há "franquia" nem "sem burocracia" no texto público.

## O que NÃO foi conferido
- **Preço de compra (tabela B2B), reconferido em 08/12:** a Bio calcula o preço de lojista no código: floral (em gotas, dose única, de ambiente, Snack Floral, Virtudes) = R$ 19,90 fixo; os demais = 55% do preço do site, terminando em ,90. Os 80 produtos do site batem com essa regra e com o preço, o estoque (todos em estoque) e a falta de promoção nos feeds no ar da My Pet e da Bio em 08/12. **Falta só:** confirmar no código da My Pet (ou com o link de vendedor) que a regra dela é a mesma; o código da My Pet estava em uso por outra janela e não foi aberto.
- **Fotos:** hoje vêm dos sites da My Pet e da Bio. As da equipe da Amazon entram quando chegarem.
- **Pagamento e nota fiscal:** não existem nesta versão. O pedido sai pelo WhatsApp.

## Depende do Luis
1. **Domínios .net e .ind:** escolher o nome (mypetshop? tenhaseupetshop?), ver se está livre e registrar. Eu não consultei nem registrei nada. Atenção: o .ind.br costuma pedir CNPJ de indústria; conferir no registro.br.
2. **Nomes dos kits:** Stellina, Luna, Aurora, Nuvem e Brisa ainda são proposta.
3. **Kit Brisa:** quais galões de 5 L da Bio entram (para usar no serviço) e por qual preço.
4. **Como pagar e emitir a nota:** um carrinho só para Bio + My Pet. Hoje são sites e bancos separados: de qual empresa ou estoque sai o pedido?
5. **Push e deploy:** criar o repositório no GitHub e publicar (só o Luis).

## Depende do advogado
6. **Modelo jurídico:** confirmar que é revenda e não franquia (Lei 13.966/2019), com o nome "My Pet & Me - CIDADE" na loja do parceiro, os kits, as fotos e a área própria. Até lá, "franquia" fica só como nome interno.
7. **Regra escrita** para o parceiro usar a marca no nome da loja.

## Depende do contador e do INPI
8. **INPI:** "MyPetShop", "My Pet Shop" e os nomes dos kits, na classe de produtos e comércio pet.
9. **MEI do parceiro:** qual atividade serve para revender produtos pet e se o iFood aceita (a página do iFood fala em "CNAE no ramo alimentício").
10. **Nossa venda ao MEI:** imposto (Lucro Real), ST e nota.

## Depende do iFood e do responsável técnico
11. Se florais pet e petiscos (Snack Flower) podem ser revendidos por terceiros no app.
12. Se os produtos The Cat & Colty são indicados para gatos (Kit Nuvem).

## Como testar no computador
Na pasta `C:\Users\User\franquia-mypet-site`, rodar `node serve.mjs` e abrir http://localhost:4321. Não precisa de npm install nem de build.
