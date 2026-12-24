/*
  Modo estudo (cartões de pergunta e resposta) e casos clínicos.
  Os cartões saem do que já está cadastrado: classes, mecanismos e toxicidades.
  Os casos são fictícios, escritos para o FarmaPet. O gabarito de cada um foi montado
  pelas indicações de cada classe.
*/
const CASOS = [
  {
    id: "mel",
    nome: "Mel",
    especie: "cao",
    idade: "cadela sem raça definida, 9 anos, 12 kg",
    resumo: "Dificuldade para levantar e mancar há meses, pior nos dias frios.",
    anamnese: [
      "Tutora relata que a paciente demora para levantar pela manhã e manca do membro pélvico direito há cerca de 3 meses.",
      "Piora depois de passeios longos e nos dias frios.",
      "Come e bebe água normalmente. Sem vômito ou diarreia. Não toma nenhuma medicação.",
    ],
    exame: [
      "Alerta, hidratada, mucosas róseas.",
      "Dor e crepitação à extensão do joelho e do quadril direitos.",
      "RX: sinais de osteoartrite em joelho e quadril.",
      "Ureia, creatinina e enzimas hepáticas dentro da referência.",
    ],
    esperadas: [
      { classe: "AINEs", motivo: "Dor e inflamação articular crônica, de intensidade baixa a moderada, em paciente com função renal normal: é a indicação clássica dos AINEs." },
    ],
    evitar: [
      { classe: "AIEs", motivo: "Corticoide junto com AINE soma o risco de úlcera gastrointestinal e de lesão renal; para osteoartrite a primeira escolha é o AINE." },
      { classe: "Aminoglicosídeos", motivo: "Não há infecção no quadro, e a classe é nefrotóxica." },
    ],
  },
  {
    id: "frajola",
    nome: "Frajola",
    especie: "gato",
    idade: "gato sem raça definida, 4 anos, 4,5 kg",
    resumo: "Briga na rua há 3 dias; aumento de volume doloroso no pescoço e febre.",
    anamnese: [
      "Tem acesso à rua e voltou de uma briga há 3 dias.",
      "Desde ontem está quieto, comendo menos e com um caroço no pescoço.",
      "Sem vômito ou diarreia. Urina e fezes normais.",
    ],
    exame: [
      "Temperatura de 40,1 °C.",
      "Aumento de volume flutuante e doloroso em região cervical, com duas perfurações de mordedura.",
      "Drenagem de secreção purulenta ao exame.",
      "Hidratado. Ureia e creatinina normais.",
    ],
    esperadas: [
      { classe: "Penicilinas", ou: ["Cefalosporinas", "Lincosamidas, cloranfenicol e estreptograminas"],
        motivo: "Abscesso por mordedura: antimicrobiano com ação em gram-positivos e anaeróbios da boca. Vale penicilina, cefalosporina ou lincosamida." },
      { classe: "AINEs", motivo: "Febre, dor e inflamação. Em gatos, escolher com cuidado dentro da classe e usar por poucos dias." },
    ],
    evitar: [
      { classe: "Quinolonas", motivo: "Enrofloxacino é tóxico para gatos (lesão de retina), e a classe não é a primeira escolha para anaeróbios de mordedura." },
      { classe: "Aminoglicosídeos", motivo: "Pouca ação em anaeróbios e risco de nefrotoxicidade e ototoxicidade." },
      { classe: "AIEs", motivo: "Corticoide em infecção ativa reduz a defesa do paciente, e não se associa a AINE." },
    ],
  },
  {
    id: "thor",
    nome: "Thor",
    especie: "cao",
    idade: "Bulldog francês, 2 anos, 11 kg",
    resumo: "Revirou o lixo; vômitos e diarreia desde ontem, sem sinal de obstrução.",
    anamnese: [
      "Revirou o lixo da cozinha há 2 dias.",
      "Desde ontem teve 6 episódios de vômito e diarreia pastosa, sem sangue.",
      "Não quer comer. Vacinado e vermifugado.",
    ],
    exame: [
      "Alerta, desidratação de 5%, temperatura de 38,9 °C.",
      "Desconforto leve à palpação abdominal, sem dor intensa.",
      "USG: estômago e alças com conteúdo líquido e gasoso, peristaltismo presente, sem corpo estranho nem obstrução.",
    ],
    esperadas: [
      { classe: "Antieméticos", motivo: "Vômitos repetidos, com obstrução descartada no ultrassom." },
      { classe: "Bloqueadores da secreção de HCl", motivo: "Reduzir a acidez protege a mucosa gástrica irritada pelos vômitos." },
    ],
    evitar: [
      { classe: "AINEs", motivo: "Ao inibir a COX 1 tiram a proteção gástrica e renal: paciente com gastrite e desidratado." },
      { classe: "Catárticos", motivo: "Já está com diarreia e desidratado." },
      { classe: "Estimulantes de apetite", motivo: "A falta de apetite vem do enjoo; primeiro se controla o vômito." },
    ],
  },
  {
    id: "nina",
    nome: "Nina",
    especie: "cao",
    idade: "Poodle, 12 anos, 6 kg",
    resumo: "Tosse noturna, cansaço e respiração acelerada; sopro e edema pulmonar.",
    anamnese: [
      "Tosse há 2 meses, pior à noite e ao se agitar.",
      "Cansa nos passeios e nos últimos 2 dias respira rápido mesmo em repouso.",
      "Apetite reduzido. Sem vômito ou diarreia.",
    ],
    exame: [
      "Sopro sistólico grau IV/VI em foco mitral.",
      "FR de 60 em repouso, crepitações pulmonares, mucosas levemente pálidas.",
      "RX: aumento de átrio esquerdo e padrão compatível com edema pulmonar.",
      "Creatinina normal.",
    ],
    esperadas: [
      { classe: "Diuréticos de alça", motivo: "Edema pulmonar por insuficiência cardíaca congestiva: a furosemida retira o líquido." },
      { classe: "Vasodilatadores", motivo: "Inibidor da ECA: reduz a pré e a pós-carga e freia o sistema renina-angiotensina-aldosterona." },
      { classe: "Inodilatadores", motivo: "Pimobendan: aumenta a força de contração e dilata os vasos na ICC." },
    ],
    evitar: [
      { classe: "AINEs", motivo: "Em paciente com diurético e IECA, tirar a proteção renal da COX aumenta o risco de lesão renal." },
      { classe: "Antitussígenos", motivo: "A tosse é sinal da doença cardíaca; a prioridade é tratar a congestão." },
    ],
  },
  {
    id: "bolota",
    nome: "Bolota",
    especie: "gato",
    idade: "gato Siamês, 6 anos, 5 kg",
    resumo: "Crises de tosse com chiado e esforço para soltar o ar.",
    anamnese: [
      "Há 1 mês tem crises de tosse, agachado e com o pescoço esticado.",
      "As crises pioraram depois que trocaram a areia sanitária por uma perfumada.",
      "Entre as crises fica bem, come e brinca normalmente.",
    ],
    exame: [
      "Sibilos expiratórios à ausculta e esforço expiratório.",
      "Sem febre e sem secreção nasal.",
      "RX: padrão bronquial difuso.",
    ],
    esperadas: [
      { classe: "Broncodilatadores", motivo: "Broncoconstrição com sibilos e esforço para expirar." },
      { classe: "AIEs", ou: ["Anti-inflamatório inalatório"],
        motivo: "Inflamação alérgica das vias aéreas: corticoide, por via sistêmica ou inalatória." },
    ],
    evitar: [
      { classe: "Antitussígenos", motivo: "Não tratam a broncoconstrição nem a inflamação, que são a causa da tosse." },
      { classe: "Antiarrítmicos", motivo: "Betabloqueadores não seletivos, como o propranolol, podem causar broncoconstrição." },
      { classe: "AINEs", motivo: "Não controlam a inflamação alérgica das vias aéreas e não se associam ao corticoide." },
    ],
  },
  {
    id: "pipoca",
    nome: "Pipoca",
    especie: "cao",
    idade: "Shih-tzu, 4 meses, 2,8 kg",
    resumo: "Tosse seca e alta depois de uma semana em hotelzinho.",
    anamnese: [
      "Ficou hospedada em hotel para cães e voltou há 5 dias.",
      "Tosse seca, alta, em crises, que termina em ânsia.",
      "Brinca e come normalmente. Vacinação ainda incompleta.",
    ],
    exame: [
      "Alerta, temperatura de 38,7 °C.",
      "Tosse seca fácil de provocar à palpação da traqueia.",
      "Pulmões limpos à ausculta, sem secreção nasal.",
    ],
    esperadas: [
      { classe: "Antitussígenos", motivo: "Tosse seca e improdutiva, que irrita a traqueia e não elimina secreção: é quando o antitussígeno tem indicação." },
    ],
    evitar: [
      { classe: "Quinolonas", motivo: "Paciente jovem: risco de dano à cartilagem articular." },
      { classe: "Expectorantes mucolíticos", motivo: "Não há secreção para fluidificar; a tosse é seca." },
    ],
  },
  {
    id: "luna",
    nome: "Luna",
    especie: "gato",
    idade: "gata sem raça definida, 11 anos, 3,9 kg",
    resumo: "Quatro dias sem defecar, com esforço na caixa de areia.",
    anamnese: [
      "Não defeca há 4 dias e vai várias vezes à caixa de areia fazendo força.",
      "Já teve episódios parecidos, com fezes ressecadas.",
      "Bebe pouca água e come só ração seca. Um episódio de vômito hoje.",
    ],
    exame: [
      "Desidratação leve.",
      "Cólon repleto de fezes endurecidas à palpação.",
      "RX: cólon distendido por fezes, sem corpo estranho, massa ou estreitamento de pelve.",
    ],
    esperadas: [
      { classe: "Catárticos", motivo: "Constipação sem obstrução mecânica: amolecer as fezes e facilitar a eliminação." },
      { classe: "Pró-cinéticos", motivo: "Estimular a motilidade ajuda nos quadros que se repetem, com obstrução já descartada." },
    ],
    evitar: [
      { classe: "Antiespasmódico", motivo: "Reduz a motilidade intestinal, o oposto do que o caso pede; a escopolamina é tóxica para gatos." },
      { classe: "Adsorventes", motivo: "Podem ressecar ainda mais o conteúdo intestinal." },
    ],
  },
];

(function () {
  "use strict";
  const A = window.APP;
  const esc = A.esc;
  const areaEstudo = document.getElementById("area-estudo");
  const areaCasos = document.getElementById("area-casos");
  if (!areaEstudo || !areaCasos) return;

  const embaralhar = (lista) => {
    const l = lista.slice();
    for (let i = l.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [l[i], l[j]] = [l[j], l[i]];
    }
    return l;
  };
  const todos = (especie) => {
    const lista = [];
    SISTEMAS.forEach((s) => s.classes.forEach((c) => c.grupos.forEach((g) => g.farmacos.forEach((f) => {
      if (A.serveParaEspecie(f, especie)) lista.push({ f, g, c, s });
    }))));
    return lista;
  };

  /* =========================== MODO ESTUDO =========================== */
  const TIPOS = [
    { id: "mecanismo", nome: "Mecanismo de ação" },
    { id: "classe", nome: "Classe do medicamento" },
    { id: "toxico", nome: "Tóxicos" },
  ];
  const TAMANHOS = [10, 20, 0]; // 0 = todos
  const est = { sistema: "", tipos: new Set(TIPOS.map((t) => t.id)), tamanho: 10, baralho: null, pos: 0, acertos: 0, erros: [], resposta: null };

  function montarCartoes() {
    const especie = A.especie();
    const plural = A.ESPECIES[especie].plural;
    const itens = todos(especie).filter((i) => !est.sistema || i.s.nome === est.sistema);
    const cartoes = [];

    if (est.tipos.has("mecanismo")) {
      const vistos = new Set();
      itens.forEach((i) => {
        const M = MECANISMOS;
        let assunto, texto;
        if ((texto = M.farmaco[i.c.nome + "|" + i.f.nome] || M.farmaco[i.f.nome])) assunto = i.f.nome + " (" + i.c.nome + ")";
        else if (i.g.nome && (texto = M.grupo[i.c.nome + "|" + i.g.nome])) assunto = i.g.nome + " (" + i.c.nome + ")";
        else if ((texto = M.classe[i.c.nome])) assunto = i.c.nome;
        if (!texto || vistos.has(assunto)) return;
        vistos.add(assunto);
        cartoes.push({ tipo: "Mecanismo de ação", pergunta: "Qual é o mecanismo de ação?", assunto: assunto, resposta: texto });
      });
    }

    if (est.tipos.has("classe")) {
      itens.forEach((i) => {
        const outras = embaralhar(i.s.classes.map((c) => c.nome).filter((n) => n !== i.c.nome));
        const resto = embaralhar(SISTEMAS.flatMap((s) => s.classes.map((c) => c.nome)).filter((n) => n !== i.c.nome && !outras.includes(n)));
        const opcoes = embaralhar([i.c.nome].concat(outras.concat(resto).slice(0, 3)));
        cartoes.push({ tipo: "Classe", pergunta: "A qual classe pertence?", assunto: i.f.nome, opcoes: opcoes, certa: i.c.nome,
          resposta: i.f.nome + " é da classe " + i.c.nome + (i.g.nome ? " (" + i.g.nome + ")." : ".") });
      });
    }

    if (est.tipos.has("toxico")) {
      itens.forEach((i) => {
        const tox = A.toxicidadeDe(i.f, especie);
        if (!tox) return;
        const seguros = embaralhar(itens.filter((o) => o.c === i.c && !A.toxicidadeDe(o.f, especie)).map((o) => o.f.nome)).slice(0, 3);
        if (seguros.length < 2) return;
        cartoes.push({ tipo: "Tóxicos", pergunta: "Qual destes é tóxico para " + plural + "?", assunto: i.c.nome,
          opcoes: embaralhar([i.f.nome].concat(seguros)), certa: i.f.nome, resposta: i.f.nome + ": " + tox });
      });
      const classes = new Set(itens.map((i) => i.c.nome));
      Object.keys(TOXICIDADE_CLASSE).forEach((nome) => {
        if (classes.has(nome))
          cartoes.push({ tipo: "Tóxicos", pergunta: "Qual é o risco de toxicidade desta classe?", assunto: nome, resposta: TOXICIDADE_CLASSE[nome] });
      });
    }
    return cartoes;
  }

  function htmlConfig() {
    const total = montarCartoes().length;
    const botao = (attr, marcado, texto) =>
      '<button type="button" ' + attr + ' aria-pressed="' + marcado + '">' + esc(texto) + "</button>";
    return (
      '<div class="seletor seletor-sintomas">' +
        '<p class="seletor-rotulo">Sistema</p><div class="botoes">' +
          botao('data-est-sistema=""', est.sistema === "", "Todos") +
          SISTEMAS.map((s) => botao('data-est-sistema="' + esc(s.nome) + '"', est.sistema === s.nome, s.nome)).join("") + "</div>" +
        '<p class="seletor-rotulo">O que cai nos cartões</p><div class="botoes">' +
          TIPOS.map((t) => botao('data-est-tipo="' + t.id + '"', est.tipos.has(t.id), t.nome)).join("") + "</div>" +
        '<p class="seletor-rotulo">Tamanho da rodada</p><div class="botoes">' +
          TAMANHOS.map((n) => botao('data-est-tam="' + n + '"', est.tamanho === n, n ? n + " cartões" : "Todos (" + total + ")")).join("") + "</div>" +
      "</div>" +
      '<p class="formula"><b>Como funciona:</b> os cartões são montados com o que está cadastrado para ' + A.ESPECIES[A.especie()].plural +
        ". Nas perguntas abertas, pense na resposta, vire o cartão e marque se acertou.</p>" +
      '<div class="estudo-inicio"><button type="button" class="botao-grande" id="est-comecar"' + (total ? "" : " disabled") + ">Começar rodada</button>" +
        "<span>" + (total ? total + " cartões disponíveis com esses filtros" : "Nenhum cartão com esses filtros") + "</span></div>"
    );
  }

  function htmlCartao() {
    const c = est.baralho[est.pos];
    const n = est.baralho.length;
    const feito = est.resposta !== null;
    let corpo;
    if (c.opcoes) {
      corpo = '<div class="est-opcoes">' + c.opcoes.map((o, k) => {
        const classe = !feito ? "" : o === c.certa ? " certa" : est.resposta === o ? " errada" : " apagada";
        return '<button type="button" class="est-opcao' + classe + '" data-est-opcao="' + k + '"' + (feito ? " disabled" : "") + ">" + esc(o) + "</button>";
      }).join("") + "</div>" +
      (feito ? '<p class="est-resposta ' + (est.resposta === c.certa ? "ok" : "ruim") + '"><b>' +
        (est.resposta === c.certa ? "Certo." : "Errado.") + "</b> " + esc(c.resposta) + "</p>" : "");
    } else {
      corpo = feito || est.virado
        ? '<p class="est-resposta neutra">' + esc(c.resposta) + "</p>" +
          (feito ? "" : '<div class="est-acoes"><button type="button" class="botao-grande ok" data-est-auto="1">Acertei</button>' +
            '<button type="button" class="botao-grande ruim" data-est-auto="0">Errei</button></div>')
        : '<div class="est-acoes"><button type="button" class="botao-grande" id="est-virar">Mostrar resposta</button></div>';
    }
    return (
      '<div class="est-topo"><span>Cartão ' + (est.pos + 1) + " de " + n + "</span><span>" + est.acertos + " certos</span>" +
        '<button type="button" class="remover" id="est-sair">Encerrar</button></div>' +
      '<div class="est-barra"><i style="width:' + Math.round((est.pos / n) * 100) + '%"></i></div>' +
      '<article class="est-cartao">' +
        '<p class="est-tipo">' + esc(c.tipo) + "</p>" +
        '<p class="est-pergunta">' + esc(c.pergunta) + "</p>" +
        '<p class="est-assunto">' + esc(c.assunto) + "</p>" + corpo +
        (feito ? '<div class="est-acoes"><button type="button" class="botao-grande" id="est-proximo">' +
          (est.pos + 1 === n ? "Ver resultado" : "Próximo cartão") + "</button></div>" : "") +
      "</article>"
    );
  }

  function htmlFim() {
    const n = est.baralho.length;
    return (
      '<article class="est-cartao est-fim">' +
        '<p class="est-tipo">Fim da rodada</p>' +
        '<p class="est-placar">' + est.acertos + " de " + n + "</p>" +
        '<p class="est-pergunta">' + (est.acertos === n ? "Rodada perfeita." : "Você acertou " + Math.round((est.acertos / n) * 100) + "%.") + "</p>" +
        (est.erros.length
          ? '<div class="est-revisao"><p class="seletor-rotulo">Para revisar</p><ul>' + est.erros.map((c) =>
              "<li><b>" + esc(c.assunto) + "</b> <span>" + esc(c.pergunta) + "</span><p>" + esc(c.resposta) + "</p></li>").join("") + "</ul></div>"
          : "") +
        '<div class="est-acoes">' +
          (est.erros.length ? '<button type="button" class="botao-grande" id="est-refazer">Refazer os que errei</button>' : "") +
          '<button type="button" class="botao-grande claro" id="est-sair">Nova rodada</button></div>' +
      "</article>"
    );
  }

  function desenharEstudo() {
    if (!A.especie()) return;
    areaEstudo.innerHTML = !est.baralho ? htmlConfig() : est.pos >= est.baralho.length ? htmlFim() : htmlCartao();
  }

  function responder(acertou) {
    const c = est.baralho[est.pos];
    if (acertou) est.acertos++;
    else est.erros.push(c);
  }

  areaEstudo.addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    if (b.dataset.estSistema !== undefined) est.sistema = b.dataset.estSistema;
    else if (b.dataset.estTipo) {
      est.tipos.has(b.dataset.estTipo) ? est.tipos.delete(b.dataset.estTipo) : est.tipos.add(b.dataset.estTipo);
    } else if (b.dataset.estTam !== undefined) est.tamanho = +b.dataset.estTam;
    else if (b.id === "est-comecar") {
      const cartoes = embaralhar(montarCartoes());
      Object.assign(est, { baralho: est.tamanho ? cartoes.slice(0, est.tamanho) : cartoes, pos: 0, acertos: 0, erros: [], resposta: null, virado: false });
    } else if (b.id === "est-virar") est.virado = true;
    else if (b.dataset.estAuto !== undefined) { est.resposta = b.dataset.estAuto === "1"; responder(est.resposta); }
    else if (b.dataset.estOpcao !== undefined) {
      const c = est.baralho[est.pos];
      est.resposta = c.opcoes[+b.dataset.estOpcao];
      responder(est.resposta === c.certa);
    } else if (b.id === "est-proximo") { est.pos++; est.resposta = null; est.virado = false; }
    else if (b.id === "est-refazer") {
      Object.assign(est, { baralho: embaralhar(est.erros), pos: 0, acertos: 0, erros: [], resposta: null, virado: false });
    } else if (b.id === "est-sair") est.baralho = null;
    else return;
    desenharEstudo();
    if (est.baralho) areaEstudo.scrollIntoView({ block: "start" });
  });

  /* =========================== CASOS CLÍNICOS =========================== */
  const cs = { caso: null, escolhidas: new Set(), conferido: false };

  function nomesDaClasse(nomeClasse, especie) {
    const principais = [], toxicos = [];
    SISTEMAS.forEach((s) => s.classes.forEach((c) => {
      if (c.nome !== nomeClasse) return;
      c.grupos.forEach((g) => g.farmacos.forEach((f) => {
        if (!A.serveParaEspecie(f, especie)) return;
        const faixa = A.faixaDe(f, especie);
        if (faixa === "principal") principais.push(f.nome);
        if (faixa === "toxico") toxicos.push(f.nome);
      }));
    }));
    return { principais, toxicos };
  }

  function htmlListaCasos() {
    return (
      '<p class="formula"><b>Casos para treino.</b> São pacientes fictícios, criados para o FarmaPet. Leia a anamnese e o exame, escolha as classes que usaria e confira. ' +
        "O gabarito segue as indicações de cada classe; use para treinar o raciocínio, não como conduta.</p>" +
      '<ul class="casos-lista">' + CASOS.map((c) =>
        '<li><button type="button" class="caso-cartao ' + c.especie + '" data-caso="' + c.id + '">' +
          '<span class="caso-nome">' + esc(c.nome) + "</span>" +
          '<span class="caso-idade">' + esc(c.idade) + "</span>" +
          '<span class="caso-resumo">' + esc(c.resumo) + "</span>" +
          '<span class="caso-abrir">Resolver caso</span></button></li>').join("") + "</ul>"
    );
  }

  function htmlGabarito(caso) {
    const esp = caso.especie;
    const plural = A.ESPECIES[esp].plural;
    const escolheu = (n) => cs.escolhidas.has(n);
    let certos = 0;
    const linhasEsperadas = caso.esperadas.map((e) => {
      const aceitas = [e.classe].concat(e.ou || []);
      const marcada = aceitas.find(escolheu);
      if (marcada) certos++;
      const nomes = nomesDaClasse(marcada || e.classe, esp);
      return '<li class="' + (marcada ? "ok" : "faltou") + '"><b>' + (marcada ? "Acertou: " : "Faltou: ") + esc(marcada || aceitas.join(" ou ")) + "</b>" +
        "<span>" + esc(e.motivo) + "</span>" +
        (nomes.principais.length ? '<span class="gab-nomes">Principais para ' + plural + ": " + esc(nomes.principais.join(", ")) + "</span>" : "") +
        (nomes.toxicos.length ? '<span class="gab-nomes tox">Tóxicos para ' + plural + " nesta classe: " + esc(nomes.toxicos.join(", ")) + "</span>" : "") + "</li>";
    });
    const aceitasTodas = new Set(caso.esperadas.flatMap((e) => [e.classe].concat(e.ou || [])));
    const evitar = new Map(caso.evitar.map((e) => [e.classe, e.motivo]));
    const erradas = [...cs.escolhidas].filter((n) => evitar.has(n));
    const neutras = [...cs.escolhidas].filter((n) => !evitar.has(n) && !aceitasTodas.has(n));
    return (
      '<section class="gabarito">' +
        '<p class="gab-placar"><b>' + certos + " de " + caso.esperadas.length + "</b> classes esperadas" +
          (erradas.length ? " · " + erradas.length + (erradas.length === 1 ? " escolha" : " escolhas") + " a evitar" : "") + "</p>" +
        '<h4>Gabarito sugerido</h4><ul class="gab-lista">' + linhasEsperadas.join("") + "</ul>" +
        (erradas.length ? '<h4>Você escolheu, mas é melhor evitar</h4><ul class="gab-lista">' + erradas.map((n) =>
          '<li class="ruim"><b>' + esc(n) + "</b><span>" + esc(evitar.get(n)) + "</span></li>").join("") + "</ul>" : "") +
        (neutras.length ? '<h4>Fora do gabarito</h4><ul class="gab-lista">' + neutras.map((n) =>
          '<li class="neutro"><b>' + esc(n) + "</b><span>Não está no gabarito sugerido nem na lista do que evitar. Veja se o caso justifica.</span></li>").join("") + "</ul>" : "") +
        '<h4>O que evitar neste caso</h4><ul class="gab-lista">' + caso.evitar.filter((e) => !cs.escolhidas.has(e.classe)).map((e) =>
          '<li class="neutro"><b>' + esc(e.classe) + "</b><span>" + esc(e.motivo) + "</span></li>").join("") + "</ul>" +
        '<p class="gab-nota">Caso fictício, com gabarito montado pelas indicações de cada classe. Serve para treino, não como conduta clínica.</p>' +
      "</section>"
    );
  }

  function htmlCaso(caso) {
    const lista = (titulo, itens) => itens.length
      ? '<div class="caso-bloco"><h4>' + titulo + "</h4><ul>" + itens.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul></div>" : "";
    return (
      '<button type="button" class="remover" id="caso-voltar">Voltar aos casos</button>' +
      '<article class="caso-ficha">' +
        '<header><h3>' + esc(caso.nome) + "</h3><p>" + esc(caso.idade) + "</p></header>" +
        '<div class="caso-colunas">' + lista("Anamnese", caso.anamnese) + lista("Exame físico e exames", caso.exame) + "</div>" +
      "</article>" +
      '<div class="seletor seletor-sintomas">' +
        '<p class="titulo-calc">Quais classes você usaria?</p>' +
        SISTEMAS.map((s) =>
          '<p class="seletor-rotulo">' + esc(s.nome) + '</p><div class="botoes botoes-classes">' +
          s.classes.map((c) => '<button type="button" data-caso-classe="' + esc(c.nome) + '" aria-pressed="' + cs.escolhidas.has(c.nome) + '"' +
            (cs.conferido ? " disabled" : "") + ">" + esc(c.nome) + "</button>").join("") + "</div>").join("") +
      "</div>" +
      (cs.conferido
        ? htmlGabarito(caso) + '<div class="est-acoes"><button type="button" class="botao-grande claro" id="caso-refazer">Tentar de novo</button></div>'
        : '<div class="estudo-inicio"><button type="button" class="botao-grande" id="caso-conferir"' + (cs.escolhidas.size ? "" : " disabled") +
          ">Conferir</button><span>" + (cs.escolhidas.size ? cs.escolhidas.size + " selecionadas" : "Selecione pelo menos uma classe") + "</span></div>")
    );
  }

  function desenharCasos() {
    const caso = CASOS.find((c) => c.id === cs.caso);
    areaCasos.innerHTML = caso ? htmlCaso(caso) : htmlListaCasos();
  }

  areaCasos.addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    if (b.dataset.caso) Object.assign(cs, { caso: b.dataset.caso, escolhidas: new Set(), conferido: false });
    else if (b.id === "caso-voltar") cs.caso = null;
    else if (b.dataset.casoClasse) {
      const n = b.dataset.casoClasse;
      cs.escolhidas.has(n) ? cs.escolhidas.delete(n) : cs.escolhidas.add(n);
    } else if (b.id === "caso-conferir") cs.conferido = true;
    else if (b.id === "caso-refazer") { cs.escolhidas = new Set(); cs.conferido = false; }
    else return;
    const y = window.scrollY;
    desenharCasos();
    if (b.dataset.casoClasse) window.scrollTo(0, y);
    else if (b.id === "caso-conferir") { const g = areaCasos.querySelector(".gabarito"); if (g) g.scrollIntoView({ block: "start" }); }
    else window.scrollTo(0, 0);
  });

  window.EstudoUI = {
    desenhar() { desenharEstudo(); desenharCasos(); },
    // Trocar de espécie refaz os cartões (tóxicos e medicamentos mudam); os casos têm espécie própria.
    trocarEspecie() { est.baralho = null; desenharEstudo(); desenharCasos(); },
  };
  // Se a página já abriu com a espécie no endereço, desenha logo ao carregar.
  window.EstudoUI.desenhar();
})();
