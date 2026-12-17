// MyPetShop: cabeçalho, rodapé, pedido (localStorage) e páginas dinâmicas. Sem dependências.
(function () {
  const WHATS = "552139553713";
  // 10/12 (Luis: "não existe venda na mão, tudo pelo site"): o pagamento é no site da My Pet (mesmo Mercado Pago e Melhor Envio).
  const FINALIZAR = "https://www.mypeteme.com.br/mypetshop/finalizar";
  const MINIMO = 250, FRETE_GRATIS = 450;
  const KEY = "mypetshop_pedido";
  const KEY_CONTATO = "mypetshop_aceita_contato";
  const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const byId = Object.fromEntries((window.PRODUTOS || []).map((p) => [p.id, p]));

  // ---------- pedido ----------
  const ler = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const salvar = (c) => { localStorage.setItem(KEY, JSON.stringify(c)); atualizarContador(); };
  const totais = (c) => {
    let compra = 0, sugerido = 0, itens = 0;
    for (const [id, q] of Object.entries(c)) { const p = byId[id]; if (!p || q <= 0) continue; compra += p.compra * q; sugerido += p.sugerido * q; itens += q; }
    return { compra, sugerido, itens };
  };
  const somaKit = (k) => { const c = {}; k.itens.forEach(([id, q]) => { c[id] = (c[id] || 0) + q; }); return totais(c); };

  // ---------- layout ----------
  const pagina = document.body.dataset.pagina;
  const links = [["index.html", "Início", "inicio"], ["kits.html", "Kits", "kits"], ["monte-seu-pedido.html", "Monte seu pedido", "pedido"], ["vender-pelo-ifood.html", "Vender pelo iFood", "ifood"], ["outras-formas.html", "Outras formas", "outras"], ["perguntas.html", "Perguntas", "perguntas"], ["banco.html", "Postagens", "banco"]];
  const header = document.createElement("header");
  header.className = "topo";
  header.innerHTML = `
    <div class="faixa">Pedido mínimo ${brl(MINIMO)} · frete grátis a partir de ${brl(FRETE_GRATIS)}</div>
    <div class="topo-in">
      <a class="logo" href="index.html" aria-label="MyPetShop, início"><img src="assets/midia/logo-pipoca-aliria.webp" alt="" width="90" height="58"><span class="logo-nome">My<b>Pet</b>Shop</span></a>
      <nav id="menu">${links.map(([h, t, k]) => `<a href="${h}"${k === pagina ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
        <a class="pedido-link" href="monte-seu-pedido.html">Meu pedido <b id="contador">0</b></a></nav>
    </div>`;
  document.body.prepend(header);
  if (!document.querySelector("link[rel=icon]")) { const ic = document.createElement("link"); ic.rel = "icon"; ic.href = "assets/midia/logo-pipoca-aliria.webp"; document.head.append(ic); }
  // 10/12 (Luis, item 1): no celular, o menu vira micro botões flutuantes na parte de baixo da tela (como nos nossos sites)
  const ICONE = { inicio: "🏠", kits: "🎁", pedido: "🛒", ifood: "🛵", outras: "💬", perguntas: "❓" };
  const CURTO = { inicio: "Início", kits: "Kits", pedido: "Pedido", ifood: "iFood", outras: "Vender", perguntas: "Dúvidas" };
  const baixo = document.createElement("nav");
  baixo.className = "menu-baixo"; baixo.setAttribute("aria-label", "Menu");
  baixo.innerHTML = links.filter((l) => ICONE[l[2]]).map(([h, t, k]) => `<a href="${h}"${k === pagina ? ' aria-current="page"' : ""}><span class="ic" aria-hidden="true">${ICONE[k]}</span>${CURTO[k]}${k === "pedido" ? '<b class="contador">0</b>' : ""}</a>`).join("");
  document.body.append(baixo);
  // formas de pagamento (item 6): o pagamento no site da My Pet cobra exatamente isto (Pix 5% nos produtos; cartão 3x só a partir de R$ 350).
  const PAGTO = '<p class="pagamento"><span aria-hidden="true">💳</span> <b>5% de desconto no Pix</b> · cartão em até 3x a partir de R$ 350</p>';
  document.querySelectorAll("[data-pagamento]").forEach((el) => { el.innerHTML = PAGTO; });
  // 17/12 (Luis): 1º Pedido Sem Medo (troca em até 90 dias, produto em perfeito estado, sem devolução de dinheiro) + brinde de frascos de demonstração no 1º pedido.
  const SEM_MEDO = `
    <h3><span aria-hidden="true">🛡️</span> 1º Pedido Sem Medo</h3>
    <p>No seu primeiro pedido, se algum produto não sair, você <b>troca por outro do catálogo em até 90 dias</b>. O produto precisa estar em perfeito estado. É troca por produto, sem devolução de dinheiro.</p>
    <h3><span aria-hidden="true">🎁</span> Brinde no 1º pedido</h3>
    <p>Junto com a compra, você recebe <b>frascos de demonstração de brinde</b>, para o cliente ver e sentir o cheiro.</p>
    <p class="nota">Regras completas em <a href="perguntas.html">Perguntas</a>.</p>`;
  document.querySelectorAll("[data-sem-medo]").forEach((el) => { el.innerHTML = SEM_MEDO; });

  const footer = document.createElement("footer");
  footer.className = "rodape";
  footer.innerHTML = `
    <p class="logo-rodape"><img src="assets/midia/logo-pipoca-aliria.webp" alt="" width="72" height="46"><strong>MyPetShop</strong></p>
    <p>Produtos My Pet &amp; Me e Bio Florais para revenda. <a href="banco.html">Imagens e postagens prontas</a></p>
    <p>Atendimento pelo WhatsApp: <a href="https://wa.me/${WHATS}" target="_blank" rel="noopener">(21) 3955-3713</a></p>
    <p class="aviso">As condições do iFood e de outras plataformas são definidas por elas, podem variar por região e mudar sem aviso. Confira sempre direto com a plataforma antes de começar. Não garantimos vendas nem ganhos. Os produtos são para o cuidado e o bem-estar do dia a dia do pet e não substituem o veterinário.</p>
    <p class="aviso"><a href="privacidade.html">Política de privacidade</a> · <a href="#" data-cookies-abrir>Escolher cookies</a></p>
    <p class="aviso">Pharma e Natural · CNPJ 27.707.550/0001-00</p>`;
  document.body.append(footer);

  // ---------- espaços de imagem e vídeo (item 27b, 09/12) ----------
  // <figure class="vaga" data-arquivo="nome.webp" data-desc="o que vai aqui"> mostra um espaço marcado.
  // Quando o arquivo existir em assets/midia/, o espaço vira a imagem (ou o vídeo, se terminar em .mp4).
  const MIDIA = "assets/midia/";
  // 09/12 (Luis aprovou): no site publicado, espaço sem arquivo fica ESCONDIDO; o texto interno só aparece no teste local.
  // 09/12 noite (Luis): imagens oficiais do Pipoca e da Aliria em todos os espaços; nada de foto provisória.
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]publico/.test(location.search); // ?publico = ver como o público
  function prepararVagas(raiz) {
    raiz.querySelectorAll(".vaga[data-arquivo]:not([data-pronta])").forEach((v) => {
      v.dataset.pronta = "1";
      const arq = v.dataset.arquivo, desc = v.dataset.desc || "", video = /.mp4$/.test(arq);
      if (LOCAL) {
        const txt = document.createElement("figcaption");
        txt.className = "vaga-txt";
        txt.innerHTML = `Espaço ${video ? "do vídeo" : "da imagem"}<b>assets/midia/${arq}</b>${desc}`;
        v.append(txt);
      } else v.classList.add("vaga-oculta");
      if (video) {
        const vid = document.createElement("video");
        const comSom = v.dataset.som === "sim";
        vid.muted = !comSom; vid.playsInline = true; vid.preload = "metadata";
        if (comSom) vid.controls = true; else { vid.loop = true; vid.autoplay = true; }
        if (v.dataset.poster) vid.poster = MIDIA + v.dataset.poster;
        vid.setAttribute("aria-label", v.dataset.alt || desc);
        vid.addEventListener("loadeddata", () => { v.classList.add("cheia"); v.prepend(vid); }, { once: true });
        vid.src = MIDIA + arq;
      } else {
        const img = new Image();
        img.alt = v.dataset.alt || "";
        img.onload = () => { v.classList.add("cheia"); v.prepend(img); };
        img.src = MIDIA + arq;
      }
    });
  }
  // desenho de cada kit (roteiro da pasta 34): 1 mascote por kit, ligado ao nome
  // 09/12 noite: o que cada imagem oficial mostra (Pipoca e Aliria juntos em todas)
  const KIT_DESENHO = {
    stellina: "O Pipoca de coroa de estrela e a Aliria num céu estrelado.",
    luna: "A Aliria dormindo numa lua crescente e o Pipoca sentado ao lado.",
    aurora: "O Pipoca e a Aliria se espreguiçando num jardim florido ao nascer do sol.",
    nuvem: "O Pipoca e a Aliria sentados numa nuvem fofinha no céu azul.",
    brisa: "O Pipoca e a Aliria sorrindo com as orelhas ao vento.",
  };
  const vagaKit = (k) => { const d = KIT_DESENHO[k.slug] || "O Pipoca e a Aliria."; return `<figure class="vaga" data-arquivo="kit-${k.slug}.webp" data-alt="${d.replace(/\.$/, "")}" data-desc="${d}"></figure>`; };

  // quadro de marketing lúdico na vaga do 5º kit (item 27d): a grade tem 3 por fileira e 5 kits
  const QUADRO = `<aside class="quadro-mkt">
      <figure class="vaga fundo-cor" data-arquivo="quadro-marketing.webp" data-alt="Pipoca e Aliria batendo a pata" data-desc="Pipoca e Aliria batendo a pata (logo aprovado)."></figure>
      <p class="fala">Psiu! Dica da Pipoca e da Aliria</p>
      <h3>Vitrine bonita vende mais</h3>
      <ul><li>Tire foto do kit arrumadinho e poste no status do WhatsApp.</li><li>Deixe um produto aberto para o cliente sentir o cheiro.</li><li>Conte para cada cliente do banho que agora você vende.</li></ul>
      <a class="btn" href="banco.html">Fotos e postagens prontas</a>
    </aside>`;
  const comQuadro = (lista) => { const l = lista.slice(); l.splice(4, 0, QUADRO); return l; };

  // resumo do que vem no kit, por linha (item 2, Luis 10/12)
  const nomeLinha = (l) => { const L = (window.LINHAS || []).find((x) => x.linha === l); return (L && L.titulo) || l; };
  const conteudoKit = (k) => { const g = {}; k.itens.forEach(([id, q]) => { const l = nomeLinha(byId[id].linha); g[l] = (g[l] || 0) + q; }); return Object.entries(g).map(([l, q]) => `${q} ${l}`).join(" · "); };
  function atualizarContador() { const n = totais(ler()).itens; document.querySelectorAll("#contador, .contador").forEach((el) => { el.textContent = n; }); }
  atualizarContador();

  // ---------- kits ----------
  const listaKits = document.getElementById("lista-kits");
  if (listaKits && window.KITS) {
    listaKits.innerHTML = comQuadro(window.KITS.map((k) => {
      const t = somaKit(k);
      const grupos = k.itens.map(([id, q]) => `<li><b>${q}×</b> ${byId[id].nome}</li>`).join("");
      return `<article class="kit" id="${k.slug}">
        ${vagaKit(k)}
        <p class="tag">${k.tag}</p><h2>${k.nome}</h2><p>${k.para}</p><p class="conteudo"><b>Vem no kit:</b> ${conteudoKit(k)}</p>
        <div class="precos"><div><small>Você paga</small><strong>${brl(t.compra)}</strong></div><div><small>Pelo preço sugerido</small><strong>${brl(t.sugerido)}</strong></div><div><small>Itens</small><strong>${t.itens}</strong></div></div>
        ${t.compra >= FRETE_GRATIS ? '<p class="ok">Frete grátis</p>' : t.compra >= MINIMO ? "" : '<p class="alerta">Abaixo do pedido mínimo: complete em Monte seu pedido.</p>'}
        ${k.aviso ? `<p class="alerta">${k.aviso}</p>` : ""}
        <details${location.hash === "#" + k.slug ? " open" : ""}><summary>Ver a lista completa do kit</summary><ul>${grupos}</ul></details>
        <button class="btn" data-kit="${k.slug}">Colocar este kit no meu pedido</button>
      </article>`;
    })).join("");
    listaKits.addEventListener("click", (e) => {
      const slug = e.target.dataset.kit; if (!slug) return;
      const k = window.KITS.find((x) => x.slug === slug); const c = ler();
      k.itens.forEach(([id, q]) => { c[id] = (c[id] || 0) + q; }); salvar(c);
      location.href = "monte-seu-pedido.html#resumo";
    });
  }
  const destaqueKits = document.getElementById("destaque-kits");
  if (destaqueKits && window.KITS) {
    destaqueKits.innerHTML = comQuadro(window.KITS.map((k) => { const t = somaKit(k); return `<a class="card" href="kits.html#${k.slug}">${vagaKit(k)}<p class="tag">${k.tag}</p><h3>${k.nome}</h3><p class="conteudo"><b>${t.itens} itens:</b> ${conteudoKit(k)}</p><p class="preco">${brl(t.compra)}</p><span class="ver-kit">Ver o que vem no kit →</span></a>`; })).join("");
  }

  // ---------- aprenda sobre a linha (item 27d) ----------
  const aprenda = document.getElementById("aprenda");
  if (aprenda && window.LINHAS) {
    const slug = new URLSearchParams(location.search).get("l");
    const L = window.LINHAS.find((x) => x.slug === slug) || window.LINHAS[0];
    const ps = window.PRODUTOS.filter((p) => p.linha === L.linha);
    const faixa = (k) => { const v = ps.map((p) => p[k]); const a = Math.min(...v), b = Math.max(...v); return a === b ? brl(a) : `${brl(a)} a ${brl(b)}`; };
    document.title = `Aprenda sobre ${L.titulo || L.linha} · MyPetShop`;
    // endereço oficial de cada linha (publicação 09/12): um por linha, igual ao sitemap.xml
    const urlLinha = `https://mypetshop.net.br/linha.html?l=${L.slug}`;
    const meta = (tag, attr, val, prop) => { let el = document.head.querySelector(`${tag}[${attr}="${val}"]`); if (!el) { el = document.createElement(tag); el.setAttribute(attr, val); document.head.appendChild(el); } el.setAttribute(prop, urlLinha); };
    meta("link", "rel", "canonical", "href"); meta("meta", "property", "og:url", "content");
    aprenda.innerHTML = `
      <p class="tag">${L.marca}</p>
      <h1>Aprenda sobre ${L.titulo || L.linha}</h1>${L.titulo ? `<p>Linha ${L.linha.toUpperCase()}</p>` : ""}
      <div class="aprenda-grade">
        ${Array.isArray(L.oque) ? `<section><h2>O que é a terapia floral</h2><p>${L.oque[0]}</p></section><section><h2>O que tem na linha</h2><p>${L.oque[1]}</p></section>` : `<section><h2>O que é</h2><p>${L.oque}</p></section>`}
        <section><h2>Para quem</h2><p>${L.quem}</p></section>
        <section><h2>Como vender</h2><ul><li><b>Use nossas fotos e postagens prontas:</b> <a href="banco.html#banco-${L.slug}">baixe aqui as da linha ${L.titulo || L.linha}</a>.</li>${L.vender.map((v) => `<li>${v}</li>`).join("")}</ul></section>
        <section><h2>Na linha</h2><p><b>${ps.length}</b> ${ps.length === 1 ? "produto" : "produtos"}. Você paga <b>${faixa("compra")}</b>; preço sugerido <b>${faixa("sugerido")}</b>.</p>
          <a class="btn" href="monte-seu-pedido.html#${L.slug}">Ver os produtos e montar o pedido</a></section>
        <aside class="aprenda-mkt${Array.isArray(L.oque) ? "" : " largo"}"><img src="assets/midia/quadro-marketing.webp" alt="" width="160" height="120"><div><p class="fala">Dica da Pipoca e da Aliria</p><p>Clique em cada produto no pedido para ver a ficha com o modo de uso: é só repetir para o cliente.</p><a class="btn" href="kits.html">Ver os kits prontos</a></div></aside>
      </div>
      <p class="nota">Os produtos são para o cuidado e o bem-estar do dia a dia do pet e não substituem o veterinário.</p>`;
    document.getElementById("outras-linhas").innerHTML = window.LINHAS.filter((x) => x !== L).map((x) => `<a class="chip" href="linha.html?l=${x.slug}">${x.titulo || x.linha}</a>`).join("");
  }

  // ---------- monte seu pedido ----------
  const catalogo = document.getElementById("catalogo");
  if (catalogo) {
    const filtroMarca = document.getElementById("filtro-marca"), busca = document.getElementById("busca");
    // ordem pedida pelo Luis (27d): Flormed, Florais, Bicho Cool, Mágico e depois as demais (ordem de window.LINHAS)
    const ORDEM = (window.LINHAS || []).map((x) => x.linha);
    const pos = (l) => { const i = ORDEM.indexOf(l.split(" · ")[1]); return i < 0 ? 99 : i; };
    const linhas = [...new Set(window.PRODUTOS.map((p) => p.marca + " · " + p.linha))].sort((a, b) => pos(a) - pos(b));
    const infoLinha = (l) => (window.LINHAS || []).find((x) => x.linha === l.split(" · ")[1]);
    // 10/12 (Luis, item 20): The Cat & Colty na ordem banho a seco, shampoos, condicionador, perfumes
    const rankCat = (n) => /banho a seco/i.test(n) ? 0 : /shampoo/i.test(n) ? 1 : /condicionador/i.test(n) ? 2 : 3;
    // 10/12 (Luis, itens 18 e 19): no computador, o espaço que sobra no fim da linha vira uma propaganda leve (some no celular)
    const MKT = [
      ["Kit pronto é mais fácil", "Os kits sugeridos já vêm montados para começar.", "kits.html", "Ver os kits"],
      ["Clique no produto", "Cada produto tem a sua ficha: o que é e o modo de uso.", "#catalogo", "Ver um produto"],
      ["Venda no iFood", "Veja o passo a passo para abrir a sua loja.", "vender-pelo-ifood.html", "Como vender"],
      ["Vitrine bonita vende mais", "Deixe um produto aberto para o cliente sentir o cheiro.", "outras-formas.html", "Mais ideias"],
    ];
    let nMkt = 0;
    const quadroMkt = (n) => {
      const r = n % 6; if (n <= 2 || !r) return "";
      const [t, x, h, b] = MKT[nMkt++ % MKT.length], larg = 6 - r;
      return `<aside class="prod-mkt" style="grid-column:span ${larg}">${larg > 1 ? '<img src="assets/midia/quadro-marketing.webp" alt="" width="120" height="90">' : ""}<div><p class="fala">${t}</p><p>${x}</p><a href="${h}">${b} →</a></div></aside>`;
    };
    const cartao = (p, c) => `
          <div class="prod"><button class="abre-ficha" data-ficha="${p.id}" aria-label="Ver a ficha: ${p.nome}"><img src="${p.img}" alt="${p.nome}" loading="lazy" onerror="this.style.visibility='hidden'">
            <span class="nome">${p.nome}</span><span class="ver-ficha">Ver ficha e modo de uso</span></button>
            <p class="pc">Você paga <b>${brl(p.compra)}</b></p><p class="ps">Preço sugerido ${brl(p.sugerido)}</p>
            <div class="qtd"><button data-id="${p.id}" data-d="-1" aria-label="Tirar um">−</button><span>${c[p.id] || 0}</span><button data-id="${p.id}" data-d="1" aria-label="Pôr um">+</button></div>
          </div>`;
    const desenhar = () => {
      const c = ler(), m = filtroMarca.value, b = busca.value.trim().toLowerCase(); nMkt = 0;
      const blocos = linhas.filter((l) => !m || l.startsWith(m)).map((l) => {
        let ps = window.PRODUTOS.filter((p) => p.marca + " · " + p.linha === l && (!b || p.nome.toLowerCase().includes(b)));
        if (!ps.length) return null;
        if (/The Cat/.test(l)) ps = ps.slice().sort((x, y) => rankCat(x.nome) - rankCat(y.nome));
        const inf = infoLinha(l), titulo = inf && inf.titulo ? l.split(" · ")[0] + " · " + inf.titulo : l;
        return { n: ps.length, html: `<div class="linha-topo"${inf ? ` id="${inf.slug}"` : ""}><h2 class="linha">${titulo}</h2>${inf ? `<a class="aprenda-link" href="linha.html?l=${inf.slug}">Aprenda sobre ${inf.titulo || inf.linha} →</a>` : ""}</div><div class="grade">${ps.map((p) => cartao(p, c)).join("")}${quadroMkt(ps.length)}</div>` };
      }).filter(Boolean);
      // 10/12 (Luis, item 17): linhas de 1 ou 2 produtos (Mágico e Disfarça Francês) ficam lado a lado
      let html = "";
      for (let i = 0; i < blocos.length; i++) {
        const a = blocos[i], z = blocos[i + 1];
        if (a.n <= 2 && z && z.n <= 2) { html += `<div class="linhas-par"><section>${a.html}</section><section>${z.html}</section></div>`; i++; }
        else html += a.html;
      }
      catalogo.innerHTML = html;
    };
    // ficha do produto (item 15): o que é, a linha e o modo de uso (só o dos sites oficiais; sem ele, "veja no rótulo")
    const dlg = document.createElement("dialog");
    dlg.className = "ficha"; document.body.append(dlg);
    const abrirFicha = (id) => {
      const p = byId[id]; if (!p) return;
      const F = (window.FICHAS || {})[id] || {}, L = (window.LINHAS || []).find((x) => x.linha === p.linha);
      const sobreLinha = L ? (Array.isArray(L.oque) ? L.oque.join(" ") : L.oque) : "";
      const q = ler()[id] || 0;
      dlg.innerHTML = `<button class="fechar" aria-label="Fechar">×</button>
        <div class="ficha-grade"><img src="${p.img}" alt="${p.nome}"><div>
        <p class="tag">${p.marca}</p><h2>${p.nome}</h2>
        <p class="pc">Você paga <b>${brl(p.compra)}</b> · preço sugerido ${brl(p.sugerido)}</p>
        <div class="qtd"><button data-id="${p.id}" data-d="-1" aria-label="Tirar um">−</button><span>${q}</span><button data-id="${p.id}" data-d="1" aria-label="Pôr um">+</button></div></div></div>
        ${F.o ? `<h3>O que é</h3><p>${F.o}</p>` : ""}
        <h3>Modo de uso</h3><p>${F.u || "Veja o modo de uso no rótulo do produto."}</p>
        ${sobreLinha ? `<h3>Sobre a linha ${L.titulo || L.linha}</h3><p>${sobreLinha}</p><p><a href="linha.html?l=${L.slug}">Aprenda sobre a linha →</a></p>` : ""}
        <p class="nota">Os produtos são para o cuidado e o bem-estar do dia a dia do pet e não substituem o veterinário.</p>`;
      if (!dlg.open) dlg.showModal();
    };
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg || e.target.classList.contains("fechar")) return dlg.close();
      const id = e.target.dataset.id; if (!id) return;
      const c = ler(); c[id] = Math.max(0, (c[id] || 0) + Number(e.target.dataset.d)); if (!c[id]) delete c[id];
      salvar(c); desenhar(); resumo(); abrirFicha(id);
    });
    // 11/12: o +/− do cartão voltou a pôr o item na sacola (o 1f63ab0 tinha deixado só o abrir ficha neste clique)
    catalogo.addEventListener("click", (e) => {
      const f = e.target.closest(".abre-ficha"); if (f) return abrirFicha(f.dataset.ficha);
      const b = e.target.closest("button[data-id]"); if (!b) return;
      const id = b.dataset.id, c = ler(); c[id] = Math.max(0, (c[id] || 0) + Number(b.dataset.d)); if (!c[id]) delete c[id];
      salvar(c); desenhar(); resumo();
    });
    if (location.search.includes("ficha=")) setTimeout(() => abrirFicha(new URLSearchParams(location.search).get("ficha")), 50);
    filtroMarca.addEventListener("change", desenhar); busca.addEventListener("input", desenhar);

    const res = document.getElementById("resumo");
    function resumo() {
      const c = ler(), t = totais(c);
      const falta = MINIMO - t.compra, faltaFrete = FRETE_GRATIS - t.compra;
      const pct = Math.min(100, (t.compra / FRETE_GRATIS) * 100);
      const lista = Object.entries(c).filter(([id]) => byId[id]).map(([id, q]) => `<li><b>${q}×</b> ${byId[id].nome} <span>${brl(byId[id].compra * q)}</span></li>`).join("");
      res.innerHTML = `
        <h2>Meu pedido</h2>
        ${lista ? `<ul class="itens">${lista}</ul>` : "<p>Seu pedido está vazio. Escolha um kit ou os produtos abaixo.</p>"}
        <div class="precos"><div><small>Você paga</small><strong>${brl(t.compra)}</strong></div><div><small>Pelo preço sugerido</small><strong>${brl(t.sugerido)}</strong></div><div><small>Itens</small><strong>${t.itens}</strong></div></div>
        <div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="${FRETE_GRATIS}" aria-valuenow="${t.compra.toFixed(2)}"><span style="width:${pct}%"></span></div>
        <p>${falta > 0 ? `Faltam <b>${brl(falta)}</b> para o pedido mínimo.` : faltaFrete > 0 ? `Pedido mínimo atingido. Faltam <b>${brl(faltaFrete)}</b> para o frete grátis. Até lá, <b>50% de desconto no frete econômico</b>.` : "<b>Frete grátis!</b>"}</p>
        <p class="pagamento"><span aria-hidden="true">💳</span> Pague no Pix e ganhe <b>5% de desconto</b>. No cartão, parcele em até 3x a partir de R$ 350.</p>
        <div class="sem-medo">${SEM_MEDO}</div>
        <label class="permissao"><input type="checkbox" id="contato" ${localStorage.getItem(KEY_CONTATO) === "1" ? "checked" : ""}> Aceito receber novidades e ofertas da MyPetShop pelo WhatsApp e por e-mail. Posso pedir para parar quando quiser.</label>
        <div class="acoes"><button class="btn" id="enviar" ${falta > 0 ? "disabled" : ""}>Finalizar compra</button>
        ${lista ? '<button class="btn sec" id="limpar">Limpar pedido</button>' : ""}</div>
        <p class="nota">Você paga no site da My Pet &amp; Me (Mercado Pago), com cadastro e frete pelo CEP. Dúvidas: <a href="https://wa.me/${WHATS}" target="_blank" rel="noopener">WhatsApp (21) 3955-3713</a>.</p>`;
      const env = document.getElementById("enviar");
      // 10/12: "Finalizar compra" abre o pagamento no site da My Pet com o pedido (só ids e quantidades; o preço é conferido lá).
      env && env.addEventListener("click", () => {
        const itens = Object.entries(c).filter(([id, q]) => byId[id] && q > 0).map(([id, q]) => `${id}:${q}`).join(",");
        if (!itens) return;
        const ok = document.getElementById("contato");
        const destino = `${FINALIZAR}?c=${encodeURIComponent(itens)}${ok && ok.checked ? "&contato=1" : ""}`;
        // 17/12: evento "iniciar pedido" para o Google e a Meta (só se houver ID em rastreio-ids.js); espera 300 ms para o aviso sair antes de trocar de página.
        const enviou = window.mypetshopEvento && window.mypetshopEvento("pedido", { valor: t.compra, itens: t.itens });
        if (enviou) setTimeout(() => { location.href = destino; }, 300); else location.href = destino;
      });
      // 17/12 (LGPD): a caixa vem DESMARCADA; só fica marcada se a pessoa marcar. Não impede a compra.
      const cx = document.getElementById("contato");
      cx && cx.addEventListener("change", () => { cx.checked ? localStorage.setItem(KEY_CONTATO, "1") : localStorage.removeItem(KEY_CONTATO); });
      const lim = document.getElementById("limpar");
      lim && lim.addEventListener("click", () => { salvar({}); desenhar(); resumo(); });
    }
    desenhar(); resumo();
    if (location.hash) { const alvo = document.getElementById(location.hash.slice(1)); alvo && alvo.scrollIntoView(); }
  }

  // ---------- banco de imagens e postagens (10/12, Rodada 2) ----------
  const banco = document.getElementById("banco");
  if (banco && window.BANCO && window.LINHAS) {
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const nomeArq = (p, i) => `${p.id}${i ? "-post-" + i : ""}.${(p.img.split("?")[0].split(".").pop() || "jpg").toLowerCase()}`;
    const botaoBaixar = (p, i) => `<button class="btn sec baixar" data-src="${p.img}" data-nome="${nomeArq(p, i)}">Baixar imagem</button>`;
    document.getElementById("banco-indice").innerHTML = window.LINHAS.map((L) => `<a class="chip" href="#banco-${L.slug}">${L.titulo || L.linha}</a>`).join("");
    banco.innerHTML = window.LINHAS.map((L) => {
      const posts = window.BANCO[L.slug] || [];
      const fotos = window.PRODUTOS.filter((p) => p.linha === L.linha);
      return `<section class="banco-linha" id="banco-${L.slug}">
        <h2 class="linha">${L.titulo || L.linha}</h2>
        <h3>Postagens prontas (${posts.length})</h3>
        <div class="banco-posts">${posts.map((x, i) => { const p = byId[x.p]; if (!p) return ""; return `<article class="banco-post">
          <img src="${p.img}" alt="${esc(p.nome)}" loading="lazy" width="300" height="300">
          <p class="fala">${esc(x.t)}</p>
          <pre class="legenda">${esc(x.l)}</pre>
          <div class="acoes">${botaoBaixar(p, i + 1)}<button class="btn copiar">Copiar legenda</button></div>
        </article>`; }).join("")}</div>
        <h3>Fotos dos produtos (${fotos.length})</h3>
        <div class="banco-fotos">${fotos.map((p) => `<figure><img src="${p.img}" alt="${esc(p.nome)}" loading="lazy" width="160" height="160"><figcaption>${esc(p.nome)}</figcaption>${botaoBaixar(p, 0)}</figure>`).join("")}</div>
        <p><a href="linha.html?l=${L.slug}">Aprenda sobre ${L.titulo || L.linha} →</a></p>
      </section>`;
    }).join("");
    banco.addEventListener("click", async (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.classList.contains("copiar")) {
        const t = b.closest(".banco-post").querySelector(".legenda").textContent;
        try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement("textarea"); a.value = t; document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); }
        b.textContent = "Legenda copiada ✓"; setTimeout(() => { b.textContent = "Copiar legenda"; }, 2000);
      }
      if (b.classList.contains("baixar")) {
        // as fotos ficam nos sites da My Pet e da Bio (liberadas para outro site ler); se o download falhar, abre a foto em outra aba
        try {
          const r = await fetch(b.dataset.src); if (!r.ok) throw 0;
          const url = URL.createObjectURL(await r.blob()), a = document.createElement("a");
          a.href = url; a.download = b.dataset.nome; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000);
        } catch { window.open(b.dataset.src, "_blank", "noopener"); }
      }
    });
  }
  prepararVagas(document);
})();
