/* RouteTrack — interações do site */
(function () {
  "use strict";

  // Respeita quem pediu ao sistema para reduzir animações
  // (ou ligou "Parar animações" no painel de acessibilidade)
  var reduzMovimento = (window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
    document.documentElement.hasAttribute("data-a11y-pausa");

  /* ---------------------------------------------------------
     Línguas: base usada por todo o ficheiro.
     t("texto em português") devolve o texto na língua atual.
     As traduções estão em js/traducoes.js e js/traducoes-legal.js,
     uma linha por frase: [pt, en, es, fr, ru]. (Ver secção 15.)
     --------------------------------------------------------- */
  var IDIOMAS = window.TRADUCOES_IDIOMAS || ["pt"];
  var DIC = {};            // DIC.es.get("texto pt") -> "texto em espanhol"
  var DIC_PT = new Map();  // texto em qualquer língua -> texto pt (para voltar atrás)

  IDIOMAS.forEach(function (codigo) { DIC[codigo] = new Map(); });
  (window.TRADUCOES_LINHAS || []).forEach(function (linha) {
    var pt = linha[0];
    IDIOMAS.forEach(function (codigo, i) {
      if (i === 0 || !linha[i]) return;
      DIC[codigo].set(pt, linha[i]);
      DIC_PT.set(linha[i], pt);
    });
  });

  var idiomaGuardado = document.documentElement.lang;
  var idiomaAtual = IDIOMAS.indexOf(idiomaGuardado) > 0 ? idiomaGuardado : "pt";
  var aoMudarIdioma = []; // funções a correr quando a língua muda

  function t(pt) {
    if (idiomaAtual === "pt") return pt;
    var dic = DIC[idiomaAtual];
    return dic && dic.has(pt) ? dic.get(pt) : pt;
  }

  // Volta a traduzir um texto que o JS já tinha escrito (em qualquer língua)
  function retraduzir(el) {
    if (!el) return;
    var texto = el.textContent;
    el.textContent = t(DIC_PT.get(texto) || texto);
  }

  // Línguas que usam vírgula nas casas decimais (99,2) — as outras usam ponto (99.2)
  function usaVirgula() { return ["pt", "es", "fr", "ru"].indexOf(idiomaAtual) >= 0; }

  // Em ecrãs grandes o site tem "zoom" (styles.css, início). As medidas do
  // getBoundingClientRect vêm ampliadas, mas os estilos em px são ampliados
  // outra vez; dividir por este fator (tamanho no ecrã / tamanho real) desfaz isso.
  function zoomDaPagina() {
    var b = document.body;
    return b && b.offsetWidth ? b.getBoundingClientRect().width / b.offsetWidth : 1;
  }

  /* =========================================================
     0. MODO CLARO / ESCURO
     Cria o botão no header de todas as páginas e guarda a
     escolha no browser (localStorage), para a próxima visita.
     O <head> de cada página já aplica o tema guardado antes de
     a página aparecer, para não "piscar".
     ========================================================= */
  var raizTema = document.documentElement;
  var botaoTema = null;

  function temaAtual() {
    return raizTema.getAttribute("data-tema") === "claro" ? "claro" : "escuro";
  }

  function aplicarTema(tema, animar) {
    if (animar && !reduzMovimento) {
      raizTema.classList.add("tema-a-mudar");
      setTimeout(function () { raizTema.classList.remove("tema-a-mudar"); }, 450);
    }
    if (tema === "claro") raizTema.setAttribute("data-tema", "claro");
    else raizTema.removeAttribute("data-tema");

    try { localStorage.setItem("tema", tema); } catch (e) { /* modo privado: não guarda */ }

    if (botaoTema) {
      botaoTema.setAttribute("aria-label", tema === "claro" ? t("Mudar para modo escuro") : t("Mudar para modo claro"));
      botaoTema.title = botaoTema.getAttribute("aria-label");
    }
  }
  aoMudarIdioma.push(function () { aplicarTema(temaAtual(), false); });

  var headerInner = document.querySelector(".header-inner");
  if (headerInner) {
    botaoTema = document.createElement("button");
    botaoTema.type = "button";
    botaoTema.className = "tema-toggle";
    botaoTema.innerHTML =
      // sol: aparece no modo escuro (muda para claro)
      '<svg class="icone-sol" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/>' +
      '<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
      // lua: aparece no modo claro (muda para escuro)
      '<svg class="icone-lua" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

    var menuBotao = headerInner.querySelector(".nav-toggle");
    headerInner.insertBefore(botaoTema, menuBotao || null);

    botaoTema.addEventListener("click", function () {
      aplicarTema(temaAtual() === "claro" ? "escuro" : "claro", true);
    });
    aplicarTema(temaAtual(), false); // acerta o texto do botão
  }

  /* =========================================================
     1. ANO ATUAL NO RODAPÉ
     ========================================================= */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     2. HEADER: SOMBRA AO ROLAR
     ========================================================= */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* =========================================================
     3. MENU MOBILE
     Abre/fecha no botão, fecha ao clicar num link, com a tecla
     Esc ou ao tocar fora do menu.
     ========================================================= */
  var toggle = document.querySelector(".nav-toggle");

  function menuAberto() {
    return header.classList.contains("open");
  }

  function definirMenu(abrir) {
    header.classList.toggle("open", abrir);
    toggle.setAttribute("aria-expanded", abrir ? "true" : "false");
    toggle.setAttribute("aria-label", abrir ? t("Fechar menu") : t("Abrir menu"));
  }
  if (toggle && header) aoMudarIdioma.push(function () { definirMenu(menuAberto()); });

  if (toggle && header) {
    toggle.addEventListener("click", function () {
      definirMenu(!menuAberto());
    });

    header.querySelectorAll(".nav a, .header-actions a").forEach(function (link) {
      link.addEventListener("click", function () { definirMenu(false); });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuAberto()) {
        definirMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (e) {
      if (menuAberto() && !header.contains(e.target)) definirMenu(false);
    });
  }

  /* =========================================================
     4. MENU ATIVO: DESTACA A PÁGINA ATUAL
     ========================================================= */
  var paginaAtual = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(function (link) {
    if (link.getAttribute("href") === paginaAtual) link.classList.add("nav-active");
  });

  /* =========================================================
     5. ANIMAÇÃO DE ENTRADA DAS SECÇÕES
     ========================================================= */
  var revealTargets = document.querySelectorAll(".card, .step, .section-head, .sobre-texto, .valor, .plano");
  if ("IntersectionObserver" in window && !reduzMovimento) {
    revealTargets.forEach(function (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      el.style.transition = "opacity .5s ease, transform .5s ease";
    });
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.style.opacity = "1";
          el.style.transform = "none";
          revealObserver.unobserve(el);
          // Depois de aparecer, limpa os estilos inline para não
          // bloquearem as animações de hover definidas no CSS
          setTimeout(function () {
            el.style.removeProperty("opacity");
            el.style.removeProperty("transform");
            el.style.removeProperty("transition");
          }, 600);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  }

  /* =========================================================
     6. CONTADORES ANIMADOS (números do topo da página inicial)
     Lê o valor do próprio HTML, por ex. "-32%" ou "99,2%",
     e conta de 0 até esse valor quando aparece no ecrã.
     ========================================================= */
  function animarContador(el) {
    var texto = el.textContent.trim();
    var partes = texto.match(/^([+-]?)(\d+(?:[.,]\d+)?)(.*)$/);
    if (!partes) return;

    var sinal = partes[1];
    var alvo = parseFloat(partes[2].replace(",", "."));
    var sufixo = partes[3];
    var decimais = /[.,]/.test(partes[2]) ? partes[2].split(/[.,]/)[1].length : 0;
    var duracao = 1400;
    var inicio = null;

    function passo(agora) {
      if (inicio === null) inicio = agora;
      var t = Math.min((agora - inicio) / duracao, 1);
      var suave = 1 - Math.pow(1 - t, 3); // abranda no fim (ease-out)
      // em português a vírgula separa as casas decimais (99,2); em inglês é o ponto (99.2)
      var valor = (alvo * suave).toFixed(decimais);
      if (usaVirgula()) valor = valor.replace(".", ",");
      el.textContent = sinal + valor + sufixo;
      if (t < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  var contadores = document.querySelectorAll(".hero-stats strong");

  // Ao mudar de língua, troca a vírgula/ponto decimal dos números
  aoMudarIdioma.push(function () {
    contadores.forEach(function (el) {
      el.textContent = usaVirgula()
        ? el.textContent.replace(/(\d)\.(\d)/, "$1,$2")
        : el.textContent.replace(/(\d),(\d)/, "$1.$2");
    });
  });
  if (contadores.length && "IntersectionObserver" in window && !reduzMovimento) {
    var contadorObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animarContador(entry.target);
          contadorObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    contadores.forEach(function (el) { contadorObserver.observe(el); });
  }

  /* =========================================================
     7. MAPA: SIMULAÇÃO DE ENTREGAS
     Em cada volta o entregador recebe uma rota NOVA:
       a) escolhe 2 a 4 entregas ao acaso no mapa;
       b) testa todas as ordens possíveis e fica com a mais curta
          (e mostra quantos km e g de CO₂ isso poupa);
       c) calcula o caminho pelas ruas (algoritmo de Dijkstra);
       d) percorre a rota e atualiza o painel.
     A rota seguinte começa onde a anterior acabou. Quando já não
     há encomendas "em distribuição", o dia termina e recomeça.
     ========================================================= */
  var entregador = document.getElementById("entregador");
  if (entregador && !reduzMovimento) iniciarMapa();

  function iniciarMapa() {
    var NS = "http://www.w3.org/2000/svg";
    var svg = entregador.ownerSVGElement;

    var VELOCIDADE = 55;        // unidades do SVG por segundo
    var PAUSA_ENTREGA = 1.4;    // segundos parado em cada entrega
    var PAUSA_PLANEAR = 1.2;    // segundos a "calcular" a rota
    var PAUSA_FIM_DIA = 4;      // segundos no fim do dia
    var CONCLUIDAS_INICIO = 18;
    var DISTRIBUICAO_INICIO = 6;

    var RUAS = [
      "Rua Augusta", "Rua do Carmo", "Rua Garrett", "Rua da Prata",
      "Rua do Ouro", "Rua dos Fanqueiros", "Rua Nova do Almada",
      "Rua de São Tomé", "Rua dos Correeiros", "Rua da Madalena",
      "Largo do Chiado", "Rua da Conceição", "Rua do Comércio",
      "Rua dos Sapateiros", "Calçada do Combro", "Rua da Misericórdia"
    ];

    var rotaFeita = document.getElementById("rota-feita");
    var rotaRestante = document.getElementById("rota-restante");
    var moradaEl = document.getElementById("proxima-morada");
    var tempoEl = document.getElementById("proxima-tempo");
    var concluidasEl = document.getElementById("stat-concluidas");
    var distribuicaoEl = document.getElementById("stat-distribuicao");

    // Troca os círculos fixos do HTML por um grupo controlado pelo JS
    svg.querySelectorAll(".route-point").forEach(function (c) { c.remove(); });
    var grupoParagens = document.createElementNS(NS, "g");
    svg.insertBefore(grupoParagens, entregador);

    /* ---- Mapa como grafo: pontos possíveis e ruas que os ligam ---- */
    var XS = [100, 220, 340, 460];  // ruas verticais
    var YS = [80, 160];             // ruas horizontais (as de baixo ficam tapadas pelo cartão)
    var pontosMapa = [];

    XS.forEach(function (x) { YS.forEach(function (y) { pontosMapa.push([x, y]); }); });     // cruzamentos
    for (var i = 0; i < XS.length - 1; i++) {
      YS.forEach(function (y) { pontosMapa.push([(XS[i] + XS[i + 1]) / 2, y]); });          // meio das ruas horizontais
    }
    XS.forEach(function (x) { pontosMapa.push([x, (YS[0] + YS[1]) / 2]); });                 // meio das ruas verticais

    function chave(p) { return p[0] + "," + p[1]; }

    // Liga cada ponto aos vizinhos na mesma rua
    var vizinhos = {};
    pontosMapa.forEach(function (p) { vizinhos[chave(p)] = []; });

    function ligarRua(pontosDaRua, eixo) {
      pontosDaRua.sort(function (a, b) { return a[eixo] - b[eixo]; });
      for (var i = 1; i < pontosDaRua.length; i++) {
        var a = pontosDaRua[i - 1], b = pontosDaRua[i];
        var d = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
        vizinhos[chave(a)].push({ ponto: b, distancia: d });
        vizinhos[chave(b)].push({ ponto: a, distancia: d });
      }
    }
    YS.forEach(function (y) { ligarRua(pontosMapa.filter(function (p) { return p[1] === y; }), 0); });
    XS.forEach(function (x) { ligarRua(pontosMapa.filter(function (p) { return p[0] === x; }), 1); });

    /* ---- Algoritmo de Dijkstra: caminho mais curto pelas ruas ---- */
    function caminhoMaisCurto(origem, destino) {
      var dist = {}, anterior = {}, visitado = {};
      pontosMapa.forEach(function (p) { dist[chave(p)] = Infinity; });
      dist[chave(origem)] = 0;

      while (true) {
        // escolhe o ponto por visitar com menor distância
        var atual = null, menor = Infinity;
        pontosMapa.forEach(function (p) {
          var k = chave(p);
          if (!visitado[k] && dist[k] < menor) { menor = dist[k]; atual = p; }
        });
        if (!atual || chave(atual) === chave(destino)) break;

        var ka = chave(atual);
        visitado[ka] = true;
        vizinhos[ka].forEach(function (v) {
          var kv = chave(v.ponto);
          if (dist[ka] + v.distancia < dist[kv]) {
            dist[kv] = dist[ka] + v.distancia;
            anterior[kv] = atual;
          }
        });
      }

      // reconstrói o caminho do fim para o início
      var caminho = [destino];
      var k = chave(destino);
      while (anterior[k]) {
        caminho.unshift(anterior[k]);
        k = chave(anterior[k]);
      }
      return { pontos: caminho, distancia: dist[chave(destino)] };
    }

    /* ---- Distância total de uma ordem de entregas ---- */
    function distanciaTotal(origem, ordem) {
      var total = 0, atual = origem;
      ordem.forEach(function (p) {
        total += caminhoMaisCurto(atual, p).distancia;
        atual = p;
      });
      return total;
    }

    // Todas as ordens possíveis de uma lista (com 4 entregas são 24)
    function todasAsOrdens(lista) {
      if (lista.length <= 1) return [lista.slice()];
      var resultado = [];
      lista.forEach(function (p, i) {
        var resto = lista.slice(0, i).concat(lista.slice(i + 1));
        todasAsOrdens(resto).forEach(function (o) { resultado.push([p].concat(o)); });
      });
      return resultado;
    }

    /* ---- Ordena as entregas: testa TODAS as ordens e fica com a mais
       curta (menos quilómetros = menos combustível e menos CO₂).
       Ir sempre para a mais próxima pode obrigar a voltar para trás;
       assim isso nunca acontece. ---- */
    function ordenarEntregas(origem, entregas) {
      var melhor = entregas, menor = Infinity;
      todasAsOrdens(entregas).forEach(function (ordem) {
        // em caso de empate, prefere a que não obriga a dar meia-volta
        var d = distanciaTotal(origem, ordem) + inversoes(montarCaminho(ordem).pontos) * 0.5;
        if (d < menor) { menor = d; melhor = ordem; }
      });
      return melhor;
    }

    /* ---- Etiqueta da poupança: compara a rota otimizada com fazer as
       entregas pela ordem em que chegaram ---- */
    var METROS_POR_UNIDADE = 10;  // escala do mapa da demo
    var CO2_POR_KM = 150;         // gramas de CO₂ por km (carrinha a gasóleo)
    var poupancaEl = document.createElement("div");
    poupancaEl.className = "map-poupanca";
    poupancaEl.setAttribute("aria-live", "polite");
    svg.parentNode.appendChild(poupancaEl);
    var poupada = null;           // unidades poupadas na rota atual

    function mostrarPoupanca() {
      if (poupada === null) { poupancaEl.hidden = true; return; }
      poupancaEl.hidden = false;
      if (poupada <= 0) {
        poupancaEl.innerHTML = '<strong>' + t("Rota otimizada") + '</strong><span>' + t("Já era a mais curta") + '</span>';
        return;
      }
      var km = poupada * METROS_POR_UNIDADE / 1000;
      var kmTexto = km.toFixed(1);
      if (usaVirgula()) kmTexto = kmTexto.replace(".", ",");
      var co2 = Math.round(km * CO2_POR_KM);
      poupancaEl.innerHTML = '<strong>' + t("Rota otimizada") + '</strong><span>−' + kmTexto + ' km · −' + co2 + ' g CO₂</span>';
    }

    function aleatorio(min, max) {
      return min + Math.floor(Math.random() * (max - min + 1));
    }

    function baralhar(lista) {
      for (var i = lista.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = lista[i]; lista[i] = lista[j]; lista[j] = t;
      }
      return lista;
    }

    /* ---- Estado da simulação ---- */
    var posicao = [100, 160];
    var pontos = [posicao];     // pontos da rota atual
    var acumulada = [0];        // distância acumulada até cada ponto
    var paragens = [];          // { ponto, morada, circulo }
    var proxima = 0;
    var percorrido = 0;
    var emMovimento = false;
    var pausa = 0;
    var depoisDaPausa = null;
    var concluidas, distribuicao, anterior;

    function esperar(segundos, depois) {
      emMovimento = false;
      pausa = segundos;
      depoisDaPausa = depois;
    }

    function doisDigitos(n) { return (n < 10 ? "0" : "") + n; }

    function atualizarPainel() {
      concluidasEl.textContent = concluidas;
      distribuicaoEl.textContent = doisDigitos(distribuicao);
    }

    function criarCirculo(p, classe) {
      var c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", p[0]);
      c.setAttribute("cy", p[1]);
      c.setAttribute("r", 5);
      c.setAttribute("class", classe);
      grupoParagens.appendChild(c);
      return c;
    }

    function caminhoSVG(lista) {
      return lista.map(function (p, i) { return (i ? "L " : "M ") + p[0] + " " + p[1]; }).join(" ");
    }

    // Junta os troços (Dijkstra) de uma ordem de entregas num só caminho
    function montarCaminho(ordem) {
      var lista = [posicao], indices = [], atual = posicao;
      ordem.forEach(function (destino) {
        var troco = caminhoMaisCurto(atual, destino).pontos;
        for (var i = 1; i < troco.length; i++) lista.push(troco[i]);
        indices.push(lista.length - 1);
        atual = destino;
      });
      return { pontos: lista, paragens: indices };
    }

    // Conta as vezes que o caminho dá meia-volta (A → B → A)
    function inversoes(lista) {
      var n = 0;
      for (var i = 2; i < lista.length; i++) {
        if (chave(lista[i]) === chave(lista[i - 2])) n++;
      }
      return n;
    }

    // Cria uma rota nova a partir da posição atual
    function planearRota() {
      var quantas = Math.min(aleatorio(2, 4), distribuicao);
      var possiveis = pontosMapa.filter(function (p) { return chave(p) !== chave(posicao); });

      // Um bom planeador evita inversões de marcha (voltar para trás na
      // mesma rua): gastam tempo e combustível. Se as entregas sorteadas
      // obrigarem a isso, a simulação sorteia outras (até 30 tentativas).
      var escolhidas, ordem, caminho;
      for (var tentativa = 0; tentativa < 30; tentativa++) {
        escolhidas = baralhar(possiveis).slice(0, quantas);
        ordem = ordenarEntregas(posicao, escolhidas);
        caminho = montarCaminho(ordem);
        if (inversoes(caminho.pontos) === 0) break;
      }
      poupada = distanciaTotal(posicao, escolhidas) - distanciaTotal(posicao, ordem);
      mostrarPoupanca();

      pontos = caminho.pontos;
      paragens = caminho.paragens.map(function (indice) {
        return { ponto: indice, morada: RUAS[aleatorio(0, RUAS.length - 1)] + ", " + aleatorio(1, 180) };
      });

      acumulada = [0];
      for (var j = 1; j < pontos.length; j++) {
        acumulada.push(acumulada[j - 1] +
          Math.abs(pontos[j][0] - pontos[j - 1][0]) + Math.abs(pontos[j][1] - pontos[j - 1][1]));
      }

      // Desenha a rota nova
      grupoParagens.innerHTML = "";
      criarCirculo(posicao, "route-point visitada");
      paragens.forEach(function (p) { p.circulo = criarCirculo(pontos[p.ponto], "route-point"); });
      rotaRestante.setAttribute("d", caminhoSVG(pontos));
      percorrido = 0;
      proxima = 0;
    }

    // Posição (x, y) depois de percorrer "d" unidades da rota
    function posicaoEm(d) {
      for (var i = 1; i < pontos.length; i++) {
        if (d <= acumulada[i]) {
          var t = (d - acumulada[i - 1]) / (acumulada[i] - acumulada[i - 1]);
          return [
            pontos[i - 1][0] + (pontos[i][0] - pontos[i - 1][0]) * t,
            pontos[i - 1][1] + (pontos[i][1] - pontos[i - 1][1]) * t
          ];
        }
      }
      return pontos[pontos.length - 1];
    }

    // Caminho do início da rota até à posição atual (troço já feito)
    function caminhoAte(d) {
      var feito = [pontos[0]];
      for (var i = 1; i < pontos.length && acumulada[i] < d; i++) feito.push(pontos[i]);
      feito.push(posicaoEm(d));
      return caminhoSVG(feito);
    }

    /* ---- Fases da simulação ---- */
    function comecarPlaneamento() {
      posicao = pontos[pontos.length - 1];
      moradaEl.textContent = t("A calcular a melhor rota…");
      tempoEl.textContent = "…";
      poupada = null;
      mostrarPoupanca();
      esperar(PAUSA_PLANEAR, function () {
        planearRota();
        seguirParaProxima();
      });
    }

    function seguirParaProxima() {
      moradaEl.textContent = paragens[proxima].morada;
      emMovimento = true;
    }

    function chegouAParagem() {
      paragens[proxima].circulo.classList.add("visitada");
      concluidas++;
      distribuicao--;
      atualizarPainel();
      tempoEl.textContent = t("Entregue ✓");
      proxima++;

      if (proxima < paragens.length) esperar(PAUSA_ENTREGA, seguirParaProxima);
      else if (distribuicao > 0) esperar(PAUSA_ENTREGA, comecarPlaneamento);
      else esperar(PAUSA_ENTREGA, fimDoDia);
    }

    function fimDoDia() {
      moradaEl.textContent = t("Todas as entregas de hoje feitas!");
      tempoEl.textContent = "✓";
      poupada = null;
      mostrarPoupanca();
      esperar(PAUSA_FIM_DIA, function () {
        concluidas = CONCLUIDAS_INICIO;
        distribuicao = DISTRIBUICAO_INICIO;
        atualizarPainel();
        comecarPlaneamento();
      });
    }

    /* ---- Ciclo de animação ---- */
    function animar(agora) {
      // "Parar animações" ligado no painel de acessibilidade: fica parado
      if (document.documentElement.hasAttribute("data-a11y-pausa")) {
        anterior = agora;
        requestAnimationFrame(animar);
        return;
      }

      // Limita o salto de tempo (ex.: ao voltar a um separador em segundo plano)
      var dt = anterior ? Math.min((agora - anterior) / 1000, 0.05) : 0;
      anterior = agora;

      if (pausa > 0) {
        pausa -= dt;
        if (pausa <= 0 && depoisDaPausa) {
          var depois = depoisDaPausa;
          depoisDaPausa = null;
          depois();
        }
      } else if (emMovimento) {
        percorrido += VELOCIDADE * dt;
        var destino = acumulada[paragens[proxima].ponto];
        if (percorrido >= destino) {
          percorrido = destino;
          chegouAParagem();
        } else {
          tempoEl.textContent = Math.max(1, Math.ceil((destino - percorrido) / 30)) + " min";
        }
      }

      var p = posicaoEm(percorrido);
      entregador.setAttribute("transform", "translate(" + p[0] + ", " + p[1] + ")");
      rotaFeita.setAttribute("d", caminhoAte(percorrido));
      requestAnimationFrame(animar);
    }

    // Ao mudar de língua, traduz o que estiver escrito no cartão "Próxima entrega"
    aoMudarIdioma.push(function () { retraduzir(moradaEl); retraduzir(tempoEl); mostrarPoupanca(); });

    concluidas = CONCLUIDAS_INICIO;
    distribuicao = DISTRIBUICAO_INICIO;
    atualizarPainel();
    comecarPlaneamento();
    requestAnimationFrame(animar);
  }

  /* =========================================================
     7b. DEMONSTRAÇÃO DA APLICAÇÃO (dentro do portátil)
     - Menu lateral: Mapa, Entregas, Equipa e Relatórios.
     - Entregas: filtros e clicar numa entrega marca-a como entregue.
     - Equipa: o botão de mensagem mostra um aviso.
     - Relatórios: troca entre a semana e o mês.
     Os textos estão todos no HTML (assim são traduzidos como o resto).
     ========================================================= */
  var appDemo = document.querySelector(".app-demo");
  if (appDemo) iniciarAppDemo();

  function iniciarAppDemo() {
    var tabs = appDemo.querySelectorAll(".app-tab");
    var ecras = appDemo.querySelectorAll(".app-ecra");
    var caminhos = appDemo.querySelectorAll("[data-caminho]");

    // Anima as barras do gráfico de novo (tira e volta a pôr a classe)
    function reanimarBarras(conjunto) {
      conjunto.classList.remove("mostrar");
      void conjunto.offsetWidth; // obriga o browser a "reparar" que a classe saiu
      conjunto.classList.add("mostrar");
    }

    /* ---- Separadores ---- */
    function mostrarEcra(nome) {
      tabs.forEach(function (b) {
        var ativo = b.getAttribute("data-ecra") === nome;
        b.classList.toggle("ativo", ativo);
        b.setAttribute("aria-selected", ativo ? "true" : "false");
      });
      ecras.forEach(function (e) {
        var ativo = e.getAttribute("data-ecra") === nome;
        e.classList.toggle("ativo", ativo);
        if (ativo) e.removeAttribute("inert"); else e.setAttribute("inert", "");
      });
      caminhos.forEach(function (c) { c.hidden = c.getAttribute("data-caminho") !== nome; });
      if (nome === "relatorios") reanimarBarras(appDemo.querySelector(".ag-barras.mostrar"));
    }
    tabs.forEach(function (b) {
      b.addEventListener("click", function () { mostrarEcra(b.getAttribute("data-ecra")); });
    });
    mostrarEcra("mapa");

    /* ---- Entregas ---- */
    var entregas = appDemo.querySelectorAll(".app-entrega");
    var nEntregues = document.getElementById("app-n-entregues");
    var filtroAtual = "todas";
    var campoPesquisa = appDemo.querySelector(".app-procurar input");
    var botaoUrgentes = appDemo.querySelector(".app-urgentes");
    var semResultados = appDemo.querySelector(".app-sem-resultados");
    var LIMITE_URGENTE = 30; // com 30 minutos ou menos de prazo, conta como urgente

    // Tira acentos e põe em minúsculas ("Calçada" → "calcada"), para a pesquisa não falhar por isso
    function normalizar(texto) {
      return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    }

    // Urgente = ainda não entregue E (cliente pediu prioridade OU falta pouco tempo)
    function eUrgente(b) {
      if (b.getAttribute("data-estado") === "entregue") return false;
      var prazo = Number(b.getAttribute("data-prazo"));
      return b.getAttribute("data-prioridade") === "alta" || (prazo > 0 && prazo <= LIMITE_URGENTE);
    }

    // Escreve "Faltam 15 min" / "Faltam 2 h" e marca as urgentes
    function escreverPrazos() {
      entregas.forEach(function (b) {
        var prazoEl = b.querySelector(".ae-prazo");
        var prazo = Number(b.getAttribute("data-prazo"));
        if (b.getAttribute("data-estado") === "entregue" || !prazo) {
          prazoEl.textContent = "";
        } else {
          var tempo = prazo < 60 ? prazo + " min" : Math.round(prazo / 60) + " h";
          prazoEl.textContent = t("Faltam {n}").replace("{n}", tempo);
        }
        prazoEl.classList.toggle("pouco-tempo", prazo > 0 && prazo <= LIMITE_URGENTE);
        b.classList.toggle("urgente", eUrgente(b));
      });
    }

    function aplicarFiltro() {
      escreverPrazos();
      var procura = normalizar(campoPesquisa.value.trim());
      var soUrgentes = botaoUrgentes.getAttribute("aria-pressed") === "true";
      var visiveis = 0;

      entregas.forEach(function (b) {
        var entregue = b.getAttribute("data-estado") === "entregue";
        var esconder = (filtroAtual === "pendentes" && entregue) || (filtroAtual === "entregues" && !entregue);
        if (soUrgentes && !eUrgente(b)) esconder = true;
        // Procura no n.º, morada, cliente (e a palavra "urgente" também funciona)
        if (procura) {
          var texto = normalizar(
            b.querySelector(".ae-id").textContent + " " +
            b.querySelector(".ae-info strong").textContent + " " +
            b.querySelector(".ae-info small span").textContent +
            (eUrgente(b) ? " urgente " + t("Urgente") : ""));
          if (texto.indexOf(procura) === -1) esconder = true;
        }
        b.parentNode.classList.toggle("escondida", esconder);
        // Em "Urgentes", a que tem menos tempo aparece primeiro
        b.parentNode.style.order = soUrgentes ? (Number(b.getAttribute("data-prazo")) || 999) : "";
        if (!esconder) visiveis++;
      });

      semResultados.hidden = visiveis > 0;
      nEntregues.textContent = appDemo.querySelectorAll('.app-entrega[data-estado="entregue"]').length;
    }

    campoPesquisa.addEventListener("input", aplicarFiltro);
    botaoUrgentes.addEventListener("click", function () {
      botaoUrgentes.setAttribute("aria-pressed", botaoUrgentes.getAttribute("aria-pressed") === "true" ? "false" : "true");
      aplicarFiltro();
    });
    aoMudarIdioma.push(aplicarFiltro);
    aplicarFiltro();

    entregas.forEach(function (b) {
      b.addEventListener("click", function () {
        // Marca como entregue; se já estava, volta ao estado inicial (para poder experimentar outra vez)
        if (b.getAttribute("data-estado") !== "entregue") {
          b.setAttribute("data-estado", "entregue");
          b.classList.remove("acabou");
          void b.offsetWidth;
          b.classList.add("acabou");
        } else {
          var inicial = b.getAttribute("data-inicial");
          b.setAttribute("data-estado", inicial === "entregue" ? "pendente" : inicial);
        }
        aplicarFiltro();
      });
    });

    appDemo.querySelectorAll("[data-filtro]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        filtroAtual = chip.getAttribute("data-filtro");
        appDemo.querySelectorAll("[data-filtro]").forEach(function (c) { c.classList.toggle("ativo", c === chip); });
        aplicarFiltro();
      });
    });

    /* ---- Equipa: aviso "Mensagem enviada a …" ---- */
    var aviso = appDemo.querySelector(".app-aviso");
    var avisoNome = appDemo.querySelector(".app-aviso-nome");
    var temporizadorAviso;
    appDemo.querySelectorAll(".ap-msg").forEach(function (b) {
      b.addEventListener("click", function () {
        avisoNome.textContent = b.getAttribute("data-nome");
        aviso.classList.add("ver");
        clearTimeout(temporizadorAviso);
        temporizadorAviso = setTimeout(function () { aviso.classList.remove("ver"); }, 2200);
      });
    });

    /* ---- Relatórios: Semana / Mês ---- */
    appDemo.querySelectorAll("[data-periodo]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var periodo = chip.getAttribute("data-periodo");
        appDemo.querySelectorAll("[data-periodo]").forEach(function (c) { c.classList.toggle("ativo", c === chip); });
        appDemo.querySelectorAll(".app-kpis strong").forEach(function (s) {
          s.textContent = s.getAttribute("data-" + periodo);
        });
        appDemo.querySelectorAll(".ag-barras").forEach(function (g) { g.classList.remove("mostrar"); });
        reanimarBarras(appDemo.querySelector(".ag-" + periodo));
      });
    });
  }

  /* =========================================================
     7c. "SISTEMA" DO PORTÁTIL
     O portátil começa desligado. O botão de ligar é a tecla do
     canto do teclado: ao carregar aparece o logótipo a carregar e
     depois o ambiente de trabalho com ícones.
     - RouteTrack: abre a demonstração da app (o "X" volta atrás).
     - As outras apps abrem uma janela pequena com algo para mexer.
     O estado fica em .portatil[data-pc] e o CSS mostra o ecrã certo.
     ========================================================= */
  var portatil = document.querySelector(".portatil");
  if (portatil && portatil.querySelector(".pc-so")) iniciarPC();

  function iniciarPC() {
    var so = portatil.querySelector(".pc-so");
    var app = portatil.querySelector(".app-demo");
    var ecras = so.querySelectorAll("[data-pc-ecra]");
    var iconeRT = so.querySelector(".pc-app-rt");
    var dica = so.querySelector(".pc-dica");
    var hora = so.querySelector(".pc-hora");
    var energia = portatil.querySelector(".pd-energia");
    var janelas = so.querySelectorAll(".pc-janela");
    var temporizadorArranque;

    // Só mexe no foco se o utilizador já estiver a usar o portátil (teclado)
    function focar(el) {
      if (el && portatil.contains(document.activeElement)) el.focus({ preventScroll: true });
    }

    function mudarEstado(novo) {
      portatil.setAttribute("data-pc", novo);
      var naApp = novo === "app";
      // O que não se vê não pode receber cliques nem foco
      if (naApp) { app.removeAttribute("inert"); so.setAttribute("inert", ""); }
      else { app.setAttribute("inert", ""); so.removeAttribute("inert"); }
      ecras.forEach(function (e) {
        if (e.getAttribute("data-pc-ecra") === novo) e.removeAttribute("inert");
        else e.setAttribute("inert", "");
      });
      // Em modo telemóvel o botão de ligar diz "telemóvel"
      var tel = portatil.classList.contains("modo-tel");
      energia.setAttribute("aria-label", novo === "desligado"
        ? (tel ? t("Ligar o telemóvel") : t("Ligar o portátil"))
        : (tel ? t("Desligar o telemóvel") : t("Desligar o portátil")));
      energia.title = energia.getAttribute("aria-label");
    }

    /* ---- Portátil ou telemóvel ----
       Em ecrãs pequenos é sempre telemóvel. No computador, os botões
       "Portátil" / "Telemóvel" por baixo deixam escolher. O CSS muda o
       aspeto com a classe .modo-tel; o "sistema" continua igual. */
    var ecraTelemovel = window.matchMedia("(max-width: 560px)");
    var botoesAparelho = document.querySelectorAll(".aparelho-troca [data-aparelho]");
    var escolhaAparelho = "pc";
    function aplicarAparelho() {
      var tel = ecraTelemovel.matches || escolhaAparelho === "tel";
      portatil.classList.toggle("modo-tel", tel);
      botoesAparelho.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-aparelho") === escolhaAparelho));
      });
      mudarEstado(portatil.getAttribute("data-pc") || "desligado");
    }
    botoesAparelho.forEach(function (b) {
      b.addEventListener("click", function () {
        escolhaAparelho = b.getAttribute("data-aparelho");
        aplicarAparelho();
      });
    });
    if (ecraTelemovel.addEventListener) ecraTelemovel.addEventListener("change", aplicarAparelho);
    else if (ecraTelemovel.addListener) ecraTelemovel.addListener(aplicarAparelho);
    aplicarAparelho();
    aoMudarIdioma.push(function () { mudarEstado(portatil.getAttribute("data-pc")); escreverData(); });

    function atualizarHora() {
      var d = new Date();
      hora.textContent = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
    }
    atualizarHora();
    setInterval(atualizarHora, 20000);

    /* ---- Botão de ligar/desligar (no teclado) ---- */
    energia.addEventListener("click", function () {
      clearTimeout(temporizadorArranque);
      if (portatil.getAttribute("data-pc") !== "desligado") {
        fecharJanelas();
        mudarEstado("desligado");
        return;
      }
      mudarEstado("arranque");
      temporizadorArranque = setTimeout(function () {
        mudarEstado("ambiente");
      }, reduzMovimento ? 300 : 1800);
    });

    /* ---- Janelas das outras apps ---- */
    function fecharJanelas() {
      janelas.forEach(function (j) { j.hidden = true; });
      dica.style.visibility = "";
    }
    function abrirJanela(nome) {
      fecharJanelas();
      var j = so.querySelector('.pc-janela[data-janela="' + nome + '"]');
      j.hidden = false;
      dica.style.visibility = "hidden";
      focar(j.querySelector(".pc-janela-fechar"));
    }
    janelas.forEach(function (j) {
      j.querySelector(".pc-janela-fechar").addEventListener("click", function () {
        var nome = j.getAttribute("data-janela");
        fecharJanelas();
        focar(so.querySelector('.pc-app[data-app="' + nome + '"]'));
      });
    });

    // Ícones do ambiente de trabalho
    so.querySelectorAll(".pc-app").forEach(function (b) {
      b.addEventListener("click", function () {
        var nome = b.getAttribute("data-app");
        if (nome !== "routetrack") { abrirJanela(nome); return; }
        // A app RouteTrack "cresce" a partir do sítio do ícone
        fecharJanelas();
        var r = b.querySelector(".pc-icone").getBoundingClientRect();
        var a = app.getBoundingClientRect();
        var z = zoomDaPagina(); // zoom do site em ecrãs grandes
        app.style.setProperty("--abrir-x", (r.left + r.width / 2 - a.left) / z + "px");
        app.style.setProperty("--abrir-y", (r.top + r.height / 2 - a.top) / z + "px");
        mudarEstado("app");
        focar(app.querySelector(".app-tab.ativo"));
      });
    });

    // "X" da app RouteTrack: volta ao ambiente de trabalho
    app.querySelector(".app-fechar").addEventListener("click", function () {
      mudarEstado("ambiente");
      iconeRT.focus({ preventScroll: true });
    });

    /* Navegador: recarregar a página (o número de visitas sobe) */
    var site = so.querySelector(".pj-site");
    var visitas = so.querySelector(".pj-visitas");
    var recarregar = so.querySelector(".pj-recarregar");
    recarregar.addEventListener("click", function () {
      recarregar.classList.remove("girar");
      void recarregar.offsetWidth;
      recarregar.classList.add("girar");
      site.classList.add("a-carregar");
      setTimeout(function () {
        visitas.textContent = Number(visitas.textContent) + 1 + Math.floor(Math.random() * 3);
        site.classList.remove("a-carregar");
      }, 500);
    });

    /* Mensagens: escrever e enviar (o João responde) */
    var msgs = so.querySelector(".pj-msgs");
    var formMsg = so.querySelector(".pj-escrever");
    function juntarMensagem(texto, minha, nome) {
      var p = document.createElement("p");
      p.className = "pj-msg" + (minha ? " eu" : "");
      if (nome) { var b = document.createElement("b"); b.textContent = nome; p.appendChild(b); }
      var s = document.createElement("span");
      s.textContent = texto; // textContent: o que se escreve nunca é tratado como HTML
      p.appendChild(s);
      msgs.appendChild(p);
      msgs.scrollTop = msgs.scrollHeight;
    }
    formMsg.addEventListener("submit", function (e) {
      e.preventDefault();
      var campo = formMsg.querySelector("input");
      var texto = campo.value.trim();
      if (!texto) return;
      juntarMensagem(texto, true);
      campo.value = "";
      setTimeout(function () { juntarMensagem(t("Combinado, obrigado!"), false, "João Silva"); }, 900);
    });

    /* Ficheiros: clicar seleciona */
    var ficheiros = so.querySelectorAll(".pj-ficheiros button");
    ficheiros.forEach(function (b) {
      b.addEventListener("click", function () {
        ficheiros.forEach(function (o) { o.classList.toggle("selecionado", o === b); });
      });
    });

    /* Calendário: data de hoje e eventos que se marcam como feitos */
    var dataEl = so.querySelector(".pj-data");
    function escreverData() {
      try {
        var texto = new Date().toLocaleDateString(document.documentElement.lang || "pt-PT",
          { weekday: "long", day: "numeric", month: "long" });
        dataEl.textContent = texto.charAt(0).toUpperCase() + texto.slice(1); // só a 1.ª letra em maiúscula
      } catch (erro) { dataEl.textContent = new Date().toLocaleDateString(); }
    }
    escreverData();
    so.querySelectorAll(".pj-eventos button").forEach(function (b) {
      b.addEventListener("click", function () { b.classList.toggle("feito"); });
    });

    /* Definições: brilho, luz noturna e cor do fundo */
    var brilho = so.querySelector(".pj-brilho");
    var luz = so.querySelector(".pj-interruptor");
    function aplicarEcra() {
      var filtro = "brightness(" + brilho.value / 100 + ")" + (luz.getAttribute("aria-checked") === "true" ? " sepia(.55)" : "");
      so.style.filter = filtro;
      app.style.filter = filtro;
    }
    brilho.addEventListener("input", aplicarEcra);
    luz.addEventListener("click", function () {
      luz.setAttribute("aria-checked", luz.getAttribute("aria-checked") === "true" ? "false" : "true");
      aplicarEcra();
    });
    var ambiente = so.querySelector(".pc-ambiente");
    so.querySelectorAll(".pj-fundos [data-fundo]").forEach(function (b) {
      b.addEventListener("click", function () {
        so.querySelectorAll(".pj-fundos [data-fundo]").forEach(function (o) { o.classList.toggle("ativo", o === b); });
        ambiente.setAttribute("data-fundo", b.getAttribute("data-fundo"));
      });
    });

    mudarEstado("desligado");
  }

  /* =========================================================
     8. FORMULÁRIO DE CONTACTO: VALIDAÇÃO
     Mostra erros em português debaixo de cada campo.
     (Protótipo: não envia os dados para nenhum servidor.)
     ========================================================= */
  var form = document.getElementById("contacto-form");
  if (form) iniciarFormulario(form);

  function iniciarFormulario(form) {
    form.noValidate = true; // o JS passa a tratar da validação

    var regras = {
      nome: function (v) {
        if (!v) return t("Escreve o teu nome.");
        if (v.length < 2) return t("O nome tem de ter pelo menos 2 letras.");
        return "";
      },
      email: function (v) {
        if (!v) return t("Escreve o teu email.");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return t("Este email não parece válido (ex.: nome@empresa.pt).");
        return "";
      },
      mensagem: function (v) {
        if (!v) return t("Escreve a tua mensagem.");
        if (v.length < 10) {
          // {n} é substituído pelo número de caracteres que faltam
          return t("A mensagem tem de ter pelo menos 10 caracteres (faltam {n}).").replace("{n}", 10 - v.length);
        }
        return "";
      }
    };

    var aviso = document.getElementById("contacto-aviso");
    var botao = form.querySelector('button[type="submit"]');

    // Ao mudar de língua, volta a mostrar os erros visíveis na nova língua
    aoMudarIdioma.push(function () {
      Object.keys(regras).forEach(function (id) {
        var erro = document.getElementById("erro-" + id);
        if (erro && !erro.hidden) validarCampo(id);
      });
    });

    // Cria a linha de erro debaixo de cada campo com regras
    Object.keys(regras).forEach(function (id) {
      var campo = document.getElementById(id);
      var erro = document.createElement("p");
      erro.className = "form-erro";
      erro.id = "erro-" + id;
      erro.hidden = true;
      campo.parentNode.appendChild(erro);
      campo.setAttribute("aria-describedby", erro.id);

      // Valida ao sair do campo; depois do 1.º erro, valida enquanto se escreve
      campo.addEventListener("blur", function () {
        if (campo.value.trim()) validarCampo(id);
      });
      campo.addEventListener("input", function () {
        aviso.hidden = true;
        if (campo.getAttribute("aria-invalid") === "true") validarCampo(id);
      });
    });

    function validarCampo(id) {
      var campo = document.getElementById(id);
      var erro = document.getElementById("erro-" + id);
      var mensagem = regras[id](campo.value.trim());

      erro.textContent = mensagem;
      erro.hidden = !mensagem;
      campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
      campo.parentNode.classList.toggle("invalido", !!mensagem);
      return !mensagem;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var primeiroErro = null;
      Object.keys(regras).forEach(function (id) {
        if (!validarCampo(id) && !primeiroErro) primeiroErro = document.getElementById(id);
      });

      if (primeiroErro) {
        primeiroErro.focus();
        return;
      }

      // Simula o envio
      var textoBotao = botao.innerHTML; // guarda o texto atual (na língua que estiver)
      botao.disabled = true;
      botao.textContent = t("A enviar…");

      setTimeout(function () {
        botao.disabled = false;
        botao.innerHTML = textoBotao;
        form.reset();
        Object.keys(regras).forEach(function (id) {
          document.getElementById(id).removeAttribute("aria-invalid");
        });
        aviso.hidden = false;
      }, 1200);
    });
  }

  /* =========================================================
     9. MENU E ÍNDICE QUE ACOMPANHAM A PÁGINA
     - Página inicial: "Funcionalidades" / "Como funciona" acendem
       quando se está nessa secção (senão fica "Início").
     - Páginas legais: o índice destaca a secção que se está a ler.
     ========================================================= */
  var linksMenu = [];    // { link, alvo }
  var linksIndice = [];  // { link, alvo }

  document.querySelectorAll(".nav a, .legal-indice a").forEach(function (link) {
    var href = link.getAttribute("href");
    var cardinal = href.indexOf("#");
    if (cardinal < 0) return;

    var ficheiro = href.slice(0, cardinal);
    if (ficheiro && ficheiro !== paginaAtual) return; // link para outra página

    var alvo = document.getElementById(href.slice(cardinal + 1));
    if (!alvo) return;

    var par = { link: link, alvo: alvo };
    if (link.closest(".legal-indice")) linksIndice.push(par);
    else linksMenu.push(par);
  });

  var linkInicio = document.querySelector('.nav a[href="' + paginaAtual + '"]');

  // Secções curtas no fim da página nunca chegam ao topo do ecrã.
  // Por isso guardamos o link em que se clicou, para o destacar lá em baixo.
  var linkClicado = null;
  linksIndice.forEach(function (par) {
    par.link.addEventListener("click", function () { linkClicado = par.link; });
  });
  ["wheel", "touchstart", "keydown"].forEach(function (evento) {
    // se a pessoa voltar a rolar sozinha, esquece o clique
    window.addEventListener(evento, function () { linkClicado = null; }, { passive: true });
  });

  function atualizarSeccaoAtual() {
    // Menu: a secção que está a cruzar a linha a 35% da altura do ecrã
    if (linksMenu.length) {
      var linha = window.innerHeight * 0.35;
      var ativo = null;
      linksMenu.forEach(function (par) {
        var r = par.alvo.getBoundingClientRect();
        if (r.top <= linha && r.bottom > linha) ativo = par.link;
      });
      linksMenu.forEach(function (par) { par.link.classList.toggle("nav-active", par.link === ativo); });
      if (linkInicio) linkInicio.classList.toggle("nav-active", !ativo);
    }

    // Índice: o último título que já passou por baixo do header
    if (linksIndice.length) {
      var atual = null;
      var noFim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (noFim) {
        atual = linkClicado || linksIndice[linksIndice.length - 1].link;
      } else {
        linksIndice.forEach(function (par) {
          if (par.alvo.getBoundingClientRect().top <= 140) atual = par.link;
        });
      }
      linksIndice.forEach(function (par) { par.link.classList.toggle("ativo", par.link === atual); });
    }
  }

  if (linksMenu.length || linksIndice.length) {
    var pedidoSpy = false;
    window.addEventListener("scroll", function () {
      // requestAnimationFrame evita recalcular dezenas de vezes por scroll
      if (pedidoSpy) return;
      pedidoSpy = true;
      requestAnimationFrame(function () {
        atualizarSeccaoAtual();
        pedidoSpy = false;
      });
    }, { passive: true });
    window.addEventListener("resize", atualizarSeccaoAtual);
    atualizarSeccaoAtual();
  }

  /* =========================================================
     10. BOTÃO "VOLTAR AO TOPO" (em forma de estrada)
     Só aparece em páginas compridas, depois de descer um pouco.
     É uma estrada vertical: no topo está o pino (o destino, que é
     o início da página). À medida que se desce, o entregador desce
     pela estrada e o caminho feito fica vermelho. Ao clicar, a
     página sobe e o entregador conduz de volta até ao pino,
     porque a posição dele segue o scroll.
     ========================================================= */
  function iniciarVoltarAoTopo() {
    var raiz = document.documentElement;
    if (raiz.scrollHeight < window.innerHeight * 2.5) return; // página curta

    // Coordenadas dentro do desenho (viewBox 40 x 160)
    var TOPO = 34;   // onde o camião está no início da página
    var FUNDO = 142; // onde está no fim da página

    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = "voltar-topo";
    botao.setAttribute("aria-label", t("Voltar ao topo"));
    botao.title = t("Voltar ao topo");
    aoMudarIdioma.push(function () {
      botao.setAttribute("aria-label", t("Voltar ao topo"));
      botao.title = t("Voltar ao topo");
    });
    botao.innerHTML =
      '<svg class="vt-desenho" viewBox="0 0 40 160" aria-hidden="true">' +
        '<rect class="vt-estrada" x="12" y="24" width="16" height="128" rx="3"/>' +         // o alcatrão
        '<rect class="vt-progresso" x="12" y="24" width="16" height="0" rx="3"/>' +         // caminho já feito
        '<line class="vt-faixa" x1="20" y1="27" x2="20" y2="149"/>' +                       // tracejado do meio
        '<rect class="vt-fim" x="15" y="152" width="10" height="3" rx="1.5"/>' +             // fim da estrada
        // o camião visto de cima (desenhado de frente para baixo, centrado em 0,0)
        '<g class="vt-camiao" transform="translate(20 ' + TOPO + ')">' +
          '<g class="vt-camiao-corpo">' +
            '<rect class="vt-carga" x="-5" y="-10" width="10" height="13" rx="1.5"/>' +   // caixa de carga
            '<rect class="vt-faixa-carga" x="-5" y="-3.5" width="10" height="1.6"/>' +     // risca vermelha
            '<rect class="vt-cabine" x="-4.6" y="3.6" width="9.2" height="6.4" rx="2.2"/>' + // cabine
            '<rect class="vt-vidro" x="-3.4" y="7" width="6.8" height="2" rx="0.8"/>' +     // para-brisas
          "</g>" +
        "</g>" +
        // pino de localização no topo (o destino)
        '<g class="vt-pino"><path d="M20 22s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="20" cy="11" r="2.4"/></g>' +
      "</svg>";
    document.body.appendChild(botao);

    var progresso = botao.querySelector(".vt-progresso");
    var camiao = botao.querySelector(".vt-camiao");
    var corpo = botao.querySelector(".vt-camiao-corpo");
    var ultimoScroll = window.scrollY;

    var pedido = false;
    function atualizar() {
      var maximo = raiz.scrollHeight - window.innerHeight;
      var lido = maximo > 0 ? Math.min(window.scrollY / maximo, 1) : 0;

      // o camião desce pela estrada; o caminho feito (do topo até ele) fica vermelho
      var y = TOPO + lido * (FUNDO - TOPO);
      camiao.setAttribute("transform", "translate(20 " + y.toFixed(2) + ")");
      progresso.setAttribute("height", Math.max(0, y - 24).toFixed(2));

      // vira-se conforme o sentido: a descer olha para baixo, a subir olha para cima
      if (window.scrollY < ultimoScroll - 2) corpo.classList.add("a-subir");
      else if (window.scrollY > ultimoScroll + 2) corpo.classList.remove("a-subir");
      ultimoScroll = window.scrollY;

      botao.classList.toggle("visivel", window.scrollY > 500);
      botao.classList.toggle("chegou", lido > 0.995); // fim da página: o fim da estrada "acende"
      pedido = false;
    }

    window.addEventListener("scroll", function () {
      if (!pedido) { pedido = true; requestAnimationFrame(atualizar); }
    }, { passive: true });

    botao.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduzMovimento ? "auto" : "smooth" });
    });

    atualizar();
  }

  // Espera que as imagens carreguem para medir bem a altura da página
  if (document.readyState === "complete") iniciarVoltarAoTopo();
  else window.addEventListener("load", iniciarVoltarAoTopo);

  /* =========================================================
     11. "COMO FUNCIONA": BOLA QUE ANDA COM O SCROLL
     A linha une os números dos passos (na horizontal no
     computador, na vertical no telemóvel). Ao descer a página,
     uma bola percorre a linha; quando chega a um número, ele
     acende e o cartão desse passo aparece. Ao subir, recua.
     ========================================================= */
  var passosWrap = document.querySelector(".steps-wrap");
  if (passosWrap) iniciarPassos(passosWrap);

  function iniciarPassos(wrap) {
    var linha = wrap.querySelector(".steps-linha");
    var progresso = wrap.querySelector(".steps-progresso");
    var numeros = wrap.querySelectorAll(".step-num");
    if (!linha || numeros.length < 2) return;

    wrap.classList.add("steps-animado");
    var vertical = false, primeiro, ultimo;

    // Zoom do site em ecrãs grandes (ver zoomDaPagina, no início)
    var zoomDoSite = zoomDaPagina;

    // Centro de um número, medido em relação ao bloco dos passos
    function centro(el) {
      var z = zoomDoSite();
      var w = wrap.getBoundingClientRect();
      var r = el.getBoundingClientRect();
      return { x: (r.left + r.width / 2 - w.left) / z, y: (r.top + r.height / 2 - w.top) / z };
    }

    // Coloca a linha exatamente entre o primeiro e o último número
    function medir() {
      primeiro = centro(numeros[0]);
      ultimo = centro(numeros[numeros.length - 1]);
      vertical = Math.abs(ultimo.y - primeiro.y) > Math.abs(ultimo.x - primeiro.x);
      linha.classList.toggle("vertical", vertical);
      linha.style.right = "auto";
      if (vertical) {
        linha.style.left = (primeiro.x - 1) + "px";
        linha.style.top = primeiro.y + "px";
        linha.style.width = "2px";
        linha.style.height = (ultimo.y - primeiro.y) + "px";
      } else {
        linha.style.left = primeiro.x + "px";
        linha.style.top = (primeiro.y - 1) + "px";
        linha.style.width = (ultimo.x - primeiro.x) + "px";
        linha.style.height = "2px";
      }
    }

    var itens = wrap.querySelectorAll(".step-item");
    var total = numeros.length - 1;

    // A bola que percorre a linha
    var bola = document.createElement("span");
    bola.className = "steps-bola";
    bola.setAttribute("aria-hidden", "true");
    linha.insertAdjacentElement("afterend", bola);
    wrap.classList.add("steps-scroll");

    // Troços entre números: quando a bola já passou, ficam com bolinhas
    // a ir e vir (classes .tec-ponto, definidas no styles.css)
    var segmentos = [];
    for (var s = 0; s < total; s++) {
      var seg = document.createElement("span");
      seg.className = "steps-seg";
      seg.setAttribute("aria-hidden", "true");
      seg.innerHTML = '<span class="tec-ponto"></span><span class="tec-ponto volta"></span>';
      bola.insertAdjacentElement("beforebegin", seg);
      segmentos.push(seg);
    }

    function posicionarSegmentos() {
      segmentos.forEach(function (seg, i) {
        var a = centro(numeros[i]), b = centro(numeros[i + 1]);
        seg.classList.toggle("vertical", vertical);
        if (vertical) {
          seg.style.left = (a.x - 1) + "px";
          seg.style.top = a.y + "px";
          seg.style.width = "2px";
          seg.style.height = (b.y - a.y) + "px";
        } else {
          seg.style.left = a.x + "px";
          seg.style.top = (a.y - 1) + "px";
          seg.style.width = (b.x - a.x) + "px";
          seg.style.height = "2px";
        }
      });
    }

    var alvo = 0;     // onde a bola devia estar (pelo scroll), de 0 a 1
    var atual = 0;    // onde está agora (vai atrás do alvo, suavemente)
    var entrou = false;
    var aAnimar = false;

    // Quanto já se desceu nesta parte da página (0 = início da linha, 1 = fim)
    function calcularAlvo() {
      var vh = window.innerHeight;
      var r = wrap.getBoundingClientRect();
      // Sem animações (acessibilidade): mostra tudo de uma vez
      if (reduzMovimento || document.documentElement.hasAttribute("data-a11y-pausa")) {
        entrou = true;
        return 1;
      }
      var p, z = zoomDoSite();
      if (vertical) {
        // Telemóvel: a bola acompanha uma "marca" a 60% da altura do ecrã
        var inicioLinha = r.top + primeiro.y * z;
        p = (vh * 0.6 - inicioLinha) / ((ultimo.y - primeiro.y) * z);
        entrou = vh * 0.6 >= inicioLinha - 40;
      } else {
        // Computador: a linha enche enquanto o bloco sobe de 85% para 35% do ecrã
        var y = r.top + primeiro.y * z;
        p = (vh * 0.85 - y) / (vh * 0.45);
        entrou = y <= vh * 0.88;
      }
      // Já muito perto do fim conta como fim (para o último passo nunca ficar "preso")
      if (p > 0.97) p = 1;
      return Math.max(0, Math.min(1, p));
    }

    // Folga: a bola "chegou" a um número quando lhe toca na borda, não só no centro
    function folga() {
      var comprimento = vertical ? ultimo.y - primeiro.y : ultimo.x - primeiro.x;
      var tamanho = vertical ? numeros[0].offsetHeight : numeros[0].offsetWidth;
      return comprimento > 0 ? (tamanho / 2) / comprimento : 0;
    }

    function desenhar() {
      progresso.style.transform = (vertical ? "scaleY(" : "scaleX(") + atual + ")";
      var x = vertical ? primeiro.x : primeiro.x + atual * (ultimo.x - primeiro.x);
      var y = vertical ? primeiro.y + atual * (ultimo.y - primeiro.y) : primeiro.y;
      bola.style.transform = "translate(" + x + "px, " + y + "px)";
      bola.classList.toggle("ver", entrou && atual < 0.999);

      // Passos a que a bola já chegou: número aceso e cartão à vista
      var ultimoChegado = -1;
      var f = folga();
      itens.forEach(function (item, i) {
        var chegou = entrou && atual >= i / total - f;
        numeros[i].classList.toggle("ativo", chegou);
        item.classList.toggle("visivel", chegou);
        if (chegou) ultimoChegado = i;
      });
      itens.forEach(function (item, i) { item.classList.toggle("escolhido", i === ultimoChegado); });
      segmentos.forEach(function (seg, i) { seg.classList.toggle("ver", i < ultimoChegado); });
    }

    // A bola não salta: aproxima-se do alvo um bocadinho em cada frame
    // (com uma velocidade mínima, para não ficar a "arrastar-se" no fim)
    function animar() {
      var falta = alvo - atual;
      var passoBola = Math.max(Math.abs(falta) * 0.14, 0.006);
      if (Math.abs(falta) <= passoBola) atual = alvo;
      else atual += falta > 0 ? passoBola : -passoBola;
      desenhar();
      if (atual !== alvo) requestAnimationFrame(animar);
      else aAnimar = false;
    }

    function aoRolar() {
      alvo = calcularAlvo();
      if (!aAnimar) { aAnimar = true; requestAnimationFrame(animar); }
    }

    function remedir() { medir(); posicionarSegmentos(); alvo = calcularAlvo(); atual = alvo; desenhar(); }
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", remedir);
    window.addEventListener("load", remedir); // as letras e imagens mudam as medidas

    remedir();
  }

  /* =========================================================
     12. PLANOS: TROCA ENTRE PREÇO MENSAL E ANUAL
     Cada preço tem os dois valores no HTML (data-mensal e
     data-anual). Ao trocar, o número conta até ao novo valor,
     o "/mês" passa a "/ano" e a nota por baixo também muda.
     Os números levam separador de milhares (1.190, 1,190…).
     ========================================================= */
  var botoesPeriodo = document.querySelectorAll(".faturacao-opcao");
  if (botoesPeriodo.length) iniciarPlanos();

  // Separador de milhares de cada língua (pt/es: 1.190, en: 1,190, fr/ru: 1 190)
  function formatarNumero(n) {
    var separador = { pt: ".", es: ".", en: ",", fr: " ", ru: " " }[idiomaAtual] || ".";
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, separador);
  }

  function iniciarPlanos() {
    var valores = document.querySelectorAll(".plano-valor");
    var notas = document.querySelectorAll(".plano-nota[data-nota-mensal]");
    var periodos = document.querySelectorAll(".plano-periodo[data-alterna]");
    var periodoAtual = "mensal";

    // O valor numérico de cada preço fica guardado em data-valor
    valores.forEach(function (el) { el.setAttribute("data-valor", el.getAttribute("data-mensal")); });

    // Faz o número contar do valor atual até ao novo
    function animarValor(el, ate) {
      var de = parseInt(el.getAttribute("data-valor"), 10) || 0;
      el.setAttribute("data-valor", ate);
      if (de === ate) { el.textContent = formatarNumero(ate); return; }
      if (reduzMovimento) { el.textContent = formatarNumero(ate); return; }

      var duracao = 450, inicio = null;
      function passo(agora) {
        if (inicio === null) inicio = agora;
        var t = Math.min((agora - inicio) / duracao, 1);
        var suave = 1 - Math.pow(1 - t, 3);
        el.textContent = formatarNumero(Math.round(de + (ate - de) * suave));
        if (t < 1) requestAnimationFrame(passo);
      }
      requestAnimationFrame(passo);
    }

    function escreverPeriodos() {
      periodos.forEach(function (el) {
        el.textContent = t(periodoAtual === "anual" ? "/ano" : "/mês");
      });
    }

    function definirPeriodo(periodo) {
      periodoAtual = periodo;
      botoesPeriodo.forEach(function (b) {
        var ativo = b.getAttribute("data-periodo") === periodo;
        b.classList.toggle("ativo", ativo);
        b.setAttribute("aria-pressed", ativo ? "true" : "false");
      });

      valores.forEach(function (el) {
        animarValor(el, parseInt(el.getAttribute("data-" + periodo), 10));
      });

      notas.forEach(function (el) {
        el.textContent = t(el.getAttribute("data-nota-" + periodo));
      });
      escreverPeriodos();
    }

    // Ao mudar de língua: notas, "/mês"/"/ano" e separador de milhares
    aoMudarIdioma.push(function () {
      notas.forEach(retraduzir);
      escreverPeriodos();
      valores.forEach(function (el) { el.textContent = formatarNumero(el.getAttribute("data-valor")); });
    });

    botoesPeriodo.forEach(function (b) {
      b.addEventListener("click", function () {
        definirPeriodo(b.getAttribute("data-periodo"));
      });
    });
  }

  /* =========================================================
     13. FUNCIONALIDADES: CARTÕES QUE ABREM ("VER MAIS")
     Clicar (ou tocar, ou Enter/Espaço no teclado) num cartão
     abre o detalhe. Em cada coluna só fica um aberto de cada
     vez, como um acordeão.
     ========================================================= */
  document.querySelectorAll(".publico-cards").forEach(function (coluna) {
    var cartoes = coluna.querySelectorAll(".card-abre");

    function definirAberto(cartao, abrir) {
      cartao.classList.toggle("aberto", abrir);
      cartao.setAttribute("aria-expanded", abrir ? "true" : "false");
      var ver = cartao.querySelector(".card-ver");
      if (ver) ver.textContent = abrir ? t("Ver menos") : t("Ver mais");
    }

    aoMudarIdioma.push(function () { coluna.querySelectorAll(".card-ver").forEach(retraduzir); });

    function alternar(cartao) {
      var abrir = !cartao.classList.contains("aberto");
      // fecha os outros cartões da mesma coluna
      cartoes.forEach(function (outro) {
        if (outro !== cartao) definirAberto(outro, false);
      });
      definirAberto(cartao, abrir);
    }

    cartoes.forEach(function (cartao) {
      cartao.tabIndex = 0;
      cartao.setAttribute("role", "button");
      cartao.setAttribute("aria-expanded", "false");

      cartao.addEventListener("click", function () { alternar(cartao); });
      cartao.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault(); // o Espaço não faz scroll à página
          alternar(cartao);
        }
      });
    });
  });

  /* =========================================================
     14. ACESSIBILIDADE
     - Link "Saltar para o conteúdo" (aparece ao carregar em Tab).
     - Botão no canto inferior esquerdo que abre um painel com:
       tamanho do texto, alto contraste, destacar links, texto
       mais legível e parar animações.
     As escolhas ficam guardadas no browser (localStorage) e o
     <head> de cada página aplica-as antes de a página aparecer.
     ========================================================= */
  var raizA11y = document.documentElement;

  var OPCOES_A11Y = [
    { id: "contraste", nome: "Alto contraste" },
    { id: "links", nome: "Destacar links" },
    { id: "leitura", nome: "Texto mais legível" },
    { id: "pausa", nome: "Parar animações" }
  ];

  function lerPrefsA11y() {
    try { return JSON.parse(localStorage.getItem("acessibilidade") || "{}") || {}; }
    catch (e) { return {}; }
  }
  function guardarPrefsA11y(p) {
    try { localStorage.setItem("acessibilidade", JSON.stringify(p)); } catch (e) { /* modo privado */ }
  }

  var prefsA11y = lerPrefsA11y();

  // Link para saltar o menu e ir direto ao conteúdo
  var principal = document.querySelector("main");
  if (principal) {
    if (!principal.id) principal.id = "conteudo";
    var saltar = document.createElement("a");
    saltar.className = "saltar";
    saltar.href = "#" + principal.id;
    saltar.textContent = "Saltar para o conteúdo";
    document.body.insertBefore(saltar, document.body.firstChild);
  }

  // Botão redondo com o símbolo de acessibilidade
  var botaoA11y = document.createElement("button");
  botaoA11y.type = "button";
  botaoA11y.className = "a11y-botao";
  botaoA11y.setAttribute("aria-label", "Opções de acessibilidade");
  botaoA11y.setAttribute("aria-expanded", "false");
  botaoA11y.setAttribute("aria-controls", "a11y-painel");
  botaoA11y.title = "Acessibilidade";
  botaoA11y.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.2" r="2.2"/>' +
    '<path d="M4.5 7.6c-.6-.1-1.1.3-1.2.9-.1.6.3 1.1.9 1.2l4.6.9c.3.1.5.3.5.6v2.3c0 .2 0 .4-.1.5l-2.3 6.1c-.2.5.1 1.1.6 1.3.5.2 1.1-.1 1.3-.6L11.6 15h.8l2.8 5.8c.2.5.8.7 1.3.5.5-.2.7-.8.5-1.3l-2.3-6.1c-.1-.2-.1-.3-.1-.5v-2.3c0-.3.2-.5.5-.6l4.6-.9c.6-.1.9-.6.9-1.2-.1-.6-.6-1-1.2-.9-2.3.4-4.6.8-6.9.8s-4.6-.4-6.9-.8z"/></svg>';

  // Painel com as opções
  var painelA11y = document.createElement("div");
  painelA11y.id = "a11y-painel";
  painelA11y.className = "a11y-painel";
  painelA11y.setAttribute("role", "dialog");
  painelA11y.setAttribute("aria-label", "Acessibilidade");
  painelA11y.innerHTML =
    '<div class="a11y-topo"><h2>Acessibilidade</h2>' +
      '<button type="button" class="a11y-fechar" aria-label="Fechar">&times;</button></div>' +
    '<span class="a11y-rotulo">Tamanho do texto</span>' +
    '<div class="a11y-tamanho" role="group" aria-label="Tamanho do texto">' +
      '<button type="button" data-texto="" aria-label="Texto normal">A</button>' +
      '<button type="button" data-texto="grande" aria-label="Texto grande">A</button>' +
      '<button type="button" data-texto="muito-grande" aria-label="Texto muito grande">A</button>' +
    "</div>" +
    '<span class="a11y-rotulo">Opções</span>' +
    '<div class="a11y-opcoes">' +
      OPCOES_A11Y.map(function (o) {
        return '<button type="button" class="a11y-opcao" data-opcao="' + o.id + '">' +
          "<span>" + o.nome + '</span><span class="a11y-switch" aria-hidden="true"></span></button>';
      }).join("") +
    "</div>" +
    '<button type="button" class="a11y-repor">Repor tudo</button>';

  document.body.appendChild(painelA11y);
  document.body.appendChild(botaoA11y);

  var botoesTamanho = painelA11y.querySelectorAll(".a11y-tamanho button");
  var botoesOpcao = painelA11y.querySelectorAll(".a11y-opcao");

  // Põe (ou tira) os atributos no <html>, atualiza os botões e guarda
  function aplicarA11y() {
    if (prefsA11y.texto) raizA11y.setAttribute("data-a11y-texto", prefsA11y.texto);
    else raizA11y.removeAttribute("data-a11y-texto");

    OPCOES_A11Y.forEach(function (o) {
      if (prefsA11y[o.id]) raizA11y.setAttribute("data-a11y-" + o.id, "");
      else raizA11y.removeAttribute("data-a11y-" + o.id);
    });

    botoesTamanho.forEach(function (b) {
      var ativo = (b.getAttribute("data-texto") || "") === (prefsA11y.texto || "");
      b.setAttribute("aria-pressed", ativo ? "true" : "false");
    });
    botoesOpcao.forEach(function (b) {
      b.setAttribute("aria-pressed", prefsA11y[b.getAttribute("data-opcao")] ? "true" : "false");
    });

    guardarPrefsA11y(prefsA11y);
    // o tamanho do texto muda as medidas: a linha do "Como funciona" volta a medir-se
    window.dispatchEvent(new Event("resize"));
  }

  botoesTamanho.forEach(function (b) {
    b.addEventListener("click", function () {
      var valor = b.getAttribute("data-texto");
      if (valor) prefsA11y.texto = valor; else delete prefsA11y.texto;
      aplicarA11y();
    });
  });

  botoesOpcao.forEach(function (b) {
    b.addEventListener("click", function () {
      var id = b.getAttribute("data-opcao");
      if (prefsA11y[id]) delete prefsA11y[id]; else prefsA11y[id] = true;
      aplicarA11y();
    });
  });

  painelA11y.querySelector(".a11y-repor").addEventListener("click", function () {
    prefsA11y = {};
    aplicarA11y();
  });

  // Abrir e fechar o painel
  function abrirPainelA11y() {
    painelA11y.classList.add("aberto");
    botaoA11y.setAttribute("aria-expanded", "true");
    var primeiro = painelA11y.querySelector('.a11y-tamanho button[aria-pressed="true"]');
    if (primeiro) primeiro.focus();
  }
  function fecharPainelA11y(devolverFoco) {
    if (!painelA11y.classList.contains("aberto")) return;
    painelA11y.classList.remove("aberto");
    botaoA11y.setAttribute("aria-expanded", "false");
    if (devolverFoco) botaoA11y.focus();
  }

  botaoA11y.addEventListener("click", function () {
    if (painelA11y.classList.contains("aberto")) fecharPainelA11y(false);
    else abrirPainelA11y();
  });
  painelA11y.querySelector(".a11y-fechar").addEventListener("click", function () {
    fecharPainelA11y(true);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fecharPainelA11y(true);
  });
  document.addEventListener("click", function (e) {
    if (!painelA11y.contains(e.target) && !botaoA11y.contains(e.target)) fecharPainelA11y(false);
  });

  aplicarA11y();

  /* =========================================================
     15. LÍNGUAS: PT, EN, ES, FR, RU
     - Percorre a página e guarda, para cada texto que existe nas
       traduções, a versão portuguesa (a que está no HTML).
     - O menu de línguas troca esses textos, os placeholders, as
       etiquetas para leitores de ecrã, o título da página e o
       <html lang>. A escolha fica guardada no browser.
     - Os textos que o JS vai mudando (mapa, planos, "Ver mais",
       erros do formulário…) usam t() e as funções aoMudarIdioma.
     ========================================================= */
  var NOMES_IDIOMAS = {
    pt: "Português", en: "English", es: "Español",
    fr: "Français", ru: "Русский"
  };
  function normalizar(s) { return s.replace(/\s+/g, " ").trim(); }

  // Elementos que o JS controla e que por isso ficam de fora da troca direta
  var FORA_I18N = "script, style, svg, #proxima-morada, #proxima-tempo, .plano-valor, " +
    ".plano-nota[data-nota-mensal], .plano-periodo[data-alterna], .card-ver, #stat-concluidas, #stat-distribuicao, " +
    ".hero-stats strong, #year, .idioma-menu, .form-erro";
  var FORA_ATRIBUTOS = ".tema-toggle, .nav-toggle, .idioma-menu, .voltar-topo";
  var DIC_REF = DIC.en || new Map(); // o inglês tem todas as frases: serve para saber o que se traduz

  var textosI18n = [];    // { el, pt, chave }
  var atributosI18n = []; // { el, atributo, pt }
  var dentroDe = null;    // último elemento guardado (para saltar os filhos)

  document.body.querySelectorAll("*").forEach(function (el) {
    if (dentroDe && dentroDe.contains(el)) return;
    if (el.closest(FORA_I18N)) return;

    var temTexto = Array.prototype.some.call(el.childNodes, function (n) {
      return n.nodeType === 3 && n.textContent.trim();
    });
    if (!temTexto) return;

    // data-chave permite usar outra frase das traduções só neste elemento
    // (ex.: o plano "Empresa" usa "Plano Empresa" = "Business", e não "Company")
    var chave = el.getAttribute("data-chave") || normalizar(el.innerHTML);
    if (!DIC_REF.has(chave)) return;

    textosI18n.push({ el: el, pt: el.innerHTML, chave: chave });
    dentroDe = el;
  });

  document.querySelectorAll("[placeholder], [aria-label], [title]").forEach(function (el) {
    if (el.closest(FORA_ATRIBUTOS)) return;
    ["placeholder", "aria-label", "title"].forEach(function (atributo) {
      var pt = el.getAttribute(atributo);
      if (pt && DIC_REF.has(pt)) atributosI18n.push({ el: el, atributo: atributo, pt: pt });
    });
  });

  var tituloPT = document.title;
  var metaDescricao = document.querySelector('meta[name="description"]');
  var descricaoPT = metaDescricao ? metaDescricao.getAttribute("content") : "";

  // Menu de línguas: botão com o código da língua atual + lista
  var botaoIdioma = null, listaIdiomas = null, menuIdioma = null;

  function fecharMenuIdioma(devolverFoco) {
    if (!menuIdioma || !menuIdioma.classList.contains("aberto")) return;
    menuIdioma.classList.remove("aberto");
    botaoIdioma.setAttribute("aria-expanded", "false");
    if (devolverFoco) botaoIdioma.focus();
  }

  if (headerInner) {
    menuIdioma = document.createElement("div");
    menuIdioma.className = "idioma-menu";

    botaoIdioma = document.createElement("button");
    botaoIdioma.type = "button";
    botaoIdioma.className = "idioma-toggle";
    botaoIdioma.setAttribute("aria-haspopup", "true");
    botaoIdioma.setAttribute("aria-expanded", "false");

    listaIdiomas = document.createElement("ul");
    listaIdiomas.className = "idioma-lista";
    listaIdiomas.setAttribute("role", "menu");
    IDIOMAS.forEach(function (codigo) {
      var item = document.createElement("li");
      item.setAttribute("role", "none");
      var opcao = document.createElement("button");
      opcao.type = "button";
      opcao.setAttribute("role", "menuitemradio");
      opcao.setAttribute("lang", codigo);
      opcao.setAttribute("data-idioma", codigo);
      opcao.innerHTML = '<span class="idioma-codigo">' + codigo.toUpperCase() + "</span>" + NOMES_IDIOMAS[codigo];
      opcao.addEventListener("click", function () {
        aplicarIdioma(codigo);
        fecharMenuIdioma(true);
      });
      item.appendChild(opcao);
      listaIdiomas.appendChild(item);
    });

    menuIdioma.appendChild(botaoIdioma);
    menuIdioma.appendChild(listaIdiomas);
    headerInner.insertBefore(menuIdioma, botaoTema || headerInner.querySelector(".nav-toggle") || null);

    botaoIdioma.addEventListener("click", function () {
      var abrir = !menuIdioma.classList.contains("aberto");
      menuIdioma.classList.toggle("aberto", abrir);
      botaoIdioma.setAttribute("aria-expanded", abrir ? "true" : "false");
      if (abrir) {
        var atual = listaIdiomas.querySelector('[aria-checked="true"]');
        if (atual) atual.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (!menuIdioma.contains(e.target)) fecharMenuIdioma(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") fecharMenuIdioma(true);
    });
  }

  function aplicarIdioma(idioma) {
    if (!DIC[idioma] && idioma !== "pt") idioma = "pt";
    idiomaAtual = idioma;

    textosI18n.forEach(function (item) {
      var alvo = idioma === "pt" ? item.pt : (DIC[idioma].get(item.chave) || item.pt);
      // só mexe se for diferente (não recria o que já está certo)
      if (normalizar(item.el.innerHTML) !== normalizar(alvo)) item.el.innerHTML = alvo;
    });
    atributosI18n.forEach(function (item) { item.el.setAttribute(item.atributo, t(item.pt)); });

    document.title = t(tituloPT);
    if (metaDescricao) metaDescricao.setAttribute("content", t(descricaoPT));
    document.documentElement.lang = idioma;

    if (botaoIdioma) {
      botaoIdioma.textContent = idioma.toUpperCase();
      botaoIdioma.setAttribute("aria-label", t("Mudar idioma") + ": " + NOMES_IDIOMAS[idioma]);
      botaoIdioma.title = botaoIdioma.getAttribute("aria-label");
      listaIdiomas.querySelectorAll("[data-idioma]").forEach(function (opcao) {
        opcao.setAttribute("aria-checked", opcao.getAttribute("data-idioma") === idioma ? "true" : "false");
      });
    }

    try { localStorage.setItem("idioma", idioma); } catch (e) { /* modo privado */ }

    aoMudarIdioma.forEach(function (f) { f(); });
    // avisa outras partes do site (ex.: o assistente em js/bot.js) que a língua mudou
    document.dispatchEvent(new CustomEvent("idiomamudou", { detail: idioma }));

    document.documentElement.classList.remove("i18n-pendente");
    window.dispatchEvent(new Event("resize")); // o texto muda de tamanho: volta a medir
  }

  aplicarIdioma(idiomaAtual);
})();
