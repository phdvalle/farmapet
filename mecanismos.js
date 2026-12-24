/*
  Mecanismo de ação de cada medicamento, conforme os slides das aulas.
  A busca vai do mais específico para o mais geral:
    1. farmaco["Classe|Nome"]   2. farmaco["Nome"]
    3. grupo["Classe|Grupo"]    4. classe["Classe"]
*/
const MEC_BETALACTAMICO =
  "Inibe a transpeptidase e as proteínas de ligação da penicilina (PLP), interferindo na última etapa da síntese do peptidoglicano. Resultado: impede a síntese da parede celular da bactéria.";
const MEC_COX =
  "Inibe a ciclo-oxigenase (COX), enzima da cascata do ácido aracdônico, reduzindo a produção de prostaglandinas, prostaciclinas e tromboxano.";
const MEC_NO =
  "Fornece óxido nítrico (NO) para os vasos. O NO atravessa a membrana, ativa a guanilato ciclase e converte GMP em cGMP. Resultado: relaxamento do músculo liso e vasodilatação.";
const MEC_ECA =
  "Inibe a enzima conversora de angiotensina (ECA): a angiotensina 1 não é convertida em angiotensina 2 e não há liberação de aldosterona. O restante do sistema renina-angiotensina-aldosterona não acontece.";
const MEC_BETA2 =
  "Agonista dos receptores beta-adrenérgicos do músculo liso do brônquio: broncodilatação. Também inibe a liberação de serotonina e histamina pelos mastócitos e de TNF-alfa, estimula os cílios e reduz a viscosidade do muco.";
const MEC_METOCLOPRAMIDA =
  "Estimula receptores 5-HT4 (serotonina), liberando acetilcolina, e antagoniza receptores D2 (dopamina). Também antagoniza a inibição pré-sináptica dos receptores muscarínicos, aumentando ainda mais a liberação de acetilcolina. Resultado: mais motilidade e efeito antiemético.";

const MECANISMOS = {
  classe: {
    "AINEs": MEC_COX,
    "AIEs":
      "Entra na célula e se liga ao receptor glicocorticoide no citoplasma; o complexo fármaco-receptor vai para o núcleo. Ativa a produção de lipocortina 1, que bloqueia a fosfolipase A2. Resultado: bloqueio de toda a cascata de COX e LOX, com menos citocinas pró-inflamatórias e menos COX 2.",

    "Penicilinas": MEC_BETALACTAMICO,
    "Cefalosporinas": MEC_BETALACTAMICO,
    "Carbapenêmicos": MEC_BETALACTAMICO + " São resistentes às betalactamases.",
    "Monobactâmicos": MEC_BETALACTAMICO + " Têm apenas o anel betalactâmico.",
    "Inibidores de betalactamases":
      "Inibe ou inativa as betalactamases, enzimas bacterianas que hidrolisam o anel betalactâmico e inativam o antibiótico.",
    "Glicopeptídeos":
      "Inibe a transglicosidase, impedindo a síntese da parede celular.",
    "Macrolídeos":
      "Liga-se à subunidade 50S do ribossomo e inibe a translocação do RNAt, interferindo na adição de novos aminoácidos. Resultado: impede a síntese proteica da bactéria.",
    "Tetraciclinas":
      "Penetra na célula bacteriana e se liga à subunidade 30S do ribossomo. Resultado: inibição da síntese proteica.",
    "Aminoglicosídeos":
      "Ligação irreversível ao ribossomo, gerando leitura incorreta do RNAm. A leitura continua, mas errada: a bactéria produz proteínas erradas.",
    "Lincosamidas, cloranfenicol e estreptograminas":
      "Inibe a síntese proteica nos ribossomos bacterianos.",
    "Nitroimidazólicos":
      "É ativado por redução dentro do microrganismo: recebe elétrons e libera radicais livres, que causam dano oxidativo ao DNA.",
    "Quinolonas":
      "Inibe as topoisomerases bacterianas (DNA girase), enzimas que fazem o espiralamento do DNA. Resultado: impede o enrolamento da hélice de DNA na forma superespiralada.",
    "Sulfas":
      "A sulfa é um análogo do PABA: compete com ele e inibe a síntese do ácido di-hidrofólico. A trimetoprima inibe a di-hidrofolato redutase, que transforma o ácido di-hidrofólico em tetra-hidrofólico. As duas atuam em etapas diferentes da formação do ácido tetra-hidrofólico, necessário para o DNA e o RNA bacterianos.",

    "Expectorantes reflexos":
      "Estimula as terminações vagais (parassimpático), aumentando a produção de muco pelas células. Resultado: o muco é expelido.",
    "Antitussígenos":
      "Age no SNC, inibindo as respostas do centro da tosse aos estímulos que chegam.",
    "Descongestionantes":
      "Antagonista dos receptores H1 da histamina, que participa da broncoconstrição e da tosse.",
    "Anti-inflamatório inalatório":
      "Corticoide de uso inalatório: inibe a fosfolipase A2, bloqueando a cascata do ácido aracdônico (COX e LOX).",

    "Adsorventes":
      "Substância com forças eletrostáticas que atrai outras substâncias e as fixa em sua superfície. Retém agentes irritantes e tóxicos, impedindo o contato com a mucosa e a absorção.",
    "Antifiséticos":
      "Dificulta a formação de espuma nos líquidos digestivos: impede a formação de bolhas e rompe as já formadas, favorecendo a eliminação dos gases.",
    "Antiespasmódico":
      "Antagonista muscarínico (receptor M3). Resultado: diminuição da motilidade.",

    "Diuréticos de alça":
      "Inibe o cotransportador Na-K-2Cl (bomba NKCC2) no ramo ascendente da alça de Henle: Na+, K+ e Cl- não são reabsorvidos e o transporte de Ca+ e Mg+ é afetado. A água segue o sódio por osmose e é excretada na urina.",
    "Tiazídicos":
      "Bloqueia o transportador NCC, que reabsorve Na+ e Cl- no túbulo contorcido distal. Mais Na+ chega ao ducto coletor, aumenta a troca pela bomba de Na/K e o K+ é perdido.",
    "Poupadores de potássio":
      "Análogo da progesterona que bloqueia a ação da aldosterona no final do túbulo distal e início do ducto coletor. Elimina sódio sem perder potássio.",
    "Osmóticos":
      "Não é reabsorvido: fica no filtrado renal e aumenta a osmolaridade, fazendo vir mais água para diluir.",

    "Digitálicos":
      "Inibe a enzima Na+/K+ ATPase da célula cardíaca. Sobra Na+ dentro da célula, que é trocado por Ca+. O aumento do Ca intracelular aumenta a intensidade da contração: efeito inotrópico positivo.",
    "Aminas simpaticomiméticas":
      "Ocupa os receptores beta 1-adrenérgicos do coração. Resultado: aumento da contratilidade do miocárdio (inotrópico positivo).",
  },

  grupo: {
    "AINEs|Coxibes (inibidores seletivos de COX 2)":
      "Inibidor seletivo da COX 2, a enzima induzida pelo processo inflamatório, poupando a COX 1 fisiológica.",
    "AINEs|Inibidores da ciclo-oxigenase com fraca ação anti-inflamatória":
      "Inibidor da ciclo-oxigenase com fraca ação anti-inflamatória.",
    "AINEs|Outros AINEs":
      "A aula classifica como \"outros AINEs\" e não detalha o mecanismo de ação.",

    "Antitussígenos|Narcóticos":
      "Agente narcótico: age no SNC, inibindo as respostas do centro da tosse aos estímulos que chegam.",
    "Antitussígenos|Não narcóticos":
      "Agente não narcótico: age no SNC, inibindo as respostas do centro da tosse aos estímulos que chegam.",

    "Broncodilatadores|Agonistas beta-adrenérgicos": MEC_BETA2,
    "Broncodilatadores|Metilxantinas":
      "Inibição competitiva da fosfodiesterase nucleotídio-cíclica. Aumenta o cAMP, estimula a proteinoquinase e inibe uma enzima da cadeia leve da miosina. Resultado: broncodilatação. Também diminui mediadores da inflamação nas vias aéreas.",
    "Broncodilatadores|Anticolinérgicos":
      "Antagoniza o efeito da acetilcolina nos receptores muscarínicos. Resultado: broncodilatação.",

    "Bloqueadores da secreção de HCl|Antagonistas H2":
      "Antagonista dos receptores H2 da histamina na célula parietal. Sem o estímulo da histamina, a bomba de prótons secreta menos HCl.",
    "Bloqueadores da secreção de HCl|Inibidor da bomba de prótons":
      "Bloqueia a bomba de prótons da célula parietal, que produz o HCl. Resultado: menor secreção de ácido.",
    "Bloqueadores da secreção de HCl|Protetor de mucosa":
      "Liga-se ao exsudato do tecido lesionado, formando uma barreira protetora na mucosa. Acredita-se que também estimula a produção de prostaglandina, aumentando o muco.",

    "Catárticos|Emolientes ou lubrificantes":
      "Amolece as fezes, impedindo a sua dessecação.",
    "Catárticos|Osmóticos ou salinos":
      "Exerce atividade osmótica no lúmen intestinal: atrai água para a região e distende as fibras musculares lisas. Resultado: aumento do peristaltismo.",

    "Vasodilatadores|De emergência (fornecem óxido nítrico)": MEC_NO,
    "Vasodilatadores|Inibidores da ECA": MEC_ECA,

    "Antiarrítmicos|Classe I: bloqueadores de canais de Na+":
      "Bloqueia os canais de Na+. Age nas células do marca-passo, principalmente nas ectópicas, diminuindo a excitabilidade e a velocidade de condução. Resultado: estabiliza a membrana miocárdica.",
    "Antiarrítmicos|Classe II: betabloqueadores":
      "Bloqueia a ligação da epinefrina e da norepinefrina aos receptores beta-adrenérgicos. Diminui a atividade do nó sinoatrial e aumenta o tempo de condução atrioventricular.",
    "Antiarrítmicos|Classe III: bloqueadores de canais de K+":
      "Bloqueia os canais de K+, prolongando o potencial de ação e aumentando o período refratário. Resultado: condução prolongada nos nós sinusal e atrioventricular.",
    "Antiarrítmicos|Classe IV: bloqueadores de canais de Ca+":
      "Bloqueia os canais de Ca+. Diminui a frequência sinusal, prolonga o período refratário e diminui a condução pelo nó AV. Também é anti-hipertensivo.",
  },

  farmaco: {
    "Dipirona (metamizol)":
      "Inibidor da ciclo-oxigenase com fraca ação anti-inflamatória. Na febre, atua no hipotálamo, onde os pirógenos elevam o limiar de temperatura.",
    "Amoxicilina + ácido clavulânico":
      MEC_BETALACTAMICO + " O ácido clavulânico inibe as betalactamases, que inativariam a amoxicilina.",
    "Cloranfenicol":
      "Inibe a síntese proteica ligando-se à subunidade 50S do ribossomo, perto do sítio de ligação dos macrolídeos.",
    "Sotalol":
      "Bloqueia os canais de K+ e também os receptores beta 1 e 2. Prolonga o potencial de ação e aumenta o período refratário do miocárdio no átrio e no ventrículo.",
    "Amiodarona":
      "Bloqueia os canais de K+ e, em menor grau, os de Na+. Prolonga o potencial de ação e aumenta o período refratário.",
    "Propranolol":
      "Betabloqueador adrenérgico não seletivo: bloqueia receptores beta 1 e beta 2. Diminui a atividade do nó sinoatrial e aumenta o tempo de condução atrioventricular.",
    "Atenolol":
      "Bloqueador beta 1-adrenérgico seletivo. Diminui a atividade do nó sinoatrial e aumenta o tempo de condução atrioventricular.",

    "Bromexina":
      "Sugere-se que aumenta a função lisossômica: as enzimas lisossômicas hidrolisam as fibras de mucopolissacarídeos do catarro. Resultado: redução da viscosidade.",
    "N-acetilcisteína":
      "Interage com as pontes dissulfídricas das mucoproteínas, deixando o muco mais fluido.",

    "Vitaminas do complexo B":
      "A aula cita como estimulante de apetite e não detalha o mecanismo de ação.",
    "Buclizina":
      "Bloqueia o receptor H1 da histamina. No SNC, a histamina participa do estado de vigília e da regulação do apetite.",
    "Ciproeptadina":
      "Antagonista do receptor H1 da histamina e do receptor 5-HT (serotonina). Resultado: estímulo do apetite.",
    "Mirtazapina":
      "Antagonista dos receptores 5-HT2 e 5-HT3 (serotonina) e dos receptores alfa 2-adrenérgicos. O bloqueio alfa 2 aumenta a liberação de noradrenalina e a neurotransmissão serotoninérgica. Resultado: estímulo do apetite.",
    "Capromorelina":
      "Agonista seletivo do receptor de grelina: estímulo direto do centro da fome no hipotálamo, desencadeando o comportamento de busca por comida.",
    "Pró-cinéticos|Metoclopramida": MEC_METOCLOPRAMIDA,
    "Antieméticos|Metoclopramida":
      "Antagonista do receptor D2 (dopamina) na zona de disparo quimiorreceptora. " + MEC_METOCLOPRAMIDA,
    "Domperidona":
      "Antagonista dopaminérgico (D2), semelhante à metoclopramida, porém sem atividade colinérgica. A dopamina reduz a motilidade; ao bloqueá-la, a motilidade aumenta.",
    "Dimenidrinato":
      "Antagonista do receptor H1 da histamina, presente no sistema vestibular e no centro do vômito.",
    "Ondansetrona":
      "Antagonista do receptor 5-HT3 (serotonina), presente no TGI (vago), na zona de disparo quimiorreceptora e no centro do vômito.",
    "Maropitant":
      "Antagonista do receptor NK1, presente no centro do vômito e na zona de disparo quimiorreceptora.",

    "Noradrenalina":
      "Agonista dos receptores alfa e beta. Beta: aumenta o inotropismo (ativação da adenilciclase). Alfa: vasoconstrição (ativação da fosfolipase C).",
    "Dobutamina":
      "Ocupa os receptores beta 1-adrenérgicos, aumentando a contração cardíaca. Não ativa receptores dopaminérgicos.",
    "Dopamina":
      "Ocupa os receptores beta 1-adrenérgicos, aumentando a contração cardíaca. Em baixas doses, faz vasodilatação renal. Não atravessa a barreira hematoencefálica.",
    "Pimobendan":
      "Inotropismo positivo: aumenta a interação do Ca com a troponina C, melhorando a eficácia contrátil. Vasodilatação: inibe a fosfodiesterase V (PDE5) dos vasos, reduzindo a pré e a pós-carga.",
    "Milrinona":
      "Inodilatador: aumenta a contratilidade miocárdica e faz vasodilatação arteriolar importante. A aula não detalha o alvo molecular.",
    "Anrinona":
      "Inodilatador: aumenta a contratilidade miocárdica e faz vasodilatação arteriolar importante. A aula não detalha o alvo molecular.",
    "Nitroglicerina":
      "Venodilatador de ação direta. " + MEC_NO,
    "Hidralazina":
      "Aumenta a concentração de prostaciclina (PGI2) no sistema arteriolar, relaxando a musculatura lisa. Resultado: menor resistência vascular periférica e aumento do débito cardíaco na ICC.",
    "Anlodipino":
      "Bloqueador dos canais de Ca da musculatura lisa vascular arteriolar. Resultado: relaxamento, menor resistência vascular periférica e queda da pressão arterial.",
    "Prazosina":
      "Antagonista dos receptores alfa 1-adrenérgicos da musculatura lisa dos vasos. Resultado: relaxamento, queda da pressão arterial e aumento do débito cardíaco.",
    "Sildenafila":
      "Inibidor da fosfodiesterase V, muito presente no pulmão. Aumenta o cGMP. Resultado: vasodilatação pulmonar.",
    "Captopril": MEC_ECA + " É um medicamento ativo.",
    "Outros agentes|Atropina":
      "Antagonista competitivo dos receptores muscarínicos: bloqueia a ação da acetilcolina nos locais parassimpáticos. Resultado: aumento da frequência cardíaca.",
    "Outros agentes|Terbutalina":
      "Agonista adrenérgico dos receptores beta 2, mas não é beta-seletiva: também estimula os receptores beta 1 do coração (efeito cardioestimulador).",
    "Broncodilatadores|Terbutalina":
      MEC_BETA2 + " Não é beta-seletiva: também estimula os receptores beta 1 do coração.",
  },
};

function mecanismoDe(f, g, c) {
  const M = MECANISMOS;
  return (
    M.farmaco[c.nome + "|" + f.nome] ||
    M.farmaco[f.nome] ||
    (g.nome && M.grupo[c.nome + "|" + g.nome]) ||
    M.classe[c.nome] ||
    ""
  );
}
