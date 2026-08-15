/* ============================================================
   validador.js  —  MOTOR DE CORREÇÃO AUTOMÁTICA
   ------------------------------------------------------------
   ALUNO: não altere este arquivo. Ele apenas confere o que o
   seu script.js fez. Qualquer alteração aqui invalida a prova.
   ============================================================ */

(function () {
  "use strict";

  /* ============================================================
     1. Intercepta o console.log ANTES do script do aluno
     ============================================================ */
  var registros = [];
  var logOriginal = console.log.bind(console);

  console.log = function () {
    var partes = [];
    for (var i = 0; i < arguments.length; i++) {
      var a = arguments[i];
      try {
        partes.push(typeof a === "object" && a !== null ? JSON.stringify(a) : String(a));
      } catch (e) {
        partes.push(String(a));
      }
    }
    var linha = partes.join(" ");
    registros.push(linha);
    pintarLinhaConsole(linha);
    logOriginal.apply(null, arguments);
  };

  /* ============================================================
     2. Espelho do console dentro da página
     ============================================================ */
  function pintarLinhaConsole(linha) {
    var caixa = document.getElementById("saida-console");
    if (!caixa) return;

    var vazio = caixa.querySelector(".console-vazio");
    if (vazio) caixa.removeChild(vazio);

    var p = document.createElement("p");
    p.className = "linha-console";

    var seta = document.createElement("span");
    seta.className = "seta";
    seta.textContent = "›";

    var texto = document.createElement("span");
    texto.textContent = linha === "" ? "(mensagem vazia)" : linha;

    p.appendChild(seta);
    p.appendChild(texto);
    caixa.appendChild(p);
    caixa.scrollTop = caixa.scrollHeight;
  }

  function repintarConsoleInteiro() {
    var caixa = document.getElementById("saida-console");
    if (!caixa) return;
    caixa.innerHTML = "";
    if (registros.length === 0) {
      var p = document.createElement("p");
      p.className = "console-vazio";
      p.textContent = "Nenhuma mensagem impressa ainda.";
      caixa.appendChild(p);
      return;
    }
    for (var i = 0; i < registros.length; i++) pintarLinhaConsole(registros[i]);
  }

  /* ============================================================
     3. Utilidades de comparação
     ============================================================ */
  var REGEX_ACENTOS = new RegExp("[\\u0300-\\u036f]", "g");

  // remove acentos, espaços extras e caixa alta para comparar textos
  function normalizar(valor) {
    return String(valor === undefined || valor === null ? "" : valor)
      .normalize("NFD")
      .replace(REGEX_ACENTOS, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  // tolera ponto final / exclamação no fim do texto do aluno
  function semPontuacaoFinal(valor) {
    return normalizar(valor).replace(/[.!;,]+$/, "");
  }

  function existeLog(predicado) {
    for (var i = 0; i < registros.length; i++) {
      try {
        if (predicado(registros[i], normalizar(registros[i]))) return true;
      } catch (e) { /* ignora */ }
    }
    return false;
  }

  // Procura uma FUNÇÃO global pelo nome, aceitando as formas de declaração
  // function, var, let, const e arrow. A ordem importa: elementos com id
  // viram propriedade de window automaticamente, por isso o escopo léxico
  // (window.eval) é consultado primeiro.
  function pegarFuncaoGlobal(nome) {
    var candidatos = [];
    try { candidatos.push(window.eval(nome)); } catch (e) { /* não existe */ }
    try { candidatos.push(window[nome]); } catch (e) { /* ignora */ }
    for (var i = 0; i < candidatos.length; i++) {
      if (typeof candidatos[i] === "function") return candidatos[i];
    }
    return undefined;
  }

  function texto(id) {
    var el = document.getElementById(id);
    return el ? el.textContent : "";
  }

  function resumirConsole() {
    if (registros.length === 0) return "o console está vazio";
    var amostra = registros.slice(-3).map(function (l) {
      return l.length > 34 ? l.slice(0, 34) + "…" : l;
    });
    return "no console: " + amostra.join(" | ");
  }

  function ok() { return { ok: true }; }
  function falha(info) { return { ok: false, info: info }; }

  /* ============================================================
     4. Erros não tratados do script do aluno
     ============================================================ */
  var errosDoAluno = [];
  window.addEventListener("error", function (evento) {
    var msg = evento && evento.message ? evento.message : "erro desconhecido";
    var linha = evento && evento.lineno ? " (linha " + evento.lineno + ")" : "";
    errosDoAluno.push(msg + linha);
  });

  /* ============================================================
     5. Fotografia do estado ORIGINAL da página
     ============================================================ */
  var TITULO_ORIGINAL = document.getElementById("titulo-principal").textContent.trim();
  var ITENS_ORIGINAIS = [];
  (function () {
    var itens = document.querySelectorAll("#lista .item");
    for (var i = 0; i < itens.length; i++) {
      ITENS_ORIGINAIS.push(itens[i].textContent.trim());
    }
  })();

  /* ============================================================
     6. As checagens
     ============================================================ */
  var TAREFAS = [
    {
      n: 1,
      titulo: "Primeira mensagem no console",
      alvo: "#bloco-console",
      dica: 'imprima exatamente: Iniciando avaliacao',
      testar: function () {
        var achou = existeLog(function (bruto) {
          return semPontuacaoFinal(bruto) === "iniciando avaliacao";
        });
        return achou ? ok() : falha(resumirConsole());
      }
    },
    {
      n: 2,
      titulo: "Ler o texto de #titulo-principal",
      alvo: "#bloco-titulo",
      dica: 'o console deve mostrar o texto do h1: "' + TITULO_ORIGINAL + '"',
      testar: function () {
        var alvo = semPontuacaoFinal(TITULO_ORIGINAL);
        var achou = existeLog(function (bruto) { return semPontuacaoFinal(bruto) === alvo; });
        if (achou) return ok();
        var imprimiuObjeto = existeLog(function (bruto) {
          return bruto.indexOf("[object") !== -1 || bruto.indexOf("<h1") !== -1;
        });
        return falha(imprimiuObjeto
          ? "você imprimiu o elemento inteiro — falta o .textContent"
          : resumirConsole());
      }
    },
    {
      n: 3,
      titulo: "Trocar o texto de #mensagem",
      alvo: "#bloco-mensagem",
      dica: "o parágrafo deve passar a dizer: DOM conectado com sucesso",
      testar: function () {
        var atual = texto("mensagem").trim();
        if (semPontuacaoFinal(atual) === "dom conectado com sucesso") return ok();
        return falha('na tela está: "' + (atual || "(vazio)") + '"');
      }
    },
    {
      n: 4,
      titulo: "Contar e destacar os .cartao",
      alvo: "#bloco-cartoes",
      dica: "imprima quantos cartões existem e dê a classe destaque a todos",
      testar: function () {
        var cartoes = document.querySelectorAll(".cartao");
        var comDestaque = 0;
        for (var i = 0; i < cartoes.length; i++) {
          if (cartoes[i].classList.contains("destaque")) comDestaque++;
        }

        var contou = existeLog(function (bruto, norm) {
          if (!/(^|\D)3(\D|$)/.test(bruto)) return false;
          // não vale o "3" que veio do índice de um item da lista (tarefa 8)
          for (var k = 0; k < ITENS_ORIGINAIS.length; k++) {
            if (norm.indexOf(normalizar(ITENS_ORIGINAIS[k])) !== -1) return false;
          }
          return true;
        });

        if (comDestaque === cartoes.length && contou) return ok();
        if (comDestaque !== cartoes.length) {
          return falha("cartões com a classe destaque: " + comDestaque +
                       " de " + cartoes.length);
        }
        return falha("os cartões foram destacados, mas a quantidade (3) não " +
                     "apareceu no console");
      }
    },
    {
      n: 5,
      titulo: "Criar a função somar(a, b)",
      alvo: "#bloco-soma",
      dica: "a função precisa RETORNAR a soma (return, não console.log)",
      testar: function () {
        var f = pegarFuncaoGlobal("somar");
        if (typeof f !== "function") {
          return falha("não encontrei nenhuma função chamada somar");
        }
        var r1, r2, r3;
        try {
          r1 = f(2, 3); r2 = f(10, -4); r3 = f(0, 0);
        } catch (e) {
          return falha("a função deu erro ao ser chamada: " + e.message);
        }
        if (r1 === 5 && r2 === 6 && r3 === 0) return ok();
        if (r1 === undefined) {
          return falha("somar(2, 3) devolveu undefined — está faltando o return");
        }
        if (r1 === "23") {
          return falha('somar(2, 3) devolveu "23" — os valores estão sendo ' +
                       "juntados como texto, não somados");
        }
        return falha("somar(2, 3) devolveu " + JSON.stringify(r1) + " e o esperado era 5");
      }
    },
    {
      n: 6,
      titulo: "Mostrar somar(7, 5) em #resultado-soma",
      alvo: "#bloco-soma",
      dica: "o espaço do 7 + 5 deve exibir 12",
      testar: function () {
        var atual = String(texto("resultado-soma")).trim();
        if (atual === "12") return ok();
        return falha('na tela está: "' + (atual || "(vazio)") + '"');
      }
    },
    {
      n: 7,
      titulo: "Função saudacao(nome) ligada ao clique",
      alvo: "#bloco-saudacao",
      dica: 'clicar no botão deve escrever "Ola, <nome>!" na tela',
      testar: function () {
        var f = pegarFuncaoGlobal("saudacao");
        if (typeof f !== "function") {
          return falha("não encontrei nenhuma função chamada saudacao");
        }

        var devolvido;
        try {
          devolvido = f("Maria");
        } catch (e) {
          return falha("a função deu erro ao ser chamada: " + e.message);
        }
        if (devolvido === undefined) {
          return falha('saudacao("Maria") devolveu undefined — está faltando o return');
        }
        if (normalizar(devolvido) !== "ola, maria!") {
          return falha('saudacao("Maria") devolveu "' + devolvido +
                       '" e o esperado era "Ola, Maria!"');
        }

        var campo = document.getElementById("campo-nome");
        var botao = document.getElementById("btn-acao");
        var saida = document.getElementById("saida-saudacao");
        if (!campo || !botao || !saida) return falha("elementos do formulário não encontrados");

        var valorAnterior = campo.value;
        campo.value = "Maria";
        botao.click();
        var resultado = saida.textContent.trim();
        campo.value = valorAnterior;

        if (normalizar(resultado) === "ola, maria!") return ok();
        return falha("a função está certa, mas o clique no botão não escreveu " +
                     'nada novo na tela (continua "' + (resultado || "vazio") + '")');
      }
    },
    {
      n: 8,
      titulo: "Percorrer os itens da lista",
      alvo: "#bloco-lista",
      dica: "cada um dos " + ITENS_ORIGINAIS.length + " itens deve ser impresso no console",
      testar: function () {
        var faltando = [];
        for (var i = 0; i < ITENS_ORIGINAIS.length; i++) {
          var alvo = normalizar(ITENS_ORIGINAIS[i]);
          var achou = existeLog(function (bruto, norm) {
            return norm.indexOf(alvo) !== -1;
          });
          if (!achou) faltando.push(ITENS_ORIGINAIS[i]);
        }
        if (faltando.length === 0 && ITENS_ORIGINAIS.length > 0) return ok();
        return falha("ainda não apareceu no console: " + faltando.join(", "));
      }
    }
  ];

  /* ============================================================
     7. Execução e desenho do painel
     ============================================================ */
  function localizar(seletor) {
    var alvo = document.querySelector(seletor);
    if (!alvo) return;
    alvo.scrollIntoView({ behavior: "smooth", block: "center" });
    alvo.classList.remove("realce");
    // força o navegador a reiniciar a animação
    void alvo.offsetWidth;
    alvo.classList.add("realce");
    window.setTimeout(function () { alvo.classList.remove("realce"); }, 1600);
  }

  function marcarBloco(numeroTarefa, aprovado) {
    var selo = document.querySelector('.status-bloco[data-status="' + numeroTarefa + '"]');
    if (!selo) return;
    selo.textContent = aprovado ? "✓ tarefa concluída" : "pendente";
    selo.classList.toggle("ok", aprovado);
    var bloco = selo.closest(".bloco");
    if (bloco) bloco.classList.toggle("bloco-ok", aprovado);
  }

  function mostrarErroDeExecucao() {
    var banner = document.getElementById("aviso-erro");
    if (!banner) return;
    if (errosDoAluno.length === 0) {
      banner.hidden = true;
      banner.textContent = "";
      return;
    }
    // Ao abrir o arquivo direto do disco (file://) o navegador esconde o texto
    // do erro e manda apenas "Script error." — aí o aluno precisa do console.
    var detalhe = errosDoAluno[0];
    var temDetalhe = detalhe.indexOf("Script error") === -1;
    banner.hidden = false;
    banner.textContent = "Seu script.js parou por causa de um erro" +
      (temDetalhe ? ": " + detalhe : "") +
      ". Tudo o que vinha depois da linha do erro não foi executado. " +
      "Abra o console com F12 para ver a mensagem completa.";
  }

  function verificar() {
    var lista = document.getElementById("painel-resultados");
    if (!lista) return;

    mostrarErroDeExecucao();
    lista.innerHTML = "";

    var acertos = 0;
    var jaMarcouProxima = false;

    for (var i = 0; i < TAREFAS.length; i++) {
      var tarefa = TAREFAS[i];
      var resultado;

      try {
        resultado = tarefa.testar();
      } catch (e) {
        resultado = falha("o corretor não conseguiu testar: " +
          (e && e.message ? e.message : String(e)));
      }

      var aprovado = !!(resultado && resultado.ok);
      if (aprovado) acertos++;
      marcarBloco(tarefa.n, aprovado);

      var ehProxima = !aprovado && !jaMarcouProxima;
      if (ehProxima) jaMarcouProxima = true;

      var li = document.createElement("li");
      li.className = "resultado" +
        (aprovado ? " aprovado" : "") +
        (ehProxima ? " proxima" : "");
      li.title = "Clique para ver onde esta tarefa acontece na página";
      li.setAttribute("data-alvo", tarefa.alvo);

      var marca = document.createElement("span");
      marca.className = "marca-status";
      marca.textContent = aprovado ? "✓" : String(tarefa.n);

      var caixa = document.createElement("div");
      caixa.className = "texto-status";

      var forte = document.createElement("strong");
      forte.textContent = tarefa.n + ". " + tarefa.titulo;
      if (ehProxima) {
        var selo = document.createElement("span");
        selo.className = "selo-proxima";
        selo.textContent = "comece por aqui";
        forte.appendChild(selo);
      }
      caixa.appendChild(forte);

      var dica = document.createElement("span");
      dica.className = "dica";
      dica.textContent = aprovado ? "Concluído" : tarefa.dica;
      caixa.appendChild(dica);

      if (!aprovado && resultado && resultado.info) {
        var diag = document.createElement("span");
        diag.className = "diagnostico";
        diag.textContent = resultado.info;
        caixa.appendChild(diag);
      }

      li.appendChild(marca);
      li.appendChild(caixa);
      lista.appendChild(li);
    }

    // Nota de 0 a 10: cada tarefa vale 10 / total de tarefas
    var nota = Math.round((acertos / TAREFAS.length) * 10 * 10) / 10;

    var campoNota = document.getElementById("nota-valor");
    var placar = document.getElementById("placar-numero");
    var barra = document.getElementById("barra-preenchida");
    if (campoNota) campoNota.textContent = nota.toFixed(1).replace(".", ",");
    if (placar) placar.textContent = acertos + " de " + TAREFAS.length + " tarefas";
    if (barra) barra.style.width = (acertos / TAREFAS.length * 100) + "%";

    // exposto para conferência automatizada / uso do professor
    window.__resultadoAvaliacao = {
      acertos: acertos,
      total: TAREFAS.length,
      nota: nota,
      valorPorTarefa: Math.round((10 / TAREFAS.length) * 100) / 100
    };
    return acertos;
  }

  window.addEventListener("load", function () {
    repintarConsoleInteiro();
    verificar();

    var botao = document.getElementById("btn-verificar");
    if (botao) botao.addEventListener("click", verificar);

    var lista = document.getElementById("painel-resultados");
    if (lista) {
      lista.addEventListener("click", function (evento) {
        var item = evento.target.closest(".resultado");
        if (item) localizar(item.getAttribute("data-alvo"));
      });
    }
  });

  window.__estadoOriginal = { titulo: TITULO_ORIGINAL, itens: ITENS_ORIGINAIS };
})();
