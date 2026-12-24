/*
  Escolha de medicamentos a partir dos sintomas e cálculo de dose.

  - Os sintomas, as definições e as causas vêm da Aula 03 (Anamnese).
  - O cálculo segue a Aula 04 (Cálculo de Fármacos).
  - A ligação "sintoma -> classe de medicamento" foi montada a partir das indicações que as aulas
    de farmacologia dão para cada classe. A Aula 03 não indica tratamento.

  Em `classes`, cada item pode ser:
    "Classe"                 todos os medicamentos da classe
    "Classe>Grupo"           só um grupo da classe
    "Classe:Nome1,Nome2"     só os medicamentos citados
*/
const SINTOMAS = [
  {
    sistema: "Sistema gastrointestinal",
    itens: [
      {
        id: "apetite",
        nome: "Falta de apetite",
        termo: "hiporexia / anorexia",
        aula: "Hiporexia é apetite diminuído; anorexia é sem apetite. A anorexia é inespecífica e precisa ser investigada.",
        classes: ["Estimulantes de apetite"],
      },
      {
        id: "vomito",
        nome: "Vômito",
        termo: "êmese",
        aula: "Expulsão forçada de conteúdo gástrico. Agudo: até 2 semanas; crônico: mais de 2 semanas. Causas: dieta, corpo estranho, parvovirose, gastrite, pancreatite, doença renal crônica, piometra.",
        cuidado: "Investigue a causa antes de tratar. Regurgitação (processo passivo) sugere megaesôfago.",
        classes: ["Antieméticos", "Pró-cinéticos"],
      },
      {
        id: "hematemese",
        nome: "Vômito com sangue",
        termo: "hematêmese",
        aula: "Mucosa gastroduodenal lesionada. Causas: gastrite, neoplasias, fármacos (AINEs), corpos estranhos; secundárias: doença renal, hepatopatias, coagulopatias.",
        classes: ["Bloqueadores da secreção de HCl"],
      },
      {
        id: "diarreia",
        nome: "Diarreia",
        termo: "com ou sem sangue",
        aula: "Aumento no número de evacuações e perda de consistência das fezes. Causas intestinais: verminose, inflamatória, viral. Extraintestinais: hepatopatias, pancreatites, doença renal crônica, medicamentos (gabapentina, pimobendan). Melena é sangue digerido; hematoquezia é sangue vivo.",
        classes: ["Adsorventes", "Nitroimidazólicos", "Sulfas", "Quinolonas"],
        notaClasses: {
          "Nitroimidazólicos": "Indicado para giardíase.",
          "Sulfas": "Sulfa + trimetoprima atua no sistema digestório.",
          "Quinolonas": "Para gastroenterites graves.",
        },
      },
      {
        id: "gases",
        nome: "Gases",
        termo: "distensão abdominal",
        aula: "Gases estão entre os maiores problemas do trato gastrointestinal.",
        cuidado: "Dilatação abdominal com som timpânico pode ser torção gástrica: urgência cirúrgica.",
        classes: ["Antifiséticos"],
      },
      {
        id: "tenesmo",
        nome: "Dificuldade de defecar",
        termo: "tenesmo / disquesia",
        aula: "Tenesmo ou disquesia é a dificuldade de defecar; há retenção de fezes.",
        classes: ["Catárticos"],
      },
      {
        id: "colica",
        nome: "Dor abdominal",
        termo: "cólica / desconforto",
        aula: "Desconforto e dor abdominal aparecem nos casos clínicos da disciplina.",
        classes: ["Antiespasmódico"],
      },
    ],
  },
  {
    sistema: "Sistema cardiorrespiratório",
    itens: [
      {
        id: "tosse-seca",
        nome: "Tosse seca",
        termo: "improdutiva",
        aula: "Causas: cardiopatias (tosse seca) e colapso de traqueia.",
        cuidado: "Não usar antitussígeno com secreção abundante nem junto com expectorantes.",
        classes: ["Antitussígenos"],
      },
      {
        id: "tosse-produtiva",
        nome: "Tosse com secreção",
        termo: "produtiva",
        aula: "Causas: pneumonias (presença de secreção) e edema pulmonar. A tosse produtiva não deve ser suprimida.",
        classes: ["Expectorantes reflexos", "Expectorantes mucolíticos"],
      },
      {
        id: "dispneia",
        nome: "Dificuldade de respirar",
        termo: "dispneia / taquipneia",
        aula: "Causas pulmonares: edema pulmonar, pneumonias, asma, neoplasia. Extrapulmonares: obstruções do trato respiratório superior, contusão pulmonar, fratura de costela, ruptura diafragmática.",
        classes: ["Broncodilatadores", "Anti-inflamatório inalatório", "Diuréticos de alça", "Vasodilatadores:Nitroprussiato de sódio"],
        notaClasses: {
          "Broncodilatadores": "Para bronquite e asma felina.",
          "Diuréticos de alça": "Aliviam o edema.",
          "Vasodilatadores": "Nitroprussiato: edema pulmonar grave e crises hipertensivas.",
        },
      },
      {
        id: "secrecao-nasal",
        nome: "Secreção nasal e espirros",
        termo: "rinite / sinusite",
        aula: "Tentativa de expulsar algo da via aérea. Causas: corpo estranho nasal, processos alérgicos e, em gatos, infecções virais. Epistaxe (sangue) sugere distúrbio de coagulação.",
        classes: ["Descongestionantes"],
      },
      {
        id: "cansaco",
        nome: "Cansaço fácil",
        termo: "intolerância ao exercício",
        aula: "Causas: cardiopatia, alterações respiratórias, obesidade.",
        classes: ["Inodilatadores", "Vasodilatadores>Inibidores da ECA", "Diuréticos de alça", "Digitálicos"],
        notaClasses: { "Vasodilatadores": "Inibidores da ECA: insuficiência cardíaca." },
      },
      {
        id: "sincope",
        nome: "Desmaio",
        termo: "síncope",
        aula: "Perda súbita da consciência. Causas cardíacas: insuficiência cardíaca, cardiomiopatia dilatada, arritmias. Extracardíacas: colapso de traqueia, alterações neurológicas, anemia, hipoglicemia, hipertensão pulmonar.",
        classes: ["Antiarrítmicos", "Outros agentes", "Inodilatadores", "Vasodilatadores:Sildenafila"],
        notaClasses: {
          "Outros agentes": "Para bradiarritmias.",
          "Vasodilatadores": "Sildenafila: hipertensão pulmonar.",
        },
      },
    ],
  },
  {
    sistema: "Sistema geniturinário",
    itens: [
      {
        id: "polaquiuria",
        nome: "Urina muitas vezes, em pouca quantidade",
        termo: "polaquiúria",
        aula: "Aumento marcante da frequência de micção, em baixa quantidade. Causas: cistite e DTUIF (doença do trato urinário inferior de felinos).",
        classes: ["Quinolonas", "Sulfas"],
        notaClasses: {
          "Quinolonas": "Indicadas para o sistema gênito-urinário.",
          "Sulfas": "Indicadas para infecções do sistema urinário.",
        },
      },
      {
        id: "disuria",
        nome: "Dificuldade de urinar",
        termo: "disúria",
        aula: "Dificuldade de urinar; pode haver obstrução por litíases (rim, ureter, vesícula urinária, uretra).",
        classes: ["Vasodilatadores:Prazosina"],
        notaClasses: { "Vasodilatadores": "Prazosina: citada como dilatador uretral/ureteral em gatos com obstrução." },
      },
      {
        id: "oliguria",
        nome: "Pouca ou nenhuma urina",
        termo: "oligúria / anúria",
        aula: "Causas: doença renal crônica em grau avançado, desidratação, hipotensão grave.",
        classes: ["Osmóticos"],
      },
      {
        id: "edema",
        nome: "Acúmulo de líquido",
        termo: "edema / líquido livre",
        aula: "Na insuficiência cardíaca congestiva há acúmulo de líquido; os diuréticos reduzem o excesso de fluido.",
        classes: ["Diuréticos de alça", "Tiazídicos", "Poupadores de potássio"],
      },
      {
        id: "secrecao-vulvar",
        nome: "Secreção vulvar",
        termo: "purulenta ou sanguinolenta",
        aula: "Infecção ou inflamação das vias urinárias ou reprodutivas: piometra, vaginite.",
        cuidado: "O tratamento da piometra é cirúrgico (OSH).",
        classes: ["Quinolonas"],
        notaClasses: { "Quinolonas": "Indicadas para piometras." },
      },
    ],
  },
  {
    sistema: "Sinais gerais",
    itens: [
      {
        id: "febre",
        nome: "Febre",
        termo: "",
        aula: "Na inflamação ou infecção há produção de pirógenos, que elevam o limiar de temperatura no hipotálamo.",
        classes: ["AINEs:Dipirona (metamizol)"],
      },
      {
        id: "dor",
        nome: "Dor e inflamação",
        termo: "",
        aula: "AINEs: inflamações em geral e dor de baixa a moderada intensidade. AIEs: inflamação, dor, alergias e doenças autoimunes.",
        classes: ["AINEs", "AIEs"],
      },
    ],
  },
];

(function () {
  "use strict";
  const A = window.APP;
  const esc = A.esc;
  const raiz = document.getElementById("area-sintomas");

  const estado = {
    passo: 1,
    sintomas: new Set(),
    escolhidos: new Map(), // chave "Classe|Nome" -> { f, g, c }
    paciente: { nome: "", peso: "", tutor: "" },
    calc: {}, // chave -> valores digitados
  };

  /* ---- Apoio ---- */
  const todosSintomas = () => SINTOMAS.flatMap((s) => s.itens);
  const num = (t) => {
    const n = parseFloat(String(t).replace(/\s/g, "").replace(",", "."));
    return isFinite(n) && n > 0 ? n : null;
  };
  const fmt = (n, casas) =>
    n.toLocaleString("pt-BR", { maximumFractionDigits: casas === undefined ? 3 : casas });

  function acharClasse(nome) {
    for (const s of SISTEMAS) for (const c of s.classes) if (c.nome === nome) return c;
    return null;
  }

  // Resolve "Classe", "Classe>Grupo" ou "Classe:Nome1,Nome2" em uma lista de { f, g, c }.
  function resolver(spec) {
    let nomeClasse = spec, grupo = null, nomes = null;
    if (spec.includes(">")) [nomeClasse, grupo] = spec.split(">");
    else if (spec.includes(":")) {
      const p = spec.split(":");
      nomeClasse = p[0];
      nomes = p[1].split(",");
    }
    const c = acharClasse(nomeClasse);
    if (!c) return { c: { nome: nomeClasse }, itens: [] };
    const itens = [];
    c.grupos.forEach((g) => {
      if (grupo && g.nome !== grupo) return;
      g.farmacos.forEach((f) => {
        if (nomes && !nomes.includes(f.nome)) return;
        if (A.serveParaEspecie(f, A.especie())) itens.push({ f, g, c });
      });
    });
    return { c, grupo, itens };
  }

  const chaveDe = (i) => i.c.nome + "|" + i.f.nome;

  /* ---- Passo 1: sintomas e medicamentos ---- */
  function htmlOpcao(i) {
    const especie = A.especie();
    const e = i.f[especie] || {};
    const tox = A.toxicidadeDe(i.f, especie);
    const bloqueio = tox || e.nao || i.f.desuso;
    const chave = chaveDe(i);
    const aviso = e.alerta || i.f.geral;
    return (
      '<label class="opcao' + (bloqueio ? " bloqueada" : "") + '">' +
        '<input type="checkbox" data-chave="' + esc(chave) + '"' +
          (estado.escolhidos.has(chave) ? " checked" : "") + (bloqueio ? " disabled" : "") + ">" +
        '<span class="opcao-texto">' +
          '<span class="opcao-nome">' + esc(i.f.nome) + "</span>" +
          (i.f.marcas ? '<span class="opcao-marcas">' + esc(i.f.marcas.split(",").slice(0, 3).join(",")) + "</span>" : "") +
          (bloqueio ? '<span class="opcao-aviso nao">' + esc(bloqueio) + "</span>" : "") +
          (!bloqueio && aviso ? '<span class="opcao-aviso">' + esc(aviso) + "</span>" : "") +
        "</span>" +
      "</label>"
    );
  }

  function htmlSintoma(s) {
    const especie = A.especie();
    const blocos = s.classes.map((spec) => {
      const r = resolver(spec);
      if (!r.itens.length) return "";
      const principais = [], outros = [];
      r.itens.forEach((i) => {
        const faixa = A.faixaDe(i.f, especie);
        // Com lista fechada de nomes, todos aparecem direto.
        (faixa === "principal" || spec.includes(":") ? principais : outros).push(i);
      });
      const nota = s.notaClasses && s.notaClasses[r.c.nome];
      return (
        '<div class="sugestao">' +
          '<p class="sugestao-classe">' + esc(r.c.nome) + (r.grupo ? " · " + esc(r.grupo) : "") + "</p>" +
          (nota ? '<p class="sugestao-nota">' + esc(nota) + "</p>" : "") +
          (principais.length ? '<div class="opcoes">' + principais.map(htmlOpcao).join("") + "</div>" : "") +
          (outros.length
            ? "<details" + (principais.length ? "" : " open") + '><summary>Outros e tóxicos da classe (' + outros.length +
              ')</summary><div class="opcoes">' + outros.map(htmlOpcao).join("") + "</div></details>"
            : "") +
        "</div>"
      );
    });
    return (
      '<section class="sintoma-bloco">' +
        "<h3>" + esc(s.nome) + (s.termo ? ' <span>' + esc(s.termo) + "</span>" : "") + "</h3>" +
        '<p class="sintoma-aula"><b>Na aula:</b> ' + esc(s.aula) + "</p>" +
        (s.cuidado ? '<p class="aviso cuidado"><b>Atenção</b><span>' + esc(s.cuidado) + "</span></p>" : "") +
        blocos.join("") +
      "</section>"
    );
  }

  function desenharPasso1() {
    const chips = SINTOMAS.map(
      (grupo) =>
        '<p class="seletor-rotulo">' + esc(grupo.sistema) + "</p>" +
        '<div class="botoes">' +
          grupo.itens
            .map(
              (s) =>
                '<button type="button" data-sintoma="' + s.id + '" aria-pressed="' +
                String(estado.sintomas.has(s.id)) + '">' + esc(s.nome) + "</button>"
            )
            .join("") +
        "</div>"
    ).join("");

    const selecionados = todosSintomas().filter((s) => estado.sintomas.has(s.id));
    raiz.innerHTML =
      htmlPassos() +
      '<div class="seletor seletor-sintomas">' + chips + "</div>" +
      (selecionados.length
        ? '<div class="sintomas-lista">' + selecionados.map(htmlSintoma).join("") + "</div>"
        : '<p class="vazio">Marque acima os sintomas do paciente. Para cada sintoma aparecem as classes de medicamentos indicadas, e você escolhe quais vai usar.</p>') +
      '<div id="combinacoes" class="combinacoes"></div>' +
      '<div class="barra-acao"><p id="barra-qtd"></p>' +
        '<button type="button" class="botao-principal" id="ir-calculo">Inserir dados do animal e calcular</button></div>';
    atualizarBarra();
  }

  function atualizarBarra() {
    const n = estado.escolhidos.size;
    const p = document.getElementById("barra-qtd");
    if (p) p.textContent = n === 0 ? "Nenhum medicamento selecionado" : n === 1 ? "1 medicamento selecionado" : n + " medicamentos selecionados";
    const b = document.getElementById("ir-calculo");
    if (b) b.disabled = n === 0;
    atualizarCombinacoes();
  }

  function htmlPassos() {
    const passo = (n, texto) =>
      '<li class="' + (estado.passo === n ? "atual" : "") + '"><span>' + n + "</span>" + texto + "</li>";
    return '<ol class="passos">' + passo(1, "Sintomas e medicamentos") + passo(2, "Dados do animal e cálculo") + "</ol>";
  }

  /* ---- Passo 2: dados do animal e cálculo (Aula 04) ---- */
  function valoresDe(chave) {
    if (!estado.calc[chave])
      estado.calc[chave] = { dose: "", forma: "liquido", tipo: "mgml", v1: "", v2: "", unid: "g", cp: "", via: "", intervalo: "", dias: "" };
    return estado.calc[chave];
  }

  function concentracaoMgMl(v) {
    const v1 = num(v.v1);
    if (!v1) return null;
    if (v.tipo === "mgml") return { valor: v1, passo: "" };
    if (v.tipo === "pct") return { valor: v1 * 10, passo: fmt(v1) + "% × 10 = " + fmt(v1 * 10) + " mg/mL" };
    const vol = num(v.v2);
    if (!vol) return null;
    const mg = v.unid === "g" ? v1 * 1000 : v.unid === "mcg" ? v1 / 1000 : v1;
    const conv =
      v.unid === "g" ? fmt(v1) + " g × 1000 = " + fmt(mg) + " mg; " :
      v.unid === "mcg" ? fmt(v1) + " mcg ÷ 1000 = " + fmt(mg, 6) + " mg; " : "";
    return { valor: mg / vol, passo: conv + fmt(mg, 6) + " mg ÷ " + fmt(vol) + " mL = " + fmt(mg / vol, 4) + " mg/mL" };
  }

  function fracao(quartos) {
    const inteiros = Math.floor(quartos / 4);
    const resto = ["", "¼", "½", "¾"][quartos % 4];
    if (!inteiros) return resto + " comprimido";
    return inteiros + (resto ? " e " + resto : "") + (inteiros === 1 && !resto ? " comprimido" : " comprimidos");
  }

  // Conta pronta de um medicamento (ou null se faltar dado): usada no total do tratamento e na receita.
  function contaDe(chave) {
    const v = valoresDe(chave);
    const peso = num(estado.paciente.peso);
    const dose = num(v.dose);
    if (!peso || !dose) return null;
    const mgTotal = peso * dose;
    if (v.forma === "comprimido") {
      const cp = num(v.cp);
      if (!cp) return null;
      const q = Math.floor(mgTotal / (cp / 4) + 1e-9);
      return q ? { forma: "comprimido", quartos: q, cp: cp, porDose: fracao(q) } : null;
    }
    const conc = concentracaoMgMl(v);
    if (!conc) return null;
    return { forma: "liquido", volume: mgTotal / conc.valor, conc: conc.valor, porDose: fmt(mgTotal / conc.valor, 3) + " mL" };
  }

  // Frequência e duração: quantas administrações e quanto medicamento no tratamento inteiro.
  function totalDe(chave) {
    const v = valoresDe(chave);
    const conta = contaDe(chave);
    const h = num(v.intervalo), dias = num(v.dias);
    if (!conta || !h || !dias) return null;
    const vezes = Math.ceil((dias * 24) / h - 1e-9);
    if (conta.forma === "comprimido") {
      const inteiros = Math.ceil((conta.quartos * vezes) / 4 - 1e-9);
      return { vezes: vezes, texto: inteiros + (inteiros === 1 ? " comprimido" : " comprimidos"),
        conta: vezes + " × " + conta.porDose };
    }
    return { vezes: vezes, texto: fmt(conta.volume * vezes, 2) + " mL", conta: vezes + " × " + conta.porDose };
  }

  function htmlTotal(chave) {
    const v = valoresDe(chave);
    const t = totalDe(chave);
    if (!t) return contaDe(chave) && !(num(v.intervalo) && num(v.dias))
      ? '<p class="res-obs">Escolha o intervalo e a duração para ver o total do tratamento.</p>' : "";
    return '<p class="res-total"><b>Tratamento inteiro: ' + t.texto + "</b> <small>" + t.conta + " (a cada " + fmt(num(v.intervalo)) +
      " h, por " + fmt(num(v.dias)) + (num(v.dias) === 1 ? " dia" : " dias") + ")</small></p>";
  }

  function htmlResultado(chave) {
    const v = valoresDe(chave);
    const peso = num(estado.paciente.peso);
    const dose = num(v.dose);
    if (!peso) return '<p class="res-falta">Informe o peso do animal.</p>';
    if (!dose) return '<p class="res-falta">Informe a dose em mg/kg.</p>';
    const mgTotal = peso * dose;
    const linhaMg = "<li>mg total = peso × dose = " + fmt(peso) + " × " + fmt(dose, 6) + " = <b>" + fmt(mgTotal, 4) + " mg</b></li>";

    if (v.forma === "comprimido") {
      const cp = num(v.cp);
      if (!cp) return '<ol class="res-passos">' + linhaMg + '</ol><p class="res-falta">Informe quantos mg tem o comprimido.</p>';
      const quarto = cp / 4;
      const q = Math.floor(mgTotal / quarto + 1e-9);
      const linhas = [linhaMg, "<li>¼ do comprimido de " + fmt(cp) + " mg = " + fmt(quarto, 4) + " mg</li>"];
      if (q === 0)
        return (
          '<ol class="res-passos">' + linhas.join("") + "</ol>" +
          '<p class="res-final alerta">Nem ¼ deste comprimido serve: ¼ tem ' + fmt(quarto, 4) + " mg e ultrapassa os " +
          fmt(mgTotal, 4) + " mg que o paciente precisa. Procure um comprimido de menor concentração.</p>"
        );
      return (
        '<ol class="res-passos">' + linhas.join("") + "</ol>" +
        '<p class="res-final">' + fracao(q) + " <small>= " + fmt(q * quarto, 4) + " mg, não ultrapassa o total</small></p>" +
        '<p class="res-obs">A fração seguinte, ' + fracao(q + 1) + " (" + fmt((q + 1) * quarto, 4) + " mg), ultrapassa os " +
        fmt(mgTotal, 4) + " mg.</p>" + htmlTotal(chave)
      );
    }

    const conc = concentracaoMgMl(v);
    if (!conc) return '<ol class="res-passos">' + linhaMg + '</ol><p class="res-falta">Informe a concentração do medicamento.</p>';
    const volume = mgTotal / conc.valor;
    return (
      '<ol class="res-passos">' +
        (conc.passo ? "<li>Concentração: " + conc.passo + "</li>" : "") +
        linhaMg +
        "<li>volume = mg total ÷ concentração = " + fmt(mgTotal, 4) + " ÷ " + fmt(conc.valor, 4) + "</li>" +
      "</ol>" +
      '<p class="res-final">' + fmt(volume, 3) + " mL <small>por administração</small></p>" + htmlTotal(chave)
    );
  }

  /* ---- Opções prontas: doses e apresentações tiradas do texto da aula ou da bula ---- */
  const NUM = "\\d+(?:\\.\\d{3})*(?:,\\d+)?";
  const semMilhar = (t) => t.replace(/\.(?=\d{3})/g, "");

  // "0,25 a 0,5 mg/kg" vira as opções 0,25 e 0,5. Doses por animal ou por minuto ficam de fora.
  function dosesDe(texto) {
    const lista = [];
    if (!texto) return lista;
    const re = new RegExp("(?:(" + NUM + ")\\s?a\\s?)?(" + NUM + ")\\s?mg\\/kg(?!\\s?\\/)", "g");
    let m;
    while ((m = re.exec(texto)))
      [m[1], m[2]].forEach((n) => { if (n && !lista.includes(semMilhar(n))) lista.push(semMilhar(n)); });
    return lista;
  }

  function apresentacoesDe(texto) {
    const lista = [];
    if (!texto) return lista;
    const vistos = new Set();
    const por = (o, marca) => {
      if (vistos.has(marca)) return;
      vistos.add(marca);
      lista.push(o);
    };
    const paraMg = (v, u) => (u === "g" ? v * 1000 : u === "mcg" ? v / 1000 : v);
    texto.split(/;\s*/).filter(Boolean).forEach((parte) => {
      const i = parte.indexOf(": ");
      const temProduto = i > 0 && i < 60;
      const produto = temProduto ? parte.slice(0, i) : "";
      const corpo = temProduto ? parte.slice(i + 2) : parte;
      // Colírio, pomada, supositório etc. não entram: não são dose por kg.
      const topico = (pos) =>
        /gel\b|pomada|creme|col[íi]rio|oft[áa]lm|[óo]tic|t[óo]pic|xampu|spray|suposit|aerossol|inala/i.test(produto + " " + corpo.slice(Math.max(0, pos - 40), pos));
      let m;

      const reMgMl = new RegExp("(" + NUM + ")\\s?(mg|mcg|g)\\s?\\/\\s?mL", "g");
      while ((m = reMgMl.exec(corpo))) {
        const v1 = semMilhar(m[1]);
        const mgml = paraMg(num(v1), m[2]);
        if (!mgml || topico(m.index)) continue;
        por(
          m[2] === "mg"
            ? { forma: "liquido", tipo: "mgml", v1: v1, produto: produto, rot: v1 + " mg/mL" }
            : { forma: "liquido", tipo: "qtd", v1: v1, unid: m[2], v2: "1", produto: produto, rot: v1 + " " + m[2] + "/mL" },
          "L" + mgml.toFixed(6)
        );
      }

      const rePct = new RegExp("(" + NUM + ")\\s?%", "g");
      while ((m = rePct.exec(corpo))) {
        const v1 = semMilhar(m[1]);
        if (!num(v1) || topico(m.index)) continue;
        por({ forma: "liquido", tipo: "pct", v1: v1, produto: produto, rot: v1 + "%" }, "L" + (num(v1) * 10).toFixed(6));
      }

      const reQtd = new RegExp("(" + NUM + ")\\s?(mg|mcg|g)\\s?\\/\\s?(" + NUM + ")\\s?mL", "g");
      while ((m = reQtd.exec(corpo))) {
        const v1 = semMilhar(m[1]), v2 = semMilhar(m[3]);
        if (!num(v1) || !num(v2) || topico(m.index)) continue;
        por(
          { forma: "liquido", tipo: "qtd", v1: v1, unid: m[2], v2: v2, produto: produto, rot: v1 + " " + m[2] + "/" + v2 + " mL" },
          "L" + (paraMg(num(v1), m[2]) / num(v2)).toFixed(6)
        );
      }

      // Comprimidos e cápsulas: os mg que vêm depois da palavra, até começar outra forma farmacêutica.
      const reSolido = /comprimid|c[áa]psul|dr[áa]gea|tablete/gi;
      while ((m = reSolido.exec(corpo))) {
        let trecho = corpo.slice(m.index);
        const fim = trecho.slice(8).search(/injet|solu[çc][ãa]o|suspens|gotas|xarope|frasco|ampola|gel\b|pomada|creme|comprimid|c[áa]psul|dr[áa]gea/i);
        if (fim >= 0) trecho = trecho.slice(0, fim + 8);
        const reMg = new RegExp("((?:" + NUM + "(?:\\s?mg)?\\s?(?:,|e|ou|\\/)\\s?)*" + NUM + ")\\s?mg(?!\\s?\\/|[a-zà-ú])", "gi");
        let g;
        while ((g = reMg.exec(trecho)))
          (g[1].match(new RegExp(NUM, "g")) || []).forEach((n) => {
            const cp = semMilhar(n);
            if (num(cp)) por({ forma: "comprimido", cp: cp, produto: produto, rot: cp + " mg" }, "C" + num(cp));
          });
      }
    });
    return lista;
  }

  // Dose pesquisada fora da aula (doses.js), só quando a aula não traz e o fármaco não é vetado na espécie.
  function doseExterna(f) {
    const especie = A.especie();
    const e = f[especie] || {};
    if (e.dose || e.nao || e.toxico || f.toxico || typeof DOSES_EXTERNAS === "undefined") return null;
    const d = (DOSES_EXTERNAS[f.nome] || {})[especie];
    return d && d.texto ? d : null;
  }

  function opcoesDe(i) {
    const e = i.f[A.especie()] || {};
    const bula = (typeof BULAS !== "undefined" && BULAS[i.f.nome]) || {};
    const ext = doseExterna(i.f);
    let doses = dosesDe(e.dose).map((d) => ({ valor: d, rot: d + " mg/kg" }));
    // Sem dose na aula: usa a faixa pesquisada (mínima e máxima), convertendo mcg/kg para mg/kg.
    if (!doses.length && ext && (ext.unidade === "mg/kg" || ext.unidade === "mcg/kg")) {
      const vistos = [];
      [ext.min, ext.max].forEach((n) => {
        if (!n || !num(n) || vistos.includes(n)) return;
        vistos.push(n);
        const valor = ext.unidade === "mcg/kg" ? fmt(num(n) / 1000, 6) : n;
        doses.push({ valor: valor, rot: n + " " + ext.unidade, externa: true });
      });
    }
    return {
      doses: doses,
      aps: apresentacoesDe(A.paraEspecie(buscarPorChave(CONCENTRACOES, i.f, i.g, i.c)) || A.paraEspecie(bula.conc)),
    };
  }

  function apMarcada(v, o) {
    if (v.forma !== o.forma) return false;
    if (o.forma === "comprimido") return num(v.cp) === num(o.cp);
    if (v.tipo !== o.tipo || num(v.v1) !== num(o.v1)) return false;
    return o.tipo !== "qtd" || (v.unid === o.unid && num(v.v2) === num(o.v2));
  }

  function htmlOpcoes(v, op) {
    const curto = (t) => (t.length > 30 ? t.slice(0, 29).trim() + "…" : t);
    const botao = (attr, marcada, miolo, title) =>
      '<button type="button" class="sug' + (marcada ? " marcada" : "") + '" ' + attr +
      ' aria-pressed="' + (marcada ? "true" : "false") + '"' + (title ? ' title="' + esc(title) + '"' : "") + ">" + miolo + "</button>";
    const grupo = (rot, botoes, vazio) =>
      '<div class="sugestoes"><span class="sug-rot">' + rot + "</span>" +
      (botoes.length ? '<div class="sug-lista">' + botoes.join("") + "</div>" : '<span class="sug-vazio">' + vazio + "</span>") + "</div>";
    const liquidos = [], solidos = [];
    op.aps.forEach((o, n) => {
      const b = botao('data-ap="' + n + '"', apMarcada(v, o),
        "<b>" + esc(o.rot) + "</b>" + (o.produto ? "<small>" + esc(curto(o.produto)) + "</small>" : ""), o.produto);
      (o.forma === "comprimido" ? solidos : liquidos).push(b);
    });
    return (
      grupo("Dose", op.doses.map((d) => botao('data-dose="' + esc(d.valor) + '"', num(v.dose) === num(d.valor),
          "<b>" + esc(d.rot) + "</b>" + (d.externa ? "<small>fonte externa</small>" : "<small>aula</small>"))),
        "sem dose em mg/kg para esta espécie: digite abaixo") +
      (op.aps.length
        ? (liquidos.length ? grupo("Líquido ou injetável", liquidos) : "") + (solidos.length ? grupo("Comprimido ou cápsula", solidos) : "")
        : grupo("Concentração", [], "sem apresentação cadastrada: digite abaixo"))
    );
  }

  function htmlCalculo(chave, i) {
    const especie = A.especie();
    const v = valoresDe(chave);
    const e = i.f[especie] || {};
    const bula = (typeof BULAS !== "undefined" && BULAS[i.f.nome]) || {};
    const via = A.paraEspecie(buscarPorChave(VIAS, i.f, i.g, i.c)) || A.paraEspecie(bula.via);
    const concAula = A.paraEspecie(buscarPorChave(CONCENTRACOES, i.f, i.g, i.c));
    const concBula = A.paraEspecie(bula.conc);
    const id = "c" + chave.replace(/[^a-zA-Z0-9]/g, "");
    const campo = (rot, nome, extra) =>
      '<label class="campo"><span>' + rot + '</span><input type="text" inputmode="decimal" data-campo="' + nome +
      '" value="' + esc(v[nome]) + '" id="' + id + "-" + nome + '"' + (extra || "") + "></label>";
    const sel = (nome, opcoes) =>
      '<select data-campo="' + nome + '" id="' + id + "-" + nome + '">' +
      opcoes.map((o) => '<option value="' + o[0] + '"' + (v[nome] === o[0] ? " selected" : "") + ">" + o[1] + "</option>").join("") +
      "</select>";

    const refs = [];
    const ext = doseExterna(i.f);
    if (e.dose) refs.push("<div><dt>Dose</dt><dd>" + esc(e.dose) + ' <span class="origem">aula</span></dd></div>');
    else if (ext)
      refs.push("<div><dt>Dose</dt><dd>" + esc(ext.texto) + ' <a class="origem" href="' + esc(ext.fonte) +
        '" target="_blank" rel="noopener">fonte externa</a></dd></div>');
    else refs.push('<div><dt>Dose</dt><dd class="falta">não encontrada na aula nem na pesquisa; consulte o bulário</dd></div>');
    if (via) refs.push("<div><dt>Via</dt><dd>" + A.htmlVias(via) + "</dd></div>");
    if (concAula || concBula)
      refs.push('<div class="ficha-conc"><dt>Concentração</dt><dd>' + A.htmlConc(concAula || concBula) +
        (concAula ? ' <span class="origem">aula</span>'
          : ' <a class="origem" href="' + esc(bula.fonte) + '" target="_blank" rel="noopener">bula</a>') + "</dd></div>");

    const liquido =
      '<div class="linha-campos" data-forma="liquido"' + (v.forma === "liquido" ? "" : " hidden") + ">" +
        '<label class="campo"><span>Concentração em</span>' +
          sel("tipo", [["mgml", "mg/mL"], ["pct", "porcentagem (%)"], ["qtd", "quantidade em um volume"]]) + "</label>" +
        campo(v.tipo === "pct" ? "Valor (%)" : v.tipo === "qtd" ? "Quantidade" : "Valor (mg/mL)", "v1") +
        '<label class="campo" data-so="qtd"' + (v.tipo === "qtd" ? "" : " hidden") + "><span>Unidade</span>" +
          sel("unid", [["g", "g"], ["mg", "mg"], ["mcg", "mcg"]]) + "</label>" +
        '<span data-so="qtd"' + (v.tipo === "qtd" ? "" : " hidden") + ">" + campo("em quantos mL", "v2") + "</span>" +
      "</div>";
    const comprimido =
      '<div class="linha-campos" data-forma="comprimido"' + (v.forma === "comprimido" ? "" : " hidden") + ">" +
        campo("mg por comprimido", "cp") +
      "</div>";

    return (
      '<li class="calc" data-chave="' + esc(chave) + '">' +
        '<div class="calc-cab"><div><p class="f-nome">' + esc(i.f.nome) + '</p><p class="f-grupo">' + esc(i.c.nome) + "</p></div>" +
          '<button type="button" class="remover" data-remover="' + esc(chave) + '">Remover</button></div>' +
        (e.alerta ? '<p class="aviso cuidado"><b>Cuidado em ' + A.ESPECIES[especie].plural + "</b><span>" + esc(e.alerta) + "</span></p>" : "") +
        (i.f.geral ? '<p class="aviso cuidado"><b>Atenção</b><span>' + esc(i.f.geral) + "</span></p>" : "") +
        '<dl class="ficha">' + refs.join("") + "</dl>" +
        '<div class="escolha-rapida"><p class="escolha-titulo">Selecione a dose e a apresentação</p>' + htmlOpcoes(v, opcoesDe(i)) + "</div>" +
        '<p class="escolha-titulo manual">ou ajuste manualmente</p>' +
        '<div class="linha-campos">' +
          campo("Dose (mg/kg)", "dose") +
          '<label class="campo"><span>Apresentação</span>' +
            sel("forma", [["liquido", "Líquido ou injetável (mL)"], ["comprimido", "Comprimido"]]) + "</label>" +
        "</div>" +
        liquido + comprimido +
        '<div class="linha-campos">' +
          '<label class="campo"><span>Via</span>' + sel("via", [["", "escolher"]].concat(VIAS_RECEITA.map((x) => [x[0], x[1]]))) + "</label>" +
          '<label class="campo"><span>Intervalo</span>' + sel("intervalo", [["", "escolher"], ["6", "a cada 6 h"], ["8", "a cada 8 h"],
            ["12", "a cada 12 h"], ["24", "a cada 24 h (1 vez ao dia)"], ["48", "a cada 48 h"], ["72", "a cada 72 h"]]) + "</label>" +
          '<label class="campo"><span>Duração</span>' + sel("dias", [["", "escolher"]].concat(
            [1, 2, 3, 4, 5, 7, 10, 14, 21, 28, 30].map((d) => [String(d), d + (d === 1 ? " dia" : " dias")]))) + "</label>" +
        "</div>" +
        '<div class="resultado" data-resultado>' + htmlResultado(chave) + "</div>" +
      "</li>"
    );
  }

  /* ---- Combinações entre os medicamentos escolhidos ---- */
  const BETALACT = ["Penicilinas", "Cefalosporinas", "Carbapenêmicos", "Monobactâmicos"];
  const daClasse = (...nomes) => (i) => nomes.includes(i.c.nome);
  const comNome = (re) => (i) => re.test(i.f.nome);
  const COMBINACOES = [
    { a: daClasse("Macrolídeos"), b: comNome(/^Cloranfenicol/i), tipo: "evitar", aula: true,
      texto: "Macrolídeo com cloranfenicol: os dois se ligam no mesmo ponto do ribossomo (50S) e um atrapalha o outro (antagonismo)." },
    { a: daClasse("Aminoglicosídeos"), b: comNome(/^Cloranfenicol/i), tipo: "evitar", aula: true,
      texto: "Aminoglicosídeo com cloranfenicol: antagonismo, por inibição dos mecanismos de permeabilidade celular." },
    { a: daClasse("Sulfas"), b: comNome(/proca[íi]na/i), tipo: "evitar", aula: true,
      texto: "Sulfa com procaína: a procaína é derivada do PABA e a aula manda evitar o uso junto com sulfas." },
    { a: comNome(/^Diltiazem/i), b: comNome(/^Prazosina/i), tipo: "evitar", aula: true,
      texto: "Diltiazem com prazosina: a aula diz para não usar o diltiazem junto com bloqueadores alfa-adrenérgicos." },
    { a: comNome(/imipen|cefoxitina/i), b: daClasse("Penicilinas"), tipo: "cuidado", aula: true,
      texto: "Imipeném ou cefoxitina com betalactâmicos mais antigos: induzem betalactamases, que inativam os instáveis a essa enzima (antagonismo)." },
    { a: daClasse.apply(null, BETALACT), b: daClasse("Aminoglicosídeos"), tipo: "sinergia", aula: true,
      texto: "Betalactâmico com aminoglicosídeo: sinergismo, um facilita a entrada do outro na bactéria." },
    { a: daClasse("AINEs"), b: daClasse("AIEs"), tipo: "evitar", aula: false,
      texto: "AINE com corticoide: soma o risco de úlcera e sangramento gastrointestinal e de lesão renal." },
    { a: daClasse("AINEs"), mesma: true, tipo: "evitar", aula: false,
      texto: "Dois AINEs ao mesmo tempo: não aumenta o efeito e soma os efeitos adversos (estômago e rim)." },
    { a: daClasse("Aminoglicosídeos"), b: daClasse("Diuréticos de alça"), tipo: "cuidado", aula: false,
      texto: "Aminoglicosídeo com diurético de alça: somam o risco de lesão renal e de ototoxicidade." },
  ];

  function combinacoes() {
    const itens = [...estado.escolhidos.values()];
    const achados = [];
    COMBINACOES.forEach((r) => {
      const ladoA = itens.filter(r.a);
      if (r.mesma) {
        if (ladoA.length > 1) achados.push({ r: r, nomes: ladoA.map((i) => i.f.nome) });
        return;
      }
      const ladoB = itens.filter(r.b);
      if (ladoA.length && ladoB.length)
        achados.push({ r: r, nomes: [...new Set(ladoA.concat(ladoB).map((i) => i.f.nome))] });
    });
    return achados;
  }

  function htmlCombinacoes() {
    const rot = { evitar: "Evitar junto", cuidado: "Cuidado", sinergia: "Boa associação" };
    return combinacoes().map((x) =>
      '<p class="aviso combinacao ' + x.r.tipo + '"><b>' + rot[x.r.tipo] + ": " + esc(x.nomes.join(" + ")) + "</b><span>" +
      esc(x.r.texto) + ' <span class="origem">' + (x.r.aula ? "aula" : "fora da aula") + "</span></span></p>").join("");
  }

  function atualizarCombinacoes() {
    const caixa = document.getElementById("combinacoes");
    if (caixa) caixa.innerHTML = htmlCombinacoes();
  }

  /* ---- Receita para imprimir ---- */
  const VIAS_RECEITA = [["VO", "Oral (VO)", "por via oral"], ["IV", "Intravenosa (IV)", "por via intravenosa"],
    ["IM", "Intramuscular (IM)", "por via intramuscular"], ["SC", "Subcutânea (SC)", "por via subcutânea"],
    ["ID", "Intradérmica (ID)", "por via intradérmica"], ["topica", "Tópica", "por via tópica"],
    ["inalatoria", "Inalatória", "por via inalatória"], ["retal", "Retal", "por via retal"]];

  function htmlReceita() {
    const especie = A.especie();
    const prontos = [], faltando = [];
    estado.escolhidos.forEach((i, chave) => {
      const v = valoresDe(chave);
      const conta = contaDe(chave);
      if (!conta) { faltando.push(i.f.nome); return; }
      const via = VIAS_RECEITA.find((x) => x[0] === v.via);
      const total = totalDe(chave);
      const apresentacao = conta.forma === "comprimido" ? "comprimido de " + fmt(conta.cp) + " mg" : fmt(conta.conc, 4) + " mg/mL";
      prontos.push(
        "<li><p class=\"rec-nome\"><b>" + esc(i.f.nome) + "</b> <span>" + apresentacao + "</span></p>" +
        "<p>Administrar <b>" + conta.porDose + "</b>" + (via ? " " + via[2] : "") +
        (num(v.intervalo) ? ", a cada " + fmt(num(v.intervalo)) + " horas" : "") +
        (num(v.dias) ? ", durante " + fmt(num(v.dias)) + (num(v.dias) === 1 ? " dia" : " dias") : "") + ".</p>" +
        (total ? '<p class="rec-total">Quantidade para o tratamento: ' + total.texto + ".</p>" : "") + "</li>");
    });
    const p = estado.paciente;
    const peso = num(p.peso);
    return (
      '<div class="receita-cab"><h3>Receita</h3>' +
        '<button type="button" class="botao-principal" id="imprimir-receita"' + (prontos.length ? "" : " disabled") + ">Imprimir receita</button></div>" +
      (faltando.length ? '<p class="rec-falta">Ainda sem cálculo completo, ficam fora da receita: ' + esc(faltando.join(", ")) + ".</p>" : "") +
      '<div class="folha">' +
        "<h4>Receituário veterinário</h4>" +
        '<dl class="rec-dados">' +
          "<div><dt>Paciente</dt><dd>" + (esc(p.nome.trim()) || "&nbsp;") + "</dd></div>" +
          "<div><dt>Espécie</dt><dd>" + esc(A.ESPECIES[especie].nome) + "</dd></div>" +
          "<div><dt>Peso</dt><dd>" + (peso ? fmt(peso) + " kg" : "&nbsp;") + "</dd></div>" +
          "<div><dt>Tutor</dt><dd>" + (esc(p.tutor.trim()) || "&nbsp;") + "</dd></div>" +
          "<div><dt>Data</dt><dd>" + new Date().toLocaleDateString("pt-BR") + "</dd></div>" +
        "</dl>" +
        (prontos.length ? '<ol class="rec-itens">' + prontos.join("") + "</ol>"
          : '<p class="rec-vazia">Preencha peso, dose e apresentação de pelo menos um medicamento.</p>') +
        '<div class="rec-assinatura"><span>Médico(a) veterinário(a)</span><span>CRMV</span></div>' +
      "</div>"
    );
  }

  function atualizarReceita() {
    const caixa = document.getElementById("receita");
    if (caixa) caixa.innerHTML = htmlReceita();
  }

  function desenharPasso2() {
    const especie = A.especie();
    const itens = [...estado.escolhidos.entries()];
    raiz.innerHTML =
      htmlPassos() +
      '<div class="seletor paciente">' +
        '<label class="campo"><span>Nome do animal</span><input type="text" id="pac-nome" value="' + esc(estado.paciente.nome) + '" autocomplete="off"></label>' +
        '<label class="campo"><span>Peso (kg)</span><input type="text" inputmode="decimal" id="pac-peso" maxlength="7" placeholder="ex.: 5,2" value="' + esc(estado.paciente.peso) + '" autocomplete="off">' +
          '<small class="campo-erro" id="peso-erro" role="alert" hidden>Use apenas números, por exemplo 5,2</small></label>' +
        '<label class="campo"><span>Tutor</span><input type="text" id="pac-tutor" value="' + esc(estado.paciente.tutor) + '" autocomplete="off"></label>' +
        '<p class="campo"><span>Espécie</span><b>' + esc(A.ESPECIES[especie].nome) + "</b></p>" +
      "</div>" +
      '<p class="formula"><b>Fórmula da aula:</b> volume (mL) = peso × dose ÷ concentração. Para comprimido: mg total = peso × dose, depois se acha a fração que não ultrapassa o total. Porcentagem × 10 = mg/mL. Com dois fármacos no frasco, usa-se o de maior concentração.</p>' +
      '<div id="combinacoes" class="combinacoes">' + htmlCombinacoes() + "</div>" +
      '<h3 class="titulo-calc" id="titulo-calc"></h3>' +
      (itens.length
        ? '<ul class="calculos">' + itens.map(([k, i]) => htmlCalculo(k, i)).join("") + "</ul>"
        : '<p class="vazio">Nenhum medicamento selecionado. Volte e escolha pelos sintomas.</p>') +
      (itens.length ? '<section class="receita" id="receita">' + htmlReceita() + "</section>" : "") +
      '<div class="barra-acao"><button type="button" class="botao-secundario" id="voltar-sintomas">Voltar aos sintomas</button></div>';
    atualizarTitulo();
  }

  function redesenharCartao(li) {
    const novo = document.createElement("ul");
    novo.innerHTML = htmlCalculo(li.dataset.chave, estado.escolhidos.get(li.dataset.chave));
    li.replaceWith(novo.firstElementChild);
    atualizarReceita();
  }

  function atualizarTitulo() {
    const t = document.getElementById("titulo-calc");
    if (!t) return;
    const nome = estado.paciente.nome.trim();
    const peso = num(estado.paciente.peso);
    t.textContent = "Cálculo" + (nome ? " para " + nome : "") + (peso ? " · " + fmt(peso) + " kg" : "");
  }

  function atualizarResultados() {
    raiz.querySelectorAll(".calc").forEach((li) => {
      li.querySelector("[data-resultado]").innerHTML = htmlResultado(li.dataset.chave);
    });
    atualizarReceita();
  }

  /* ---- Eventos ---- */
  raiz.addEventListener("click", (ev) => {
    const s = ev.target.closest("[data-sintoma]");
    if (s) {
      const id = s.dataset.sintoma;
      estado.sintomas.has(id) ? estado.sintomas.delete(id) : estado.sintomas.add(id);
      desenharPasso1();
      return;
    }
    if (ev.target.id === "ir-calculo") { estado.passo = 2; desenhar(); window.scrollTo(0, 0); return; }
    if (ev.target.id === "imprimir-receita") { window.print(); return; }
    if (ev.target.id === "voltar-sintomas") { estado.passo = 1; desenhar(); window.scrollTo(0, 0); return; }
    const r = ev.target.closest("[data-remover]");
    if (r) { estado.escolhidos.delete(r.dataset.remover); desenharPasso2(); return; }
    const sug = ev.target.closest(".sug");
    if (sug) {
      const li = sug.closest(".calc");
      const v = valoresDe(li.dataset.chave);
      if (sug.dataset.dose !== undefined) v.dose = sug.dataset.dose;
      else {
        const o = opcoesDe(estado.escolhidos.get(li.dataset.chave)).aps[+sug.dataset.ap];
        if (o) ["forma", "tipo", "v1", "v2", "unid", "cp"].forEach((k) => { if (o[k] !== undefined) v[k] = o[k]; });
      }
      redesenharCartao(li);
    }
  });

  raiz.addEventListener("change", (ev) => {
    const cx = ev.target.closest("input[type=checkbox][data-chave]");
    if (cx) {
      const chave = cx.dataset.chave;
      if (cx.checked) {
        const [classe, nome] = chave.split("|");
        const r = resolver(classe + ":" + nome);
        if (r.itens[0]) estado.escolhidos.set(chave, r.itens[0]);
      } else estado.escolhidos.delete(chave);
      // O mesmo medicamento pode aparecer em dois sintomas: mantém as caixas iguais.
      raiz.querySelectorAll("input[type=checkbox][data-chave]").forEach((o) => {
        if (o.dataset.chave === chave) o.checked = cx.checked;
      });
      atualizarBarra();
      return;
    }
    const sel = ev.target.closest("select[data-campo]");
    if (sel) {
      const li = sel.closest(".calc");
      valoresDe(li.dataset.chave)[sel.dataset.campo] = sel.value;
      // Trocar apresentação ou tipo de concentração muda os campos visíveis: redesenha só este cartão.
      redesenharCartao(li);
    }
  });

  // Campos numéricos: ficam só dígitos e uma vírgula decimal. Devolve true se algo foi retirado.
  function soNumero(el) {
    const antes = el.value;
    let t = antes.replace(/\./g, ",").replace(/[^\d,]/g, "");
    const i = t.indexOf(",");
    if (i >= 0) t = t.slice(0, i + 1) + t.slice(i + 1).replace(/,/g, "");
    if (t === antes) return false;
    const pos = Math.max(0, (el.selectionStart || t.length) - (antes.length - t.length));
    el.value = t;
    try { el.setSelectionRange(pos, pos); } catch (erro) { /* campo sem seleção */ }
    return t.length < antes.length;
  }

  raiz.addEventListener("input", (ev) => {
    if (ev.target.id === "pac-peso" || ev.target.matches("input[data-campo]")) {
      const retirou = soNumero(ev.target);
      if (ev.target.id === "pac-peso") {
        const aviso = document.getElementById("peso-erro");
        if (aviso) aviso.hidden = !retirou;
        ev.target.classList.toggle("invalido", retirou);
      }
    }
    if (ev.target.id === "pac-nome") { estado.paciente.nome = ev.target.value; atualizarTitulo(); atualizarReceita(); return; }
    if (ev.target.id === "pac-tutor") { estado.paciente.tutor = ev.target.value; atualizarReceita(); return; }
    if (ev.target.id === "pac-peso") { estado.paciente.peso = ev.target.value; atualizarTitulo(); atualizarResultados(); return; }
    const campo = ev.target.closest("input[data-campo]");
    if (campo) {
      const li = campo.closest(".calc");
      valoresDe(li.dataset.chave)[campo.dataset.campo] = campo.value;
      li.querySelector("[data-resultado]").innerHTML = htmlResultado(li.dataset.chave);
      atualizarReceita();
      // Digitar à mão desmarca (ou marca) os botões, sem redesenhar o campo em uso.
      const v = valoresDe(li.dataset.chave);
      const op = opcoesDe(estado.escolhidos.get(li.dataset.chave));
      li.querySelectorAll(".sug").forEach((b) => {
        const on = b.dataset.dose !== undefined ? num(v.dose) === num(b.dataset.dose) : apMarcada(v, op.aps[+b.dataset.ap]);
        b.classList.toggle("marcada", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
  });

  function desenhar() {
    if (!A.especie()) return;
    estado.passo === 1 ? desenharPasso1() : desenharPasso2();
  }

  window.SintomasUI = {
    desenhar,
    // Ao trocar de espécie, a seleção é refeita: o que é tóxico ou exclusivo de uma espécie muda.
    trocarEspecie() {
      estado.escolhidos.clear();
      estado.passo = 1;
      desenhar();
    },
  };
  desenhar();
})();
