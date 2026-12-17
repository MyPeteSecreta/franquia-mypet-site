// MyPetShop: etiqueta do Google (GA4 + Google Ads) e pixel da Meta. Os IDs ficam em assets/rastreio-ids.js.
// Eventos: ver página (sozinho), clicar no WhatsApp e iniciar pedido (botão "Finalizar compra").
// ID vazio = nada carrega e nada é enviado.
(function () {
  const ids = window.MYPETSHOP_IDS || {};
  const ok = (v) => typeof v === "string" && v.trim() !== "";
  const ga4 = ok(ids.GA4), ads = ok(ids.GOOGLE_ADS), meta = ok(ids.META_PIXEL);
  const carregar = (src) => { const s = document.createElement("script"); s.async = true; s.src = src; document.head.append(s); };

  if (ga4 || ads) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    carregar("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ga4 ? ids.GA4 : ids.GOOGLE_ADS));
    window.gtag("js", new Date());
    if (ga4) window.gtag("config", ids.GA4.trim());
    if (ads) window.gtag("config", ids.GOOGLE_ADS.trim());
  }
  if (meta) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", ids.META_PIXEL.trim());
    window.fbq("track", "PageView");
  }

  // evento: "whatsapp" ou "pedido". dados: { valor, itens }
  window.mypetshopEvento = function (evento, dados) {
    dados = dados || {};
    const valor = { value: Number(dados.valor) || 0, currency: "BRL" };
    if (window.gtag) {
      if (evento === "whatsapp") {
        if (ga4) window.gtag("event", "contato_whatsapp", { pagina: location.pathname });
        if (ads && ok(ids.ADS_ROTULO_WHATSAPP)) window.gtag("event", "conversion", { send_to: ids.GOOGLE_ADS.trim() + "/" + ids.ADS_ROTULO_WHATSAPP.trim() });
      } else if (evento === "pedido") {
        if (ga4) window.gtag("event", "begin_checkout", Object.assign({ items_qtd: dados.itens || 0 }, valor));
        if (ads && ok(ids.ADS_ROTULO_PEDIDO)) window.gtag("event", "conversion", Object.assign({ send_to: ids.GOOGLE_ADS.trim() + "/" + ids.ADS_ROTULO_PEDIDO.trim() }, valor));
      }
    }
    if (window.fbq) {
      if (evento === "whatsapp") window.fbq("track", "Contact");
      else if (evento === "pedido") window.fbq("track", "InitiateCheckout", Object.assign({ num_items: dados.itens || 0 }, valor));
    }
    return ga4 || ads || meta; // true = algo foi enviado
  };

  // qualquer link do WhatsApp em qualquer página
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (a) window.mypetshopEvento("whatsapp");
  }, true);
})();
