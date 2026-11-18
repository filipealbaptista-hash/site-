/* RouteTrack — interações do site */
(function () {
  "use strict";

  // Respeita quem pediu ao sistema para reduzir animações
  // (ou ligou "Parar animações" no painel de acessibilidade)
  var reduzMovimento = (window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
    document.documentElement.hasAttribute("data-a11y-pausa");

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
      botaoTema.setAttribute("aria-label", tema === "claro" ? "Mudar para modo escuro" : "Mudar para modo claro");
      botaoTema.title = botaoTema.getAttribute("aria-label");
    }
  }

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
    toggle.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  }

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
    var partes = texto.match(/^([+-]?)(\d+(?:,\d+)?)(.*)$/);
    if (!partes) return;

    var sinal = partes[1];
    var alvo = parseFloat(partes[2].replace(",", "."));
    var sufixo = partes[3];
    var decimais = partes[2].indexOf(",") >= 0 ? partes[2].split(",")[1].length : 0;
    var duracao = 1400;
    var inicio = null;

    function passo(agora) {
      if (inicio === null) inicio = agora;
      var t = Math.min((agora - inicio) / duracao, 1);
      var suave = 1 - Math.pow(1 - t, 3); // abranda no fim (ease-out)
      var valor = (alvo * suave).toFixed(decimais).replace(".", ",");
      el.textContent = sinal + valor + sufixo;
      if (t < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  var contadores = document.querySelectorAll(".hero-stats strong");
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
       b) ordena-as pela mais próxima (vizinho mais próximo);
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

    /* ---- Ordena as entregas: vai sempre para a mais próxima ---- */
    function ordenarEntregas(origem, entregas) {
      var ordem = [], atual = origem, resto = entregas.slice();
      while (resto.length) {
        var melhor = 0, menor = Infinity;
        resto.forEach(function (p, i) {
          var d = caminhoMaisCurto(atual, p).distancia;
          if (d < menor) { menor = d; melhor = i; }
        });
        atual = resto.splice(melhor, 1)[0];
        ordem.push(atual);
      }
      return ordem;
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

    // Cria uma rota nova a partir da posição atual
    function planearRota() {
      var quantas = Math.min(aleatorio(2, 4), distribuicao);
      var possiveis = pontosMapa.filter(function (p) { return chave(p) !== chave(posicao); });
      var escolhidas = baralhar(possiveis).slice(0, quantas);
      var ordem = ordenarEntregas(posicao, escolhidas);

      pontos = [posicao];
      paragens = [];
      var atual = posicao;
      ordem.forEach(function (destino) {
        var troco = caminhoMaisCurto(atual, destino).pontos;
        for (var i = 1; i < troco.length; i++) pontos.push(troco[i]);
        paragens.push({ ponto: pontos.length - 1, morada: RUAS[aleatorio(0, RUAS.length - 1)] + ", " + aleatorio(1, 180) });
        atual = destino;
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
      moradaEl.textContent = "A calcular a melhor rota…";
      tempoEl.textContent = "…";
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
      tempoEl.textContent = "Entregue ✓";
      proxima++;

      if (proxima < paragens.length) esperar(PAUSA_ENTREGA, seguirParaProxima);
      else if (distribuicao > 0) esperar(PAUSA_ENTREGA, comecarPlaneamento);
      else esperar(PAUSA_ENTREGA, fimDoDia);
    }

    function fimDoDia() {
      moradaEl.textContent = "Todas as entregas de hoje feitas!";
      tempoEl.textContent = "✓";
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

    concluidas = CONCLUIDAS_INICIO;
    distribuicao = DISTRIBUICAO_INICIO;
    atualizarPainel();
    comecarPlaneamento();
    requestAnimationFrame(animar);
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
        if (!v) return "Escreve o teu nome.";
        if (v.length < 2) return "O nome tem de ter pelo menos 2 letras.";
        return "";
      },
      email: function (v) {
        if (!v) return "Escreve o teu email.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Este email não parece válido (ex.: nome@empresa.pt).";
        return "";
      },
      mensagem: function (v) {
        if (!v) return "Escreve a tua mensagem.";
        if (v.length < 10) return "A mensagem tem de ter pelo menos 10 caracteres (faltam " + (10 - v.length) + ").";
        return "";
      }
    };

    var aviso = document.getElementById("contacto-aviso");
    var botao = form.querySelector('button[type="submit"]');
    var textoBotao = botao.textContent;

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
      botao.disabled = true;
      botao.textContent = "A enviar…";

      setTimeout(function () {
        botao.disabled = false;
        botao.textContent = textoBotao;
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
     10. BOTÃO "VOLTAR AO TOPO"
     Só aparece em páginas compridas, depois de descer um pouco.
     O anel à volta mostra quanto da página já foi lido.
     ========================================================= */
  function iniciarVoltarAoTopo() {
    var raiz = document.documentElement;
    if (raiz.scrollHeight < window.innerHeight * 2.5) return; // página curta

    var PERIMETRO = 2 * Math.PI * 22; // perímetro do anel (raio 22)

    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = "voltar-topo";
    botao.setAttribute("aria-label", "Voltar ao topo");
    botao.innerHTML =
      '<svg class="vt-anel" viewBox="0 0 48 48" aria-hidden="true">' +
        '<circle class="vt-fundo" cx="24" cy="24" r="22"/>' +
        '<circle class="vt-progresso" cx="24" cy="24" r="22"/>' +
      "</svg>" +
      '<svg class="vt-seta" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(botao);

    var progresso = botao.querySelector(".vt-progresso");
    progresso.style.strokeDasharray = PERIMETRO;

    var pedido = false;
    function atualizar() {
      var maximo = raiz.scrollHeight - window.innerHeight;
      var lido = maximo > 0 ? Math.min(window.scrollY / maximo, 1) : 0;
      progresso.style.strokeDashoffset = PERIMETRO * (1 - lido);
      botao.classList.toggle("visivel", window.scrollY > 500);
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
     11. "COMO FUNCIONA": LINHA DO TEMPO QUE SEGUE A ESCOLHA
     A linha une os números dos passos (na horizontal no
     computador, na vertical no telemóvel). Ao passar o rato,
     tocar ou navegar com o teclado num passo, a linha avança
     (ou recua) até esse passo e os números até lá acendem.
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

    // Centro de um número, medido em relação ao bloco dos passos
    function centro(el) {
      var w = wrap.getBoundingClientRect();
      var r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2 - w.left, y: r.top + r.height / 2 - w.top };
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
    var escolhido = 0; // começa no passo 1

    // Enche a linha até ao passo escolhido (0 = passo 1)
    function atualizar() {
      var p = escolhido / (numeros.length - 1);
      progresso.style.transform = (vertical ? "scaleY(" : "scaleX(") + p + ")";
      numeros.forEach(function (n, i) { n.classList.toggle("ativo", i <= escolhido); });
      itens.forEach(function (item, i) { item.classList.toggle("escolhido", i === escolhido); });
    }

    function escolher(i) {
      if (i === escolhido) return;
      escolhido = i;
      atualizar();
    }

    itens.forEach(function (item, i) {
      item.tabIndex = 0; // permite escolher com o teclado (Tab)
      item.addEventListener("mouseenter", function () { escolher(i); });
      item.addEventListener("focus", function () { escolher(i); });
      item.addEventListener("click", function () { escolher(i); }); // toque no telemóvel
    });

    function remedir() { medir(); atualizar(); }
    window.addEventListener("resize", remedir);
    window.addEventListener("load", remedir); // as letras e imagens mudam as medidas

    remedir();
  }

  /* =========================================================
     12. PLANOS: TROCA ENTRE PREÇO MENSAL E ANUAL
     Cada preço tem os dois valores no HTML (data-mensal e
     data-anual). Ao trocar, o número conta até ao novo valor
     e a nota por baixo também muda.
     ========================================================= */
  var botoesPeriodo = document.querySelectorAll(".faturacao-opcao");
  if (botoesPeriodo.length) iniciarPlanos();

  function iniciarPlanos() {
    var valores = document.querySelectorAll(".plano-valor");
    var notas = document.querySelectorAll(".plano-nota[data-nota-mensal]");

    // Faz o número contar do valor atual até ao novo
    function animarValor(el, ate) {
      var de = parseInt(el.textContent, 10) || 0;
      if (de === ate) return;
      if (reduzMovimento) { el.textContent = ate; return; }

      var duracao = 450, inicio = null;
      function passo(agora) {
        if (inicio === null) inicio = agora;
        var t = Math.min((agora - inicio) / duracao, 1);
        var suave = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(de + (ate - de) * suave);
        if (t < 1) requestAnimationFrame(passo);
      }
      requestAnimationFrame(passo);
    }

    function definirPeriodo(periodo) {
      botoesPeriodo.forEach(function (b) {
        var ativo = b.getAttribute("data-periodo") === periodo;
        b.classList.toggle("ativo", ativo);
        b.setAttribute("aria-pressed", ativo ? "true" : "false");
      });

      valores.forEach(function (el) {
        animarValor(el, parseInt(el.getAttribute("data-" + periodo), 10));
      });

      notas.forEach(function (el) {
        el.textContent = el.getAttribute("data-nota-" + periodo);
      });
    }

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
      if (ver) ver.textContent = abrir ? "Ver menos" : "Ver mais";
    }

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
})();
