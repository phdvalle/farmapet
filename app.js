(function () {
  "use strict";

  const ESPECIES = {
    cao: { nome: "Cachorro", plural: "cães", para: "para cães" },
    gato: { nome: "Gato", plural: "gatos", para: "para gatos" },
  };

  /* As três faixas em que cada classe é dividida, na ordem em que aparecem. */
  const FAIXAS = [
    { id: "principal", rotulo: "Principais", titulo: () => "Principais" },
    { id: "outro", rotulo: "Outros", titulo: () => "Outros" },
    { id: "toxico", rotulo: "Tóxicos", titulo: (especie) => "Tóxicos para " + ESPECIES[especie].plural },
  ];

  const estado = { especie: null, busca: "", sistema: 0, classe: 0, faixa: "principal" };

  const $ = (id) => document.getElementById(id);
  const telaEspecie = $("tela-especie");
  const telaLista = $("tela-lista");

  const esc = (t) =>
    String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const semAcento = (t) => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const slug = (t) => semAcento(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  /* ---- Vias de administração padronizadas ---- */
  const VIAS_PADRAO = [
    { nome: "Intravenosa", re: /\bIV\b|intraven|endoven/i,
      dica: "Endovenosa / intravenosa: direto na veia; a mais rápida, usada em urgências, soros, antibióticos e grandes volumes." },
    { nome: "Intramuscular", re: /\bIM\b|intramusc/i,
      dica: "Intramuscular: no músculo; comum em vacinas e volumes menores." },
    { nome: "Subcutânea", re: /\bSC\b|subcut/i,
      dica: "Subcutânea: logo abaixo da pele, com absorção mais lenta; usada em pacientes com acesso venoso difícil." },
    { nome: "Intradérmica", re: /\bID\b|intrad[ée]rm/i,
      dica: "Intradérmica: na derme (camada superficial); usada em testes alérgicos e aplicações de volume bem pequeno." },
  ];
  const VIAS_OUTRAS = [
    { nome: "Oral", re: /\bVO\b|\boral\b|comprimid|c[áa]psula|gotas|xarope|suspens[ãa]o/i },
    { nome: "Inalatória", re: /inala/i },
    { nome: "Tópica", re: /t[óo]pic/i },
    { nome: "Transdérmica", re: /transd[ée]rm/i },
    { nome: "Retal", re: /\bretal|suposit/i },
    { nome: "Intramamária", re: /intramam/i },
    { nome: "Intrauterina", re: /intrauter/i },
    { nome: "Oftálmica", re: /oft[áa]lm|col[íi]rio/i },
  ];
  // Transforma o texto livre da via (aula ou bula) em etiquetas com os nomes padronizados.
  /* ---- Só o que vale para a espécie aberta: tira dos textos de via e concentração o que é da outra ---- */
  const RE_CAO = /c[ãa]es|c[ãa]o\b|canin/i;
  const RE_GATO = /gatos?\b|felin/i;
  function paraEspecie(texto) {
    if (!texto || !estado.especie) return texto || "";
    const gato = estado.especie === "gato";
    const minha = gato ? RE_GATO : RE_CAO;
    const outra = gato ? RE_CAO : RE_GATO;
    const da = gato ? "gatos" : "c[ãa]es";
    const dela = gato ? "c[ãa]es" : "gatos";
    let t = texto
      // "SC, IM ou IV em cães e SC em gatos" fica só com a parte da espécie aberta
      .replace(new RegExp("([^;()]*?) em " + dela + " e ([^;()]*?) em " + da, "gi"), "$2")
      .replace(new RegExp("([^;()]*?) em " + da + " e ([^;()]*?) em " + dela, "gi"), "$1")
      // "0,5 mg (cães e gatos) e 2 mg (cães)": some a apresentação que é só da outra espécie
      .replace(new RegExp("\\s*(?:,|\\be|\\bou)\\s+[^,;()]*?\\((?:para |s[óo] )?" + dela + "\\)", "gi"), "")
      .replace(new RegExp("[^,;:()]*?\\((?:para |s[óo] )?" + dela + "\\)\\s*(?:,|\\be\\b|\\bou\\b)\\s*", "gi"), " ");
    // Um produto que cita só a outra espécie sai inteiro.
    return t.split(/;\s*/).filter((p) => p.trim() && !(outra.test(p) && !minha.test(p))).join("; ").trim();
  }

  function htmlVias(texto) {
    if (!texto) return "";
    const etiquetas = [];
    VIAS_PADRAO.forEach((v) => {
      if (v.re.test(texto)) etiquetas.push('<span class="via via-inj" title="' + esc(v.dica) + '">' + v.nome + "</span>");
    });
    const injetavel = etiquetas.length > 0;
    VIAS_OUTRAS.forEach((v) => {
      if (v.re.test(texto)) etiquetas.push('<span class="via">' + v.nome + "</span>");
    });
    if (!injetavel && /parenteral|injet[áa]vel/i.test(texto))
      etiquetas.push('<span class="via" title="A fonte não especifica qual via injetável.">Injetável (via não especificada)</span>');
    if (!etiquetas.length) return esc(texto);
    return '<span class="vias" title="' + esc(texto) + '">' + etiquetas.join("") + "</span>";
  }

  /* ---- Concentração organizada: um produto por linha, com os valores em destaque ---- */
  function htmlConc(texto) {
    if (!texto) return "";
    const destacar = (t) =>
      esc(t).replace(
        /(\d+(?:[.,]\d+)?(?:\s?(?:a|e|\/|,)\s?\d+(?:[.,]\d+)?)*\s?(?:mg\/mL|mcg\/mL|g\/mL|UI\/mL|mg\/g|mg|mcg|g|UI|%))(?![\wÀ-ú])/g,
        '<strong class="valor">$1</strong>'
      );
    const itens = texto.split(/;\s*/).filter(Boolean).map((parte) => {
      const i = parte.indexOf(": ");
      // "Produto: apresentação" vira nome em destaque e, embaixo, as apresentações separadas.
      if (i > 0 && i < 60) {
        const formas = parte.slice(i + 2).split(/,\s+(?=[a-zà-ú])/i).length > 1 && /\d/.test(parte.slice(i + 2))
          ? [parte.slice(i + 2)] : [parte.slice(i + 2)];
        return '<li><span class="conc-produto">' + esc(parte.slice(0, i)) + '</span><span class="conc-forma">' +
          formas.map(destacar).join("") + "</span></li>";
      }
      return '<li><span class="conc-forma">' + destacar(parte) + "</span></li>";
    });
    return '<ul class="conc">' + itens.join("") + "</ul>";
  }

  /* ---- Regras por espécie ---- */
  // Faixa do medicamento: "toxico" (a aula cita toxicidade do próprio medicamento),
  // "principal" ou "outro".
  const toxicidadeDe = (f, especie) => (f[especie] || {}).toxico || f.toxico || "";
  function faixaDe(f, especie) {
    const e = f[especie] || {};
    if (toxicidadeDe(f, especie)) return "toxico";
    if (e.nao || f.desuso) return "outro"; // não recomendados ficam em "Outros", com o aviso
    if (f.destaque || PRINCIPAIS.has(f.nome)) return "principal";
    return "outro";
  }
  const temAlerta = (f, especie) => Boolean((f[especie] || {}).alerta || f.geral);
  const serveParaEspecie = (f, especie) => !f.so || f.so === especie;

  function resumoEspecie(especie) {
    let total = 0, nao = 0, toxico = 0;
    SISTEMAS.forEach((s) =>
      s.classes.forEach((c) =>
        c.grupos.forEach((g) =>
          g.farmacos.forEach((f) => {
            if (!serveParaEspecie(f, especie)) return;
            total++;
            const faixa = faixaDe(f, especie);
            if (faixa === "nao") nao++;
            if (faixa === "toxico") toxico++;
          })
        )
      )
    );
    return { total, nao, toxico };
  }

  /* ---- Tela 1 ---- */
  Object.keys(ESPECIES).forEach((especie) => {
    const r = resumoEspecie(especie);
    $("resumo-" + especie).textContent =
      r.total + " medicamentos · " + r.toxico + " tóxicos";
  });

  /* ---- Tela 2 ---- */
  function passaFiltro(f, g, c, s) {
    if (!estado.busca) return true;
    const alvo = semAcento([f.nome, f.marcas || "", g.nome || "", c.nome, c.titulo, s.nome].join(" "));
    return semAcento(estado.busca).split(/\s+/).every((p) => alvo.includes(p));
  }

  let contadorDica = 0;

  function htmlFarmaco(f, g, c) {
    const especie = estado.especie;
    const e = f[especie] || {};
    const faixa = faixaDe(f, especie);
    const plural = ESPECIES[especie].plural;
    const mec = mecanismoDe(f, g, c);
    const idDica = "dica-" + ++contadorDica;
    const partes = [];

    // Via e concentração: primeiro o que a aula traz; se faltar, o que foi achado em bula.
    const bula = (typeof BULAS !== "undefined" && BULAS[f.nome]) || {};
    const campo = (rotulo, daAula, daBula) => {
      const mostrar = rotulo === "Via" ? htmlVias : htmlConc;
      let dd;
      daAula = paraEspecie(daAula);
      daBula = paraEspecie(daBula);
      if (daAula) dd = "<dd>" + mostrar(daAula) + ' <span class="origem">aula</span></dd>';
      else if (daBula)
        dd = "<dd>" + mostrar(daBula) + ' <a class="origem" href="' + esc(bula.fonte) +
          '" target="_blank" rel="noopener">bula' + (/^vet/i.test(bula.uso) ? " veterinária" : /^hum/i.test(bula.uso) ? " humana" : "") + "</a></dd>";
      else dd = '<dd class="falta">não encontrada</dd>';
      return "<div" + (rotulo === "Via" ? "" : ' class="ficha-conc"') + "><dt>" + rotulo + "</dt>" + dd + "</div>";
    };
    partes.push(
      '<dl class="ficha">' +
        campo("Via", buscarPorChave(VIAS, f, g, c), bula.via) +
        campo("Concentração", buscarPorChave(CONCENTRACOES, f, g, c), bula.conc) +
      "</dl>"
    );
    const tox = toxicidadeDe(f, especie);
    const toxClasse = TOXICIDADE_CLASSE[c.nome];
    if (tox) partes.push('<p class="aviso nao"><b>Tóxico</b><span>' + esc(tox) + "</span></p>");
    if (toxClasse) partes.push('<p class="aviso cuidado"><b>Toxicidade da classe</b><span>' + esc(toxClasse) + "</span></p>");
    if (e.nao) partes.push('<p class="aviso nao"><b>Não usar em ' + plural + "</b><span>" + esc(e.nao) + "</span></p>");
    if (f.desuso) partes.push('<p class="aviso nao"><b>Não recomendado</b><span>' + esc(f.desuso) + "</span></p>");
    if (e.alerta) partes.push('<p class="aviso cuidado"><b>Cuidado em ' + plural + "</b><span>" + esc(e.alerta) + "</span></p>");
    if (f.geral) partes.push('<p class="aviso cuidado"><b>Atenção</b><span>' + esc(f.geral) + "</span></p>");
    if (e.info) partes.push('<p class="aviso info"><b>' + esc(ESPECIES[especie].nome) + "</b><span>" + esc(e.info) + "</span></p>");
    if (f.so) partes.push('<p class="aviso info"><b>Só ' + plural + "</b><span>A aula cita este medicamento apenas para " + plural + ".</span></p>");
    if (e.dose && !e.nao && !(f[especie] || {}).toxico) partes.push('<p class="dose"><b>Dose ' + ESPECIES[especie].para + ":</b> " + esc(e.dose) + "</p>");
    else if (!e.dose && !e.nao && !e.toxico && !f.toxico && typeof DOSES_EXTERNAS !== "undefined") {
      const ext = (DOSES_EXTERNAS[f.nome] || {})[especie];
      if (ext && ext.texto)
        partes.push('<p class="dose"><b>Dose ' + ESPECIES[especie].para + ":</b> " + esc(ext.texto) +
          ' <a class="origem" href="' + esc(ext.fonte) + '" target="_blank" rel="noopener">fonte externa</a></p>');
    }
    if (f.notas && f.notas.length)
      partes.push('<ul class="notas">' + f.notas.map((n) => "<li>" + esc(n) + "</li>").join("") + "</ul>");

    const riscado = Boolean(e.nao || f.desuso || e.toxico);
    const classes = [
      "farmaco",
      riscado ? "nao" : faixa === "toxico" ? "toxico" : temAlerta(f, especie) || toxClasse ? "alerta" : "ok",
    ];

    return (
      '<li class="' + classes.join(" ") + '">' +
        '<div class="f-cab">' +
          '<p class="f-nome">' +
            (mec
              ? '<span class="f-gatilho" tabindex="0" aria-describedby="' + idDica + '">' + esc(f.nome) + "</span>"
              : esc(f.nome)) +
          "</p>" +
          (g.nome ? '<p class="f-grupo">' + esc(g.nome) + "</p>" : "") +
          (f.marcas ? '<p class="f-marcas">' + esc(f.marcas) + "</p>" : "") +
          (mec
            ? '<span class="dica" role="tooltip" id="' + idDica + '"><b>Mecanismo de ação</b>' + esc(mec) + "</span>"
            : "") +
        "</div>" +
        '<div class="f-corpo">' + partes.join("") + "</div>" +
      "</li>"
    );
  }

  /* Separa os medicamentos de uma classe nas faixas, já aplicando espécie e busca. */
  function separarPorFaixa(c, s) {
    const especie = estado.especie;
    const porFaixa = { principal: [], outro: [], toxico: [] };
    c.grupos.forEach((g) =>
      g.farmacos.forEach((f) => {
        if (serveParaEspecie(f, especie) && passaFiltro(f, g, c, s))
          porFaixa[faixaDe(f, especie)].push({ f, g });
      })
    );
    return porFaixa;
  }

  /* Monta o HTML de uma classe. Com soFaixa, mostra só aquela faixa; sem, mostra todas. */
  function htmlClasse(c, s, porFaixa, soFaixa, contar) {
    const especie = estado.especie;
    const faixasHtml = FAIXAS.filter((fx) => (!soFaixa || fx.id === soFaixa) && porFaixa[fx.id].length).map((fx) => {
      const itens = porFaixa[fx.id];
      contar(itens.length);
      return (
        '<div class="faixa faixa-' + fx.id + '">' +
          '<p class="faixa-nome">' + esc(fx.titulo(especie)) +
            ' <span class="faixa-qtd">' + itens.length + "</span></p>" +
          "<ul>" + itens.map((i) => htmlFarmaco(i.f, i.g, c)).join("") + "</ul>" +
        "</div>"
      );
    });
    if (!faixasHtml.length && !soFaixa) return "";
    return (
      '<section class="classe">' +
        '<div class="classe-cab">' +
          '<p class="sub">' + esc(s.nome) + " · " + esc(c.titulo) + "</p>" +
          "<h3>" + esc(c.nome) + "</h3>" +
          '<p class="resumo">' + esc(c.resumo) + "</p>" +
        "</div>" +
        (faixasHtml.join("") ||
          '<p class="faixa-vazia">Esta classe não tem medicamentos nesta lista ' + ESPECIES[especie].para + ".</p>") +
      "</section>"
    );
  }

  function desenharSeletor(porFaixa) {
    const buscando = Boolean(estado.busca);
    const sistema = SISTEMAS[estado.sistema];
    const botao = (atributo, i, ativo, texto) =>
      '<button type="button" ' + atributo + '="' + i + '" aria-pressed="' + String(!buscando && ativo) + '">' + texto + "</button>";

    $("seletor-sistemas").innerHTML = SISTEMAS.map((s, i) =>
      botao("data-sistema", i, i === estado.sistema, esc(s.nome))
    ).join("");
    $("seletor-classes").innerHTML = sistema.classes.map((c, i) =>
      botao("data-classe", i, i === estado.classe, esc(c.nome))
    ).join("");
    $("seletor-faixas").innerHTML = FAIXAS.map((fx) =>
      botao(
        "data-faixa",
        fx.id,
        fx.id === estado.faixa,
        esc(fx.rotulo) + ' <span class="faixa-qtd">' + porFaixa[fx.id].length + "</span>"
      ).replace("<button ", '<button class="botao-' + fx.id + '" ')
    ).join("");
  }

  function desenhar() {
    const especie = estado.especie;
    contadorDica = 0;
    let visiveis = 0;
    const contar = (n) => { visiveis += n; };
    const blocos = [];

    const sistemaAtual = SISTEMAS[estado.sistema];
    const classeAtual = sistemaAtual.classes[estado.classe];

    if (estado.busca) {
      // Com busca, procura em todas as classes e mostra todas as faixas.
      SISTEMAS.forEach((s) =>
        s.classes.forEach((c) => blocos.push(htmlClasse(c, s, separarPorFaixa(c, s), null, contar)))
      );
    } else {
      blocos.push(htmlClasse(classeAtual, sistemaAtual, separarPorFaixa(classeAtual, sistemaAtual), estado.faixa, contar));
    }

    const html = blocos.filter(Boolean).join("");
    $("sistemas").classList.toggle("busca-ativa", Boolean(estado.busca));
    $("sistemas").innerHTML =
      html || '<p class="vazio">Nenhum medicamento encontrado. Confira a grafia ou limpe a busca.</p>';

    // As quantidades nos botões de lista são sempre as da classe selecionada, sem a busca.
    const buscaGuardada = estado.busca;
    estado.busca = "";
    desenharSeletor(separarPorFaixa(classeAtual, sistemaAtual));
    estado.busca = buscaGuardada;
    if (buscaGuardada)
      document.querySelectorAll(".seletor button").forEach((b) => b.setAttribute("aria-pressed", "false"));

    $("contagem").textContent = estado.busca
      ? visiveis + (visiveis === 1 ? " medicamento encontrado " : " medicamentos encontrados ") + ESPECIES[especie].para
      : "";
  }

  function mostrarEspecie(especie, guardar) {
    estado.especie = especie;
    if (guardar !== false) try { history.replaceState(null, "", "#" + especie); } catch (erro) { /* sem histórico, segue sem o endereço */ }
    telaEspecie.hidden = true;
    telaLista.hidden = false;
    $("marca-especie").textContent = ESPECIES[especie].para;
    document.title = "FarmaPet " + ESPECIES[especie].para;
    ["cao", "gato"].forEach((e) => $("troca-" + e).setAttribute("aria-pressed", String(e === especie)));
    desenhar();
    if (window.SintomasUI) window.SintomasUI.trocarEspecie();
  }

  /* No toque (iPhone) não existe "passar o mouse": tocar no nome abre o mecanismo de ação; tocar fora fecha. */
  document.addEventListener("click", (ev) => {
    const gatilho = ev.target.closest(".f-gatilho");
    const cab = gatilho && gatilho.closest(".f-cab");
    document.querySelectorAll(".f-cab.aberta").forEach((c) => { if (c !== cab) c.classList.remove("aberta"); });
    if (cab && !cab.classList.toggle("aberta")) gatilho.blur();
  });

  /* Botão Início: volta para a escolha entre cachorro e gato. */
  $("ir-inicio").addEventListener("click", () => {
    estado.especie = null;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (erro) { /* idem */ }
    telaLista.hidden = true;
    telaEspecie.hidden = false;
    document.title = "FarmaPet";
    window.scrollTo(0, 0);
  });

  /* Alterna entre a lista por classe e a escolha por sintomas. */
  function mostrarModo(modo) {
    estado.modo = modo;
    $("area-classes").hidden = modo !== "classes";
    $("area-sintomas").hidden = modo !== "sintomas";
    document.querySelector(".busca").hidden = modo !== "classes";
    ["classes", "sintomas"].forEach((m) => $("modo-" + m).setAttribute("aria-pressed", String(m === modo)));
    window.scrollTo(0, 0);
  }
  document.querySelectorAll("[data-modo]").forEach((b) =>
    b.addEventListener("click", () => mostrarModo(b.dataset.modo))
  );

  // O que a tela de sintomas (sintomas.js) precisa daqui.
  window.APP = {
    especie: () => estado.especie,
    ESPECIES, esc, faixaDe, toxicidadeDe, serveParaEspecie, htmlVias, htmlConc, paraEspecie,
  };

  function mostrarInicio() {
    estado.especie = null;
    telaLista.hidden = true;
    telaEspecie.hidden = false;
    document.title = "FarmaPet";
  }

  /* ---- Eventos ---- */
  document.querySelectorAll("[data-especie]").forEach((b) =>
    b.addEventListener("click", () => {
      mostrarEspecie(b.dataset.especie);
      if (b.classList.contains("escolha")) window.scrollTo(0, 0);
    })
  );

  /* Botões de sistema e de classe */
  $("seletor-sistemas").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-sistema]");
    if (!b) return;
    estado.sistema = Number(b.dataset.sistema);
    estado.classe = 0;
    estado.faixa = "principal";
    limparBusca();
    desenhar();
  });
  $("seletor-classes").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-classe]");
    if (!b) return;
    estado.classe = Number(b.dataset.classe);
    estado.faixa = "principal";
    limparBusca();
    desenhar();
  });
  $("seletor-faixas").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-faixa]");
    if (!b) return;
    estado.faixa = b.dataset.faixa;
    limparBusca();
    desenhar();
  });
  function limparBusca() {
    estado.busca = "";
    $("busca").value = "";
  }

  $("busca").addEventListener("input", (ev) => {
    estado.busca = ev.target.value.trim();
    desenhar();
  });

  /* A tela de escolha é sempre o primeiro passo; o endereço com #cao ou #gato abre direto na lista. */
  const inicial = location.hash.replace("#", "");
  if (ESPECIES[inicial]) mostrarEspecie(inicial, false);
  else mostrarInicio();
})();
