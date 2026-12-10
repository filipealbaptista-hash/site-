/* RouteTrack — assistente de apoio (bot)
   Funciona só com JavaScript, sem servidor:
   1) limpa a pergunta (minúsculas, sem acentos, sem pontuação);
   2) procura as palavras-chave de cada tipo de pergunta em js/bot-respostas.js
      e escolhe o que tiver mais pontos;
   3) se a pergunta tiver um número de entregadores ou de entregas,
      recomenda o plano certo (ex.: "tenho 15 estafetas" → Empresa);
   4) responde na língua do site, com botões de sugestão.
   A conversa fica guardada enquanto se navega entre páginas (sessionStorage). */
(function () {
  "use strict";

  var DADOS = window.BOT_DADOS;
  if (!DADOS) return;

  var raiz = document.documentElement;
  var reduzMovimento = (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
    raiz.hasAttribute("data-a11y-pausa");

  /* ---------- Língua ---------- */
  function lingua() {
    var l = raiz.lang;
    return DADOS.ui[l] ? l : "pt";
  }
  function ui() { return DADOS.ui[lingua()]; }

  /* ---------- Limpar texto para comparar ---------- */
  function normalizar(texto) {
    return (" " + texto + " ")
      .toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")       // tira acentos
      .replace(/routetrack|pathfinder technologies|pathfinder/g, " ") // o nome da marca não conta
      .replace(/[^a-z0-9Ѐ-ӿ' -]+/g, " ")             // tira pontuação (mantém cirílico)
      .replace(/\s+/g, " ");
  }

  // Prepara as palavras-chave uma vez: "=oi" = palavra inteira; palavras curtas também
  DADOS.intencoes.forEach(function (intencao) {
    intencao._palavras = intencao.palavras.map(function (p) {
      var inteira = p.charAt(0) === "=";
      var limpa = normalizar(inteira ? p.slice(1) : p).trim();
      return { texto: limpa, inteira: inteira || limpa.length <= 3, peso: limpa.split(" ").length };
    });
  });
  var raizesEntregadores = DADOS.palavrasEntregadores.map(function (p) { return normalizar(p).trim(); });
  var raizesEntregas = DADOS.palavrasEntregas.map(function (p) { return normalizar(p).trim(); });
  // Frases sobre o tamanho da equipa ("somos 10", "we have 8", "у нас 5")
  var raizesEquipa = ["somos", "temos", "tenho", "equipa", "pessoas", "we are", "we have", "team", "people",
    "tenemos", "equipo", "personas", "nous sommes", "nous avons", "equipe", "personnes", "нас", "команд", "человек"];

  function contem(textoLimpo, palavra) {
    return palavra.inteira
      ? textoLimpo.indexOf(" " + palavra.texto + " ") >= 0
      : textoLimpo.indexOf(palavra.texto) >= 0;
  }

  // Dá pontos a cada tipo de pergunta e devolve o melhor.
  // Conta sobretudo a expressão mais forte que aparece (expressões com mais
  // palavras valem mais); outras palavras da mesma intenção dão só um bónus
  // pequeno, para "quanto custa" + "custa" não contar a dobrar.
  function melhorIntencao(textoLimpo) {
    var melhor = null, melhorPontos = 0;
    DADOS.intencoes.forEach(function (intencao) {
      var maisForte = 0, encontradas = 0;
      intencao._palavras.forEach(function (p) {
        if (contem(textoLimpo, p)) { encontradas++; maisForte = Math.max(maisForte, p.peso); }
      });
      if (!encontradas) return;
      var pontos = 10 * maisForte + 2 * (encontradas - 1) + (intencao.prioridade || 0);
      if (pontos > melhorPontos) { melhorPontos = pontos; melhor = intencao; }
    });
    return melhor;
  }

  function temAlguma(textoLimpo, raizes) {
    return raizes.some(function (r) { return textoLimpo.indexOf(r) >= 0; });
  }

  /* ---------- Estado ---------- */
  var esperandoNumero = false;
  var conversa = [];      // [{ de: "bot"|"eu", html }]
  var sugestoesAtuais = [];

  function guardar() {
    try {
      sessionStorage.setItem("botConversa", JSON.stringify({ conversa: conversa, sugestoes: sugestoesAtuais, esperandoNumero: esperandoNumero }));
    } catch (e) { /* modo privado */ }
  }
  function carregar() {
    try {
      var d = JSON.parse(sessionStorage.getItem("botConversa") || "null");
      if (d && d.conversa) { conversa = d.conversa; sugestoesAtuais = d.sugestoes || []; esperandoNumero = !!d.esperandoNumero; }
    } catch (e) { /* ignora */ }
  }

  /* ---------- Construir a janela ---------- */
  var botao = document.createElement("button");
  botao.type = "button";
  botao.className = "bot-botao";
  botao.setAttribute("aria-expanded", "false");
  botao.setAttribute("aria-controls", "bot-janela");
  botao.innerHTML =
    '<svg class="bot-icone-chat" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z"/><circle cx="9" cy="9.5" r="1.1"/><circle cx="12" cy="9.5" r="1.1"/><circle cx="15" cy="9.5" r="1.1"/></svg>' +
    '<svg class="bot-icone-fechar" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  var janela = document.createElement("div");
  janela.id = "bot-janela";
  janela.className = "bot-janela";
  janela.setAttribute("role", "dialog");
  janela.innerHTML =
    '<div class="bot-topo">' +
      '<div class="bot-avatar"><img src="images/logo.png" alt=""></div>' +
      '<div class="bot-identidade"><strong class="bot-titulo"></strong><span class="bot-estado"></span></div>' +
      '<button type="button" class="bot-acao bot-nova" aria-label=""><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg></button>' +
      '<button type="button" class="bot-acao bot-fechar" aria-label=""><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    "</div>" +
    '<div class="bot-mensagens" role="log" aria-live="polite"></div>' +
    '<div class="bot-sugestoes"></div>' +
    '<form class="bot-form" autocomplete="off">' +
      '<input type="text" class="bot-input" maxlength="300">' +
      '<button type="submit" class="bot-enviar" aria-label=""><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2.5-6.5z"/></svg></button>' +
    "</form>";

  document.body.appendChild(janela);
  document.body.appendChild(botao);
  document.body.classList.add("tem-bot");

  var caixaMensagens = janela.querySelector(".bot-mensagens");
  var caixaSugestoes = janela.querySelector(".bot-sugestoes");
  var form = janela.querySelector(".bot-form");
  var input = janela.querySelector(".bot-input");

  // Textos da janela na língua atual
  function escreverTextosUI() {
    var t = ui();
    botao.setAttribute("aria-label", t.abrir);
    botao.title = t.abrir;
    janela.setAttribute("aria-label", t.titulo);
    janela.querySelector(".bot-titulo").textContent = t.titulo;
    janela.querySelector(".bot-estado").textContent = t.estado;
    janela.querySelector(".bot-nova").setAttribute("aria-label", t.novaConversa);
    janela.querySelector(".bot-nova").title = t.novaConversa;
    janela.querySelector(".bot-fechar").setAttribute("aria-label", t.fechar);
    janela.querySelector(".bot-enviar").setAttribute("aria-label", t.enviar);
    input.placeholder = t.placeholder;
    input.setAttribute("aria-label", t.placeholder);
    mostrarSugestoes(sugestoesAtuais);
  }

  /* ---------- Mensagens ---------- */
  function descerAoFim() { caixaMensagens.scrollTop = caixaMensagens.scrollHeight; }

  function desenharMensagem(m) {
    var linha = document.createElement("div");
    linha.className = "bot-msg " + (m.de === "eu" ? "eu" : "bot");
    var bolha = document.createElement("div");
    bolha.className = "bot-bolha";
    if (m.de === "eu") bolha.textContent = m.html; // texto escrito pela pessoa: nunca como HTML
    else bolha.innerHTML = m.html;                 // respostas preparadas (confiáveis)
    linha.appendChild(bolha);
    caixaMensagens.appendChild(linha);
    descerAoFim();
  }

  function adicionar(de, html) {
    var m = { de: de, html: html };
    conversa.push(m);
    desenharMensagem(m);
    guardar();
  }

  function mostrarSugestoes(ids) {
    sugestoesAtuais = ids || [];
    caixaSugestoes.innerHTML = "";
    var chips = ui().chips;
    sugestoesAtuais.forEach(function (id) {
      if (!chips[id]) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "bot-chip";
      b.textContent = chips[id];
      b.addEventListener("click", function () {
        adicionar("eu", chips[id]);
        responderComAtraso(function () { return respostaParaIntencao(id); });
      });
      caixaSugestoes.appendChild(b);
    });
    caixaSugestoes.hidden = sugestoesAtuais.length === 0;
    guardar();
  }

  // Mostra "a escrever…" e depois a resposta
  var aEscrever = null;
  function responderComAtraso(fazerResposta) {
    mostrarSugestoes([]);
    var r = fazerResposta();
    var espera = reduzMovimento ? 150 : 450 + Math.min(900, r.html.length * 3);

    if (aEscrever) aEscrever.remove();
    aEscrever = document.createElement("div");
    aEscrever.className = "bot-msg bot";
    aEscrever.innerHTML = '<div class="bot-bolha bot-a-escrever"><span></span><span></span><span></span></div>';
    caixaMensagens.appendChild(aEscrever);
    descerAoFim();

    setTimeout(function () {
      if (aEscrever) { aEscrever.remove(); aEscrever = null; }
      adicionar("bot", r.html);
      mostrarSugestoes(r.sugestoes);
    }, espera);
  }

  /* ---------- Respostas ---------- */
  function encontrar(id) {
    for (var i = 0; i < DADOS.intencoes.length; i++) if (DADOS.intencoes[i].id === id) return DADOS.intencoes[i];
    return null;
  }

  function respostaParaIntencao(id) {
    var t = ui();
    var intencao = encontrar(id);
    if (!intencao) return { html: t.naoPercebi, sugestoes: ["precos", "como", "contacto"] };
    if (!intencao.resposta) { // "Que plano escolher?": pergunta quantos entregadores
      esperandoNumero = true;
      return { html: t.perguntarNumero, sugestoes: [] };
    }
    esperandoNumero = false;
    return { html: intencao.resposta[lingua()] || intencao.resposta.pt, sugestoes: intencao.sugestoes || [] };
  }

  // Recomendação conforme o número de entregadores
  function recomendarPorEntregadores(n) {
    var t = ui();
    esperandoNumero = false;
    if (n <= 2) return { html: t.recGratis.replace("{n}", n), sugestoes: ["pro", "teste", "precos"] };
    if (n <= 10) return { html: t.recPro.replace("{n}", n), sugestoes: ["teste", "anual", "relatorios"] };
    if (n < 50) return { html: t.recEmpresa.replace("{n}", n), sugestoes: ["teste", "gestores", "demo"] };
    return { html: t.recGrande.replace("{n}", n), sugestoes: ["contacto", "demo", "empresa_plano"] };
  }

  // Recomendação conforme o número de entregas por mês
  function recomendarPorEntregas(n) {
    var t = ui();
    esperandoNumero = false;
    if (n <= 50) return { html: t.recEntregasPoucas.replace("{n}", n), sugestoes: ["recomendar", "gratis"] };
    return { html: t.recEntregasMuitas.replace("{n}", n), sugestoes: ["recomendar", "pro", "teste"] };
  }

  // Decide a resposta para uma pergunta escrita
  function pensar(pergunta) {
    var limpo = normalizar(pergunta);
    var numeros = limpo.match(/\d+/);
    var n = numeros ? parseInt(numeros[0], 10) : null;
    var intencao = melhorIntencao(limpo);
    var falaDeEntregadores = temAlguma(limpo, raizesEntregadores);
    var falaDeEntregas = temAlguma(limpo, raizesEntregas);

    if (n !== null && n > 0) {
      if (falaDeEntregadores) return recomendarPorEntregadores(n);
      if (falaDeEntregas) return recomendarPorEntregas(n);
      if (temAlguma(limpo, raizesEquipa)) return recomendarPorEntregadores(n);
      // só um número, depois de o bot ter perguntado, ou numa pergunta sobre planos
      var sobrePlanos = intencao && ["recomendar", "personalizado", "limites", "precos", "pro", "empresa_plano", "gratis"].indexOf(intencao.id) >= 0;
      if (esperandoNumero || sobrePlanos || limpo.trim() === String(n)) return recomendarPorEntregadores(n);
    }

    if (intencao) return respostaParaIntencao(intencao.id);

    esperandoNumero = false;
    return { html: ui().naoPercebi, sugestoes: ["precos", "recomendar", "como", "contacto"] };
  }

  /* ---------- Abrir, fechar, enviar ---------- */
  function boasVindas() {
    adicionar("bot", ui().boasVindas);
    mostrarSugestoes(["precos", "recomendar", "personalizado", "como", "teste", "contacto"]);
  }

  function abrir() {
    janela.classList.add("aberta");
    botao.classList.add("aberto");
    botao.setAttribute("aria-expanded", "true");
    if (!conversa.length) boasVindas();
    descerAoFim();
    setTimeout(function () { input.focus(); }, 50);
  }
  function fechar(devolverFoco) {
    if (!janela.classList.contains("aberta")) return;
    janela.classList.remove("aberta");
    botao.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
    if (devolverFoco) botao.focus();
  }

  botao.addEventListener("click", function () {
    if (janela.classList.contains("aberta")) fechar(false); else abrir();
  });
  janela.querySelector(".bot-fechar").addEventListener("click", function () { fechar(true); });
  janela.querySelector(".bot-nova").addEventListener("click", function () {
    conversa = []; esperandoNumero = false;
    caixaMensagens.innerHTML = "";
    boasVindas();
    input.focus();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && janela.classList.contains("aberta")) fechar(true);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var pergunta = input.value.trim();
    if (!pergunta) return;
    input.value = "";
    adicionar("eu", pergunta);
    responderComAtraso(function () { return pensar(pergunta); });
  });

  // Quando o site muda de língua (ver Main.js), a janela muda também
  document.addEventListener("idiomamudou", escreverTextosUI);

  /* ---------- Arranque ---------- */
  carregar();
  conversa.forEach(desenharMensagem);
  escreverTextosUI();

  // Para testes na consola: window.RouteTrackBot.pensar("tenho 12 estafetas")
  window.RouteTrackBot = { pensar: function (p) { return pensar(p); } };
})();
