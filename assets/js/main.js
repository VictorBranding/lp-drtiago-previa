var GTM_ID = "GTM-P7D3P352";

var HOSTS = ["drtiagomoura.com", "www.drtiagomoura.com"];

(function () {
  "use strict";

  var lista = document.getElementById("depo-lista");
  document.querySelectorAll(".depo__seta").forEach(function (b) {
    b.addEventListener("click", function () {
      var item = lista.querySelector("li");
      var passo = item ? item.getBoundingClientRect().width + 17 : 300;
      var fim = lista.scrollLeft + lista.clientWidth >= lista.scrollWidth - 4;
      var dir = Number(b.dataset.dir);
      if (dir > 0 && fim) lista.scrollTo({ left: 0, behavior: "smooth" });
      else if (dir < 0 && lista.scrollLeft <= 4) lista.scrollTo({ left: lista.scrollWidth, behavior: "smooth" });
      else lista.scrollBy({ left: passo * dir, behavior: "smooth" });
    });
  });

  var flutuante = document.querySelector(".flutuante");
  if (flutuante) setTimeout(function () { flutuante.classList.add("is-visivel"); }, 3000);

  (function () {
    var id = new URLSearchParams(location.search).get("secao");
    var el = id && document.getElementById(id);
    if (!el) return;
    function vai() { el.scrollIntoView({ behavior: "instant", block: "start" }); }
    if (document.readyState === "complete") vai(); else window.addEventListener("load", vai);
  })();

  document.querySelectorAll(".js-whatsapp").forEach(function (a) {
    a.addEventListener("click", function () {
      var sec = a.closest("section, header, footer");
      if (window.dataLayer) window.dataLayer.push({ event: "whatsapp_click", botao_local: (sec && sec.id) || "flutuante" });
    });
  });

  var KEY = "drtiago_cookies";
  function lerEscolha() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function carregaGTM() {
    if (!GTM_ID || HOSTS.indexOf(location.hostname) === -1) return;
    (function (w, d, s, l, i) {
      w[l] = w[l] || []; w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != "dataLayer" ? "&l=" + l : "";
      j.async = true; j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl; f.parentNode.insertBefore(j, f);
    })(window, document, "script", "dataLayer", GTM_ID);
  }

  var aviso = document.getElementById("cookies");
  var escolha = lerEscolha();
  if (escolha === "yes") carregaGTM();
  else if (!escolha && aviso) aviso.hidden = false;
  if (aviso) {
    aviso.querySelectorAll("[data-consent]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.dataset.consent;
        gravar(v);
        aviso.hidden = true;
        if (v === "yes") carregaGTM();
      });
    });
  }
})();
