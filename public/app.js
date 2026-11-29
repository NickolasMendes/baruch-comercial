(function () {
  "use strict";

  // Instagram e Facebook colam etiquetas de rastreamento no link (utm_*, fbclid).
  // O site não usa parâmetros, então limpa a barra de endereço pra quem copiar o link levar só o endereço.
  try {
    if (location.search) history.replaceState(null, "", location.pathname + location.hash);
  } catch (e) { /* navegador sem history: o link só fica como veio */ }

  var ZAP = "5511957883541";
  var MINIMO = 3;

  // Catálogo tirado dos posts do Instagram (28/11/2026). Cores só quando apareciam no post.
  var PRODUTOS = [
    { id: "pu55", nome: "Adesivo Selante PU55 Cola Para-Brisa", emb: "Tubo 400 g", cx: 24, usos: ["parabrisa"], cores: [] },
    { id: "ms40", nome: "Adesivo Selante MS40 Premium", emb: "Tubo 400 g", cx: 24, usos: ["obra", "esquadria"], cores: ["Branco", "Cinza", "Preto"] },
    { id: "ms35", nome: "Adesivo Selante MS35 Profissional", emb: "Tubo 400 g", cx: 24, usos: ["obra", "esquadria"], cores: ["Branco", "Cinza", "Preto"] },
    { id: "msclear", nome: "Adesivo Selante MS Premium Clear", emb: "Tubo 280 g, incolor", cx: 24, usos: ["obra", "esquadria", "banheiro"], cores: [] },
    { id: "silneutro", nome: "Adesivo Silicone Neutro Premium", emb: "Tubo 250 g", cx: 24, usos: ["esquadria", "banheiro"], cores: ["Branco", "Incolor", "Preto"] },
    { id: "silesq", nome: "Adesivo Silicone Selante para Esquadrias", emb: "Tubo 250 g", cx: 24, usos: ["esquadria"], cores: [] },
    { id: "silacpre", nome: "Adesivo Silicone Acético Premium", emb: "Tubo 250 g", cx: 24, usos: ["esquadria", "banheiro"], cores: [] },
    { id: "silacpro", nome: "Silicone Acético Uso Profissional", emb: "Tubo 240 g", cx: 24, usos: ["esquadria", "banheiro"], cores: ["Branco", "Incolor", "Preto"] },
    { id: "esp500", nome: "Espuma Expansiva de Poliuretano", emb: "Spray 500 ml", cx: 12, usos: ["espuma", "obra"], cores: [] },
    { id: "esp310", nome: "Espuma Expansiva de Poliuretano", emb: "Tubo 500 ml (310 g)", cx: 12, usos: ["espuma", "obra"], cores: [] },
    { id: "esp750", nome: "Espuma Expansiva com Válvula Multiuso", emb: "Tubo 750 ml, linha profissional", cx: 12, usos: ["espuma", "obra"], cores: [] },
    { id: "limp", nome: "Limpador de Espuma de Poliuretano", emb: "Tubo 600 ml", cx: 12, usos: ["espuma"], cores: [] }
  ];

  // cor do cordão conforme o produto escolhido
  var TINTA_PADRAO = { pu55: "Preto", msclear: "Incolor", esp500: "Espuma", esp310: "Espuma", esp750: "Espuma" };
  var TINTAS = { Preto: "#23272E", Branco: "#F4F5F3", Cinza: "#8D939B", Incolor: "rgba(200, 216, 230, 0.8)", Espuma: "#E9C46A" };
  var CHAVE = "baruch-ultimo-pedido";

  // Fichas tiradas das artes da Autofix postadas no Instagram da Baruch (lidas em 28/11/2026).
  var ESPUMA = {
    serve: "Fixação, vedação, isolamento térmico e preenchimento de frestas, juntas e vãos. Ideal pra montar batentes de portas e janelas, painéis, isolantes térmicos e acústicos, instalar ar-condicionado e reparar trincas.",
    destaques: ["Não cede à pressão e não encolhe", "Resistente a solventes e derivados de petróleo"],
    cura: "Depois de curada, resiste de -30 °C a 100 °C."
  };
  var FICHAS = {
    pu55: { serve: "Adesivo de poliuretano monocomponente pra colar vidros automotivos. Alta viscosidade, com ótima qualidade e resistência mecânica.", destaques: ["Não precisa de primer", "Fixação rápida: o veículo pode ser liberado 2 horas depois da aplicação"], cura: "Forma película em até 60 minutos, conforme o clima." },
    ms40: { serve: "Polímero MS puro pra colagem e vedação de alta performance na indústria e na construção civil.", destaques: ["Alta aderência em aluzinco e galvalume", "Cola alumínio, metais, PVC, madeira, MDF, vidro, acrílico, nylon e polietileno", "Resiste a intempéries e raios UV, uso interno e externo"], cura: "Depois de curado, resiste de -40 °C a 130 °C." },
    ms35: { serve: "Polímero MS puro, linha profissional, pra colagem e vedação na indústria e na construção civil.", destaques: ["Cola alumínio, metais, PVC, madeira, MDF, vidro, acrílico, nylon e polietileno", "Resiste a intempéries e raios UV, uso interno e externo"], cura: "Depois de curado, resiste de -40 °C a 130 °C." },
    msclear: { serve: "Selante MS transparente de cura rápida pra vedar e colar onde o acabamento precisa ficar limpo: juntas de dilatação, fachadas, banheiros e cozinhas.", destaques: ["Transparente e resistente a raios UV", "Adere em vidro, alumínio, madeira, cerâmica, plásticos e metais", "Flexível, não encolhe nem trinca", "Livre de solventes e isocianatos"], cura: "" },
    silneutro: { serve: "Silicone de cura neutra e antifungo pra superfícies porosas e não porosas: alumínio, concreto, granito, azulejo, louças sanitárias e vidros comuns, temperados e laminados.", destaques: ["Não escorre na aplicação", "Não mancha e não corrói metais", "Cola vidro, alumínio, PVC, metais, mármore, granito e madeira"], cura: "Forma película entre 10 e 20 minutos e seca 2 mm a cada 24 horas." },
    silesq: { serve: "Silicone de cura neutra pra esquadrias, em superfícies porosas e não porosas como concreto, granito, louças sanitárias e vidros comuns e temperados.", destaques: ["Resistente a intempéries", "Não mancha e não corrói"], cura: "Seca 2 mm a cada 24 horas." },
    silacpre: { serve: "Silicone de cura acética pra vedar cerâmica, superfícies vitrificadas, alumínio, vidros comuns e temperados e louças sanitárias.", destaques: ["Alta proteção contra raios UV", "Uso em áreas externas e internas", "Fungicida"], cura: "Forma película de 5 a 15 minutos e seca 3 mm a cada 24 horas." },
    silacpro: { serve: "Silicone acético de uso profissional pra vedar cerâmica sanitária e de cozinha, box de vidro e acrílico, portas e janelas de alumínio.", destaques: ["Uso externo e interno, com proteção UV", "Contém fungicida"], cura: "" },
    esp500: ESPUMA, esp310: ESPUMA, esp750: ESPUMA,
    limp: { serve: "Dissolve e remove espuma expansiva de poliuretano que ainda não curou.", destaques: ["Limpa a pistola aplicadora", "Funciona rosqueado na pistola ou pela válvula com gatilho pulverizador, com jato preciso pra lugares difíceis"], cura: "" }
  };

  var qtd = {};
  var cor = {};
  var definir = {};
  var seletores = {};
  var lista = document.getElementById("lista");
  var totalEl = document.getElementById("resumo-total");
  var enviar = document.getElementById("enviar");
  var cidade = document.getElementById("cidade");
  var ufSel = document.getElementById("uf");
  var caixasEl = document.getElementById("caixas");
  var palete = document.getElementById("palete");
  var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");

  var CAPITAIS = [
    ["AC", "Rio Branco", -9.97, -67.81], ["AL", "Maceió", -9.67, -35.74], ["AP", "Macapá", 0.03, -51.07],
    ["AM", "Manaus", -3.12, -60.02], ["BA", "Salvador", -12.97, -38.50], ["CE", "Fortaleza", -3.73, -38.53],
    ["DF", "Brasília", -15.79, -47.88], ["ES", "Vitória", -20.32, -40.34], ["GO", "Goiânia", -16.69, -49.26],
    ["MA", "São Luís", -2.53, -44.30], ["MT", "Cuiabá", -15.60, -56.10], ["MS", "Campo Grande", -20.47, -54.62],
    ["MG", "Belo Horizonte", -19.92, -43.94], ["PA", "Belém", -1.46, -48.50], ["PB", "João Pessoa", -7.12, -34.86],
    ["PR", "Curitiba", -25.43, -49.27], ["PE", "Recife", -8.05, -34.88], ["PI", "Teresina", -5.09, -42.80],
    ["RJ", "Rio de Janeiro", -22.91, -43.17], ["RN", "Natal", -5.79, -35.21], ["RS", "Porto Alegre", -30.03, -51.23],
    ["RO", "Porto Velho", -8.76, -63.90], ["RR", "Boa Vista", 2.82, -60.67], ["SC", "Florianópolis", -27.60, -48.55],
    ["SP", "São Paulo", -23.55, -46.63], ["SE", "Aracaju", -10.91, -37.07], ["TO", "Palmas", -10.18, -48.33]
  ];
  var ufMapa = document.getElementById("uf-mapa");
  document.querySelectorAll("select.uf").forEach(function (s) {
    CAPITAIS.forEach(function (c) { var o = document.createElement("option"); o.value = c[0]; o.textContent = c[0]; s.appendChild(o); });
  });
  ufMapa.querySelectorAll("option").forEach(function (o) {
    var c = CAPITAIS.filter(function (x) { return x[0] === o.value; })[0];
    if (c) o.textContent = c[0] + " (" + c[1] + ")";
  });

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  PRODUTOS.forEach(function (p) {
    qtd[p.id] = 0;
    cor[p.id] = p.cores[0] || "";

    var li = el("li", "item");
    li.dataset.usos = p.usos.join(" ");

    // foto do produto (recortada do catálogo Autofix 2026) sobre o piso cinza, como no catálogo
    var foto = el("div", "item-foto");
    var img = el("img");
    img.src = "img/produtos/" + p.id + ".webp";
    img.alt = p.nome + ", " + p.emb.split(",")[0];
    img.loading = "lazy";
    img.decoding = "async";
    foto.appendChild(img);
    li.appendChild(foto);

    // nome abre a ficha técnica
    var fid = "ficha-" + p.id;
    var nomeBtn = el("button", "item-nome");
    nomeBtn.type = "button";
    nomeBtn.setAttribute("aria-expanded", "false");
    nomeBtn.setAttribute("aria-controls", fid);
    nomeBtn.appendChild(el("span", "nome-txt", p.nome));
    var ver = el("span", "ver-ficha", "Ver ficha técnica");
    nomeBtn.appendChild(ver);
    li.appendChild(nomeBtn);
    li.appendChild(el("p", "item-info", p.emb + ". Caixa com " + p.cx + " un"));

    var f = FICHAS[p.id];
    var ficha = el("div", "ficha");
    ficha.id = fid;
    var fin = el("div", "ficha-in");
    fin.appendChild(el("p", null, f.serve));
    var ul = el("ul");
    f.destaques.forEach(function (d) { ul.appendChild(el("li", null, d)); });
    fin.appendChild(ul);
    if (f.cura) fin.appendChild(el("p", "ficha-cura", f.cura));
    ficha.appendChild(fin);
    nomeBtn.addEventListener("click", function () {
      var aberto = nomeBtn.getAttribute("aria-expanded") === "true";
      nomeBtn.setAttribute("aria-expanded", String(!aberto));
      li.classList.toggle("aberto", !aberto);
      ver.textContent = aberto ? "Ver ficha técnica" : "Fechar ficha";
    });

    var corBox = el("div", "item-cor");
    if (p.cores.length > 1) {
      var sid = "cor-" + p.id;
      var lab = el("label", null, "Cor");
      lab.htmlFor = sid;
      var sel = el("select");
      sel.id = sid;
      p.cores.forEach(function (c) { var o = el("option", null, c); o.value = c; sel.appendChild(o); });
      sel.addEventListener("change", function () { cor[p.id] = sel.value; if (qtd[p.id] > 0) tingir(p); atualizar(); });
      seletores[p.id] = sel;
      corBox.appendChild(lab);
      corBox.appendChild(sel);
    }
    li.appendChild(corBox);

    var q = el("div", "qtd");
    var menos = el("button", null, "−");
    menos.type = "button";
    menos.setAttribute("aria-label", "Tirar uma caixa de " + p.nome + " " + p.emb);
    var out = el("output", null, "0");
    out.setAttribute("aria-label", "Caixas de " + p.nome + " " + p.emb);
    var mais = el("button", null, "+");
    mais.type = "button";
    mais.setAttribute("aria-label", "Pôr uma caixa de " + p.nome + " " + p.emb);
    definir[p.id] = function (n) {
      qtd[p.id] = Math.max(0, Math.min(999, n));
      out.textContent = qtd[p.id];
      li.classList.toggle("tem", qtd[p.id] > 0);
    };
    function mudar(d) {
      definir[p.id](qtd[p.id] + d);
      if (d > 0) tingir(p);
      atualizar();
    }
    menos.addEventListener("click", function () { mudar(-1); });
    mais.addEventListener("click", function () { mudar(1); });
    q.appendChild(menos); q.appendChild(out); q.appendChild(mais);
    li.appendChild(q);
    li.appendChild(ficha);

    lista.appendChild(li);
  });

  // filtros
  var filtros = document.querySelectorAll(".filtro");
  filtros.forEach(function (b) {
    b.addEventListener("click", function () {
      var uso = b.dataset.uso;
      filtros.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
      lista.querySelectorAll(".item").forEach(function (li) {
        var mostra = uso === "todos" || li.dataset.usos.split(" ").indexOf(uso) > -1;
        // item com caixas escolhidas nunca some, pra pessoa não perder o pedido de vista
        li.hidden = !mostra && !li.classList.contains("tem");
      });
    });
  });

  function totalCaixas() {
    return PRODUTOS.reduce(function (s, p) { return s + qtd[p.id]; }, 0);
  }

  function mensagem() {
    var linhas = ["Olá! Vim pelo site e quero um orçamento:", ""];
    PRODUTOS.forEach(function (p) {
      if (!qtd[p.id]) return;
      var c = cor[p.id] ? " (" + cor[p.id] + ")" : "";
      linhas.push("- " + qtd[p.id] + " cx " + p.nome + ", " + p.emb + c);
    });
    linhas.push("", "Total: " + totalCaixas() + " caixas.");
    var cid = (cidade.value || "").replace(/[\r\n]+/g, " ").trim().slice(0, 50);
    var ufv = ufSel.value;
    var onde = [cid, ufv].filter(Boolean).join(", ");
    if (onde) linhas.push("Entrega em: " + onde);
    return linhas.join("\n");
  }

  function atualizar() {
    var t = totalCaixas();
    var ok = t >= MINIMO;
    totalEl.textContent = "";
    if (t === 0) {
      totalEl.appendChild(document.createTextNode("Nenhuma caixa escolhida"));
      totalEl.appendChild(el("small", null, "Pedido mínimo: " + MINIMO + " caixas"));
    } else {
      totalEl.appendChild(document.createTextNode(t + (t === 1 ? " caixa" : " caixas")));
      totalEl.appendChild(el("small", null, ok ? "Pedido mínimo atingido" : "Falta" + (MINIMO - t > 1 ? "m " : " ") + (MINIMO - t) + (MINIMO - t > 1 ? " caixas" : " caixa") + " pro pedido mínimo"));
    }
    empilhar(t);
    enviar.setAttribute("aria-disabled", String(!ok));
    enviar.href = "https://wa.me/" + ZAP + (ok ? "?text=" + encodeURIComponent(mensagem()) : "");
  }
  enviar.addEventListener("click", function (e) {
    if (enviar.getAttribute("aria-disabled") === "true") {
      e.preventDefault();
      totalEl.scrollIntoView({ block: "nearest" });
      return;
    }
    try { localStorage.setItem(CHAVE, JSON.stringify({ q: qtd, c: cor, cid: cidade.value, uf: ufSel.value })); } catch (err) { /* sem armazenamento: só não lembra */ }
  });
  cidade.addEventListener("input", atualizar);

  // caixas no palete: uma por caixa escolhida (até 12 à vista), marca do mínimo e caminhão
  var MAX_VISTA = 12;
  function empilhar(t) {
    var atuais = caixasEl.querySelectorAll(".cx").length;
    var alvo = Math.min(t, MAX_VISTA);
    for (var i = atuais; i < alvo; i++) {
      var c = el("span", "cx");
      if (i < MINIMO) c.classList.add("cx-min");
      caixasEl.appendChild(c);
    }
    for (var j = atuais; j > alvo; j--) caixasEl.removeChild(caixasEl.querySelectorAll(".cx")[j - 1]);
    caixasEl.dataset.mais = t > MAX_VISTA ? "+" + (t - MAX_VISTA) : "";
    palete.classList.toggle("pronto", t >= MINIMO);
    palete.classList.toggle("vazio", t === 0);
  }

  atualizar();

  // o cordão assume a cor do produto que acabou de entrar na lista
  function tingir(p) {
    var tinta = TINTAS[cor[p.id] || TINTA_PADRAO[p.id]];
    if (tinta) document.querySelector(".cordao").style.setProperty("--cordao", tinta);
  }

  // repetir o último pedido enviado deste aparelho
  var repetir = document.getElementById("repetir");
  var ultimo = null;
  try { ultimo = JSON.parse(localStorage.getItem(CHAVE) || "null"); } catch (err) { ultimo = null; }
  if (ultimo && typeof ultimo.q === "object") {
    var soma = 0;
    PRODUTOS.forEach(function (p) {
      var n = parseInt(ultimo.q[p.id], 10);
      if (n > 0 && n < 1000) soma += n;
    });
    if (soma >= MINIMO) {
      repetir.textContent = "Repetir meu último pedido (" + soma + " caixas)";
      repetir.hidden = false;
      repetir.addEventListener("click", function () {
        var ultimoP = null;
        PRODUTOS.forEach(function (p) {
          var n = parseInt(ultimo.q[p.id], 10);
          definir[p.id](n > 0 && n < 1000 ? n : 0);
          var c = ultimo.c && ultimo.c[p.id];
          if (seletores[p.id] && p.cores.indexOf(c) > -1) { seletores[p.id].value = c; cor[p.id] = c; }
          if (qtd[p.id] > 0) ultimoP = p;
        });
        if (typeof ultimo.cid === "string") cidade.value = ultimo.cid.slice(0, 50);
        if (typeof ultimo.uf === "string" && /^[A-Z]{2}$/.test(ultimo.uf)) escolherUF(ultimo.uf);
        if (ultimoP) tingir(ultimoP);
        atualizar();
        repetir.hidden = true;
        totalEl.scrollIntoView({ block: "nearest" });
      });
    }
  }

  // ---------- cordão de selante ----------
  var obra = document.querySelector(".obra");
  var svg = document.querySelector(".cordao");
  var base = svg.querySelector(".cordao-base");
  var brilho = svg.querySelector(".cordao-brilho");
  var contorno = svg.querySelector(".cordao-contorno");
  var gota = svg.querySelector(".cordao-gota");
  var semMov = window.matchMedia("(prefers-reduced-motion: reduce)");
  var total = 0, atual = 0, alvo = 0, amostras = [], rodando = false;

  function caixa(e) {
    var r = e.getBoundingClientRect(), o = obra.getBoundingClientRect();
    return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
  }

  function caminho(pts) {
    var d = "M" + pts[0][0] + " " + pts[0][1];
    for (var i = 1; i < pts.length - 1; i++) {
      var a = pts[i - 1], b = pts[i], c = pts[i + 1];
      var r = Math.min(18, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, Math.hypot(c[0] - b[0], c[1] - b[1]) / 2);
      var ux = Math.sign(b[0] - a[0]), uy = Math.sign(b[1] - a[1]);
      var vx = Math.sign(c[0] - b[0]), vy = Math.sign(c[1] - b[1]);
      d += " L" + (b[0] - ux * r) + " " + (b[1] - uy * r);
      d += " Q" + b[0] + " " + b[1] + " " + (b[0] + vx * r) + " " + (b[1] + vy * r);
    }
    var z = pts[pts.length - 1];
    return d + " L" + z[0] + " " + z[1];
  }

  // ponta do bico da pistola na foto da capa (medida na imagem original de 1385 x 1191).
  // A foto pode estar recortada (object-fit: cover no desktop), então a posição é calculada.
  var capa = document.querySelector(".capa-foto img");
  var bicoSaida = document.querySelector(".bico-saida");
  function posicionarBico() {
    var nw = 1385, nh = 1191, W = capa.clientWidth, H = capa.clientHeight;
    if (!W || !H) return;
    var cobre = getComputedStyle(capa).objectFit === "cover";
    var s = cobre ? Math.max(W / nw, H / nh) : W / nw;
    var pos = getComputedStyle(capa).objectPosition.split(" ");
    var px = cobre ? parseFloat(pos[0]) / 100 : 0, py = cobre ? parseFloat(pos[1]) / 100 : 0;
    bicoSaida.style.left = capa.offsetLeft + (W - nw * s) * px + 0.206 * nw * s + "px";
    bicoSaida.style.top = capa.offsetTop + (H - nh * s) * py + 0.759 * nh * s + "px";
  }

  function montar() {
    posicionarBico();
    var paineis = obra.querySelectorAll(".painel");
    var bico = caixa(document.querySelector(".bico-saida"));
    var p0 = caixa(paineis[0]);
    var lado = p0.x;
    var junta = parseFloat(getComputedStyle(obra).rowGap) || 28;
    var meio = Math.min(junta / 2, lado / 2);
    var xE = lado - meio;
    var xD = p0.x + p0.w + meio;
    function juntaDepois(i) { var b = caixa(paineis[i]); return b.y + b.h + junta / 2; }
    // termina encostando no lado direito do botão final, sem cruzar o texto do painel
    var botao = caixa(document.getElementById("zap-final"));
    var by = botao.y + botao.h / 2;

    // sai do bico da pistola na foto, corre pela soleira até a junta da esquerda e desce
    var iPedido = Array.prototype.indexOf.call(paineis, document.getElementById("pedido"));
    var pts = [[bico.x, bico.y], [xE, bico.y]];
    pts.push([xE, juntaDepois(iPedido)], [xD, juntaDepois(iPedido)]);
    pts.push([xD, by], [botao.x + botao.w + 8, by]);

    var d = caminho(pts);
    base.setAttribute("d", d);
    brilho.setAttribute("d", d);
    contorno.setAttribute("d", d);
    total = base.getTotalLength();
    [base, brilho, contorno].forEach(function (p) { p.style.strokeDasharray = total + " " + total; });
    amostras = [];
    for (var l = 0; l <= total; l += 6) amostras.push([l, base.getPointAtLength(l).y]);
    amostras.push([total, base.getPointAtLength(total).y]);
    atual = Math.min(atual, total);
    calcularAlvo();
    desenhar();
  }

  function calcularAlvo() {
    if (semMov.matches) { alvo = total; return; }
    var topo = obra.getBoundingClientRect().top;
    var limite = window.innerHeight * 0.78 - topo;
    var lo = 0, hi = amostras.length - 1, ach = 0;
    while (lo <= hi) { // y das amostras nunca diminui ao longo do cordão
      var m = (lo + hi) >> 1;
      if (amostras[m][1] <= limite) { ach = amostras[m][0]; lo = m + 1; } else hi = m - 1;
    }
    alvo = Math.max(alvo, ach); // cordão aplicado não sai mais
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) alvo = total;
  }

  function desenhar() {
    if (semMov.matches) atual = alvo;
    var off = total - atual;
    base.style.strokeDashoffset = off;
    brilho.style.strokeDashoffset = off;
    contorno.style.strokeDashoffset = off;
    var pt = base.getPointAtLength(Math.max(0, atual));
    gota.setAttribute("cx", pt.x);
    gota.setAttribute("cy", pt.y);
  }

  function passo() {
    var dif = alvo - atual;
    if (Math.abs(dif) < 0.5) { atual = alvo; desenhar(); rodando = false; return; }
    atual += dif * 0.09 + Math.sign(dif) * 1.5;
    if ((dif > 0 && atual > alvo) || (dif < 0 && atual < alvo)) atual = alvo;
    desenhar();
    requestAnimationFrame(passo);
  }
  function girar() { calcularAlvo(); if (!rodando) { rodando = true; requestAnimationFrame(passo); } }

  window.addEventListener("scroll", girar, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(function () { montar(); girar(); }).observe(obra);
  else window.addEventListener("resize", function () { montar(); girar(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { montar(); girar(); });
  montar();
  girar();

  // ---------- mapa: rota de São Paulo até a capital escolhida ----------
  var NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function proj(lat, lon) { return [(lon + 74) * 10, (5.5 - lat) * 10]; }
  // contorno simplificado do Brasil (lon, lat), só pra desenhar a malha de pontos
  var BORDA = [[-60,5.2],[-59.8,4],[-56.5,2],[-54,2.3],[-51.6,4.2],[-50,1.8],[-49,-0.5],[-48.4,-1.2],[-44.3,-2.5],[-41,-2.9],[-38.5,-3.7],[-35.2,-5.4],[-34.8,-7.2],[-35.2,-9],[-37,-11],[-38.5,-13],[-39,-17.5],[-40,-20],[-41,-22],[-43.2,-23],[-45.5,-23.8],[-48.5,-26],[-48.6,-28.5],[-50.2,-30.5],[-52.5,-33.7],[-53.5,-33.2],[-55.5,-31],[-57.6,-30.2],[-55.8,-28],[-53.8,-27.2],[-54.6,-25.6],[-54.3,-24],[-55.8,-22.3],[-57.8,-22],[-58,-20],[-57.5,-18],[-58.4,-16.3],[-60.2,-15],[-60.5,-13.5],[-62,-12],[-65.3,-10.8],[-66.6,-9.9],[-68.6,-11],[-70.5,-11],[-72.5,-10],[-73.8,-7.4],[-72.9,-5.2],[-70,-4.2],[-69.9,-1.1],[-69.5,1.1],[-67,1.8],[-66.8,0.8],[-64,1.9],[-63.4,3.9],[-62,4.2],[-60.7,5.2]];
  function dentro(lon, lat) {
    var c = false;
    for (var i = 0, j = BORDA.length - 1; i < BORDA.length; j = i++) {
      var xi = BORDA[i][0], yi = BORDA[i][1], xj = BORDA[j][0], yj = BORDA[j][1];
      if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  var gPontos = document.getElementById("mapa-pontos");
  for (var lat = 5; lat > -34; lat -= 1.25) {
    for (var lon = -73.5; lon < -34; lon += 1.25) {
      if (dentro(lon, lat)) { var pp = proj(lat, lon); gPontos.appendChild(svgEl("circle", { cx: pp[0], cy: pp[1], r: 2.6 })); }
    }
  }
  var gCap = document.getElementById("mapa-capitais");
  var capPorUF = {};
  CAPITAIS.forEach(function (c) {
    var pp = proj(c[2], c[3]);
    capPorUF[c[0]] = c;
    gCap.appendChild(svgEl("circle", { cx: pp[0], cy: pp[1], r: 4, "data-uf": c[0] }));
  });
  var SP = proj(-23.55, -46.63);
  var origem = document.getElementById("mapa-origem");
  origem.setAttribute("cx", SP[0]); origem.setAttribute("cy", SP[1]);
  var rota = document.getElementById("mapa-rota");
  var destino = document.getElementById("mapa-destino");
  var pulso = document.getElementById("mapa-pulso");
  var resposta = document.getElementById("mapa-resposta");

  function km(a, b, c, d) {
    var R = 6371, r = Math.PI / 180;
    var x = Math.sin((c - a) * r / 2), y = Math.sin((d - b) * r / 2);
    return Math.round(2 * R * Math.asin(Math.sqrt(x * x + Math.cos(a * r) * Math.cos(c * r) * y * y)));
  }

  function escolherUF(uf) {
    ufSel.value = uf; ufMapa.value = uf;
    gCap.querySelectorAll("circle").forEach(function (c) { c.classList.toggle("ativo", c.getAttribute("data-uf") === uf); });
    var c = capPorUF[uf];
    if (!c) { rota.setAttribute("d", ""); destino.setAttribute("cx", -50); pulso.setAttribute("cx", -50); resposta.textContent = ""; atualizar(); return; }
    var d = proj(c[2], c[3]);
    destino.setAttribute("cx", d[0]); destino.setAttribute("cy", d[1]);
    if (uf === "SP") {
      rota.setAttribute("d", "");
      resposta.textContent = "O pedido sai daqui mesmo, de São Paulo.";
    } else {
      var mx = (SP[0] + d[0]) / 2, my = (SP[1] + d[1]) / 2;
      var dx = d[0] - SP[0], dy = d[1] - SP[1], len = Math.hypot(dx, dy);
      var cx = mx + (-dy / len) * len * 0.28, cy = my + (dx / len) * len * 0.28;
      if (cy > my) { cx = mx + (dy / len) * len * 0.28; cy = my - (dx / len) * len * 0.28; } // curva sempre pra cima
      rota.setAttribute("d", "M" + SP[0] + " " + SP[1] + " Q" + cx + " " + cy + " " + d[0] + " " + d[1]);
      var L = rota.getTotalLength();
      rota.style.transition = "none";
      rota.style.strokeDasharray = L + " " + L;
      rota.style.strokeDashoffset = semMovimento.matches ? 0 : L;
      rota.getBoundingClientRect();
      rota.style.transition = "stroke-dashoffset 1.1s cubic-bezier(0.77, 0, 0.175, 1)";
      rota.style.strokeDashoffset = 0;
      resposta.textContent = "De São Paulo até " + c[1] + " (" + uf + "): " + km(-23.55, -46.63, c[2], c[3]).toLocaleString("pt-BR") + " km em linha reta. Entregamos aí.";
    }
    pulso.setAttribute("cx", d[0]); pulso.setAttribute("cy", d[1]);
    pulso.classList.remove("pulsa"); pulso.getBoundingClientRect(); pulso.classList.add("pulsa");
    atualizar();
  }
  ufMapa.addEventListener("change", function () { escolherUF(ufMapa.value); });
  ufSel.addEventListener("change", function () { escolherUF(ufSel.value); });

  // ---------- janela: a pessoa veda as frestas com o dedo ----------
  var janela = document.getElementById("janela");
  var gGotas = document.getElementById("j-gotas");
  var gVedado = document.getElementById("j-vedado");
  var bicoJ = document.getElementById("j-bico");
  var statusJ = document.getElementById("janela-status");
  var autoBtn = document.getElementById("vedar-auto");
  var irBtn = document.getElementById("vedado-ir");
  var FRESTAS = [34, 232], X0 = 64, X1 = 296, N = 14;
  var trechos = [];
  FRESTAS.forEach(function (y) {
    for (var i = 0; i < N; i++) {
      var xa = X0 + (X1 - X0) * i / N, xb = X0 + (X1 - X0) * (i + 1) / N;
      var seg = svgEl("line", { x1: xa - 0.5, y1: y, x2: xb + 0.5, y2: y, class: "j-cordao" });
      seg.style.opacity = 0;
      gVedado.appendChild(seg);
      var gota = null;
      if (i % 2 === 0) {
        gota = svgEl("circle", { cx: (xa + xb) / 2, cy: y + 4, r: 3.2, class: "j-gota" });
        gota.style.animationDelay = (Math.random() * 1.6).toFixed(2) + "s";
        gota.style.animationDuration = (1.1 + Math.random() * 0.6).toFixed(2) + "s";
        gGotas.appendChild(gota);
      }
      trechos.push({ x: (xa + xb) / 2, y: y, seg: seg, gota: gota, ok: false });
    }
  });
  var feito = false;
  function vedar(t) {
    if (t.ok) return;
    t.ok = true;
    t.seg.style.opacity = 1;
    if (t.gota) t.gota.classList.add("parou");
    var resta = trechos.filter(function (x) { return !x.ok; }).length;
    if (resta === 0 && !feito) {
      feito = true;
      janela.classList.add("vedada");
      statusJ.textContent = "Vedado. Nenhuma gota passa. Agora é só montar seu pedido.";
      autoBtn.hidden = true;
      irBtn.hidden = false;
    } else if (!feito && resta < trechos.length) {
      statusJ.textContent = "Falta" + (resta > 1 ? "m " : " ") + Math.ceil(resta / trechos.length * 100) + "% das frestas.";
    }
  }
  function ponto(e) {
    var p = janela.createSVGPoint();
    p.x = e.clientX; p.y = e.clientY;
    return p.matrixTransform(janela.getScreenCTM().inverse());
  }
  var apertado = false;
  function aplicar(e) {
    var p = ponto(e);
    bicoJ.setAttribute("transform", "translate(" + p.x + " " + p.y + ")");
    bicoJ.classList.add("visivel");
    if (!apertado && e.pointerType !== "mouse") return;
    trechos.forEach(function (t) { if (Math.abs(t.x - p.x) < 12 && Math.abs(t.y - p.y) < 22) vedar(t); });
  }
  janela.addEventListener("pointerdown", function (e) { apertado = true; aplicar(e); });
  janela.addEventListener("pointermove", aplicar);
  window.addEventListener("pointerup", function (e) {
    apertado = false;
    if (e.pointerType !== "mouse") bicoJ.classList.remove("visivel");
  });
  janela.addEventListener("pointercancel", function () { apertado = false; bicoJ.classList.remove("visivel"); });
  janela.addEventListener("pointerleave", function () { bicoJ.classList.remove("visivel"); });
  autoBtn.addEventListener("click", function () {
    var fila = trechos.filter(function (t) { return !t.ok; });
    if (semMovimento.matches) { fila.forEach(vedar); return; }
    var i = 0;
    (function prox() { if (i < fila.length) { vedar(fila[i++]); setTimeout(prox, 45); } })();
  });
})();
