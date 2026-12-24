/*
  Conteúdo extraído das aulas de Farmacologia (M.V. Fernanda Santos).
  Cada fármaco:
    nome      nome do princípio ativo
    marcas    especialidades farmacêuticas citadas na aula
    destaque  true quando a aula circulou/destacou o fármaco
    notas     observações gerais da aula
    geral     alerta que vale para as duas espécies
    so        "gato" ou "cao" quando a aula cita o fármaco só para uma espécie
    cao/gato  { dose, alerta, nao, info }
              nao    = motivo para não usar nessa espécie
              alerta = cuidado nessa espécie
              info   = observação positiva ou neutra para a espécie
*/

const SO_CAO = "A tabela da aula traz dose só para cão.";
const UNIDADE_INFUSAO =
  "A tabela do slide traz a unidade como mg/kg/min. Em infusão contínua este fármaco costuma ser dosado em µg/kg/min: confira antes de calcular.";

const SISTEMAS = [
  {
    id: "anti-inflamatorios",
    nome: "Anti-inflamatórios",
    aula: "Aula 01",
    classes: [
      {
        nome: "AINEs",
        titulo: "Anti-inflamatórios não esteroidais",
        resumo:
          "Inibem a COX. Indicados para inflamações em geral, dor de baixa a moderada intensidade e febre. Ao inibir a COX 1, tiram a proteção gástrica e renal.",
        grupos: [
          {
            nome: "Derivados do ácido carboxílico: ácidos acéticos",
            farmacos: [
              { nome: "Aceclofenaco", marcas: "Aceflan, Cecoflan, Proflam" },
              { nome: "Cetorolaco", marcas: "Acular, Toragesic, Trometamol cetorolaco" },
              { nome: "Diclofenaco", marcas: "Ana-Flex, Artren, Cataflan, Diclofen, Flotac, Still, Voltaflan, Voltaflex, Voltaren" },
              { nome: "Indometacina", marcas: "Agilisin, Indocid, Indocin" },
              { nome: "Sulindaco", marcas: "Clinoril" },
            ],
          },
          {
            nome: "Derivados do ácido carboxílico: ácido aminonicotínico",
            farmacos: [
              { nome: "Flunixino meglumina", marcas: "Aplonal, Banamine, Banoxine, Binixin, Desflan, Finadyne, Finoxaline, Flumegam, Flunamine, Flunixil, Flunixino, Meflosyl, Niglumine" },
            ],
          },
          {
            nome: "Derivados do ácido carboxílico: ácidos propiônicos",
            farmacos: [
              { nome: "Ibuprofeno", marcas: "Advil, Alivium, Artril, Doretrin, Ibuprofeno, Motrin, Nuprin, Spidufen" },
              { nome: "Carprofeno", destaque: true, marcas: "Carproflan, Rimadyl, Zenecarp" },
              { nome: "Flurbiprofeno", marcas: "Ocufen" },
              { nome: "Cetoprofeno", destaque: true, marcas: "Algiprofen, Anafen, Artranid, Ketofan, Ketofen, Ketoflex, Profenid" },
              { nome: "Loxoprofeno sódico", marcas: "Loxonin" },
              { nome: "Naproxeno", marcas: "Anaprox, Equiproxen, Flanax, Nafasol, Naprosyn, Naxen, Xenar" },
              { nome: "Vedaprofeno", marcas: "Quadrisol" },
            ],
          },
          {
            nome: "Derivados do ácido carboxílico: alcanona",
            farmacos: [{ nome: "Nabumetona", marcas: "Relafen, Relifex" }],
          },
          {
            nome: "Derivados do ácido carboxílico: fenamatos",
            farmacos: [
              { nome: "Ácido flufenâmico", marcas: "Mobilisin Composto" },
              { nome: "Ácido meclofenâmico", marcas: "Arquel, Meclomen" },
              { nome: "Ácido mefenâmico", marcas: "Ponstan, Ponstel" },
              { nome: "Ácido tolfenâmico", marcas: "Clotan, Fenamic, Tolfedine" },
              { nome: "Etofenamato", marcas: "Bayro gel" },
              { nome: "Floctafenina", marcas: "Idarac" },
            ],
          },
          {
            nome: "Derivados do ácido carboxílico: salicilatos",
            farmacos: [
              { nome: "Ácido acetilsalicílico", marcas: "AAS, Ácido acetilsalicílico, Buferin, Coristina-D, Doril, Melhoral" },
              { nome: "Ácido salicílico", marcas: "Beldog, Diprosalic, Ionil, Sastid, Salisoap" },
              { nome: "Diflunisal", marcas: "Dolobid, Dorbid" },
              { nome: "Salicilato de sódio", marcas: "Fenil SS" },
            ],
          },
          {
            nome: "Derivados do ácido enoico: oxicans",
            farmacos: [
              { nome: "Piroxicam", destaque: true, marcas: "Agrodel Plus, Anartrit, Feldene, Inflamene, Lisedema, Peralgin, Piroxene, Piroxican" },
              { nome: "Tenoxicam", marcas: "Legil, Teflan, Tenoxen, Tilatil" },
              { nome: "Droxicam", marcas: "Ombolan" },
              { nome: "Meloxicam", destaque: true, marcas: "Azicox-2, Flamatec, Loxiflan, Maxicam, Meloxivet, Metacam, Movatec" },
            ],
          },
          {
            nome: "Derivados do ácido enoico: pirazolonas",
            farmacos: [
              { nome: "Fenilbutazona", marcas: "Algess, Butazonil, Butazolidina, Equipalazone, Phenylarthrite" },
              { nome: "Oxifembutazona", marcas: "Oxalid, Tandearil, Tandrex, Tandrilax" },
              { nome: "Isopirina", marcas: "Tomanol" },
            ],
          },
          {
            nome: "Derivados do ácido enoico: sulfonanilida",
            farmacos: [
              { nome: "Nimesulida", marcas: "Antiflogil, Nisalgen, Nisuflan, Nisulid, Scaflan, Scalid, Sintalgin" },
            ],
          },
          {
            nome: "Coxibes (inibidores seletivos de COX 2)",
            farmacos: [
              { nome: "Celecoxibe", marcas: "Celebra" },
              { nome: "Etoricoxibe", marcas: "Arcoxia" },
              { nome: "Firocoxibe", marcas: "Previcox" },
              { nome: "Cimicoxibe", marcas: "Cimalgex" },
              { nome: "Deracoxibe", marcas: "Deramaxx" },
              { nome: "Mavacoxibe", marcas: "Trocoxil" },
              { nome: "Robenacoxibe", destaque: true, marcas: "Onsior" },
            ],
          },
          {
            nome: "Inibidores da ciclo-oxigenase com fraca ação anti-inflamatória",
            farmacos: [
              {
                nome: "Paracetamol (acetaminofeno)",
                destaque: true,
                marcas: "Acetofen, Excedrin, Naldecon, Paracetamol, Parador, Tylenol",
                gato: { toxico: "Tóxico para felinos." },
              },
              {
                nome: "Dipirona (metamizol)",
                destaque: true,
                marcas: "Algivet, Baralgin D-500, Dipirona, Novalgina, Novin",
                notas: ["Usada para febre: atua no hipotálamo."],
              },
            ],
          },
          {
            nome: "Outros AINEs",
            farmacos: [
              { nome: "DMSO", destaque: true, marcas: "Dimesol gel, DM gel, Ekyflogyl" },
              { nome: "Glicosaminoglicanos", marcas: "Artroglycan, Condroitina, Condroton, Cosequin, Equistro, Chondril active, Osteocart Plus, Polireumin" },
            ],
          },
        ],
      },
      {
        nome: "AIEs",
        titulo: "Anti-inflamatórios esteroidais (corticoides)",
        resumo:
          "Imitam o cortisol e inibem a fosfolipase A2, bloqueando toda a cascata (COX e LOX). Indicados para inflamação, dor, alergias, asma, doenças autoimunes e reposição hormonal. Efeitos: imunossupressão, hiperglicemia, falha na cicatrização, osteoporose, síndrome de Cushing e supressão do cortisol do próprio corpo.",
        grupos: [
          {
            nome: "Ação rápida",
            farmacos: [
              {
                nome: "Hidrocortisona",
                destaque: true,
                marcas: "Berlison, Flebocortid, Solu-Cortef",
                notas: ["Medicamento de escolha para terapia de reposição e em emergências.", "Anotação da aula: pulmão."],
              },
              {
                nome: "Cortisona",
                marcas: "Cortisona",
                notas: ["Fraca atuação como anti-inflamatório; inativa até a sua conversão em hidrocortisona."],
              },
            ],
          },
          {
            nome: "Ação intermediária",
            farmacos: [
              {
                nome: "Prednisolona",
                destaque: true,
                marcas: "Dermacorten, Pred Fort",
                notas: ["Medicamento de escolha para terapias sistêmicas anti-inflamatórias e/ou imunossupressivas de caráter crônico."],
                gato: { info: "Marcada na aula como o corticoide para felinos." },
              },
              {
                nome: "Prednisona",
                destaque: true,
                marcas: "Meticorten, Prediderm",
                notas: ["Inativa até a sua conversão em prednisolona."],
              },
              {
                nome: "Metilprednisolona",
                destaque: true,
                marcas: "Depo-Medrol, Corti-Dural, Solu Medrol",
                notas: ["Anti-inflamatória e imunossupressiva, eficiente sob a forma de acetato.", "Anotação da aula: depósito."],
              },
              {
                nome: "Triancinolona",
                marcas: "Omcilon",
                notas: ["Efeitos anti-inflamatório e imunossupressivo."],
                toxico: "Relativamente mais tóxica do que os outros glicocorticoides.",
              },
            ],
          },
          {
            nome: "Ação prolongada",
            farmacos: [
              {
                nome: "Dexametasona",
                destaque: true,
                marcas: "Decadron, Azium, Decadronal, Duo-Decadron, Dexadermil",
                notas: ["Medicamento de escolha para terapias sistêmicas anti-inflamatórias e/ou imunossupressivas agudas; indicada para testes de supressão."],
              },
              {
                nome: "Betametasona",
                destaque: true,
                marcas: "Celestone, Betnovate, Betaderm",
                notas: ["Alternativa terapêutica à dexametasona."],
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: "antimicrobianos",
    nome: "Antimicrobianos",
    aula: "Aula 02",
    classes: [
      {
        nome: "Penicilinas",
        titulo: "Betalactâmicos · inibidores de parede",
        resumo:
          "Bactericidas e tempo-dependentes: importa o tempo acima da MIC, então as administrações são mais frequentes. Bactérias produtoras de betalactamase (penicilinase) inativam o antibiótico. Podem causar hipersensibilidade (alergia).",
        grupos: [
          {
            farmacos: [
              { nome: "Penicilina G cristalina", destaque: true },
              { nome: "Penicilina G procaína", destaque: true },
              { nome: "Penicilina G benzatina", destaque: true },
              { nome: "Penicilina V" },
              { nome: "Oxacilina" },
              { nome: "Cloxacilina" },
              { nome: "Ampicilina", destaque: true },
              { nome: "Amoxicilina", destaque: true },
              { nome: "Amoxicilina + ácido clavulânico", destaque: true, notas: ["O ácido clavulânico inibe as betalactamases."] },
              { nome: "Indanilcarbenicilina" },
              { nome: "Carbenicilina" },
              { nome: "Ticarcilina" },
              { nome: "Piperacilina" },
            ],
          },
        ],
      },
      {
        nome: "Cefalosporinas",
        titulo: "Betalactâmicos · inibidores de parede",
        resumo:
          "Bactericidas e tempo-dependentes. A cada geração aumenta a atividade contra gram-negativas.",
        grupos: [
          {
            nome: "Primeira geração (boa em gram +, moderada em gram -)",
            farmacos: [
              { nome: "Cefaloridina", notas: ["Via parenteral."] },
              { nome: "Cefalotina", destaque: true, notas: ["Via parenteral."] },
              { nome: "Cefapirina", notas: ["Via parenteral."] },
              { nome: "Cefazolina", notas: ["Via parenteral."] },
              { nome: "Cefadroxila", notas: ["Via oral."] },
              { nome: "Cefadrina", notas: ["Via oral."] },
              { nome: "Cefalexina", destaque: true, notas: ["Via oral."] },
            ],
          },
          {
            nome: "Segunda geração (boa em gram +, maior em gram - e anaeróbias)",
            farmacos: [
              { nome: "Cefaclor" },
              { nome: "Cefoxitina" },
              { nome: "Cefuroxima" },
              { nome: "Cefamandol" },
            ],
          },
          {
            nome: "Terceira geração (boa em gram +, muito maior em gram -)",
            farmacos: [
              { nome: "Cefotaxima", notas: ["Via parenteral."] },
              { nome: "Ceftizoxima", notas: ["Via parenteral."] },
              { nome: "Ceftriaxona", destaque: true, notas: ["Via parenteral."] },
              { nome: "Ceftiofur", notas: ["Via parenteral."] },
              { nome: "Cefixima", notas: ["Via oral."] },
              { nome: "Cefpodoxima", notas: ["Via oral."] },
              { nome: "Cefetamet", notas: ["Via oral."] },
              { nome: "Cefoperazona", notas: ["Via parenteral; ativa contra Pseudomonas aeruginosa."] },
              { nome: "Ceftazidima", notas: ["Via parenteral; ativa contra Pseudomonas aeruginosa."] },
            ],
          },
          {
            nome: "Quarta geração (maior em gram +, muito maior em gram -)",
            farmacos: [
              { nome: "Cefepima", notas: ["Via parenteral."] },
              { nome: "Cefquinoma", notas: ["Via parenteral."] },
              { nome: "Cefpiroma", notas: ["Via parenteral."] },
            ],
          },
        ],
      },
      {
        nome: "Carbapenêmicos",
        titulo: "Betalactâmicos · inibidores de parede",
        resumo:
          "Resistentes às betalactamases. Atuam contra cocos e bacilos, gram + e -, aeróbios e anaeróbios. Uso intra-hospitalar de terapia intensiva (UTI), para microrganismos resistentes.",
        grupos: [{ farmacos: [{ nome: "Meropenem" }, { nome: "Imipenem" }, { nome: "Ertapenem" }] }],
      },
      {
        nome: "Monobactâmicos",
        titulo: "Betalactâmicos · inibidores de parede",
        resumo: "Só IV ou IM. Para gram-negativas; alta resistência às betalactamases.",
        grupos: [{ farmacos: [{ nome: "Aztreonam" }, { nome: "Tigemonam" }] }],
      },
      {
        nome: "Inibidores de betalactamases",
        titulo: "Associados aos betalactâmicos",
        resumo:
          "Inativam as betalactamases. São usados em conjunto com os betalactâmicos (ampicilina, amoxicilina, cefpirona).",
        grupos: [{ farmacos: [{ nome: "Ácido clavulânico" }, { nome: "Sulbactam" }, { nome: "Tazobactam" }] }],
      },
      {
        nome: "Glicopeptídeos",
        titulo: "Inibidores de parede",
        resumo:
          "Bactericidas. Para gram-positivas resistentes aos betalactâmicos. Não passam pelas porinas, então são ineficazes contra gram-negativas.",
        grupos: [{ farmacos: [{ nome: "Vancomicina" }, { nome: "Teicoplanina" }] }],
      },
      {
        nome: "Macrolídeos",
        titulo: "Inibidores da síntese de proteínas",
        resumo:
          "Ligam-se à subunidade 50S do ribossomo. Bacteriostáticos; bactericidas em altas concentrações. Tempo-dependentes. Risco de antagonismo se associados ao cloranfenicol.",
        grupos: [
          {
            farmacos: [
              { nome: "Eritromicina", destaque: true },
              { nome: "Tilosina", destaque: true },
              { nome: "Espiramicina" },
              { nome: "Azitromicina", destaque: true },
              { nome: "Claritromicina" },
              { nome: "Tilmicosina" },
              { nome: "Tulatromicina" },
            ],
          },
        ],
      },
      {
        nome: "Tetraciclinas",
        titulo: "Inibidores da síntese de proteínas",
        resumo:
          "Ligam-se à subunidade 30S. Bacteriostáticas e tempo-dependentes. Ligam-se ao cálcio da alimentação e ao hidróxido de alumínio. Hepatotóxicas e nefrotóxicas. Contraindicadas em prenhes, lactantes e filhotes.",
        grupos: [
          {
            farmacos: [
              { nome: "Clortetraciclina" },
              { nome: "Oxitetraciclina" },
              { nome: "Tetraciclina", destaque: true },
              {
                nome: "Doxiciclina",
                destaque: true,
                notas: ["Tratamento para Erlichia e Mycoplasma.", "O omeprazol pode inativar a doxiciclina."],
              },
              { nome: "Minociclina" },
            ],
          },
        ],
      },
      {
        nome: "Aminoglicosídeos",
        titulo: "Inibidores da síntese de proteínas",
        resumo:
          "Contra gram-negativas aeróbicas. Concentração-dependentes; tornam-se bactericidas com dose maior e uso por vários dias. Riscos: nefrotoxicidade e ototoxicidade. Efeito sinérgico com betalactâmicos.",
        grupos: [
          {
            farmacos: [
              { nome: "Amicacina" },
              { nome: "Apramicina" },
              { nome: "Canamicina" },
              { nome: "Di-hidroestreptomicina" },
              { nome: "Espectinomicina" },
              { nome: "Espectinomicina + lincomicina" },
              { nome: "Estreptomicina" },
              { nome: "Gentamicina" },
              { nome: "Neomicina", destaque: true },
            ],
          },
        ],
      },
      {
        nome: "Lincosamidas, cloranfenicol e estreptograminas",
        titulo: "Inibidores da síntese de proteínas",
        resumo: "Inibem a síntese proteica nos ribossomos bacterianos. Ação bacteriostática.",
        grupos: [
          {
            farmacos: [
              { nome: "Clindamicina", destaque: true, notas: ["Lincosamida. Indicada para infecções da cavidade oral."] },
              { nome: "Cloranfenicol", notas: ["Antagonismo com macrolídeos, aminoglicosídeos e quinolonas."] },
              { nome: "Estreptograminas" },
            ],
          },
        ],
      },
      {
        nome: "Nitroimidazólicos",
        titulo: "Dano ao DNA bacteriano",
        resumo:
          "Bactericida para anaeróbios e protozoários. Indicações: giardíase e cavidade oral. Bactérias aeróbicas são resistentes.",
        grupos: [
          {
            farmacos: [
              {
                nome: "Metronidazol",
                notas: [
                  "IV e VO. No IV, administrar de forma lenta.",
                  "Anaeróbios: Clostridium, Fusobacterium, Peptococcus, Peptostreptococcus, Bacteroides. Protozoários: Trichomonas, Giardia, Entamoeba histolytica.",
                  "Atravessa as barreiras hematoencefálica e placentária.",
                ],
                geral: "Contraindicado em prenhes: efeito mutagênico.",
              },
            ],
          },
        ],
      },
      {
        nome: "Quinolonas",
        titulo: "Inibidores de DNA",
        resumo:
          "Bactericidas, concentração-dependentes. Inibem a DNA girase. Indicações: gram + e -, sistema gênito-urinário, prostatite, piometras, gastroenterites graves e otites. Efeito antagônico com cloranfenicol e rifamicina.",
        grupos: [
          {
            nome: "Primeira geração",
            farmacos: [
              { nome: "Ácido nalidíxico", notas: ["Não eficaz em Pseudomonas aeruginosa, anaeróbicos e gram-positivas."] },
              { nome: "Flumequina", notas: ["Não eficaz em Pseudomonas aeruginosa, anaeróbicos e gram-positivas."] },
              { nome: "Ácido oxolínico", notas: ["Não eficaz em Pseudomonas aeruginosa, anaeróbicos e gram-positivas."] },
            ],
          },
          {
            nome: "Segunda geração: fluorquinolonas",
            farmacos: [
              {
                nome: "Enrofloxacino",
                destaque: true,
                notas: ["Uso veterinário. Contraindicado em pacientes jovens e prenhes (danos na cartilagem articular) e em doença renal crônica (eliminação renal)."],
                gato: { toxico: "Causa degeneração da retina em felinos. Usar marbofloxacino em substituição." },
              },
              { nome: "Norfloxacino", destaque: true, notas: ["Uso humano e veterinário."] },
              { nome: "Ciprofloxacino", destaque: true, notas: ["Uso humano e veterinário."] },
              { nome: "Orbifloxacino", notas: ["Uso veterinário."] },
              { nome: "Difloxacino", notas: ["Uso veterinário."] },
              {
                nome: "Marbofloxacino",
                destaque: true,
                notas: ["Uso veterinário."],
                gato: { info: "Substituto do enrofloxacino em felinos." },
              },
              { nome: "Ofloxacino", notas: ["Uso humano e veterinário."] },
              { nome: "Lomefloxacino", notas: ["Uso humano e veterinário."] },
              { nome: "Pefloxacino", notas: ["Uso humano e veterinário."] },
            ],
          },
          {
            nome: "Terceira geração (eficientes contra S. pneumoniae)",
            farmacos: [{ nome: "Levofloxacino" }, { nome: "Esparfloxacino" }, { nome: "Moxifloxacino" }],
          },
          {
            nome: "Quarta geração",
            farmacos: [
              {
                nome: "Trovafloxacino",
                notas: ["Potente atividade contra anaeróbicos."],
                toxico: "Efeito cardiotóxico. Não é mais empregado.",
              },
            ],
          },
        ],
      },
      {
        nome: "Sulfas",
        titulo: "Inibidores de DNA",
        resumo:
          "Competem com o PABA e bloqueiam a síntese de ácido fólico. Sozinhas são bacteriostáticas; associadas à trimetoprima, bactericidas. Amplo espectro, baixo custo, mais eficazes no início da doença. Em cães e gatos: infecções dos sistemas urinário e respiratório e da pele, nocardiose e toxoplasmose. Eliminação renal, com efeitos tóxicos renais. Evitar junto com derivados do PABA, como a procaína.",
        grupos: [
          {
            farmacos: [
              { nome: "Sulfadiazina + trimetoprima", destaque: true },
              { nome: "Sulfadimetoxina + ormetoprima" },
            ],
          },
        ],
      },
    ],
  },

  {
    id: "respiratorio",
    nome: "Sistema respiratório",
    aula: "Aula 03",
    classes: [
      {
        nome: "Expectorantes reflexos",
        titulo: "Expulsar secreções",
        resumo:
          "Estimulam as terminações vagais (parassimpático), aumentando a produção de muco, que é então expelido.",
        grupos: [
          {
            farmacos: [
              {
                nome: "Iodeto de potássio",
                notas: ["Uso prolongado: disfunção da tireoide (tem iodo)."],
                geral: "Evitar na prenhez (atravessa a barreira placentária, risco de disfunção na tireoide fetal) e em lactantes.",
              },
              { nome: "Guaifenesina" },
              {
                nome: "Ipecacuanha (ipeca)",
                notas: ["A emetina produz hipotensão, taquicardia e alterações no ECG."],
                desuso: "Em desuso, pelos muitos efeitos colaterais. Contraindicada em cardiopatas e idosos.",
              },
            ],
          },
        ],
      },
      {
        nome: "Expectorantes mucolíticos",
        titulo: "Expulsar secreções",
        resumo: "Diminuem a viscosidade das secreções pulmonares, facilitando a eliminação.",
        grupos: [
          {
            farmacos: [
              {
                nome: "Bromexina",
                notas: ["Poucos estudos em animais domésticos.", "Também aumenta as imunoglobulinas no muco e tem efeito broncodilatador."],
              },
              {
                nome: "N-acetilcisteína",
                notas: ["Por inalação o início é imediato.", "Pode causar broncoespasmo quando inalada."],
              },
            ],
          },
        ],
      },
      {
        nome: "Antitussígenos",
        titulo: "Combater a tosse",
        resumo:
          "Agem no SNC, inibindo o centro da tosse. São adjuvantes: procure a causa da tosse. Não usar associados a expectorantes nem em pacientes com secreção abundante, porque a secreção acumula e pode causar asfixia. A tosse produtiva não deve ser suprimida.",
        grupos: [
          {
            nome: "Narcóticos",
            farmacos: [
              {
                nome: "Codeína",
                notas: ["Rápida absorção; efeito dura de 3 a 4 horas.", "Efeitos: êmese e constipação intestinal."],
                cao: { alerta: "Causa sonolência em cães." },
                gato: { alerta: "Causa excitação em felinos." },
              },
              {
                nome: "Butorfanol",
                notas: ["Potência antitussígena 20 vezes maior do que a da codeína."],
                cao: { info: "Amplamente usado em cães." },
              },
            ],
          },
          {
            nome: "Não narcóticos",
            farmacos: [
              {
                nome: "Dextrometorfano",
                notas: ["Potência igual à da codeína. Não produz depressão respiratória, efeito analgésico, narcose nem irritação gastrintestinal nas doses usuais."],
              },
              { nome: "Noscapina" },
            ],
          },
        ],
      },
      {
        nome: "Broncodilatadores",
        titulo: "Relaxar o músculo liso dos brônquios",
        resumo:
          "Usados nas doenças das vias aéreas: bronquite, asma felina e DPOC em felinos.",
        grupos: [
          {
            nome: "Agonistas beta-adrenérgicos",
            farmacos: [
              { nome: "Salbutamol" },
              {
                nome: "Terbutalina",
                marcas: "Bricanyl",
                notas: ["Não é beta-seletiva: também estimula os receptores beta 1 do coração."],
                cao: { dose: "0,2 mg/kg, VO, 2 a 3 vezes/dia" },
                gato: { dose: "0,625 mg/gato, VO" },
              },
              { nome: "Clembuterol" },
            ],
          },
          {
            nome: "Metilxantinas",
            farmacos: [
              { nome: "Teofilina", geral: "Índice terapêutico baixo: risco de efeitos tóxicos." },
              { nome: "Aminofilina", geral: "Índice terapêutico baixo: risco de efeitos tóxicos." },
            ],
          },
          {
            nome: "Anticolinérgicos",
            farmacos: [
              { nome: "Atropina", notas: ["Uso limitado pelos diversos efeitos indesejáveis."] },
              {
                nome: "Glicopirrolato",
                notas: ["Não tem no Brasil.", "Pouco efeito colateral no SNC; atravessa a barreira placentária."],
              },
            ],
          },
        ],
      },
      {
        nome: "Descongestionantes",
        titulo: "Anti-histamínicos H1",
        resumo:
          "Tratamento sintomático das rinites e sinusites alérgicas e virais. Têm efeitos parecidos com os da atropina e efeito anestésico local.",
        grupos: [{ farmacos: [{ nome: "Clorfeniramina", marcas: "Polaramine" }] }],
      },
      {
        nome: "Anti-inflamatório inalatório",
        titulo: "Corticoide de uso inalatório",
        resumo: "Inibe a fosfolipase A2 com potência quase 20 vezes maior que a da dexametasona.",
        grupos: [{ farmacos: [{ nome: "Fluticasona", marcas: "Avamys, Flixonase aquoso, Flutican, Flixotide" }] }],
      },
    ],
  },

  {
    id: "tgi",
    nome: "Sistema gastrointestinal",
    aula: "Aula 04",
    classes: [
      {
        nome: "Estimulantes de apetite",
        titulo: "Orexígenos",
        resumo:
          "A anorexia é inespecífica e precisa ser investigada. Antes do medicamento, ofereça alimentos palatáveis.",
        grupos: [
          {
            farmacos: [
              { nome: "Vitaminas do complexo B" },
              { nome: "Buclizina", notas: ["Anti-histamínico H1."] },
              {
                nome: "Ciproeptadina",
                marcas: "Cobavital, Apevitin",
                notas: ["Antagonista H1 e também de receptor 5-HT (serotonina)."],
              },
              {
                nome: "Mirtazapina",
                marcas: "Mirtz",
                notas: ["Antagonista de receptores 5-HT2, 5-HT3 e alfa 2-adrenérgicos."],
                geral: "Não utilizar juntamente com tramadol e ondansetrona.",
                gato: { info: "Boa aceitação em felinos." },
              },
              {
                nome: "Capromorelina",
                marcas: "Elura",
                so: "gato",
                notas: [
                  "Agonista seletivo do receptor de grelina: estímulo de apetite imediato e ganho de peso.",
                  "Indicada em felinos com doença renal crônica (DRC).",
                  "Efeitos adversos: gastrointestinais, hipersalivação (ptialismo), náuseas, vômitos e diarreia.",
                ],
              },
            ],
          },
        ],
      },
      {
        nome: "Adsorventes",
        titulo: "Retêm agentes irritantes e tóxicos",
        resumo: "Criam uma superfície de adesão que impede o contato do agente com a mucosa.",
        grupos: [
          {
            farmacos: [
              {
                nome: "Carvão ativado",
                marcas: "Enterex",
                geral: "Uso limitado a 48 horas: risco de formação de concreções.",
              },
            ],
          },
        ],
      },
      {
        nome: "Antifiséticos",
        titulo: "Eliminação de gases",
        resumo: "Impedem a formação de bolhas e rompem as já formadas.",
        grupos: [
          {
            farmacos: [{ nome: "Simeticona", marcas: "Luftal", notas: ["Importante antes do ultrassom abdominal."] }],
          },
        ],
      },
      {
        nome: "Pró-cinéticos",
        titulo: "Aumentam a motilidade",
        resumo: "Para o estômago em estase, que causa anorexia, êmese e náusea.",
        grupos: [
          {
            farmacos: [
              {
                nome: "Metoclopramida",
                marcas: "Plasil, Drasil, Vetol",
                notas: ["Antiemético. Estimula receptores 5-HT4 e antagoniza receptores D2."],
                gato: { alerta: "Cuidado em felinos: agitação ou hiperexcitabilidade (síndrome serotoninérgica)." },
              },
              {
                nome: "Domperidona",
                notas: ["Antagonista D2, semelhante à metoclopramida, porém sem atividade colinérgica."],
              },
            ],
          },
        ],
      },
      {
        nome: "Antiespasmódico",
        titulo: "Reduz a motilidade",
        resumo: "Antagonista muscarínico: diminui a atividade do trato gastrointestinal.",
        grupos: [
          {
            farmacos: [
              {
                nome: "Escopolamina",
                marcas: "Buscopan; Buscopan Composto (com dipirona)",
                gato: { toxico: "Cardiotóxico em felinos, devido à metabolização. Não realizar em gatos." },
              },
            ],
          },
        ],
      },
      {
        nome: "Bloqueadores da secreção de HCl",
        titulo: "Acidez gástrica",
        resumo: "Reduzem a secreção de ácido clorídrico pela célula parietal ou protegem a mucosa lesionada.",
        grupos: [
          {
            nome: "Antagonistas H2",
            farmacos: [
              { nome: "Cimetidina", gato: { alerta: "Felinos têm menor resposta ao uso." } },
              { nome: "Ranitidina" },
              { nome: "Famotidina" },
              { nome: "Nizatidina" },
            ],
          },
          {
            nome: "Inibidor da bomba de prótons",
            farmacos: [
              {
                nome: "Omeprazol",
                marcas: "Prazol, Gaviz",
                notas: ["Se o uso for prolongado, é necessário desmame.", "Pode inativar medicações, como a doxiciclina."],
              },
            ],
          },
          {
            nome: "Protetor de mucosa",
            farmacos: [
              {
                nome: "Sucralfato",
                marcas: "Sucrafilm",
                notas: ["Liga-se ao exsudato do tecido lesionado e forma uma barreira protetora na mucosa."],
              },
            ],
          },
        ],
      },
      {
        nome: "Antieméticos",
        titulo: "Vômito",
        resumo: "O vômito é um mecanismo de defesa: investigue a causa antes de tratar.",
        grupos: [
          {
            farmacos: [
              {
                nome: "Metoclopramida",
                marcas: "Plasil",
                notas: ["Antagonista de receptor D2, na zona de disparo quimiorreceptora."],
                gato: { alerta: "Cuidado em felinos: agitação ou hiperexcitabilidade (síndrome serotoninérgica)." },
              },
              { nome: "Dimenidrinato", marcas: "Dramin", notas: ["Antagonista de receptor H1, no sistema vestibular."] },
              {
                nome: "Ondansetrona",
                marcas: "Vonau",
                notas: ["Antagonista de receptor 5-HT3.", "Não utilizar juntamente com mirtazapina."],
              },
              { nome: "Maropitant", marcas: "Cerenia", notas: ["Antagonista de receptor NK1."] },
            ],
          },
        ],
      },
      {
        nome: "Catárticos",
        titulo: "Laxantes",
        resumo: "Favorecem a eliminação das fezes.",
        grupos: [
          {
            nome: "Emolientes ou lubrificantes",
            farmacos: [{ nome: "Óleo mineral", notas: ["Amolece as fezes, impedindo a dessecação."] }],
          },
          {
            nome: "Osmóticos ou salinos",
            farmacos: [
              { nome: "Lactulose", marcas: "Lactulona" },
              { nome: "Polietilenoglicol", marcas: "Peg-Lax" },
              { nome: "Glicerina" },
            ],
          },
        ],
      },
    ],
  },

  {
    id: "diureticos",
    nome: "Diuréticos",
    aula: "Sistema renal",
    classes: [
      {
        nome: "Diuréticos de alça",
        titulo: "Alça de Henle",
        resumo:
          "Bloqueiam a bomba NKCC2 na porção ascendente: não há reabsorção de Na+, K+ e Cl-. Aliviam o edema e baixam a pressão arterial. Causam perda excessiva de K+.",
        grupos: [
          {
            farmacos: [
              { nome: "Furosemida", notas: ["O mais usado em medicina veterinária."] },
              { nome: "Torasemida", notas: ["Potência de 2 a 4 vezes maior que a da furosemida."] },
            ],
          },
        ],
      },
      {
        nome: "Tiazídicos",
        titulo: "Túbulo contorcido distal",
        resumo: "Bloqueiam o transportador que reabsorve Na+ e Cl-. Também causam perda de K+.",
        grupos: [{ farmacos: [{ nome: "Hidroclorotiazida" }] }],
      },
      {
        nome: "Poupadores de potássio",
        titulo: "Ducto coletor",
        resumo: "Bloqueiam a ação da aldosterona: eliminam sódio sem perder potássio.",
        grupos: [{ farmacos: [{ nome: "Espironolactona" }] }],
      },
      {
        nome: "Osmóticos",
        titulo: "Não são reabsorvidos",
        resumo: "Ficam no filtrado renal e aumentam a osmolaridade, puxando água.",
        grupos: [
          {
            farmacos: [
              {
                nome: "Manitol",
                notas: ["Usado no traumatismo cranioencefálico (TCE): reduz a pressão intracraniana.", "Promove a diurese em animais em risco de lesão renal aguda."],
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: "cardiovascular",
    nome: "Sistema cardiovascular",
    aula: "Cardiovasculares",
    classes: [
      {
        nome: "Digitálicos",
        titulo: "Inotrópicos positivos",
        resumo:
          "Inibem a Na+/K+ ATPase e aumentam a força de contração. Indicações: insuficiência cardíaca congestiva, cardiomiopatia dilatada e taquiarritmias supraventriculares (fibrilação atrial). Alto risco de intoxicação: arritmias, letargia, anorexia, vômito e diarreia.",
        grupos: [
          {
            farmacos: [
              {
                nome: "Digoxina",
                marcas: "Digoxina, Lanoxin, Lanitop",
                cao: {
                  dose: "0,0022 mg/kg, 2 vezes/dia, VO. Ou 0,22 mg/m² de área corpórea, 2 vezes/dia, VO. IV: 0,02 a 0,04 mg/kg a cada 1 h, durante 4 h, para cães com menos de 20 kg.",
                },
                gato: {
                  dose: "2 a 3 kg: 0,0312 mg a cada 48 h. 4 a 5 kg: 0,0312 mg a cada 24 h. Mais de 6 kg: 0,0312 mg, 2 vezes/dia, VO. Quando associada a furosemida e ácido acetilsalicílico: 0,007 mg/kg, 1 vez/dia.",
                },
              },
              {
                nome: "Digitoxina",
                marcas: "Digitaline",
                cao: { dose: "0,00333 mg/kg, 2 vezes/dia para os de grande porte; 3 vezes/dia para os de pequeno porte." },
                gato: { nao: "Não recomendado para gatos." },
              },
            ],
          },
        ],
      },
      {
        nome: "Aminas simpaticomiméticas",
        titulo: "Hipotensão e baixo inotropismo",
        resumo:
          "Ocupam receptores beta 1 (aumentam a contração cardíaca) e, no caso da noradrenalina, também alfa (vasoconstrição).",
        grupos: [
          {
            farmacos: [
              {
                nome: "Noradrenalina",
                notas: ["Medicamento de escolha para hipotensão.", "Apenas IV. Faz vasoconstrição renal."],
              },
              {
                nome: "Dobutamina",
                marcas: "Dobutrex",
                notas: ["IV, em infusão lenta. Não aumenta o fluxo renal."],
                geral: UNIDADE_INFUSAO,
                cao: { dose: "Velocidade de infusão: 5 a 15 por kg/min" },
                gato: { dose: "Velocidade de infusão: 2,5 a 10 por kg/min" },
              },
              {
                nome: "Dopamina",
                marcas: "Revivan",
                notas: ["IV, em infusão lenta. Em baixas doses melhora o fluxo renal."],
                geral: UNIDADE_INFUSAO,
                desuso: "Em desuso, segundo a aula.",
                cao: { dose: "Velocidade de infusão: 2 a 8 por kg/min" },
                gato: { dose: "Velocidade de infusão: 2 a 8 por kg/min" },
              },
            ],
          },
        ],
      },
      {
        nome: "Inodilatadores",
        titulo: "Inotrópico positivo e vasodilatador",
        resumo: "Aumentam a contratilidade e reduzem a pré e a pós-carga.",
        grupos: [
          {
            farmacos: [
              {
                nome: "Pimobendan",
                marcas: "Vetmedin",
                notas: [
                  "Para insuficiência cardíaca: doença da valva mitral e cardiomiopatia dilatada.",
                  "VO, em jejum: o alimento diminui a eficácia. Medicação importada ou manipulada.",
                ],
              },
              {
                nome: "Milrinona",
                notas: ["IV. De 30 a 40 vezes mais potente que a anrinona. Pouco usada: a preferência é pela dobutamina."],
                geral: "Incompatível com furosemida: não podem ser usadas juntas.",
              },
              { nome: "Anrinona", notas: ["IV. Muito segura, com pouco risco de toxicidade."] },
            ],
          },
        ],
      },
      {
        nome: "Vasodilatadores",
        titulo: "Hipertensão e insuficiência cardíaca",
        resumo:
          "Riscos: redução excessiva do débito cardíaco, hipotensão e taquicardia reflexa. A suspensão deve ser gradual, nunca abrupta.",
        grupos: [
          {
            nome: "De emergência (fornecem óxido nítrico)",
            farmacos: [
              {
                nome: "Nitroprussiato de sódio",
                marcas: "Nitroprus",
                notas: ["Crises hipertensivas e edema pulmonar grave. IV, em infusão contínua."],
                toxico: "Efeitos tóxicos: náuseas, tremores e hipotensão.",
                geral: UNIDADE_INFUSAO,
                cao: { dose: "0,5 a 10 por kg/min" },
                gato: { dose: "0,5 a 10 por kg/min" },
              },
              {
                nome: "Nitroglicerina",
                marcas: "Pomada de Nitroglicerina, Nitradisc",
                notas: ["Venodilatador de ação direta, absorvido por via transdérmica."],
                cao: { dose: "3 a 6 mm de pomada na face interna do pavilhão auricular" },
                gato: { dose: "3 a 6 mm de pomada na face interna do pavilhão auricular" },
              },
              {
                nome: "Dinitrato de isossorbida",
                marcas: "Isordil",
                notas: ["Potente vasodilatador coronariano. VO."],
                cao: { dose: "0,5 a 2 mg/kg, 3 vezes/dia, VO" },
                gato: { info: SO_CAO },
              },
            ],
          },
          {
            nome: "Vasodilatadores puros",
            farmacos: [
              {
                nome: "Hidralazina",
                marcas: "Apresolina",
                notas: ["Ação arteriolar direta: diminui a resistência vascular periférica."],
                cao: { dose: "0,5 a 1 mg/kg, 2 vezes/dia, VO, por 1 semana; depois 1 a 2 mg/kg, 2 vezes/dia, VO" },
                gato: { info: SO_CAO },
              },
              {
                nome: "Anlodipino",
                marcas: "Norvasc",
                notas: ["Bloqueador de canais de cálcio: vasodilatador arteriolar.", "45% é excretado por via renal: pode comprometer a função renal."],
                cao: { dose: "0,05 a 0,1 mg/kg, 1 ou 2 vezes/dia, VO" },
                gato: { dose: "0,625 mg por gato, 1 ou 2 vezes/dia, VO" },
              },
              {
                nome: "Prazosina",
                marcas: "Minipress",
                notas: ["Antagonista alfa 1-adrenérgico. Efeitos colaterais: hipotensão e TGI."],
                cao: { dose: "0,5 a 2 mg/kg, 2 vezes/dia, VO" },
                gato: {
                  alerta:
                    "O material se contradiz: a tabela de posologia diz \"gato: não usar\", mas o slide cita uso em gatos como dilatador uretral/ureteral em casos de obstrução. Confirme com a professora.",
                },
              },
              {
                nome: "Sildenafila",
                notas: ["Indicação: hipertensão pulmonar.", "Usada em conjunto com diuréticos, inibidores da ECA e pimobendan."],
              },
            ],
          },
          {
            nome: "Inibidores da ECA",
            farmacos: [
              {
                nome: "Captopril",
                marcas: "Capoten",
                notas: ["Medicamento ativo."],
                cao: { dose: "0,5 a 2 mg/kg, 3 ou 2 vezes/dia, VO (não exceder 2 mg, 3 vezes/dia)" },
                gato: { dose: "3,125 a 6,25 mg, 3 ou 2 vezes/dia, VO" },
              },
              {
                nome: "Enalapril",
                marcas: "Renitec, Atens, Eupressin",
                notas: ["Pró-fármaco."],
                cao: { dose: "0,25 a 0,5 mg/kg, 1 ou 2 vezes/dia, VO" },
                gato: { info: SO_CAO },
              },
              {
                nome: "Benazepril",
                marcas: "Lotensin, Fortekor",
                notas: ["Pró-fármaco."],
                cao: { dose: "0,5 mg/kg, 1 ou 2 vezes/dia" },
                gato: { info: SO_CAO },
              },
              {
                nome: "Lisinopril",
                marcas: "Prinivil",
                cao: { dose: "0,25 a 0,5 mg/kg, 1 vez/dia" },
                gato: { info: SO_CAO },
              },
              { nome: "Ramipril", notas: ["Pró-fármaco."] },
            ],
          },
        ],
      },
      {
        nome: "Antiarrítmicos",
        titulo: "Controle das arritmias",
        resumo: "Controlam ou suprimem as arritmias para prevenir o comprometimento hemodinâmico.",
        grupos: [
          {
            nome: "Classe I: bloqueadores de canais de Na+",
            farmacos: [
              {
                nome: "Lidocaína",
                notas: ["Medicamento de escolha para taquicardia ventricular (emergência). IV, com meia-vida curta.", "Efeitos adversos: tremores, vômitos, nistagmo e convulsões."],
              },
              {
                nome: "Procainamida",
                notas: ["Efetiva para a maioria das arritmias. De escolha nas terapias de longa duração e nas refratárias à lidocaína. VO ou IV.", "Não interage com a digoxina."],
              },
              { nome: "Quinidina" },
              { nome: "Mexiletina" },
            ],
          },
          {
            nome: "Classe II: betabloqueadores",
            farmacos: [
              {
                nome: "Propranolol",
                notas: ["Betabloqueador não seletivo (beta 1 e 2)."],
                geral: "Contraindicado em asma e distúrbios de vias aéreas: piora os sintomas respiratórios.",
              },
              {
                nome: "Atenolol",
                notas: ["Bloqueador beta 1 seletivo, com efeito mais duradouro. Para arritmias supraventriculares em cães e gatos."],
                gato: { info: "Usado com mais frequência em gatos com cardiomiopatia hipertrófica." },
              },
              { nome: "Metoprolol" },
              { nome: "Esmolol" },
              { nome: "Carvedilol" },
            ],
          },
          {
            nome: "Classe III: bloqueadores de canais de K+",
            farmacos: [
              {
                nome: "Amiodarona",
                notas: [
                  "Indicada em taquiarritmias supraventriculares, fibrilação atrial e taquiarritmias ventriculares refratárias à lidocaína.",
                  "Efeitos colaterais: alterações hepáticas e TGI (anorexia, vômito e diarreia).",
                ],
                cao: { info: "Citada para Dobermann com cardiomiopatia." },
              },
              {
                nome: "Sotalol",
                notas: ["Também bloqueia receptores beta 1 e 2. Efetivo em arritmias ventriculares e supraventriculares; usado em pacientes com risco de óbito."],
                cao: { info: "O mais utilizado na terapia antiarrítmica em cães." },
              },
            ],
          },
          {
            nome: "Classe IV: bloqueadores de canais de Ca+",
            farmacos: [
              {
                nome: "Verapamil",
                notas: ["Para cães e gatos que não respondem ao tratamento clássico da fibrilação atrial com digitálicos."],
                geral: "Contraindicado em bradicardia, bloqueio AV e hipotensão.",
                gato: { info: "Indicado em gatos com cardiomiopatia hipertrófica." },
              },
              {
                nome: "Diltiazem",
                notas: ["VO, em cães e gatos. Na superdosagem: vasodilatação e bradicardia, que pode evoluir para parada cardíaca."],
                geral: "Contraindicado em bradicardia, bloqueio AV e hipotensão. Não usar junto com bloqueadores alfa-adrenérgicos.",
              },
            ],
          },
        ],
      },
      {
        nome: "Outros agentes",
        titulo: "Bradiarritmias",
        resumo: "Para bradicardia sinusal, parada sinusal e bloqueios atrioventriculares.",
        grupos: [
          {
            farmacos: [
              {
                nome: "Atropina",
                destaque: true,
                marcas: "Atropina",
                notas: ["Também usada na intoxicação por organofosforados ou carbamatos e antes da administração de imidocarb (Imizol)."],
                cao: { dose: "0,022 a 0,044 mg/kg, VO, SC ou IM, 3 a 4 vezes/dia" },
                gato: { dose: "0,022 a 0,044 mg/kg, VO, SC ou IM, 3 a 4 vezes/dia (igual ao cão)" },
              },
              {
                nome: "Terbutalina",
                destaque: true,
                marcas: "Bricanyl",
                notas: ["Broncodilatador que também estimula os receptores beta 1 do coração."],
                cao: { dose: "0,2 mg/kg, VO, 2 a 3 vezes/dia" },
                gato: { dose: "0,625 mg/gato, VO" },
              },
            ],
          },
        ],
      },
    ],
  },
];

/*
  Medicamentos principais de cada classe.
  Entram aqui os que a aula tratou individualmente (slide próprio, tabela de dose ou quadro de resumo),
  além dos que têm destaque: true (circulados nos slides). O restante aparece em "Outros".
*/
const PRINCIPAIS = new Set([
  // Antimicrobianos
  "Meropenem", "Imipenem", "Ertapenem", "Aztreonam", "Tigemonam",
  "Ácido clavulânico", "Sulbactam", "Tazobactam", "Vancomicina", "Teicoplanina", "Metronidazol",
  // Respiratório
  "Iodeto de potássio", "Guaifenesina", "Bromexina", "N-acetilcisteína",
  "Codeína", "Butorfanol", "Dextrometorfano",
  "Salbutamol", "Terbutalina", "Clembuterol", "Teofilina", "Aminofilina",
  "Clorfeniramina", "Fluticasona",
  // Gastrointestinal
  "Buclizina", "Ciproeptadina", "Mirtazapina", "Capromorelina", "Carvão ativado", "Simeticona",
  "Metoclopramida", "Domperidona", "Escopolamina",
  "Cimetidina", "Ranitidina", "Famotidina", "Nizatidina", "Omeprazol", "Sucralfato",
  "Dimenidrinato", "Ondansetrona", "Maropitant",
  "Óleo mineral", "Lactulose", "Polietilenoglicol", "Glicerina",
  // Diuréticos
  "Furosemida", "Torasemida", "Hidroclorotiazida", "Espironolactona", "Manitol",
  // Cardiovascular
  "Digoxina", "Noradrenalina", "Dobutamina", "Pimobendan",
  "Nitroprussiato de sódio", "Nitroglicerina", "Dinitrato de isossorbida", "Hidralazina",
  "Anlodipino", "Prazosina", "Sildenafila", "Captopril", "Enalapril", "Benazepril",
  "Lidocaína", "Procainamida", "Propranolol", "Atenolol", "Amiodarona", "Sotalol", "Verapamil", "Diltiazem",
]);

/*
  Toxicidade que a aula atribui à classe inteira (e não a um medicamento específico).
  Aparece como aviso em cada medicamento da classe, sem tirá-lo da faixa em que está.
*/
const TOXICIDADE_CLASSE = {
  "Tetraciclinas": "Classe hepatotóxica e nefrotóxica.",
  "Aminoglicosídeos": "Risco de nefrotoxicidade e ototoxicidade.",
  "Sulfas": "Eliminação renal, com efeitos tóxicos renais. Os produtos da biotransformação podem causar lesões cutâneas e hipersensibilidade.",
  "Digitálicos": "Alto risco de intoxicação: arritmias, letargia, anorexia, vômito e diarreia.",
};

/*
  Via de administração e concentração (apresentação), só com o que consta no material das aulas.
  Chave: "Classe|Nome", "Nome" ou "@Classe" (vale para a classe inteira).
  O que não está aqui aparece no site como "não consta na aula".
*/
const VIAS = {
  // Antimicrobianos
  "Cefaloridina": "Parenteral", "Cefalotina": "Parenteral", "Cefapirina": "Parenteral", "Cefazolina": "Parenteral",
  "Cefadroxila": "Oral", "Cefadrina": "Oral", "Cefalexina": "Oral",
  "@Cefalosporinas|Segunda geração (boa em gram +, maior em gram - e anaeróbias)": "Oral e parenteral",
  "Cefotaxima": "Parenteral", "Ceftizoxima": "Parenteral", "Ceftriaxona": "Parenteral", "Ceftiofur": "Parenteral",
  "Cefixima": "Oral", "Cefpodoxima": "Oral", "Cefetamet": "Oral",
  "Cefoperazona": "Parenteral", "Ceftazidima": "Parenteral",
  "Cefepima": "Parenteral", "Cefquinoma": "Parenteral", "Cefpiroma": "Parenteral",
  "@Monobactâmicos": "IV ou IM",
  "Metronidazol": "IV (lento) e VO",
  "@Sulfas": "VO",
  // Respiratório
  "N-acetilcisteína": "Inalação",
  "Fluticasona": "Inalatória",
  "Terbutalina": "VO",
  // Gastrointestinal
  "Mirtazapina": "VO (comprimido)",
  "Capromorelina": "VO (solução oral)",
  "Metoclopramida": "VO (comprimido)",
  "Escopolamina": "VO (comprimido)",
  // Cardiovascular
  "Digoxina": "VO ou IV",
  "Noradrenalina": "IV apenas",
  "Dobutamina": "IV, em infusão lenta",
  "Dopamina": "IV, em infusão lenta",
  "Pimobendan": "VO, em jejum",
  "Milrinona": "IV",
  "Anrinona": "IV",
  "Nitroprussiato de sódio": "IV, em infusão contínua",
  "Nitroglicerina": "Transdérmica (pomada ou adesivo)",
  "Dinitrato de isossorbida": "VO",
  "Hidralazina": "VO",
  "Anlodipino": "VO",
  "Prazosina": "VO",
  "Captopril": "VO",
  "Enalapril": "VO",
  "Lidocaína": "IV",
  "Procainamida": "VO ou IV",
  "Diltiazem": "VO",
  "Outros agentes|Atropina": "VO, SC ou IM",
};

const CONCENTRACOES = {
  "Mirtazapina": "Mirtz: comprimidos de 2 mg",
  "Capromorelina": "Elura: solução oral de 20 mg/mL (frasco de 15 mL)",
  "Metoclopramida": "Plasil: comprimidos de 10 mg",
  "Escopolamina": "Buscopan Composto: escopolamina 10 mg + dipirona 250 mg por comprimido",
};

function buscarPorChave(mapa, f, g, c) {
  return (
    mapa[c.nome + "|" + f.nome] ||
    mapa[f.nome] ||
    (g.nome && mapa["@" + c.nome + "|" + g.nome]) ||
    mapa["@" + c.nome] ||
    ""
  );
}
