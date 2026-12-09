// MyPetShop: cabeçalho, rodapé, pedido (localStorage) e páginas dinâmicas. Sem dependências.
(function () {
  const WHATS = "552139553713";
  const MINIMO = 250, FRETE_GRATIS = 450;
  const KEY = "mypetshop_pedido";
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
  const links = [["index.html", "Início", "inicio"], ["kits.html", "Kits", "kits"], ["monte-seu-pedido.html", "Monte seu pedido", "pedido"], ["vender-pelo-ifood.html", "Vender pelo iFood", "ifood"], ["outras-formas.html", "Outras formas de vender", "outras"], ["perguntas.html", "Perguntas", "perguntas"]];
  const header = document.createElement("header");
  header.className = "topo";
  header.innerHTML = `
    <div class="faixa">Pedido mínimo ${brl(MINIMO)} · frete grátis a partir de ${brl(FRETE_GRATIS)}</div>
    <div class="topo-in">
      <a class="logo" href="index.html" aria-label="MyPetShop, início"><img src="assets/midia/logo-pipoca-aliria.webp" alt="" width="90" height="58"><span class="logo-nome">My<b>Pet</b>Shop</span></a>
      <button class="menu-btn" aria-expanded="false" aria-controls="menu">Menu</button>
      <nav id="menu">${links.map(([h, t, k]) => `<a href="${h}"${k === pagina ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
        <a class="pedido-link" href="monte-seu-pedido.html">Meu pedido <b id="contador">0</b></a></nav>
    </div>`;
  document.body.prepend(header);
  if (!document.querySelector("link[rel=icon]")) { const ic = document.createElement("link"); ic.rel = "icon"; ic.href = "assets/midia/logo-pipoca-aliria.webp"; document.head.append(ic); }
  header.querySelector(".menu-btn").addEventListener("click", (e) => { const n = header.querySelector("nav"); const o = n.classList.toggle("aberto"); e.target.setAttribute("aria-expanded", o); });

  const footer = document.createElement("footer");
  footer.className = "rodape";
  footer.innerHTML = `
    <p class="logo-rodape"><img src="assets/midia/logo-pipoca-aliria.webp" alt="" width="72" height="46"><strong>MyPetShop</strong></p>
    <p>Produtos My Pet &amp; Me e Bio Florais para revenda.</p>
    <p>Atendimento pelo WhatsApp: <a href="https://wa.me/${WHATS}" target="_blank" rel="noopener">(21) 3955-3713</a></p>
    <p class="aviso">As condições do iFood e de outras plataformas são definidas por elas, podem variar por região e mudar sem aviso. Confira sempre direto com a plataforma antes de começar. Não garantimos vendas nem ganhos. Os produtos são para o cuidado e o bem-estar do dia a dia do pet e não substituem o veterinário.</p>
    <p class="aviso">Pharma e Natural · CNPJ 27.707.550/0001-00</p>`;
  document.body.append(footer);

  // ---------- espaços de imagem e vídeo (item 27b, 09/12) ----------
  // <figure class="vaga" data-arquivo="nome.webp" data-desc="o que vai aqui"> mostra um espaço marcado.
  // Quando o arquivo existir em assets/midia/, o espaço vira a imagem (ou o vídeo, se terminar em .mp4).
  const MIDIA = "assets/midia/";
  // 09/12 (Luis aprovou): no site publicado, espaço sem arquivo fica ESCONDIDO; o texto interno só aparece no teste local.
  // Enquanto a arte dos mascotes não existe, alguns espaços usam fotos reais que já estão no site da My Pet.
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]publico/.test(location.search); // ?publico = ver como o público
  const MP = "https://www.mypeteme.com.br/";
  const FOTO_REAL = {
    "hero-historia.mp4": [MP + "mascotes/hero/vidro/poster/pets-glass-poster.webp", "Um cachorro e um gato juntos, olhando para a frente"],
    "kit-stellina.webp": [MP + "Cards/DisfarcaFrances/DisfarcaFrances2.webp", "Cachorro com o Disfarça Francês, da My Pet & Me"],
    "kit-luna.webp": [MP + "Cards/BanhoASeco/BanhoASeco.webp", "Gato com o Banho a Seco The Cat & Colty"],
    "kit-aurora.webp": [MP + "Cards/DisfarcaFrances/DisfarcaFrances.webp", "Cachorro enrolado na toalha com o Disfarça Francês"],
    "kit-nuvem.webp": [MP + "Cards/BichoCool/kitten.webp", "Body splash Bicho Cool Kitten, para gatos"],
    "kit-brisa.webp": [MP + "Cards/BichoCool/lord.webp", "Body splash Bicho Cool Lord, para cães"],
    "publico-banhista.webp": [MP + "Cards/BanhoASeco/Marketing.webp", "Tutora com gato usando o Banho a Seco"],
    "publico-em-casa.webp": [MP + "Cards/DisfarcaFrances/Marketing2.webp", "Tutora em casa com o cachorro no colo"],
    "pagina-pedido.webp": [MP + "mascotes/Flormed/MascoteFreteB2B.webp", "Mascotes da My Pet & Me: frete grátis a partir de R$ 450"],
  };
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
      const usarFotoReal = () => {
        const f = FOTO_REAL[arq]; if (!f || v.classList.contains("cheia")) return;
        const img = new Image(); img.alt = f[1];
        img.onload = () => { v.classList.add("cheia", "foto-real"); v.prepend(img); };
        img.src = f[0];
      };
      if (video) {
        const vid = document.createElement("video");
        const comSom = v.dataset.som === "sim";
        vid.muted = !comSom; vid.playsInline = true; vid.preload = "metadata";
        if (comSom) vid.controls = true; else { vid.loop = true; vid.autoplay = true; }
        if (v.dataset.poster) vid.poster = MIDIA + v.dataset.poster;
        vid.setAttribute("aria-label", v.dataset.alt || desc);
        vid.addEventListener("loadeddata", () => { v.classList.add("cheia"); v.prepend(vid); }, { once: true });
        vid.addEventListener("error", usarFotoReal, { once: true });
        vid.src = MIDIA + arq;
      } else {
        const img = new Image();
        img.alt = v.dataset.alt || "";
        img.onload = () => { v.classList.add("cheia"); v.prepend(img); };
        img.onerror = usarFotoReal;
        img.src = MIDIA + arq;
      }
    });
  }
  // desenho de cada kit (roteiro da pasta 34): 1 mascote por kit, ligado ao nome
  const KIT_DESENHO = {
    stellina: "Filhotinho com tiara de estrela.",
    luna: "Gatinha dormindo numa lua.",
    aurora: "Cão se espreguiçando ao nascer do sol.",
    nuvem: "Cão branco e fofo como uma nuvem.",
    brisa: "Cão com as orelhas ao vento, ao lado de um galão genérico.",
  };
  const vagaKit = (k) => `<figure class="vaga" data-arquivo="kit-${k.slug}.webp" data-alt="Mascote do ${k.nome}" data-desc="${KIT_DESENHO[k.slug] || "Mascote do kit."}"></figure>`;

  // quadro de marketing lúdico na vaga do 5º kit (item 27d): a grade tem 3 por fileira e 5 kits
  const QUADRO = `<aside class="quadro-mkt">
      <figure class="vaga" data-arquivo="quadro-marketing.webp" data-alt="Pipoca e Aliria batendo a pata" data-desc="Pipoca e Aliria batendo a pata (logo aprovado)."></figure>
      <p class="fala">Psiu! Dica da Pipoca e da Aliria</p>
      <h3>Vitrine bonita vende mais</h3>
      <ul><li>Tire foto do kit arrumadinho e poste no status do WhatsApp.</li><li>Deixe um produto aberto para o cliente sentir o cheiro.</li><li>Conte para cada cliente do banho que agora você vende.</li></ul>
      <a class="btn" href="outras-formas.html">Mais ideias para vender</a>
    </aside>`;
  const comQuadro = (lista) => { const l = lista.slice(); l.splice(4, 0, QUADRO); return l; };

  function atualizarContador() { const el = document.getElementById("contador"); if (el) el.textContent = totais(ler()).itens; }
  atualizarContador();

  // ---------- kits ----------
  const listaKits = document.getElementById("lista-kits");
  if (listaKits && window.KITS) {
    listaKits.innerHTML = comQuadro(window.KITS.map((k) => {
      const t = somaKit(k);
      const grupos = k.itens.map(([id, q]) => `<li><b>${q}×</b> ${byId[id].nome}</li>`).join("");
      return `<article class="kit" id="${k.slug}">
        ${vagaKit(k)}
        <p class="tag">${k.tag}</p><h2>${k.nome}</h2><p>${k.para}</p>
        <div class="precos"><div><small>Você paga</small><strong>${brl(t.compra)}</strong></div><div><small>Pelo preço sugerido</small><strong>${brl(t.sugerido)}</strong></div><div><small>Itens</small><strong>${t.itens}</strong></div></div>
        ${t.compra >= FRETE_GRATIS ? '<p class="ok">Frete grátis</p>' : t.compra >= MINIMO ? "" : '<p class="alerta">Abaixo do pedido mínimo: complete em Monte seu pedido.</p>'}
        ${k.aviso ? `<p class="alerta">${k.aviso}</p>` : ""}
        <details><summary>Ver o que vem no kit</summary><ul>${grupos}</ul></details>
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
    destaqueKits.innerHTML = comQuadro(window.KITS.map((k) => { const t = somaKit(k); return `<a class="card" href="kits.html#${k.slug}">${vagaKit(k)}<p class="tag">${k.tag}</p><h3>${k.nome}</h3><p>${t.itens} itens</p><p class="preco">${brl(t.compra)}</p></a>`; })).join("");
  }

  // ---------- aprenda sobre a linha (item 27d) ----------
  const aprenda = document.getElementById("aprenda");
  if (aprenda && window.LINHAS) {
    const slug = new URLSearchParams(location.search).get("l");
    const L = window.LINHAS.find((x) => x.slug === slug) || window.LINHAS[0];
    const ps = window.PRODUTOS.filter((p) => p.linha === L.linha);
    const faixa = (k) => { const v = ps.map((p) => p[k]); const a = Math.min(...v), b = Math.max(...v); return a === b ? brl(a) : `${brl(a)} a ${brl(b)}`; };
    document.title = `Aprenda sobre ${L.linha} · MyPetShop`;
    // endereço oficial de cada linha (publicação 09/12): um por linha, igual ao sitemap.xml
    const urlLinha = `https://mypetshop.net.br/linha.html?l=${L.slug}`;
    const meta = (tag, attr, val, prop) => { let el = document.head.querySelector(`${tag}[${attr}="${val}"]`); if (!el) { el = document.createElement(tag); el.setAttribute(attr, val); document.head.appendChild(el); } el.setAttribute(prop, urlLinha); };
    meta("link", "rel", "canonical", "href"); meta("meta", "property", "og:url", "content");
    aprenda.innerHTML = `
      <p class="tag">${L.marca}</p>
      <h1>Aprenda sobre ${L.linha}</h1>
      <div class="aprenda-grade">
        <section><h2>O que é</h2><p>${L.oque}</p></section>
        <section><h2>Para quem</h2><p>${L.quem}</p></section>
        <section><h2>Como vender</h2><ul>${L.vender.map((v) => `<li>${v}</li>`).join("")}</ul></section>
        <section><h2>Na linha</h2><p><b>${ps.length}</b> ${ps.length === 1 ? "produto" : "produtos"}. Você paga <b>${faixa("compra")}</b>; preço sugerido <b>${faixa("sugerido")}</b>.</p>
          <a class="btn" href="monte-seu-pedido.html#${L.slug}">Ver os produtos e montar o pedido</a></section>
      </div>
      <p class="nota">Os produtos são para o cuidado e o bem-estar do dia a dia do pet e não substituem o veterinário.</p>`;
    document.getElementById("outras-linhas").innerHTML = window.LINHAS.filter((x) => x !== L).map((x) => `<a class="chip" href="linha.html?l=${x.slug}">${x.linha}</a>`).join("");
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
    const desenhar = () => {
      const c = ler(), m = filtroMarca.value, b = busca.value.trim().toLowerCase();
      catalogo.innerHTML = linhas.filter((l) => !m || l.startsWith(m)).map((l) => {
        const ps = window.PRODUTOS.filter((p) => p.marca + " · " + p.linha === l && (!b || p.nome.toLowerCase().includes(b)));
        if (!ps.length) return "";
        const inf = infoLinha(l);
        return `<div class="linha-topo"${inf ? ` id="${inf.slug}"` : ""}><h2 class="linha">${l}</h2>${inf ? `<a class="aprenda-link" href="linha.html?l=${inf.slug}">Aprenda sobre ${inf.linha} →</a>` : ""}</div><div class="grade">${ps.map((p) => `
          <div class="prod"><img src="${p.img}" alt="${p.nome}" loading="lazy" onerror="this.style.visibility='hidden'">
            <p class="nome">${p.nome}</p>
            <p class="pc">Você paga <b>${brl(p.compra)}</b></p><p class="ps">Preço sugerido ${brl(p.sugerido)}</p>
            <div class="qtd"><button data-id="${p.id}" data-d="-1" aria-label="Tirar um">−</button><span>${c[p.id] || 0}</span><button data-id="${p.id}" data-d="1" aria-label="Pôr um">+</button></div>
          </div>`).join("")}</div>`;
      }).join("");
    };
    catalogo.addEventListener("click", (e) => {
      const id = e.target.dataset.id; if (!id) return;
      const c = ler(); c[id] = Math.max(0, (c[id] || 0) + Number(e.target.dataset.d)); if (!c[id]) delete c[id];
      salvar(c); desenhar(); resumo();
    });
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
        <p>${falta > 0 ? `Faltam <b>${brl(falta)}</b> para o pedido mínimo.` : faltaFrete > 0 ? `Pedido mínimo atingido. Faltam <b>${brl(faltaFrete)}</b> para o frete grátis.` : "<b>Frete grátis!</b>"}</p>
        <div class="acoes"><button class="btn" id="enviar" ${falta > 0 ? "disabled" : ""}>Enviar pedido pelo WhatsApp</button>
        ${lista ? '<button class="btn sec" id="limpar">Limpar pedido</button>' : ""}</div>
        <p class="nota">O pedido vai pelo WhatsApp de atendimento: a equipe confirma os produtos, o frete e a forma de pagamento.</p>`;
      const env = document.getElementById("enviar");
      env && env.addEventListener("click", () => {
        const linhasTxt = Object.entries(c).filter(([id]) => byId[id]).map(([id, q]) => `${q}x ${byId[id].nome}`).join("\n");
        const txt = `Olá! Quero fazer este pedido MyPetShop:\n${linhasTxt}\nTotal: ${brl(t.compra)}`;
        window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
      });
      const lim = document.getElementById("limpar");
      lim && lim.addEventListener("click", () => { salvar({}); desenhar(); resumo(); });
    }
    desenhar(); resumo();
    if (location.hash) { const alvo = document.getElementById(location.hash.slice(1)); alvo && alvo.scrollIntoView(); }
  }
  prepararVagas(document);
})();
