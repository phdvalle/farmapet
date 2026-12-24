/*
  Via e concentração pesquisadas em bulas publicadas na internet (não vêm das aulas).
  Cada item guarda a página de origem em `fonte`. Gerado automaticamente.
*/
const BULAS = {
  "Hidrocortisona": {
    "via": "IV ou IM (injetável)",
    "conc": "Succinato sódico de hidrocortisona (Blau), Gliocort, Cortisonal: pó para solução injetável em frasco-ampola de 100 mg e 500 mg",
    "fonte": "https://blau.com/media/leaflet/37c2c4fb-083e-41d5-98ed-a419bdb65225-d1773608-840b-4fa3-a414-8ca2fbb8217b/Hidroc_tnsobhK.pdf",
    "uso": "humano"
  },
  "Prednisolona": {
    "via": "VO",
    "conc": "Prediderm (Ourofino): comprimidos de 5 mg e 20 mg; Preditabs: comprimidos de 5 mg",
    "fonte": "https://ourofino.com/wp-content/uploads/2024/07/BUL_50006748_50006750_0525_OF00_KIT_PREDIDERM_5MG-VD.pdf",
    "uso": "veterinário"
  },
  "Prednisona": {
    "via": "VO",
    "conc": "Meticorten Veterinário (MSD Saúde Animal): comprimidos de 5 mg e 20 mg",
    "fonte": "https://consultaremedios.com.br/meticorten-mds-saude-animal/bula",
    "uso": "veterinário"
  },
  "Metilprednisolona": {
    "via": "IM, intra-articular (intrassinovial) ou intralesional (Depo-Medrol; não usar IV); IV ou IM (Solu-Medrol)",
    "conc": "Depo-Medrol (acetato): suspensão injetável 40 mg/mL, frasco-ampola de 2 mL; Solu-Medrol (succinato sódico): pó injetável 40 mg, 125 mg, 500 mg e 1 g",
    "fonte": "https://www.pfizer.com.br/files/Depo_Medrol_Profissional_de_Saude_29.pdf",
    "uso": "humano"
  },
  "Triancinolona": {
    "via": "Intra-articular (Triancil); tópico bucal (Omcilon-A Orabase)",
    "conc": "Triancil (hexacetonida): suspensão injetável 20 mg/mL; Omcilon-A Orabase (acetonida): pomada bucal 1 mg/g",
    "fonte": "https://consultaremedios.com.br/triancil/bula",
    "uso": "humano"
  },
  "Dexametasona": {
    "via": "VO (comprimidos); IV, IM ou intra-articular (injetável)",
    "conc": "Azium (MSD Saúde Animal): comprimidos de 0,5 mg; Isacort (Pearson): solução injetável 2 mg/mL, frasco-ampola de 10 mL",
    "fonte": "https://bula.com.br/azium-mds-saude-animal-para-caes-e-gatos",
    "uso": "veterinário"
  },
  "Betametasona": {
    "via": "VO (comprimidos e elixir); IM, intra-articular ou intralesional (Celestone Soluspan)",
    "conc": "Celestone: comprimidos de 0,5 mg e 2 mg; elixir 0,1 mg/mL; Celestone Soluspan: suspensão injetável 3 mg/mL + 3,945 mg/mL (acetato + fosfato dissódico), ampola de 1 mL",
    "fonte": "https://bula.com.br/celestone",
    "uso": "humano"
  },
  "Iodeto de potássio": {
    "via": "VO",
    "conc": "Xarope de iodeto de potássio 20 mg/mL (100 mg/5 mL); Xarope Santo Antonio: 10 mg/mL",
    "fonte": "https://www.tuasaude.com/iodeto-de-potassio/",
    "uso": "humano"
  },
  "Guaifenesina": {
    "via": "VO",
    "conc": "Xarope 13,33 mg/mL (200 mg/15 mL): Glyteol, Frenotosse, Guaifenesina EMS, em frascos de 100 a 200 mL",
    "fonte": "https://consultaremedios.com.br/glyteol/bula",
    "uso": "humano"
  },
  "Bromexina": {
    "via": "VO; inalatória (gotas)",
    "conc": "Bisolvon: xarope infantil 4 mg/5 mL (0,8 mg/mL) e adulto 8 mg/5 mL (1,6 mg/mL), frasco de 120 mL; gotas 2 mg/mL",
    "fonte": "https://consultaremedios.com.br/bisolvon/bula",
    "uso": "humano"
  },
  "N-acetilcisteína": {
    "via": "VO",
    "conc": "Fluimucil: xarope 20 mg/mL (pediátrico) e 40 mg/mL (adulto), frasco de 120 mL; granulado em envelopes de 100 mg, 200 mg e 600 mg",
    "fonte": "https://consultaremedios.com.br/fluimucil/bula",
    "uso": "humano"
  },
  "Codeína": {
    "via": "VO",
    "conc": "Codein (Cristália): comprimidos de 30 mg e 60 mg; solução oral 3 mg/mL, frasco de 120 mL",
    "fonte": "https://www.cristalia.com.br/index.php/produto/72/bula-paciente",
    "uso": "humano"
  },
  "Butorfanol": {
    "via": "IV (bula brasileira, equinos)",
    "conc": "Torbugesic (Zoetis): solução injetável 10 mg/mL de butorfanol base, frasco de 10 mL",
    "fonte": "https://www2.zoetis.com.br/produtos/torbugesic",
    "uso": "veterinário"
  },
  "Dextrometorfano": {
    "via": "VO",
    "conc": "Bisoltussin: xarope 2 mg/mL, frasco de 120 mL; Benalet TSC: xarope 15 mg/5 mL (3 mg/mL), frasco de 120 mL",
    "fonte": "https://consultaremedios.com.br/bisoltussin/bula",
    "uso": "humano"
  },
  "Salbutamol": {
    "via": "Inalatória (spray e nebulização); VO (xarope e comprimidos); IV, IM ou SC (injetável)",
    "conc": "Aerolin (GSK): spray 100 mcg/dose (200 doses); solução para nebulização 5 mg/mL; xarope 0,4 mg/mL (2 mg/5 mL); comprimidos de 2 mg e 4 mg; injetável 0,5 mg/mL",
    "fonte": "https://br.gsk.com/media/5wtj4ekh/aerolin-spray.pdf",
    "uso": "humano"
  },
  "Terbutalina": {
    "via": "VO (xarope); SC ou infusão IV (injetável)",
    "conc": "Bricanyl: xarope de 0,3 mg/mL; sulfato de terbutalina genérico (Fresenius Kabi): injetável de 0,5 mg/mL, ampola de 1 mL",
    "fonte": "https://bula.com.br/original/bricanyl-broncodilatador",
    "uso": "humano"
  },
  "Clembuterol": {
    "via": "VO",
    "conc": "Pulmonil (Vetnil): gel oral com cloridrato de clembuterol 2 mg/100 g, frasco de 480 g (500 mL)",
    "fonte": "https://bula.com.br/pulmonil-vetnil",
    "uso": "veterinário"
  },
  "Teofilina": {
    "via": "VO",
    "conc": "Teolong (Abbott): cápsulas de liberação prolongada de 100 mg e 200 mg",
    "fonte": "https://dam.abbott.com/pt-br/documents/pdfs/nossas-bulas/t/BU-07-Teolong-paciente-FINAL.pdf",
    "uso": "humano"
  },
  "Aminofilina": {
    "via": "VO (comprimidos); IV (injetável)",
    "conc": "Aminofilina (genéricos, ex.: Teuto): comprimidos de 100 mg e 200 mg; solução injetável 24 mg/mL, ampola de 10 mL",
    "fonte": "https://drconsulta.com/conteudo/aminofilina-injetavel-teuto-bula/",
    "uso": "humano"
  },
  "Atropina": {
    "via": "IV, IM ou SC",
    "conc": "Sulfato de atropina (Hipolabor, Hytropin, Atropion): injetável de 0,25 mg/mL e 0,5 mg/mL, ampola de 1 mL",
    "fonte": "https://bula.com.br/sulfato-de-atropina-hipolabor",
    "uso": "humano"
  },
  "Clorfeniramina": {
    "via": "VO",
    "conc": "Polaramine (dexclorfeniramina): comprimidos de 2 mg; drágeas Repetabs de 6 mg; solução oral 0,4 mg/mL (2 mg/5 mL), frasco de 120 mL; gotas 2,8 mg/mL",
    "fonte": "https://consultaremedios.com.br/polaramine/bula",
    "uso": "humano"
  },
  "Fluticasona": {
    "via": "Inalatória (por via oral)",
    "conc": "Flixotide Spray (GSK): aerossol 50 mcg/dose (120 doses) e 250 mcg/dose (60 doses)",
    "fonte": "https://br.gsk.com/media/8264/flixotide-spray.pdf",
    "uso": "humano"
  },
  "Acetazolamida": {
    "via": "VO",
    "conc": "Diamox: comprimidos de 250 mg",
    "fonte": "https://consultaremedios.com.br/bula/diamox",
    "uso": "humano"
  },
  "Furosemida": {
    "via": "VO (comprimidos); IV ou IM (injetável)",
    "conc": "Furolisin (Vetnil, cães e gatos): comprimidos de 10 mg, 20 mg e 40 mg; Lasix (humano): comprimidos de 40 mg e ampola de 20 mg",
    "fonte": "https://bula.com.br/furolisin-para-caes-e-gatos-vetnil",
    "uso": "veterinário"
  },
  "Torasemida": {
    "via": "VO",
    "conc": "UpCard (cães): comprimidos de 0,75 mg, 3 mg e 7,5 mg",
    "fonte": "https://bula.com.br/upcard-para-caes",
    "uso": "veterinário"
  },
  "Hidroclorotiazida": {
    "via": "VO",
    "conc": "Clorana: comprimidos de 25 mg e 50 mg",
    "fonte": "https://bula.com.br/clorana",
    "uso": "humano"
  },
  "Espironolactona": {
    "via": "VO",
    "conc": "Aldactone (Pfizer): comprimidos de 25 mg, 50 mg e 100 mg",
    "fonte": "https://www.pfizer.com.br/files/Aldactone_Profissional_de_Saude_24.pdf",
    "uso": "humano"
  },
  "Manitol": {
    "via": "IV",
    "conc": "Manitol 20% (Fresenius Kabi, Baxter, Halex Istar): solução injetável 200 mg/mL, frasco ou bolsa de 250 mL",
    "fonte": "https://bula.com.br/original/manitol-20",
    "uso": "humano"
  },
  "Aceclofenaco": {
    "via": "VO (comprimido); tópica (creme)",
    "conc": "Proflam: comprimidos revestidos de 100 mg; creme 15 mg/g (bisnaga 30 g)",
    "fonte": "https://eurofarma.com.br/produtos/bulas/healthcare/pt/bula-proflam-creme.pdf",
    "uso": "humano"
  },
  "Cetorolaco": {
    "via": "Sublingual (comprimido); oftálmica (colírio)",
    "conc": "Toragesic: comprimidos sublinguais de 10 mg; Toragesic Ofta: solução oftálmica 5 mg/mL",
    "fonte": "https://www.drogasil.com.br/bulas/toragesic",
    "uso": "humano"
  },
  "Diclofenaco": {
    "via": "IM (injetável)",
    "conc": "Diclofenaco 50 (Ourofino): solução injetável 50 mg/mL (5 g de diclofenaco sódico/100 mL)",
    "fonte": "https://www.ourofinosaudeanimal.com/produtos/downloads/1173",
    "uso": "veterinário"
  },
  "Indometacina": {
    "via": "VO",
    "conc": "Indocid: cápsulas de 25 mg e 50 mg",
    "fonte": "https://consultaremedios.com.br/indocid/bula",
    "uso": "humano"
  },
  "Flunixino meglumina": {
    "via": "VO (comprimidos, cães); IM ou IV (injetável, grandes animais)",
    "conc": "Aplonal (König): comprimidos de 5 mg e 20 mg para cães; Flunixin (Chemitec): comprimidos de 5 mg para cães e injetável para bovinos, suínos e equinos",
    "fonte": "https://bula.com.br/aplonal-para-caes",
    "uso": "veterinário"
  },
  "Ibuprofeno": {
    "via": "VO",
    "conc": "Advil: comprimidos revestidos de 200 mg e cápsulas moles de 400 mg; Alivium: comprimidos de 400 mg, suspensão 30 mg/mL e gotas 50 mg/mL e 100 mg/mL",
    "fonte": "https://consultaremedios.com.br/alivium-comprimido/bula",
    "uso": "humano"
  },
  "Carprofeno": {
    "via": "VO (comprimidos); IV ou SC (injetável)",
    "conc": "Carproflan (Agener União): comprimidos palatáveis de 25 mg, 75 mg e 100 mg; Rimadyl injetável: 50 mg/mL",
    "fonte": "https://bula.com.br/carproflan-para-caes-agener-uniao",
    "uso": "veterinário"
  },
  "Flurbiprofeno": {
    "via": "Oftálmica (colírio); transdérmica (adesivo)",
    "conc": "Ocufen: solução oftálmica 0,3 mg/mL (0,03%); Targus Lat: adesivo transdérmico de 40 mg",
    "fonte": "https://consultaremedios.com.br/ocufen/bula",
    "uso": "humano"
  },
  "Cetoprofeno": {
    "via": "VO (comprimidos); IV ou IM (injetável 10%, grandes animais)",
    "conc": "Ketofen (Ceva): comprimidos de 5 mg e 20 mg para cães e gatos; Ketofen 10% injetável (100 mg/mL) para bovinos, equinos e suínos; Ketoprofeno 1% (Dechra) injetável 10 mg/mL para cães e gatos, frasco de 10 mL",
    "fonte": "https://consultaremedios.com.br/ketofen-para-caes-e-gatos/bula",
    "uso": "veterinário"
  },
  "Loxoprofeno sódico": {
    "via": "VO",
    "conc": "Loxonin: comprimidos de 60 mg",
    "fonte": "https://daiichisankyo.com.br/wp-content/uploads/2022/09/100625-bula-loxonin-profissional.pdf",
    "uso": "humano"
  },
  "Naproxeno": {
    "via": "VO",
    "conc": "Flanax (naproxeno sódico): comprimidos revestidos de 275 mg e 550 mg",
    "fonte": "https://www.drogasil.com.br/bulas/flanax",
    "uso": "humano"
  },
  "Ácido flufenâmico": {
    "via": "Tópica",
    "conc": "Mobilisin Composto: pomada com 30 mg/g de ácido flufenâmico (+ polissulfato de mucopolissacarídeo 2 mg/g e salicilato de etilenoglicol 26,4 mg/g), bisnaga de 40 g",
    "fonte": "https://www.bulas.med.br/p/laboratorios/bula/3101/mobilisin+composto.htm",
    "uso": "humano"
  },
  "Ácido mefenâmico": {
    "via": "VO",
    "conc": "Ponstan: comprimidos de 500 mg",
    "fonte": "https://www.pfizer.com.br/files/Ponstan_Profissional_de_Saude_21.pdf",
    "uso": "humano"
  },
  "Ácido acetilsalicílico": {
    "via": "VO",
    "conc": "AAS: comprimidos de 500 mg (adulto) e 100 mg (infantil); AAS Protect: comprimidos gastrorresistentes de 100 mg",
    "fonte": "https://www.saudedireta.com.br/catinc/drugs/bulas/aas.pdf",
    "uso": "humano"
  },
  "Ácido salicílico": {
    "via": "Tópica",
    "conc": "Pomada Saralogo (veterinária): ácido salicílico 2% (+ sulfanilamida 4% e óxido de zinco 22%); Sebotrat S e Sebotrat O (Agener União): shampoos com ácido salicílico (concentração não vista); Salisoap (humano): shampoo com 3 g de ácido salicílico + 10 g de enxofre/100 mL",
    "fonte": "https://bula.com.br/pomada-saralogo-para-caes-e-gatos",
    "uso": "veterinário"
  },
  "Piroxicam": {
    "via": "VO (cápsula, comprimidos); retal (supositório); IM (injetável); tópica (gel)",
    "conc": "Feldene: cápsulas de 20 mg; comprimidos solúveis e de dissolução instantânea (SL) de 20 mg; supositórios de 20 mg; injetável 40 mg/2 mL (20 mg/mL); gel 0,5%",
    "fonte": "https://www.drogasil.com.br/bulas/feldene",
    "uso": "humano"
  },
  "Tenoxicam": {
    "via": "VO",
    "conc": "Tilatil: comprimidos revestidos de 20 mg",
    "fonte": "https://www.viatris.com/-/media/project/common/viatris/pdf/brazil/leaflets_legacy_myl_brazil/tilatil_bula_profissional_de_saude.pdf",
    "uso": "humano"
  },
  "Meloxicam": {
    "via": "VO (comprimidos); SC, IM ou IV em cães e SC em gatos (injetável)",
    "conc": "Maxicam (Ourofino): comprimidos de 0,5 mg (cães e gatos) e 2 mg (cães); injetável 0,2% (2 mg/mL)",
    "fonte": "https://bula.com.br/maxicam-injetavel-ourofino",
    "uso": "veterinário"
  },
  "Nimesulida": {
    "via": "VO",
    "conc": "Nisulid (Aché): comprimidos dispersíveis de 100 mg e gotas 50 mg/mL; genéricos: suspensão oral 10 mg/mL e granulado 100 mg/envelope",
    "fonte": "https://www.ache.com.br/wp-content/uploads/application/pdf/Nisulid-gotas_VP-01.CNPJ_.pdf",
    "uso": "humano"
  },
  "Celecoxibe": {
    "via": "VO",
    "conc": "Celebra: cápsulas de 100 mg e 200 mg",
    "fonte": "https://www.viatris.com/-/media/project/common/viatris/pdf/brazil/leaflets_legacy_myl_brazil/celebra_celcap_27_bula_profissional_net.pdf",
    "uso": "humano"
  },
  "Etoricoxibe": {
    "via": "VO",
    "conc": "Arcoxia: comprimidos revestidos de 60 mg e 90 mg",
    "fonte": "https://bula.com.br/original/arcoxia",
    "uso": "humano"
  },
  "Firocoxibe": {
    "via": "VO",
    "conc": "Previcox: comprimidos mastigáveis de 57 mg e 227 mg (cães)",
    "fonte": "https://www.cobasi.com.br/previcox-57mg-10-comprimidos-3328286/p",
    "uso": "veterinário"
  },
  "Cimicoxibe": {
    "via": "VO",
    "conc": "Cimalgex (Vetoquinol): comprimidos mastigáveis de 8 mg, 30 mg e 80 mg (cães)",
    "fonte": "https://www.cobasi.com.br/m/cimalgex",
    "uso": "veterinário"
  },
  "Mavacoxibe": {
    "via": "VO",
    "conc": "Trocoxil (Zoetis): comprimidos mastigáveis para cães de 6 mg, 20 mg e 75 mg (lojas brasileiras); bula europeia lista também 30 mg e 95 mg",
    "fonte": "https://www.petz.com.br/trocoxil",
    "uso": "veterinário"
  },
  "Robenacoxibe": {
    "via": "VO (comprimidos)",
    "conc": "Onsior (Elanco): comprimidos de 6 mg para gatos; comprimidos de 10 mg, 20 mg e 40 mg para cães",
    "fonte": "https://bula.com.br/onsior-elanco",
    "uso": "veterinário"
  },
  "Paracetamol (acetaminofeno)": {
    "via": "VO",
    "conc": "Tylenol: comprimidos revestidos de 500 mg e 750 mg; solução oral em gotas 200 mg/mL",
    "fonte": "https://www.drogasil.com.br/bulas/tylenol-500-20",
    "uso": "humano"
  },
  "Dipirona (metamizol)": {
    "via": "VO (gotas); IV ou IM (injetável)",
    "conc": "D-500 (Zoetis): injetável 500 mg/mL; Algivet Pet (Vetnil): injetável, frasco de 50 mL; Dipirona Biovet: gotas 500 mg/mL (50 g/100 mL), frasco de 20 mL",
    "fonte": "https://bula.com.br/dipirona-biovet-para-caes-e-gatos",
    "uso": "veterinário"
  },
  "DMSO": {
    "via": "Tópica (gel); injetável (Dimesol, equinos)",
    "conc": "DM-Gel (Vetnil): gel com 67,474 g de DMSO/100 g (+ dexametasona 110 mg e lidocaína 1 g/100 g), pote de 300 g ou bisnaga de 50 g; Dimesol (Sespo/Ceva): DMSO injetável para equinos",
    "fonte": "https://www.cobasi.com.br/anti-inflamatorio-dm-gel-vetnil-3766380/p?idsku=766380",
    "uso": "veterinário"
  },
  "Glicosaminoglicanos": {
    "via": "VO (comprimidos); injetável (via não vista)",
    "conc": "Condroton (Vetnil): comprimidos de 500 mg e 1000 mg (cães; sulfato de condroitina A 20 g + glucosamina 30 g por 100 g); Condroton injetável: 7,5 g de sulfato de condroitina A + 7,5 g de sulfato de glucosamina por 100 mL, frasco de 10 mL (cães e gatos)",
    "fonte": "https://www.cobasi.com.br/condroton-60-comprimidos-vetnil-3940828/p",
    "uso": "veterinário"
  },
  "Eritromicina": {
    "via": "VO",
    "conc": "Estolato de eritromicina (genérico, Prati-Donaduzzi): comprimidos de 500 mg; suspensão oral de 25 mg/mL e 50 mg/mL",
    "fonte": "https://consultaremedios.com.br/estolato-de-eritromicina-prati-donaduzzi/bula",
    "uso": "humano"
  },
  "Tilosina": {
    "via": "IM (injetável)",
    "conc": "Tylan 200 (Elanco): solução injetável com 200 mg/mL (20 g/100 mL), frascos de 50 e 100 mL",
    "fonte": "https://www.serbi.com.br/produtos-veterinarios/tylan-200-100-ml-elanco",
    "uso": "veterinário"
  },
  "Espiramicina": {
    "via": "VO",
    "conc": "Stomorgyl (Boehringer; espiramicina + metronidazol): Stomorgyl 2 = 150.000 UI + 25 mg por comprimido; Stomorgyl 10 = 750.000 UI + 125 mg; Stomorgyl 20 = 1.500.000 UI + 250 mg",
    "fonte": "https://www.farmaciadebicho.com.br/produtos/stomorgyl-10mg-20-comprimidos-boehringer-para-caes-e-gatos/",
    "uso": "veterinário"
  },
  "Azitromicina": {
    "via": "VO",
    "conc": "Azicox-2 (Ourofino; azitromicina + meloxicam): comprimidos com 50 mg de azitromicina + 0,5 mg de meloxicam e com 200 mg de azitromicina + 2 mg de meloxicam",
    "fonte": "https://www.ourofinopet.com/produtos/medicamentos/azicox-2/265",
    "uso": "veterinário"
  },
  "Claritromicina": {
    "via": "VO",
    "conc": "Klaricid (Abbott): grânulos para suspensão oral de 25 mg/mL e 50 mg/mL; Klaricid UD: comprimidos de liberação prolongada de 500 mg; genéricos: comprimidos revestidos de 250 e 500 mg",
    "fonte": "https://dam.abbott.com/pt-br/documents/pdfs/nossas-bulas/k/BU-16-KLARICID-SUSP-bula-profissional-final.pdf",
    "uso": "humano"
  },
  "Tilmicosina": {
    "via": "SC (exclusivamente)",
    "conc": "Micotil 300 (Elanco): solução injetável com 300 mg/mL (30 g/100 mL), frascos-ampola de 10 e 50 mL",
    "fonte": "https://agropecuaria.elanco.com/br/produtos/corte/micotil",
    "uso": "veterinário"
  },
  "Tulatromicina": {
    "via": "SC (bovinos); IM (suínos)",
    "conc": "Draxxin (Zoetis): solução injetável com 100 mg/mL (10 g/100 mL), frascos de 20, 50, 100, 250 e 500 mL",
    "fonte": "https://www.bulario.vet.br/2016/06/bula-draxxin-100-mgml-zoetis-industria.html",
    "uso": "veterinário"
  },
  "Clortetraciclina": {
    "via": "VO (na ração ou na água de bebida)",
    "conc": "Clortetraciclina 20 Premix (Desvet): 200 g/kg, para ração; Clortetraciclina Pó Solúvel (Desvet): 85 g/100 g, para água de bebida; Auropac MC: pó a 15%, para ração",
    "fonte": "https://desvet.com.br/assets/files/Fichas-Tecnicas-Clortetraciclina20Premix.pdf",
    "uso": "veterinário"
  },
  "Oxitetraciclina": {
    "via": "IM profunda ou SC (bovinos); IM (ovinos e caprinos); SC (suínos)",
    "conc": "Terramicina/LA (Zoetis): solução injetável com 200 mg/mL (20 g/100 mL), frascos de 20, 50, 100, 250 e 500 mL; Terramicina Solução Injetável (Zoetis): 5 g/100 mL",
    "fonte": "https://www.bulario.vet.br/2016/06/bula-terramicina-la-solucao-injetavel.html",
    "uso": "veterinário"
  },
  "Tetraciclina": {
    "via": "VO",
    "conc": "Cloridrato de tetraciclina (genéricos Prati-Donaduzzi, Medquímica, Teuto; Tetramed): cápsulas de 500 mg",
    "fonte": "https://consultaremedios.com.br/cloridrato-de-tetraciclina-prati-donaduzzi/bula",
    "uso": "humano"
  },
  "Doxiciclina": {
    "via": "VO",
    "conc": "Doxitrat (Agener União): comprimidos de 80 mg e 200 mg (hiclato de doxiciclina, equivalente a doxiciclina base)",
    "fonte": "https://agener.com.br/wp-content/uploads/2020/01/BU-DOXITRAT-80MG-E-200MG.pdf",
    "uso": "veterinário"
  },
  "Minociclina": {
    "via": "VO",
    "conc": "Cloridrato de minociclina (genérico Ranbaxy; Minociclina Iquego): comprimidos revestidos de 100 mg",
    "fonte": "https://consultaremedios.com.br/cloridrato-de-minociclina-ranbaxy/bula",
    "uso": "humano"
  },
  "Amicacina": {
    "via": "IM ou IV",
    "conc": "Sulfato de amicacina (genérico Teuto): solução injetável de 50 mg/mL e 250 mg/mL, ampolas de 2 mL (100 mg e 500 mg por ampola)",
    "fonte": "https://uploads.consultaremedios.com.br/drug_leaflet/Bula-Sulfato-de-Amicacina-Teuto-Paciente-Consulta-Remedios.pdf",
    "uso": "humano"
  },
  "Apramicina": {
    "via": "VO (misturada à ração)",
    "conc": "Apralan 100 Premix (Eli Lilly do Brasil/Elanco): 100 g de apramicina por kg (10 g/100 g), sacos de 2, 5 e 25 kg",
    "fonte": "https://www.bulario.vet.br/2016/06/bula-apralan-100-premix-eli-lilly-do.html",
    "uso": "veterinário"
  },
  "Canamicina": {
    "via": "IM; uso local por infusão uterina (diluída)",
    "conc": "Kanainjecto 250 (Fatec): solução injetável com 250 mg/mL de sulfato de canamicina, frascos de 50 mL",
    "fonte": "https://www.bulario.vet.br/2016/06/bula-kanainjecto-250-fatec-industria-de.html",
    "uso": "veterinário"
  },
  "Di-hidroestreptomicina": {
    "via": "IM profunda",
    "conc": "Penfort PPU (Ourofino; associação): por 100 mL, penicilina G procaína 10.000.000 UI + penicilina G benzatina 10.000.000 UI + di-hidroestreptomicina (sulfato) 20 g (200 mg/mL)",
    "fonte": "https://ourofino.com/aves-suinos/produto/penfort-ppu/",
    "uso": "veterinário"
  },
  "Espectinomicina": {
    "via": "IM",
    "conc": "Linco-Spectin Solução Estéril (Zoetis; associação): espectinomicina 100 mg/mL + lincomicina 50 mg/mL, frasco de 50 mL",
    "fonte": "https://www2.zoetis.com.br/content/pt/pages/Especies/Bovinos/Bulario/_assets/LincoSpectin.pdf",
    "uso": "veterinário"
  },
  "Espectinomicina + lincomicina": {
    "via": "IM (exclusivamente)",
    "conc": "Linco-Spectin Solução Estéril (Zoetis): lincomicina 50 mg/mL + espectinomicina 100 mg/mL, frasco-ampola de 50 mL; Spectomix Injetável (Farmabase): lincomicina 5% + espectinomicina 10%",
    "fonte": "https://www2.zoetis.com.br/content/pt/pages/Especies/Bovinos/Bulario/_assets/LincoSpectin.pdf",
    "uso": "veterinário"
  },
  "Estreptomicina": {
    "via": "IM (não aplicar por via IV)",
    "conc": "Estreptomax (Ourofino): frasco-ampola com 5 g de estreptomicina (sulfato) em pó + diluente de 15 mL; Estreptomicina Biofarm: 6,25 g de sulfato (= 5 g de base) + diluente de 20 mL",
    "fonte": "https://www.bulario.vet.br/2016/06/bula-estreptomax-ourofino-saude-animal.html",
    "uso": "veterinário"
  },
  "Gentamicina": {
    "via": "IM ou SC",
    "conc": "Gentatec (Chemitec): solução injetável com 40 mg/mL de gentamicina (sulfato), frascos de 50 e 100 mL",
    "fonte": "https://loja.centralveterinaria.com.br/produto/gentatec-injetavel-100ml-chemitec-1826",
    "uso": "veterinário"
  },
  "Neomicina": {
    "via": "VO",
    "conc": "Só em associações: Kaopek (Ibasa), pó para solução oral com 3,33 g de sulfato de neomicina por 100 g (= 2 g de neomicina base); Sulfamicina (Ibasa), solução oral com sulfadimetoxina + 0,80 g de sulfato de neomicina por 100 mL",
    "fonte": "https://www.bulario.vet.br/2016/06/bula-kaopek-laboratorio-ibasa-ltda.html",
    "uso": "veterinário"
  },
  "Clindamicina": {
    "via": "VO",
    "conc": "Oralguard (Cepav): comprimidos de 50 mg e 150 mg de clindamicina (cloridrato), caixas com 14 comprimidos",
    "fonte": "http://www.disprovel.com.br/uploads/produtos/ORALGUARD.pdf",
    "uso": "veterinário"
  },
  "Cloranfenicol": {
    "via": "VO (comprimidos); IV (injetável; a bula não recomenda a via IM)",
    "conc": "Quemicetina: comprimidos revestidos de 500 mg; Arifenicol injetável: frasco-ampola de 1 g",
    "fonte": "https://www.saudedireta.com.br/catinc/drugs/bulas/quemicetina.pdf",
    "uso": "humano"
  },
  "Estreptograminas": {
    "via": "VO (misturada à ração)",
    "conc": "Stafac 500 (Phibro): virginiamicina a 50% (500 g/kg), aditivo para ração, saco de 25 kg",
    "fonte": "https://phibromasterscience.com/produtos/stafac-500/",
    "uso": "veterinário"
  },
  "Metronidazol": {
    "via": "VO (comprimidos e suspensão); IV (bolsa para infusão, uso humano)",
    "conc": "Giardicid (Cepav; metronidazol + sulfadimetoxina): comprimidos com 50 mg + 50 mg e com 500 mg + 500 mg, suspensão oral com 50 mg + 50 mg por mL; Flagyl (uso humano): comprimidos revestidos de 250 e 400 mg e solução injetável de 5 mg/mL (bolsa de 100 mL = 500 mg)",
    "fonte": "https://bula.com.br/giardicid-para-caes-e-gatos-cepav",
    "uso": "veterinário"
  },
  "Enrofloxacino": {
    "via": "VO (comprimidos); IV ou SC (injetável)",
    "conc": "Baytril Flavour (Elanco): comprimidos palatáveis de 15, 50 e 150 mg; Baytril Injetável 5%, frasco de 10 mL",
    "fonte": "https://vetsmart.com.br/cg/produto/198/baytril%E9%82%83-flavour",
    "uso": "veterinário"
  },
  "Norfloxacino": {
    "via": "VO",
    "conc": "Norflagen (Agener União): comprimidos de 200 mg, blíster com 10 comprimidos",
    "fonte": "https://agener.com.br/wp-content/uploads/2020/03/4008309-Norflagen.pdf",
    "uso": "veterinário"
  },
  "Ciprofloxacino": {
    "via": "VO (comprimidos, uso humano); tópica ocular (colírio veterinário)",
    "conc": "Cipro (uso humano): comprimidos revestidos de 250 e 500 mg; Ciprovet Colírio (Labyes; ciprofloxacino + sulfato de condroitina A): ciprofloxacino a 0,3% (3 mg/mL), frasco de 5 mL",
    "fonte": "https://bula.com.br/original/cipro",
    "uso": "humano"
  },
  "Orbifloxacino": {
    "via": "VO (comprimidos); otológica (associação)",
    "conc": "Orbax (Intervet/MSD): comprimidos de 22,7 mg; suspensão otológica de orbifloxacino + furoato de mometasona + posaconazol: 244 µg de orbifloxacino por gota",
    "fonte": "https://mercado.ruralcentro.com.br/produtos/2103/orbax-frasco-10-comprimidos-intervet-schering-plough",
    "uso": "veterinário"
  },
  "Marbofloxacino": {
    "via": "VO",
    "conc": "Marbopet (Ceva): comprimidos palatáveis e sulcados de 27,5 mg e 82,5 mg, caixas com 10",
    "fonte": "https://vetsmart.com.br/cg/produto/894/marbopet",
    "uso": "veterinário"
  },
  "Ofloxacino": {
    "via": "VO (comprimidos); tópica ocular (colírio)",
    "conc": "Ofloxacino (Flogirax e genéricos): comprimidos revestidos de 200 e 400 mg; Oflox colírio: solução oftálmica a 0,3%, frasco de 5 mL",
    "fonte": "https://consultaremedios.com.br/flogirax/bula",
    "uso": "humano"
  },
  "Lomefloxacino": {
    "via": "VO",
    "conc": "Maxaquin (Pfizer): comprimidos revestidos de 400 mg",
    "fonte": "https://www.bulas.med.br/p/bulas-de-medicamentos/bula/4333/maxaquin.htm",
    "uso": "humano"
  },
  "Pefloxacino": {
    "via": "VO (comprimidos); injetável (ampolas)",
    "conc": "Peflacin (Sanofi): comprimidos de 400 mg; ampolas de 5 mL com 400 mg",
    "fonte": "https://www.bulas.med.br/p/bulas-de-medicamentos/bula/3296/peflacin.htm",
    "uso": "humano"
  },
  "Levofloxacino": {
    "via": "VO (comprimidos); IV (infusão lenta)",
    "conc": "Levofloxacino (Levaquin e genéricos): comprimidos revestidos de 250, 500 e 750 mg; solução para infusão de 5 mg/mL, bolsas de 100 mL (500 mg) e 150 mL (750 mg)",
    "fonte": "https://eurofarma.com.br/produtos/bulas/patient/pt/bula-levofloxacino-iv.pdf",
    "uso": "humano"
  },
  "Moxifloxacino": {
    "via": "VO (comprimidos); IV (infusão)",
    "conc": "Avalox (Bayer): comprimidos revestidos de 400 mg; solução para infusão de 400 mg/250 mL (1,6 mg/mL), bolsa de 250 mL",
    "fonte": "https://uploads.consultaremedios.com.br/drug_leaflet/pro/Bula-Avalox-Profissional-Consulta-Remedios.pdf",
    "uso": "humano"
  },
  "Sulfadiazina + trimetoprima": {
    "via": "VO",
    "conc": "Ibatrim Oral Cães e Gatos (Ibasa): suspensão com 200 mg de sulfadiazina + 40 mg de trimetoprima por mL (20 g + 4 g/100 mL), frascos de 20, 50 e 100 mL; Diaziprim (Syntec): suspensão oral na mesma concentração",
    "fonte": "https://www.bulario.vet.br/2016/08/bula-ibatrim-oral-caes-e-gatos.html",
    "uso": "veterinário"
  },
  "Sulfadimetoxina + ormetoprima": {
    "via": "VO",
    "conc": "Trissulfin SID (Ourofino): comprimido de 400 mg com 115 mg de sulfadimetoxina + 23 mg de ormetoprim; comprimido de 1600 mg com 460 mg + 92 mg",
    "fonte": "https://ourofino.com/caes-gatos/produto/trissulfin-sid/",
    "uso": "veterinário"
  },
  "Penicilina G cristalina": {
    "via": "IV ou IM (injetável)",
    "conc": "Aricilina (benzilpenicilina potássica): frasco-ampola de 5.000.000 UI; Cristalpen: frascos-ampola de 1, 5 e 10 milhões de UI. Em produto veterinário aparece só em associação: Pentabiótico Veterinário Pequeno Porte (300.000 UI de benzilpenicilina potássica por frasco)",
    "fonte": "https://www.bulas.med.br/bula/aricilina",
    "uso": "humano"
  },
  "Penicilina G procaína": {
    "via": "IM profunda (injetável)",
    "conc": "Pentabiótico Veterinário Pequeno Porte (Zoetis): frasco-ampola de 1,7 g com 300.000 UI de benzilpenicilina procaína + 600.000 UI de benzatina + 300.000 UI de potássica + 250 mg de diidroestreptomicina + 250 mg de estreptomicina, com 3 mL de diluente",
    "fonte": "https://www.zoetis.com.br/global-assets/private/7.-pentabiotico-pequeno-porte_1.pdf",
    "uso": "veterinário"
  },
  "Penicilina G benzatina": {
    "via": "IM profunda (injetável)",
    "conc": "Pentabiótico Veterinário Pequeno Porte (Zoetis): 600.000 UI de benzilpenicilina benzatina por frasco-ampola (associada a penicilina procaína, potássica e estreptomicinas); Pentabiótico Veterinário Grande Porte: 1.200.000 UI de benzatina por frasco",
    "fonte": "https://www.zoetis.com.br/global-assets/private/7.-pentabiotico-pequeno-porte_1.pdf",
    "uso": "veterinário"
  },
  "Penicilina V": {
    "via": "VO",
    "conc": "Pen-Ve-Oral (fenoximetilpenicilina potássica): comprimidos de 500.000 UI; pó para solução oral de 80.000 UI/mL",
    "fonte": "https://consultaremedios.com.br/pen-ve-oral/bula",
    "uso": "humano"
  },
  "Oxacilina": {
    "via": "IM ou IV (injetável)",
    "conc": "Oxacilil (oxacilina sódica): frasco-ampola com pó para solução injetável de 500 mg",
    "fonte": "https://www.bulas.med.br/bula/oxacilil-profissional",
    "uso": "humano"
  },
  "Ampicilina": {
    "via": "VO (suspensão oral); IM ou IV (injetável)",
    "conc": "Ampicilina Veterinária Injetável: frasco-ampola de 2 g + 10 mL de diluente; Ampicilina Veterinária Oral: frasco de 50 g de pó com 1,5 g de ampicilina anidra, para reconstituir com água",
    "fonte": "https://bula.com.br/ampicilina-para-caes-e-gatos",
    "uso": "veterinário"
  },
  "Amoxicilina": {
    "via": "VO",
    "conc": "Duprancil (amoxicilina tri-hidratada): pó para suspensão oral, 250 mg/5 mL após reconstituição, embalagens de 40 g e 100 g",
    "fonte": "https://consultaremedios.com.br/duprancil-para-caes-e-gatos/bula",
    "uso": "veterinário"
  },
  "Amoxicilina + ácido clavulânico": {
    "via": "VO",
    "conc": "Agemoxi CL (Agener União): comprimidos de 50 mg (40 mg de amoxicilina + 10 mg de ácido clavulânico) e 250 mg (200 mg + 50 mg); Synulox (Zoetis): comprimidos palatáveis de 50 mg e 250 mg; Silmox CL (Vansil): comprimidos de 50 mg e 150 mg",
    "fonte": "https://agener.com.br/wp-content/uploads/2020/03/4018330-Agemoxi-CL.pdf",
    "uso": "veterinário"
  },
  "Ticarcilina": {
    "via": "IV (infusão)",
    "conc": "Timentin (ticarcilina dissódica + clavulanato de potássio): frasco-ampola de 3,1 g (3 g de ticarcilina + 0,1 g de ácido clavulânico), pó para solução injetável",
    "fonte": "https://consultaremedios.com.br/timentin/bula",
    "uso": "humano"
  },
  "Piperacilina": {
    "via": "IV (exclusivamente)",
    "conc": "Tazocin (piperacilina sódica + tazobactam sódico): frasco-ampola de 4,5 g (4 g de piperacilina + 500 mg de tazobactam), pó liofilizado para solução injetável; genéricos de 4 g + 0,5 g",
    "fonte": "https://www.pfizer.com.br/files/Tazocin_Profissional_de_Saude_37.pdf",
    "uso": "humano"
  },
  "Cefalotina": {
    "via": "IM ou IV (injetável)",
    "conc": "Cefalotil e cefalotina sódica genérica: frasco-ampola com pó para solução injetável de 1 g",
    "fonte": "https://www.bulas.med.br/bula/cefalotil",
    "uso": "humano"
  },
  "Cefapirina": {
    "via": "Intrauterina (bovinos)",
    "conc": "Metricure (MSD Saúde Animal): seringa de 19 g de suspensão intrauterina com 500 mg de cefapirina (como benzatina)",
    "fonte": "https://www.msd-salud-animal.mx/offload-downloads/metricure-ficha-tecnica/",
    "uso": "veterinário"
  },
  "Cefazolina": {
    "via": "IM ou IV (injetável)",
    "conc": "Kefazol e Fazolon (cefazolina sódica): frasco-ampola com pó para solução injetável de 1 g",
    "fonte": "https://bula.com.br/original/kefazol",
    "uso": "humano"
  },
  "Cefadroxila": {
    "via": "VO",
    "conc": "Cefa-Cure (MSD Saúde Animal): comprimidos de 50 mg, 200 mg e 1000 mg; Cefa SID (Vansil): comprimidos de 110, 220, 440 e 660 mg; Microlex (Cepav): comprimidos de 50, 250 e 500 mg e suspensão oral",
    "fonte": "https://bula.com.br/cefa-cure-msd-saude-animal-para-caes-e-gatos",
    "uso": "veterinário"
  },
  "Cefalexina": {
    "via": "VO",
    "conc": "Rilexine (Virbac): comprimidos palatáveis de 75 mg, 300 mg e 600 mg; Celesporin (Ourofino): comprimidos de 600 mg; Cefex (Castel Pharma): comprimidos de 500 mg e 1000 mg e suspensão oral",
    "fonte": "https://consultaremedios.com.br/antibiotico-rilexine-para-caes-e-gatos/bula",
    "uso": "veterinário"
  },
  "Cefaclor": {
    "via": "VO",
    "conc": "Ceclor: suspensão oral de 250 mg/5 mL e 375 mg/5 mL (frascos de 80 mL ou 100 mL); Ceclor BD: comprimidos revestidos de liberação prolongada de 500 mg",
    "fonte": "https://bula.com.br/original/ceclor",
    "uso": "humano"
  },
  "Cefoxitina": {
    "via": "IV (injetável)",
    "conc": "Kefox e Cefton (cefoxitina sódica): frasco-ampola com pó para solução injetável de 1 g",
    "fonte": "https://consultaremedios.com.br/kefox/bula",
    "uso": "humano"
  },
  "Cefuroxima": {
    "via": "VO (axetilcefuroxima); IM ou IV (cefuroxima sódica injetável)",
    "conc": "Zinnat: comprimidos revestidos de 250 mg e 500 mg e pó para suspensão oral; Zinacef: frasco-ampola com 750 mg de pó liofilizado + 6 mL de diluente",
    "fonte": "https://br.gsk.com/media/6232/l1708_zinacef_po_lio_sol_inj_gds33_ipi09.pdf",
    "uso": "humano"
  },
  "Cefotaxima": {
    "via": "IM ou IV (injetável)",
    "conc": "Claforan e Ceforan (cefotaxima sódica): frasco-ampola de 1 g de pó injetável + 4 mL de diluente",
    "fonte": "https://consultaremedios.com.br/claforan/bula",
    "uso": "humano"
  },
  "Ceftriaxona": {
    "via": "IM ou IV (injetável; apresentações separadas para cada via)",
    "conc": "Rocefin IM: frasco-ampola de 500 mg ou 1 g + diluente com lidocaína 1%; Rocefin IV: frasco-ampola de 500 mg ou 1 g + água para injetáveis; Ceftriona (IV): frascos de 500 mg e 1 g",
    "fonte": "https://consultaremedios.com.br/rocefin/bula",
    "uso": "humano"
  },
  "Ceftiofur": {
    "via": "IM (injetável; suínos)",
    "conc": "Excede (CCFA, ceftiofur ácido livre cristalino; Zoetis): suspensão estéril injetável de 100 mg/mL",
    "fonte": "https://www.zoetis.com.br/global-assets/private/excede-100_1.pdf",
    "uso": "veterinário"
  },
  "Ceftazidima": {
    "via": "IM ou IV (injetável)",
    "conc": "Fortaz (ceftazidima pentaidratada): frasco-ampola de 1 g de pó para solução injetável + 10 mL de diluente; Ceftafor: frasco-ampola de 1 g",
    "fonte": "https://br.gsk.com/media/6280/bl_fortaz_inj_gds26_ipi05_l0949.pdf",
    "uso": "humano"
  },
  "Cefepima": {
    "via": "IM ou IV (injetável)",
    "conc": "Maxcef (cloridrato de cefepima): frascos-ampola de 500 mg, 1 g e 2 g de pó para solução injetável; genérico Fresenius Kabi: 1 g e 2 g",
    "fonte": "https://bula.com.br/original/maxcef",
    "uso": "humano"
  },
  "Cefquinoma": {
    "via": "IM (injetável; bovinos e suínos)",
    "conc": "Cobactan 2,5% (MSD Saúde Animal): suspensão injetável com 25 mg de cefquinoma (como sulfato) por mL",
    "fonte": "https://medicines.health.europa.eu/veterinary/pt/node/363386/printable/pdf",
    "uso": "veterinário"
  },
  "Cefpiroma": {
    "via": "Parenteral (injetável)",
    "conc": "Cefrom (sulfato de cefpiroma; Sanofi-Aventis): frasco de pó injetável de 1 g + 10 mL de diluente e de 2 g + 20 mL de diluente",
    "fonte": "https://bula.com.br/original/cefrom",
    "uso": "humano"
  },
  "Meropenem": {
    "via": "IV (injetável)",
    "conc": "Meronem IV (Pfizer) e genéricos: frascos-ampola de 500 mg e 1 g de pó para solução injetável",
    "fonte": "https://www.pfizer.com.br/files/Meronem_Paciente_21.pdf",
    "uso": "humano"
  },
  "Imipenem": {
    "via": "IV (injetável)",
    "conc": "Tienam (imipeném + cilastatina sódica): frasco-ampola de 500 mg + 500 mg de pó para solução injetável",
    "fonte": "https://bula.com.br/original/tienam",
    "uso": "humano"
  },
  "Ertapenem": {
    "via": "IV (infusão) ou IM (injetável)",
    "conc": "Invanz (ertapeném sódico; MSD): frasco-ampola de 1 g de pó liofilizado",
    "fonte": "https://www.msd.com.br/wp-content/uploads/sites/86/2026/04/invanz_pro.pdf",
    "uso": "humano"
  },
  "Aztreonam": {
    "via": "IM ou IV (injetável)",
    "conc": "Azeus: frasco-ampola de 1 g de pó para solução injetável; aztreonam genérico (BioChimico): frasco-ampola de 1 g",
    "fonte": "https://consultaremedios.com.br/azeus/bula",
    "uso": "humano"
  },
  "Ácido clavulânico": {
    "via": "VO (em associação com amoxicilina)",
    "conc": "Só em associação. Agemoxi CL (Agener União): comprimidos de 50 mg (40 mg de amoxicilina + 10 mg de ácido clavulânico) e 250 mg (200 mg + 50 mg); Synulox (Zoetis): comprimidos de 50 mg e 250 mg",
    "fonte": "https://agener.com.br/wp-content/uploads/2020/03/4018330-Agemoxi-CL.pdf",
    "uso": "veterinário"
  },
  "Sulbactam": {
    "via": "IM ou IV (injetável, com ampicilina); VO (sultamicilina)",
    "conc": "Só em associação. Unasyn injetável: frascos-ampola de 1,5 g (1 g de ampicilina + 0,5 g de sulbactam) e 3 g (2 g + 1 g); Unasyn oral (sultamicilina): comprimidos de 375 mg",
    "fonte": "https://bula.com.br/original/unasyn-injetavel",
    "uso": "humano"
  },
  "Tazobactam": {
    "via": "IV (exclusivamente, em associação com piperacilina)",
    "conc": "Só em associação. Tazocin (Pfizer): frasco-ampola de 4,5 g (4 g de piperacilina + 500 mg de tazobactam), pó liofilizado para solução injetável",
    "fonte": "https://www.pfizer.com.br/files/Tazocin_Profissional_de_Saude_37.pdf",
    "uso": "humano"
  },
  "Vancomicina": {
    "via": "IV (infusão intravenosa)",
    "conc": "Vancocina CP (cloridrato de vancomicina): frascos-ampola de 500 mg e 1 g de pó para solução injetável; Novamicin: 500 mg e 1 g; Vancotrat: 500 mg",
    "fonte": "https://bula.com.br/original/vancocina-cp",
    "uso": "humano"
  },
  "Teicoplanina": {
    "via": "IV ou IM (injetável)",
    "conc": "Targocid (Sanofi): frascos-ampola de 200 mg e 400 mg de pó liófilo + ampola de 3 mL de diluente",
    "fonte": "https://consultaremedios.com.br/targocid/bula",
    "uso": "humano"
  },
  "Buclizina": {
    "via": "VO",
    "conc": "Buclina: comprimidos de 25 mg (dicloridrato de buclizina), caixa com 30",
    "fonte": "https://bula.com.br/buclina",
    "uso": "humano"
  },
  "Ciproeptadina": {
    "via": "VO",
    "conc": "Cobavital: comprimido com ciproeptadina 4 mg + cobamamida 1 mg",
    "fonte": "https://dam.abbott.com/pt-br/documents/pdfs/nossas-bulas/C/Cobavital-Bula-Profissional-site-ANVISA.pdf",
    "uso": "humano"
  },
  "Mirtazapina": {
    "via": "VO",
    "conc": "Mirtz (Agener União): comprimidos palatáveis de 2 mg, caixa com 12",
    "fonte": "https://agener.com.br/wp-content/uploads/2024/04/4026406-Mirtz.pdf",
    "uso": "veterinário"
  },
  "Capromorelina": {
    "via": "VO",
    "conc": "Elura (Elanco): solução oral de 20 mg/mL, frasco de 15 mL com seringa dosadora",
    "fonte": "https://www.cobasi.com.br/elura-solucao-oral-para-gatos-20mg-por-ml-31165577/p",
    "uso": "veterinário"
  },
  "Carvão ativado": {
    "via": "VO (pó diluído em água, por seringa ou sonda nasogástrica)",
    "conc": "Enterex (Vetnil): pó oral em sachês de 8 g; cada 100 g contém carvão ativado 40 g, zeolita 40 g, caulim 10 g e pectina 10 g",
    "fonte": "https://bula.com.br/enterex-uso-veterinario",
    "uso": "veterinário"
  },
  "Simeticona": {
    "via": "VO",
    "conc": "Luftal: comprimidos de 40 mg; gotas de 75 mg/mL (frascos de 15 e 30 mL)",
    "fonte": "https://consultaremedios.com.br/luftal/bula",
    "uso": "humano"
  },
  "Metoclopramida": {
    "via": "VO (gotas)",
    "conc": "Drasil (Mundo Animal): gotas de 4 mg/mL (400 mg/100 mL), frasco de 20 mL; Plasivet (Biovet): gotas com 2,5 g/100 mL, frasco de 20 mL",
    "fonte": "https://bula.com.br/drasil-para-caes-e-gatos",
    "uso": "veterinário"
  },
  "Domperidona": {
    "via": "VO",
    "conc": "Motilium: comprimidos de 10 mg; suspensão oral de 1 mg/mL (frascos de 60, 100 e 200 mL)",
    "fonte": "https://innovativemedicine.jnj.com/brasil/download/motilium-susp-oral-pub-vps.pdf",
    "uso": "humano"
  },
  "Escopolamina": {
    "via": "VO (drágeas e gotas); IV lenta, IM ou SC (injetável)",
    "conc": "Buscopan: drágeas de 10 mg; gotas de 10 mg/mL (frasco de 20 mL); injetável de 20 mg/mL (ampola)",
    "fonte": "https://img.drogasil.com.br/raiadrogasil_bula/Buscopan.pdf",
    "uso": "humano"
  },
  "Cimetidina": {
    "via": "VO (comprimidos); IV lenta ou IM (injetável)",
    "conc": "Cimetidina genérica: comprimidos de 200 e 400 mg; Ulcinax: injetável de 150 mg/mL",
    "fonte": "https://www.bulas.med.br/bula/cimetidina-comprimidos-200-mg-e-400-mg",
    "uso": "humano"
  },
  "Ranitidina": {
    "via": "VO",
    "conc": "Ranivet (Coveli): comprimidos de 80 mg, blister com 12 ou 20",
    "fonte": "https://bula.com.br/ranivet-para-caes",
    "uso": "veterinário"
  },
  "Famotidina": {
    "via": "VO",
    "conc": "Famox (Aché): comprimidos de 20 e 40 mg, caixas com 10 ou 30",
    "fonte": "https://bula.com.br/famox",
    "uso": "humano"
  },
  "Nizatidina": {
    "via": "VO (cápsulas); IV (Axid I.V.)",
    "conc": "Axid: cápsulas de 150 e 300 mg; Axid I.V.: 25 mg/mL",
    "fonte": "https://bula.com.br/original/axid",
    "uso": "humano"
  },
  "Omeprazol": {
    "via": "VO",
    "conc": "Gaviz V (Agener União): comprimidos de 10 e 20 mg (lojas anunciam também 5 mg)",
    "fonte": "https://agener.com.br/wp-content/uploads/2020/01/4034938-Gaviz-V.pdf",
    "uso": "veterinário"
  },
  "Sucralfato": {
    "via": "VO",
    "conc": "Sucrafilm (EMS): comprimido mastigável de 1 g; suspensão oral de 200 mg/mL (flaconetes de 5 e 10 mL, frascos de 50 e 200 mL)",
    "fonte": "https://bula.com.br/sucrafilm",
    "uso": "humano"
  },
  "Dimenidrinato": {
    "via": "VO (comprimidos, solução e gotas); IM (Dramin B6 injetável); IV exclusiva (Dramin B6 DL)",
    "conc": "Dramin: comprimidos de 100 mg e solução oral de 2,5 mg/mL; Dramin B6: gotas com dimenidrinato 25 mg/mL + piridoxina 5 mg/mL e injetável IM de 50 mg/mL + piridoxina 50 mg/mL; Dramin B6 DL: injetável IV de 3 mg/mL (ampola de 10 mL)",
    "fonte": "https://bula.com.br/original/dramin-b6-dl-injetavel",
    "uso": "humano"
  },
  "Ondansetrona": {
    "via": "VO",
    "conc": "Vonau Vet (Avert/Biolab): comprimidos bissulcados de 6, 12, 18 e 30 mg; solução oral de 5 mg/mL (frasco de 30 mL)",
    "fonte": "https://bula.com.br/vonau-vet-para-caes",
    "uso": "veterinário"
  },
  "Maropitant": {
    "via": "VO (comprimidos); SC (injetável)",
    "conc": "Cerenia (Zoetis): comprimidos de 16, 24, 60 e 160 mg (caixa com 4); solução injetável de 10 mg/mL (frasco de 20 mL)",
    "fonte": "https://www2.zoetis.com.br/content/pt/pages/Especies/Caes-e-Gatos/Veterinario/Bulario/_assets/cerenia-injetavel.pdf",
    "uso": "veterinário"
  },
  "Óleo mineral": {
    "via": "VO",
    "conc": "Nujol: óleo mineral puro (100%), frasco de 120 mL",
    "fonte": "https://bula.com.br/nujol",
    "uso": "humano"
  },
  "Lactulose": {
    "via": "VO",
    "conc": "Lactulona (Daiichi Sankyo): xarope de 667 mg/mL, frasco de 120 mL e sachês",
    "fonte": "https://daiichisankyo.com.br/wp-content/uploads/2022/08/Lactulona_Bula_Profissional-3.pdf",
    "uso": "humano"
  },
  "Polietilenoglicol": {
    "via": "VO (pó dissolvido em água)",
    "conc": "Peg-Lax: macrogol 3350, 17 g por envelope (envelopes de 17,5 g de pó), embalagens com 2, 7 ou 14",
    "fonte": "https://bula.com.br/peg-lax",
    "uso": "humano"
  },
  "Glicerina": {
    "via": "Retal (supositório)",
    "conc": "Supositório de Glicerina Granado adulto: glicerol 2,47 g por supositório de 2,7 g (cerca de 91%); versões infantis de 1,55 g e 0,92 g (teor de glicerol não visto)",
    "fonte": "https://www.drogaraia.com.br/supositorio-glicerina-adulto-com-12-unidades-granado-1328669.html",
    "uso": "humano"
  },
  "Digoxina": {
    "via": "VO",
    "conc": "Digoxina: comprimidos de 0,25 mg; elixir pediátrico de 0,05 mg/mL (frasco de 60 mL)",
    "fonte": "https://www.drogarianovaesperanca.com.br/bulas/bula-digoxina/",
    "uso": "humano"
  },
  "Noradrenalina": {
    "via": "IV (infusão, diluída em glicose 5%)",
    "conc": "Hemitartarato de norepinefrina (Epikabi, Norepine e genéricos): 2 mg/mL, equivalente a 1 mg/mL de norepinefrina base; ampola de 4 mL",
    "fonte": "https://www.Fresenius-Kabi.com/br/documents/2.Epikabi_Bula_PS.pdf",
    "uso": "humano"
  },
  "Dobutamina": {
    "via": "IV (exclusivamente por infusão, após diluição)",
    "conc": "Cloridrato de dobutamina (genéricos Hipolabor, Teuto, Blau): 12,5 mg/mL, ampola de 20 mL (250 mg)",
    "fonte": "https://www.bulas.med.br/bula/cloridrato-de-dobutamina-injetavel-12-5-mg-ml",
    "uso": "humano"
  },
  "Dopamina": {
    "via": "IV (infusão lenta, após diluição)",
    "conc": "Cloridrato de dopamina (Dopacris, Dopabane e genéricos): 5 mg/mL, ampola de 10 mL",
    "fonte": "https://bula.com.br/original/dopacris",
    "uso": "humano"
  },
  "Pimobendan": {
    "via": "VO",
    "conc": "Vetmedin (Boehringer Ingelheim): comprimidos mastigáveis de 1,25 e 5 mg, frasco com 50",
    "fonte": "https://bula.com.br/vetmedin-para-caes-boehringer-ingelheim",
    "uso": "veterinário"
  },
  "Milrinona": {
    "via": "IV",
    "conc": "Primacor IV e genérico (lactato de milrinona): 1 mg/mL, ampola de 10 mL",
    "fonte": "https://bula.com.br/original/primacor",
    "uso": "humano"
  },
  "Nitroprussiato de sódio": {
    "via": "IV (infusão, diluído em glicose 5%, protegido da luz)",
    "conc": "Nitroprus (Cristália): frasco-ampola com 50 mg de pó liofilizado + ampola de diluente de 2 mL",
    "fonte": "https://cristalia.com.br/produto/138/bula-profissional",
    "uso": "humano"
  },
  "Nitroglicerina": {
    "via": "Transdérmica (adesivo); IV em infusão diluída (injetável)",
    "conc": "Nitroderm TTS 5: adesivo com 25 mg, libera 5 mg/24 h (TTS 10 libera 10 mg/24 h); Tridil (Cristália): injetável de 5 mg/mL, ampolas de 5 e 10 mL",
    "fonte": "https://bula.com.br/original/nitroderm-tts",
    "uso": "humano"
  },
  "Dinitrato de isossorbida": {
    "via": "VO (comprimido de 10 mg); sublingual (comprimido de 5 mg)",
    "conc": "Isordil (EMS): comprimidos de 10 mg (oral) e de 5 mg (sublingual)",
    "fonte": "https://www.drogasil.com.br/bulas/isordil",
    "uso": "humano"
  },
  "Hidralazina": {
    "via": "VO",
    "conc": "Apresolina: drágeas de 25 e 50 mg, caixa com 20",
    "fonte": "https://bula.com.br/original/apresolina",
    "uso": "humano"
  },
  "Anlodipino": {
    "via": "VO",
    "conc": "Norvasc (besilato de anlodipino): comprimidos de 5 e 10 mg",
    "fonte": "https://www.viatris.com/-/media/project/common/viatris/pdf/brazil/leaflets_legacy_myl_brazil/norvasc_nvccom_17_bula-paciente_net.pdf",
    "uso": "humano"
  },
  "Prazosina": {
    "via": "VO",
    "conc": "Minipress SR: cápsulas de liberação lenta de 1, 2 e 4 mg",
    "fonte": "https://bula.com.br/original/minipress-sr",
    "uso": "humano"
  },
  "Sildenafila": {
    "via": "VO",
    "conc": "Revatio (citrato de sildenafila): comprimidos revestidos de 20 mg",
    "fonte": "https://www.viatris.com/-/media/project/common/viatris/pdf/brazil/leaflets_legacy_myl_brazil/revatio_revcor_23_bula-paciente_net.pdf",
    "uso": "humano"
  },
  "Captopril": {
    "via": "VO",
    "conc": "Capoten e genéricos: comprimidos de 12,5, 25 e 50 mg",
    "fonte": "https://bula.com.br/original/capoten-125-mg-25-mg-e-50-mg",
    "uso": "humano"
  },
  "Enalapril": {
    "via": "VO",
    "conc": "Petpril (Agener União): comprimidos de 5 e 10 mg, com 30; Enalaprev (Castel Pharma): comprimidos de 5 e 20 mg, com 20",
    "fonte": "https://bula.com.br/petpril-agener-uniao-para-caes-e-gatos",
    "uso": "veterinário"
  },
  "Benazepril": {
    "via": "VO",
    "conc": "Fortekor (Elanco): comprimidos palatáveis de 5 e 20 mg, caixa com 28",
    "fonte": "https://bula.com.br/fortekor-para-caes-e-gatos",
    "uso": "veterinário"
  },
  "Lisinopril": {
    "via": "VO",
    "conc": "Zestril: comprimidos de 5, 10 e 20 mg, caixa com 30",
    "fonte": "https://bula.com.br/original/zestril",
    "uso": "humano"
  },
  "Ramipril": {
    "via": "VO",
    "conc": "Triatec: comprimidos de 2,5 e 5 mg, caixa com 30",
    "fonte": "https://bula.com.br/original/triatec",
    "uso": "humano"
  },
  "Lidocaína": {
    "via": "IV (injeção ou infusão contínua) ou IM",
    "conc": "Xylestesin 2% sem vasoconstritor (Cristália): cloridrato de lidocaína 20 mg/mL, ampola de 5 mL",
    "fonte": "https://cristalia.com.br/produto/183/bula-profissional",
    "uso": "humano"
  },
  "Propranolol": {
    "via": "VO",
    "conc": "Cloridrato de propranolol (genéricos): comprimidos de 10, 40 e 80 mg",
    "fonte": "https://www.drogasil.com.br/bulas/cloridrato-de-propranolol",
    "uso": "humano"
  },
  "Atenolol": {
    "via": "VO",
    "conc": "Atenol e genéricos: comprimidos de 25, 50 e 100 mg",
    "fonte": "https://www.bulas.med.br/bula/atenolol-25-mg-50-mg-e-100-mg",
    "uso": "humano"
  },
  "Metoprolol": {
    "via": "VO",
    "conc": "Succinato de metoprolol (Selozok e genéricos): comprimidos de liberação prolongada de 25, 50 e 100 mg",
    "fonte": "https://bula.com.br/original/succinato-de-metoprolol-comprimido-25-mg-50-mg-e-100-mg",
    "uso": "humano"
  },
  "Esmolol": {
    "via": "IV",
    "conc": "Brevibloc (Cristália): 10 mg/mL pronto para uso, frasco-ampola de 10 mL; existe também concentrado de 250 mg/mL para diluir",
    "fonte": "https://cristalia.com.br/produto/431/bula-profissional",
    "uso": "humano"
  },
  "Carvedilol": {
    "via": "VO",
    "conc": "Carvedilol (Aché, Cardilol e genéricos): comprimidos de 3,125, 6,25, 12,5 e 25 mg",
    "fonte": "https://www.ache.com.br/wp-content/uploads/application/pdf/bula-paciente-carvedilol-1.pdf",
    "uso": "humano"
  },
  "Amiodarona": {
    "via": "VO (comprimidos e gotas); IV (injetável, de preferência por via venosa central)",
    "conc": "Ancoron (Libbs): comprimidos de 100 e 200 mg; gotas de 200 mg/mL; injetável de 50 mg/mL (ampola de 3 mL = 150 mg)",
    "fonte": "https://www.saudedireta.com.br/catinc/drugs/bulas/ancoron.pdf",
    "uso": "humano"
  },
  "Sotalol": {
    "via": "VO",
    "conc": "Sotacor e genéricos (cloridrato de sotalol): comprimidos de 120 e 160 mg",
    "fonte": "https://bula.com.br/original/cloridrato-de-sotalol-comprimido-120-mg-e-160-mg",
    "uso": "humano"
  },
  "Verapamil": {
    "via": "VO (comprimidos); IV (injetável)",
    "conc": "Dilacoron (Abbott): comprimidos de 80 mg; comprimidos retard de 120 e 240 mg; injetável de 2,5 mg/mL (ampola de 2 mL = 5 mg)",
    "fonte": "https://bula.com.br/original/dilacoron",
    "uso": "humano"
  },
  "Diltiazem": {
    "via": "VO",
    "conc": "Cardizem: comprimidos de 30 e 60 mg; Cardizem SR: cápsulas de 90 e 120 mg; Cardizem CD: cápsulas de 180 e 240 mg",
    "fonte": "https://www.bulas.med.br/bula/cardizem-profissional",
    "uso": "humano"
  }
};
