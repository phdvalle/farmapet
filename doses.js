/* Doses pesquisadas fora das aulas (bulas veterinárias e manuais). Usadas só quando a aula não traz a dose. */
const DOSES_EXTERNAS = {
 "Hidrocortisona": {
  "cao": {
   "min": "2,5",
   "max": "5",
   "unidade": "mg/kg",
   "texto": "2,5 a 5 mg/kg a cada 12 h, VO (anti-inflamatória); reposição no hipoadrenocorticismo: 1 a 2 mg/kg a cada 12 h, VO; succinato sódico: 5 mg/kg a cada 12 h, IV",
   "fonte": "https://opentextbooks.library.arizona.edu/app/uploads/sites/61/2020/10/Glucocorticoid-Drugs.pdf"
  },
  "gato": {
   "min": "2,5",
   "max": "5",
   "unidade": "mg/kg",
   "texto": "2,5 a 5 mg/kg a cada 12 h, VO (anti-inflamatória); reposição: 1 a 2 mg/kg a cada 12 h, VO; succinato sódico: 5 mg/kg a cada 12 h, IV",
   "fonte": "https://opentextbooks.library.arizona.edu/app/uploads/sites/61/2020/10/Glucocorticoid-Drugs.pdf"
  }
 },
 "Prednisolona": {
  "cao": {
   "min": "0,5",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,5 a 1 mg/kg a cada 12–24 h, VO (anti-inflamatória; bula Prediderm). Imunossupressora (MSD): 2,2 mg/kg a cada 24 h, até 6,6 mg/kg em casos graves",
   "fonte": "https://bula.com.br/prediderm-ourofino-para-caes/posologia-como-usar"
  },
  "gato": {
   "min": "1",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "1 a 2 mg/kg a cada 24 h, VO (anti-inflamatória). Imunossupressora: 4,4 mg/kg a cada 24 h, VO",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-integumentary-system/hormonal-treatment-for-integumentary-disease-in-animals"
  }
 },
 "Prednisona": {
  "cao": {
   "min": "0,5",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,5 a 1 mg/kg a cada 24 h, VO (anti-inflamatória; bula Meticorten Vet 5 mg). Imunossupressora: 2 a 6 mg/kg a cada 24 h, VO",
   "fonte": "https://consultaremedios.com.br/meticorten-mds-saude-animal/bula"
  },
  "gato": {
   "min": "2",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "2 mg/kg a cada 24 h, VO (anti-inflamatória; bula Meticorten Vet 5 mg). Imunossupressora: 2 a 6 mg/kg a cada 24 h. Obs.: formulários (Papich) não recomendam prednisona em gatos por conversão ruim em prednisolona; preferir prednisolona",
   "fonte": "https://consultaremedios.com.br/meticorten-mds-saude-animal/bula"
  }
 },
 "Metilprednisolona": {
  "cao": {
   "min": "0,5",
   "max": "0,5",
   "unidade": "mg/kg",
   "texto": "0,5 mg/kg, 1 a 2 vezes ao dia, VO, por 5–10 dias (anti-inflamatória; bula Metilvet). Imunossupressora: 2 a 6 mg/kg/dia, VO. Formulário (Papich): 0,25 a 0,5 mg/kg a cada 12–24 h, VO",
   "fonte": "https://bula.com.br/metilvet"
  },
  "gato": {
   "min": "1",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "1 mg/kg, 1 vez ao dia (até 2 vezes), VO, por 5–10 dias (anti-inflamatória; bula Metilvet). Imunossupressora: 2 a 6 mg/kg/dia, VO. Formulário (Papich): 0,25 a 0,5 mg/kg a cada 12–24 h, VO; acetato: 10–20 mg/gato IM",
   "fonte": "https://bula.com.br/metilvet"
  }
 },
 "Triancinolona": {
  "cao": {
   "min": "0,1",
   "max": "0,2",
   "unidade": "mg/kg",
   "texto": "0,1 a 0,2 mg/kg/dia, VO (anti-inflamatória), reduzindo depois para 0,1 mg/kg em dias alternados; acetonida injetável: 0,1 a 0,2 mg/kg IM ou SC, repetir em 7–10 dias. Imunomediadas: 0,2 a 0,6 mg/kg/dia",
   "fonte": "https://opentextbooks.library.arizona.edu/app/uploads/sites/61/2020/10/Glucocorticoid-Drugs.pdf"
  },
  "gato": {
   "min": "0,2",
   "max": "0,2",
   "unidade": "mg/kg",
   "texto": "0,2 mg/kg/dia, VO (anti-inflamatória), reduzindo para 0,1 mg/kg em dias alternados; acetonida injetável: 0,1 a 0,2 mg/kg IM ou SC, repetir em 7–10 dias. Imunomediadas: 0,2 a 0,6 mg/kg/dia",
   "fonte": "https://opentextbooks.library.arizona.edu/app/uploads/sites/61/2020/10/Glucocorticoid-Drugs.pdf"
  }
 },
 "Dexametasona": {
  "cao": {
   "min": "0,15",
   "max": "0,15",
   "unidade": "mg/kg",
   "texto": "0,15 mg/kg a cada 12–24 h, VO, por 7 dias, com redução gradual (bula Déxium comprimidos). Formulário (Papich): anti-inflamatória 0,07 a 0,15 mg/kg a cada 12–24 h IV, IM ou VO; imunossupressora 0,125 a 0,25 mg/kg a cada 24 h",
   "fonte": "https://www.cobasi.com.br/anti-inflamatorio-chemitec-dexium-para-caes-e-gatos-31215019/p"
  },
  "gato": {
   "min": "0,15",
   "max": "0,15",
   "unidade": "mg/kg",
   "texto": "0,15 mg/kg a cada 12–24 h, VO, por 7 dias, com redução gradual (bula Déxium comprimidos). Formulário (Papich): anti-inflamatória 0,07 a 0,15 mg/kg a cada 12–24 h; VO em gatos 0,1 a 0,2 mg/kg a cada 24 h; imunossupressora 0,125 a 0,25 mg/kg a cada 24 h",
   "fonte": "https://www.cobasi.com.br/anti-inflamatorio-chemitec-dexium-para-caes-e-gatos-31215019/p"
  }
 },
 "Betametasona": {
  "cao": {
   "min": "0,1",
   "max": "0,2",
   "unidade": "mg/kg",
   "texto": "0,1 a 0,2 mg/kg a cada 12–24 h, VO (anti-inflamatória). Imunossupressora: 0,2 a 0,5 mg/kg a cada 12–24 h, VO",
   "fonte": "https://opentextbooks.library.arizona.edu/app/uploads/sites/61/2020/10/Glucocorticoid-Drugs.pdf"
  },
  "gato": {
   "min": "0,1",
   "max": "0,2",
   "unidade": "mg/kg",
   "texto": "0,1 a 0,2 mg/kg a cada 12–24 h, VO (anti-inflamatória). Imunossupressora: 0,2 a 0,5 mg/kg a cada 12–24 h, VO",
   "fonte": "https://opentextbooks.library.arizona.edu/app/uploads/sites/61/2020/10/Glucocorticoid-Drugs.pdf"
  }
 },
 "Bromexina": {
  "cao": {
   "min": "0,5",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,5 a 1 mg/kg/dia, IM, por 5 dias (RCM do Eres 3 mg/mL, injetável veterinário registrado em Portugal para cães e gatos)",
   "fonte": "https://medicines.health.europa.eu/veterinary/pt/600000092046"
  },
  "gato": {
   "min": "0,5",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,5 a 1 mg/kg/dia, IM, por 5 dias (RCM do Eres 3 mg/mL, injetável veterinário registrado em Portugal para cães e gatos)",
   "fonte": "https://medicines.health.europa.eu/veterinary/pt/600000092046"
  }
 },
 "N-acetilcisteína": {
  "cao": {
   "min": "10",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "10 mg/kg, 2 vezes ao dia, VO, por 5–15 dias (mucolítico; bula Mucomucil xarope). Intoxicação por paracetamol: 140 mg/kg, depois 70 mg/kg a cada 6 h (4 doses)",
   "fonte": "https://bula.com.br/xarope-mucomucil-para-caes-e-gatos"
  },
  "gato": {
   "min": "10",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "10 mg/kg, 2 vezes ao dia, VO, por 5–15 dias (mucolítico; bula Mucomucil xarope). Intoxicação por paracetamol: 140 mg/kg, depois 70 mg/kg a cada 6 h (4 doses)",
   "fonte": "https://bula.com.br/xarope-mucomucil-para-caes-e-gatos"
  }
 },
 "Codeína": {
  "cao": {
   "min": "1",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "1 a 2 mg/kg a cada 6–12 h, VO (antitussígeno)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-respiratory-system/antitussive-drugs-in-animals"
  }
 },
 "Butorfanol": {
  "cao": {
   "min": "0,55",
   "max": "1,1",
   "unidade": "mg/kg",
   "texto": "0,55 a 1,1 mg/kg a cada 6–12 h, VO (antitussígeno); ou 0,055 a 0,11 mg/kg a cada 6–12 h, SC",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-respiratory-system/antitussive-drugs-in-animals"
  },
  "gato": {
   "min": "0,1",
   "max": "0,4",
   "unidade": "mg/kg",
   "texto": "0,1 a 0,4 mg/kg a cada 6–12 h, SC",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-respiratory-system/antitussive-drugs-in-animals"
  }
 },
 "Dextrometorfano": {
  "cao": {
   "min": "0,5",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,5 a 1 mg/kg a cada 8–12 h, VO (eficácia questionável; baixa biodisponibilidade)",
   "fonte": "https://todaysveterinarypractice.com/wp-content/uploads/sites/4/2025/10/TVP-2025-1112_Antitussives.pdf"
  },
  "gato": {
   "min": "2",
   "max": "4",
   "unidade": "mg/kg",
   "texto": "2 a 4 mg/kg a cada 8–12 h, VO (eficácia questionável)",
   "fonte": "https://todaysveterinarypractice.com/wp-content/uploads/sites/4/2025/10/TVP-2025-1112_Antitussives.pdf"
  }
 },
 "Salbutamol": {
  "cao": {
   "min": "0,05",
   "max": "0,05",
   "unidade": "mg/kg",
   "texto": "0,05 mg/kg a cada 8 h, VO",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-respiratory-system/systemic-treatment-of-inflammatory-airway-disease-in-animals"
  }
 },
 "Teofilina": {
  "cao": {
   "min": "5",
   "max": "7",
   "unidade": "mg/kg",
   "texto": "5 a 7 mg/kg a cada 8 h, VO; liberação prolongada: 20 mg/kg/dia, VO; injetável: 10 mg/kg IV lenta ou IM",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-respiratory-system/systemic-treatment-of-inflammatory-airway-disease-in-animals"
  },
  "gato": {
   "min": "3",
   "max": "3",
   "unidade": "mg/kg",
   "texto": "3 mg/kg a cada 12 h, VO; liberação prolongada: 25 mg/kg/dia, VO",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-respiratory-system/systemic-treatment-of-inflammatory-airway-disease-in-animals"
  }
 },
 "Aminofilina": {
  "cao": {
   "min": "10",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "10 mg/kg a cada 8 h, VO; ou 10 mg/kg IV lenta",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-respiratory-system/systemic-treatment-of-inflammatory-airway-disease-in-animals"
  },
  "gato": {
   "min": "5",
   "max": "5",
   "unidade": "mg/kg",
   "texto": "5 mg/kg a cada 12 h, VO; ou 5 mg/kg IV lenta",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-respiratory-system/systemic-treatment-of-inflammatory-airway-disease-in-animals"
  }
 },
 "Atropina": {
  "cao": {
   "min": "0,02",
   "max": "0,04",
   "unidade": "mg/kg",
   "texto": "0,02 a 0,04 mg/kg, IV (dose anticolinérgica citada pelo MSD para cães e gatos; a fonte não traz esquema específico como broncodilatador)",
   "fonte": "https://www.msdvetmanual.com/en-au/multimedia/table/competitive-nondepolarizing-agents-and-antagonists"
  },
  "gato": {
   "min": "0,02",
   "max": "0,04",
   "unidade": "mg/kg",
   "texto": "0,02 a 0,04 mg/kg, IV (dose anticolinérgica citada pelo MSD para cães e gatos; a fonte não traz esquema específico como broncodilatador)",
   "fonte": "https://www.msdvetmanual.com/en-au/multimedia/table/competitive-nondepolarizing-agents-and-antagonists"
  }
 },
 "Glicopirrolato": {
  "cao": {
   "min": "0,01",
   "max": "0,01",
   "unidade": "mg/kg",
   "texto": "0,01 mg/kg, IV (dose anticolinérgica citada pelo MSD para cães e gatos; a fonte não traz esquema específico como broncodilatador)",
   "fonte": "https://www.msdvetmanual.com/en-au/multimedia/table/competitive-nondepolarizing-agents-and-antagonists"
  },
  "gato": {
   "min": "0,01",
   "max": "0,01",
   "unidade": "mg/kg",
   "texto": "0,01 mg/kg, IV (dose anticolinérgica citada pelo MSD para cães e gatos; a fonte não traz esquema específico como broncodilatador)",
   "fonte": "https://www.msdvetmanual.com/en-au/multimedia/table/competitive-nondepolarizing-agents-and-antagonists"
  }
 },
 "Clorfeniramina": {
  "cao": {
   "min": "0,25",
   "max": "0,5",
   "unidade": "mg/kg",
   "texto": "0,25 a 0,5 mg/kg (ou 8 mg/cão) a cada 8 h, VO, IM ou SC, em cães > 20 kg; cães < 20 kg: 4 mg por animal a cada 8 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/antihistamine-dosages-for-integumentary-disease-in-animals"
  }
 },
 "Furosemida": {
  "cao": {
   "min": "1",
   "max": "5",
   "unidade": "mg/kg",
   "texto": "Manutenção: 2 mg/kg a cada 12 h, VO (faixa 1 a 5 mg/kg a cada 8–12 h). Edema pulmonar agudo: 2 a 4 mg/kg a cada 1–6 h, IV, IM ou SC; infusão contínua 0,25 a 1 mg/kg/h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-cardiovascular-system/diuretics-for-use-in-animals"
  },
  "gato": {
   "min": "1",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "Manutenção: 1 mg/kg a cada 24 h, VO (faixa 1 a 2 mg/kg a cada 12–24 h). Edema pulmonar agudo: 0,5 a 2 mg/kg a cada 1–8 h, IV, IM ou SC; infusão contínua 0,25 a 0,6 mg/kg/h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-cardiovascular-system/diuretics-for-use-in-animals"
  }
 },
 "Torasemida": {
  "cao": {
   "min": "0,13",
   "max": "0,25",
   "unidade": "mg/kg",
   "texto": "0,13 a 0,25 mg/kg a cada 24 h, VO (edema leve e manutenção); edema pulmonar grave, início: 0,26 a 0,4 mg/kg a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-cardiovascular-system/diuretics-for-use-in-animals"
  }
 },
 "Hidroclorotiazida": {
  "cao": {
   "min": "2",
   "max": "4",
   "unidade": "mg/kg",
   "texto": "2 a 4 mg/kg a cada 12 h, VO (isolada); associada à furosemida: 2 mg/kg a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-cardiovascular-system/diuretics-for-use-in-animals"
  },
  "gato": {
   "min": "0,5",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "0,5 a 2 mg/kg a cada 12–24 h, VO",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-cardiovascular-system/diuretics-for-use-in-animals"
  }
 },
 "Espironolactona": {
  "cao": {
   "min": "1",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "1 a 2 mg/kg a cada 12 h (ou 2 mg/kg a cada 24 h), VO, como adjuvante na ICC; como diurético: 2 a 4 mg/kg a cada 24 h, VO",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-cardiovascular-system/diuretics-for-use-in-animals"
  },
  "gato": {
   "min": "1",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "1 a 2 mg/kg a cada 12–24 h, VO (adjuvante na ICC)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-cardiovascular-system/diuretics-for-use-in-animals"
  }
 },
 "Manitol": {
  "cao": {
   "min": "1",
   "max": "1,5",
   "unidade": "g/kg",
   "texto": "1 a 1,5 g/kg, IV em 20–30 min (glaucoma agudo; efeito máximo em 2–3 h). A fonte fala em 'animais' sem separar espécie; estudo em cães com hipertensão intracraniana usou 1 g/kg IV",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-eye/treatment-of-glaucoma-in-animals"
  }
 },
 "Flunixino meglumina": {
  "cao": {
   "min": "1,1",
   "max": "1,1",
   "unidade": "mg/kg",
   "texto": "1,1 mg/kg VO a cada 24 h, por poucos dias (bula de Flunixin comprimidos 5 mg)",
   "fonte": "https://www.chemitec.com.br/bulas/anti-inflamatorio-flunixin-comp-5-mg.pdf"
  }
 },
 "Carprofeno": {
  "cao": {
   "min": "2,2",
   "max": "4,4",
   "unidade": "mg/kg",
   "texto": "4,4 mg/kg a cada 24 h ou 2,2 mg/kg a cada 12 h, VO (bula Carprodyl; MSD inclui também SC)",
   "fonte": "https://bula.com.br/carprodyl-ceva"
  }
 },
 "Cetoprofeno": {
  "cao": {
   "min": "1",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "1 mg/kg a cada 24 h, VO por 3 a 5 dias ou IM por até 3 dias (bula Ketoflex)",
   "fonte": "https://bula.com.br/ketoflex-mundo-animal-para-caes-e-gatos"
  },
  "gato": {
   "min": "1",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "1 mg/kg a cada 24 h, VO por 3 a 5 dias ou injetável por até 3 dias (bula Ketoflex)",
   "fonte": "https://bula.com.br/ketoflex-mundo-animal-para-caes-e-gatos"
  }
 },
 "Ácido meclofenâmico": {
  "cao": {
   "min": "1,1",
   "max": "1,1",
   "unidade": "mg/kg",
   "texto": "1,1 mg/kg VO a cada 24 h, por 5 a 7 dias (rótulo FDA, comprimidos para cães)",
   "fonte": "https://www.law.cornell.edu/cfr/text/21/520.1331"
  }
 },
 "Ácido tolfenâmico": {
  "cao": {
   "min": "4",
   "max": "4",
   "unidade": "mg/kg",
   "texto": "4 mg/kg a cada 24 h, VO por 3 dias (com alimento) ou SC/IM (rótulo europeu Tolfedine)",
   "fonte": "https://cimavet.aemps.es/cimavet/pdfs/es/ft/793%20ESP/793_ESP_ft.pdf"
  },
  "gato": {
   "min": "4",
   "max": "4",
   "unidade": "mg/kg",
   "texto": "4 mg/kg a cada 24 h, VO por 3 dias (com alimento) ou SC (rótulo europeu Tolfedine)",
   "fonte": "https://cimavet.aemps.es/cimavet/pdfs/es/ft/793%20ESP/793_ESP_ft.pdf"
  }
 },
 "Ácido acetilsalicílico": {
  "cao": {
   "min": "0,5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "0,5 a 10 mg/kg VO a cada 24 h (antitrombótico, uso prolongado; 10 mg/kg é a dose citada para analgesia)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/antithrombotic-drugs"
  }
 },
 "Piroxicam": {
  "cao": {
   "min": "0,3",
   "max": "0,3",
   "unidade": "mg/kg",
   "texto": "0,3 mg/kg VO a cada 24 a 48 h (a cada 24 h no carcinoma de células de transição)",
   "fonte": "https://www.petplace.com/article/drug-library/general/library/piroxicam-feldene"
  },
  "gato": {
   "min": "0,3",
   "max": "0,3",
   "unidade": "mg/kg",
   "texto": "0,3 mg/kg VO a cada 24 a 48 h (uso extralabel; dose eficaz em gatos pouco documentada, outras fontes usam a cada 48-72 h)",
   "fonte": "https://www.petplace.com/article/drug-library/general/library/piroxicam-feldene"
  }
 },
 "Meloxicam": {
  "cao": {
   "min": "0,1",
   "max": "0,2",
   "unidade": "mg/kg",
   "texto": "0,2 mg/kg no 1º dia, depois 0,1 mg/kg a cada 24 h; SC, IM, IV ou VO (bula Maxicam)",
   "fonte": "https://bula.com.br/maxicam-injetavel-ourofino"
  },
  "gato": {
   "min": "0,1",
   "max": "0,2",
   "unidade": "mg/kg",
   "texto": "0,2 mg/kg SC em dose única; se continuar, 0,1 mg/kg a cada 24 h por até 5 dias (bula Maxicam 0,2%). MSD: 0,01-0,03 mg/kg VO a cada 24 h no uso prolongado",
   "fonte": "https://bula.com.br/maxicam-injetavel-ourofino"
  }
 },
 "Fenilbutazona": {
  "cao": {
   "min": "22",
   "max": "22",
   "unidade": "mg/kg/dia",
   "texto": "22 mg/kg/dia (10 mg/lb) divididos em 3 doses, IV por no máx. 2 dias, depois VO; máximo 800 mg/dia (rótulo FDA)",
   "fonte": "https://www.law.cornell.edu/cfr/text/21/522.1720"
  }
 },
 "Firocoxibe": {
  "cao": {
   "min": "5",
   "max": "5",
   "unidade": "mg/kg",
   "texto": "5 mg/kg VO a cada 24 h (bula Previcox)",
   "fonte": "https://bula.com.br/previcox-para-caes"
  }
 },
 "Cimicoxibe": {
  "cao": {
   "min": "2",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "2 mg/kg VO a cada 24 h (Cimalgex)",
   "fonte": "https://medicines.health.europa.eu/veterinary/pt/node/197974/printable/pdf"
  }
 },
 "Deracoxibe": {
  "cao": {
   "min": "1",
   "max": "4",
   "unidade": "mg/kg",
   "texto": "1 a 2 mg/kg VO a cada 24 h (osteoartrite); dor pós-operatória: 3 a 4 mg/kg VO a cada 24 h por no máx. 7 dias",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/nsaids-used-for-pain-management-in-dogs-and-cats"
  }
 },
 "Mavacoxibe": {
  "cao": {
   "min": "2",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "2 mg/kg VO com alimento; repetir após 14 dias e depois a cada 1 mês; máx. 7 doses consecutivas. Não é de uso diário (Trocoxil)",
   "fonte": "https://consultaremedios.com.br/mavacoxib/bula"
  }
 },
 "Robenacoxibe": {
  "cao": {
   "min": "1",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "1 mg/kg (faixa 1 a 2 mg/kg) VO a cada 24 h, sem alimento; perioperatório: 2 a 4 mg/kg por até 3 dias (bula Onsior)",
   "fonte": "https://bula.com.br/onsior-elanco"
  },
  "gato": {
   "min": "1",
   "max": "2,4",
   "unidade": "mg/kg",
   "texto": "1 mg/kg (faixa 1 a 2,4 mg/kg) VO a cada 24 h, sem alimento; dor aguda até 6 dias, pós-operatório até 3 dias (bula Onsior)",
   "fonte": "https://bula.com.br/onsior-elanco"
  }
 },
 "Dipirona (metamizol)": {
  "cao": {
   "min": "25",
   "max": "25",
   "unidade": "mg/kg",
   "texto": "25 mg/kg VO, IM ou IV (marcas comerciais indicam 25 a 50 mg/kg); a fonte não fixa intervalo",
   "fonte": "https://arsveterinaria.org.br/index.php/ars/article/download/1385/1348/6997"
  },
  "gato": {
   "min": "12,5",
   "max": "25",
   "unidade": "mg/kg",
   "texto": "12,5 mg/kg VO a cada 12 h por até 7 dias (bula Sindolor Gatos, associação com tramadol); estudo usou também 25 mg/kg a cada 24 h",
   "fonte": "https://www.cobasi.com.br/analgesico-sindolor-gatos-50-8mg-avert-31167480/p"
  }
 },
 "Glicosaminoglicanos": {
  "cao": {
   "min": "4,4",
   "max": "4,4",
   "unidade": "mg/kg",
   "texto": "glicosaminoglicano polissulfatado: 4,4 mg/kg IM, 2 vezes por semana, por até 4 semanas (máx. 8 aplicações) (rótulo Adequan Canine)",
   "fonte": "https://www.drugs.com/vet/adequan-canine.html"
  }
 },
 "Eritromicina": {
  "cao": {
   "min": "10",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "10 a 20 mg/kg, VO, a cada 8–12 h (dose antibacteriana; uso extrabula)",
   "fonte": "https://www.petplace.com/article/drug-library/general/library/erythromycin"
  },
  "gato": {
   "min": "15",
   "max": "15",
   "unidade": "mg/kg",
   "texto": "15 mg/kg, VO, a cada 8 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-macrolides"
  }
 },
 "Tilosina": {
  "cao": {
   "min": "6",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "6 a 20 mg/kg, VO, a cada 8–24 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-macrolides"
  },
  "gato": {
   "min": "6",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "6 a 20 mg/kg, VO, a cada 8–24 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-macrolides"
  }
 },
 "Azitromicina": {
  "cao": {
   "min": "5",
   "max": "12",
   "unidade": "mg/kg",
   "texto": "5 a 12 mg/kg, VO, a cada 24 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-macrolides"
  },
  "gato": {
   "min": "5",
   "max": "15",
   "unidade": "mg/kg",
   "texto": "5 a 15 mg/kg, VO, a cada 24 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-macrolides"
  }
 },
 "Claritromicina": {
  "cao": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "5 a 10 mg/kg, VO, a cada 12 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-macrolides"
  },
  "gato": {
   "min": "7,5",
   "max": "7,5",
   "unidade": "mg/kg",
   "texto": "7,5 mg/kg, VO, a cada 12 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-macrolides"
  }
 },
 "Oxitetraciclina": {
  "cao": {
   "min": "10",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "20 mg/kg, VO, a cada 8 h; ou 10 mg/kg, IV, a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/tetracyclines-use-in-animals"
  },
  "gato": {
   "min": "10",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "20 mg/kg, VO, a cada 8 h; ou 10 mg/kg, IV, a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/tetracyclines-use-in-animals"
  }
 },
 "Tetraciclina": {
  "cao": {
   "min": "4,4",
   "max": "22",
   "unidade": "mg/kg",
   "texto": "22 mg/kg, VO, a cada 8 h, por 14–28 dias; ou 4,4 a 11 mg/kg, IM ou IV, a cada 8–12 h (via injetável é uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/tetracyclines-use-in-animals"
  },
  "gato": {
   "min": "4,4",
   "max": "22",
   "unidade": "mg/kg",
   "texto": "22 mg/kg, VO, a cada 8 h, por 14–28 dias; ou 4,4 a 11 mg/kg, IM ou IV, a cada 8–12 h (via injetável é uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/tetracyclines-use-in-animals"
  }
 },
 "Doxiciclina": {
  "cao": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "5 a 10 mg/kg, VO, a cada 24 h; ou 10 mg/kg, VO, a cada 12 h, por 30 dias (antes do adulticida na dirofilariose)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/tetracyclines-use-in-animals"
  },
  "gato": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "5 a 10 mg/kg, VO, a cada 24 h; dar comprimidos/cápsulas seguidos de alimento ou de pelo menos 6 mL de água (risco de erosão esofágica)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/tetracyclines-use-in-animals"
  }
 },
 "Minociclina": {
  "cao": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "5 a 10 mg/kg, VO, a cada 12 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/tetracyclines-use-in-animals"
  },
  "gato": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "5 a 10 mg/kg, VO, a cada 12 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/tetracyclines-use-in-animals"
  }
 },
 "Amicacina": {
  "cao": {
   "min": "15",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "15 a 30 mg/kg, IM, IV ou SC, a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/aminoglycosides-use-in-animals"
  },
  "gato": {
   "min": "10",
   "max": "15",
   "unidade": "mg/kg",
   "texto": "10 a 15 mg/kg, IM, IV ou SC, a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/aminoglycosides-use-in-animals"
  }
 },
 "Canamicina": {
  "cao": {
   "min": "11",
   "max": "11",
   "unidade": "mg/kg/dia",
   "texto": "11 mg/kg/dia (rótulo: 5 mg/lb/dia), SC ou IM, dividida em duas doses iguais a cada 12 h (= 5,5 mg/kg por aplicação)",
   "fonte": "https://www.law.cornell.edu/cfr/text/21/522.1204"
  },
  "gato": {
   "min": "11",
   "max": "11",
   "unidade": "mg/kg/dia",
   "texto": "11 mg/kg/dia (rótulo: 5 mg/lb/dia), SC ou IM, dividida em duas doses iguais a cada 12 h (= 5,5 mg/kg por aplicação)",
   "fonte": "https://www.law.cornell.edu/cfr/text/21/522.1204"
  }
 },
 "Di-hidroestreptomicina": {
  "cao": {
   "min": "11",
   "max": "11",
   "unidade": "mg/kg",
   "texto": "11 mg/kg, IM profunda, a cada 12 h, por 3–5 dias (leptospirose: até a urina ficar livre de leptospiras por 72 h)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/aminoglycosides-use-in-animals"
  }
 },
 "Espectinomicina": {
  "cao": {
   "min": "5,5",
   "max": "11",
   "unidade": "mg/kg",
   "texto": "5,5 a 11 mg/kg (rótulo: 2,5 a 5 mg/lb), IM, a cada 12 h, por até 4 dias; via oral: 22 mg/kg (10 mg/lb), a cada 12 h, por até 4 dias",
   "fonte": "https://www.law.cornell.edu/cfr/text/21/522.2120"
  }
 },
 "Gentamicina": {
  "cao": {
   "min": "10",
   "max": "14",
   "unidade": "mg/kg",
   "texto": "10 a 14 mg/kg, IM, IV ou SC, a cada 24 h; reduzir a dose na insuficiência renal",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/aminoglycosides-use-in-animals"
  },
  "gato": {
   "min": "5",
   "max": "8",
   "unidade": "mg/kg",
   "texto": "5 a 8 mg/kg, IV, IM ou SC, a cada 24 h; reduzir a dose na insuficiência renal",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/aminoglycosides-use-in-animals"
  }
 },
 "Clindamicina": {
  "cao": {
   "min": "10",
   "max": "15",
   "unidade": "mg/kg",
   "texto": "10 a 15 mg/kg, VO, IV ou SC, a cada 12–24 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/lincosamides-use-in-animals"
  },
  "gato": {
   "min": "10",
   "max": "15",
   "unidade": "mg/kg",
   "texto": "10 a 15 mg/kg, VO, IV ou SC, a cada 12–24 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/lincosamides-use-in-animals"
  }
 },
 "Cloranfenicol": {
  "cao": {
   "min": "25",
   "max": "50",
   "unidade": "mg/kg",
   "texto": "25 a 50 mg/kg, VO, a cada 8 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/phenicols-use-in-animals"
  },
  "gato": {
   "min": "12,5",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "12,5 a 20 mg/kg, VO, a cada 12 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/phenicols-use-in-animals"
  }
 },
 "Metronidazol": {
  "cao": {
   "min": "7,5",
   "max": "25",
   "unidade": "mg/kg",
   "texto": "10 a 15 mg/kg, VO, a cada 12 h (enteropatias inflamatórias); 25 mg/kg, VO, a cada 12 h, por 5 dias (giardíase); 7,5 mg/kg, VO, a cada 8–12 h (encefalopatia hepática)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/nitroimidazoles-use-in-animals"
  },
  "gato": {
   "min": "7,5",
   "max": "25",
   "unidade": "mg/kg",
   "texto": "10 a 15 mg/kg, VO, a cada 12 h (enteropatias inflamatórias); 25 mg/kg, VO, a cada 12 h, por 5 dias (giardíase); 7,5 mg/kg, VO, a cada 8–12 h (encefalopatia hepática)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/nitroimidazoles-use-in-animals"
  }
 },
 "Enrofloxacino": {
  "cao": {
   "min": "5",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "5 a 20 mg/kg, VO, IV ou SC, a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/quinolones-including-fluoroquinolones-use-in-animals"
  },
  "gato": {
   "min": "5",
   "max": "5",
   "unidade": "mg/kg",
   "texto": "5 mg/kg, VO, IV ou SC, a cada 24 h; NÃO exceder 5 mg/kg/dia (risco de degeneração retiniana aguda e cegueira; usar com cautela)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/quinolones-including-fluoroquinolones-use-in-animals"
  }
 },
 "Norfloxacino": {
  "cao": {
   "min": "10",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "10 a 20 mg/kg, VO, a cada 12 h, por no mínimo 7 dias (bula Norflagen)",
   "fonte": "https://consultaremedios.com.br/norflagen-para-caes-e-gatos/bula"
  },
  "gato": {
   "min": "10",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "10 a 20 mg/kg, VO, a cada 12 h, por no mínimo 7 dias (bula Norflagen); não usar em felinos com menos de 2 meses",
   "fonte": "https://consultaremedios.com.br/norflagen-para-caes-e-gatos/bula"
  }
 },
 "Ciprofloxacino": {
  "cao": {
   "min": "25",
   "max": "50",
   "unidade": "mg/kg",
   "texto": "25 a 50 mg/kg, VO, a cada 24 h (uso extrabula; absorção oral muito variável em cães)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/quinolones-including-fluoroquinolones-use-in-animals"
  }
 },
 "Orbifloxacino": {
  "cao": {
   "min": "2,5",
   "max": "7,5",
   "unidade": "mg/kg",
   "texto": "2,5 a 7,5 mg/kg, VO, a cada 24 h (comprimido); suspensão: 7,5 mg/kg",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/quinolones-including-fluoroquinolones-use-in-animals"
  },
  "gato": {
   "min": "2,5",
   "max": "7,5",
   "unidade": "mg/kg",
   "texto": "2,5 a 7,5 mg/kg, VO, a cada 24 h (comprimido); suspensão: 7,5 mg/kg; usar com cautela (pode causar degeneração retiniana)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/quinolones-including-fluoroquinolones-use-in-animals"
  }
 },
 "Difloxacino": {
  "cao": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "5 a 10 mg/kg, VO, a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/quinolones-including-fluoroquinolones-use-in-animals"
  }
 },
 "Marbofloxacino": {
  "cao": {
   "min": "2,75",
   "max": "5,5",
   "unidade": "mg/kg",
   "texto": "2,75 a 5,5 mg/kg, VO, a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/quinolones-including-fluoroquinolones-use-in-animals"
  },
  "gato": {
   "min": "2,75",
   "max": "5,5",
   "unidade": "mg/kg",
   "texto": "2,75 a 5,5 mg/kg, VO, a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/quinolones-including-fluoroquinolones-use-in-animals"
  }
 },
 "Sulfadiazina + trimetoprima": {
  "cao": {
   "min": "30",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "30 mg/kg da associação (proporção 1:4, dose pelo total de mg), VO, a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/sulfonamides-and-sulfonamide-combinations-use-in-animals"
  },
  "gato": {
   "min": "15",
   "max": "15",
   "unidade": "mg/kg",
   "texto": "15 mg/kg da associação, VO, a cada 12 h (uso extrabula)",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/sulfonamides-and-sulfonamide-combinations-use-in-animals"
  }
 },
 "Sulfadimetoxina + ormetoprima": {
  "cao": {
   "min": "27,5",
   "max": "55",
   "unidade": "mg/kg",
   "texto": "55 mg/kg, VO, no primeiro dia (dose inicial); depois 27,5 mg/kg, VO, a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/antibacterial-agents/sulfonamides-and-sulfonamide-combinations-use-in-animals"
  }
 },
 "Penicilina V": {
  "cao": {
   "min": "8",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "8 a 10 mg/kg (≈15.000 UI/kg) a cada 6–8 h, VO",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  },
  "gato": {
   "min": "8",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "8 a 10 mg/kg (≈15.000 UI/kg) a cada 6–8 h, VO",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  }
 },
 "Oxacilina": {
  "cao": {
   "min": "22",
   "max": "22",
   "unidade": "mg/kg",
   "texto": "22 mg/kg a cada 8 h, VO, por 14–21 dias (tabela de antiestafilocócicos do MSD; a tabela não especifica a espécie)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-antistaphylococcal-antimicrobials"
  }
 },
 "Ampicilina": {
  "cao": {
   "min": "10",
   "max": "25",
   "unidade": "mg/kg",
   "texto": "10 mg/kg a cada 12 h, IM ou IV (injetável); 25 mg/kg a cada 8 h, VO (pó oral), por 7 dias (bula veterinária brasileira)",
   "fonte": "https://bula.com.br/ampicilina-para-caes-e-gatos/posologia-como-usar"
  },
  "gato": {
   "min": "10",
   "max": "25",
   "unidade": "mg/kg",
   "texto": "10 mg/kg a cada 12 h, IM ou IV (injetável); 25 mg/kg a cada 8 h, VO (pó oral), por 7 dias (bula veterinária brasileira)",
   "fonte": "https://bula.com.br/ampicilina-para-caes-e-gatos/posologia-como-usar"
  }
 },
 "Amoxicilina": {
  "cao": {
   "min": "11",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "11 a 30 mg/kg a cada 8–24 h, VO, SC ou IV",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  },
  "gato": {
   "min": "11",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "11 a 30 mg/kg a cada 8–24 h, VO, SC ou IV",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  }
 },
 "Amoxicilina + ácido clavulânico": {
  "cao": {
   "min": "12,5",
   "max": "25",
   "unidade": "mg/kg",
   "texto": "12,5 a 25 mg/kg (amoxicilina + clavulanato somados) a cada 12 h, VO, por até 30 dias (bula Agemoxi CL)",
   "fonte": "https://agener.com.br/wp-content/uploads/2020/03/4018330-Agemoxi-CL.pdf"
  },
  "gato": {
   "min": "12,5",
   "max": "25",
   "unidade": "mg/kg",
   "texto": "12,5 a 25 mg/kg (amoxicilina + clavulanato somados) a cada 12 h, VO, por até 30 dias (bula Agemoxi CL)",
   "fonte": "https://agener.com.br/wp-content/uploads/2020/03/4018330-Agemoxi-CL.pdf"
  }
 },
 "Ticarcilina": {
  "cao": {
   "min": "25",
   "max": "50",
   "unidade": "mg/kg",
   "texto": "25 a 50 mg/kg a cada 8 h, IV ou SC (dose da associação ticarcilina + clavulanato; uso reservado)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  },
  "gato": {
   "min": "25",
   "max": "50",
   "unidade": "mg/kg",
   "texto": "25 a 50 mg/kg a cada 8 h, IV ou SC (dose da associação ticarcilina + clavulanato; uso reservado)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  }
 },
 "Piperacilina": {
  "cao": {
   "min": "50",
   "max": "50",
   "unidade": "mg/kg",
   "texto": "50 mg/kg a cada 6 h, IV (dose da associação piperacilina + tazobactam; uso extra-bula, reservado)",
   "fonte": "https://mdpi.com/2079-6382/14/5/425"
  }
 },
 "Cefazolina": {
  "cao": {
   "min": "15",
   "max": "35",
   "unidade": "mg/kg",
   "texto": "15 a 35 mg/kg a cada 6–8 h, IV, IM ou SC",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-cephalosporins"
  },
  "gato": {
   "min": "15",
   "max": "35",
   "unidade": "mg/kg",
   "texto": "15 a 35 mg/kg a cada 6–8 h, IV, IM ou SC",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-cephalosporins"
  }
 },
 "Cefadroxila": {
  "cao": {
   "min": "20",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "20 mg/kg por dia, VO, em dose única ou dividida em 2 tomadas; em casos graves a dose pode ser dobrada (bula Cefa-Cure)",
   "fonte": "https://bula.com.br/cefa-cure-msd-saude-animal-para-caes-e-gatos"
  },
  "gato": {
   "min": "20",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "20 mg/kg por dia, VO, em dose única ou dividida em 2 tomadas; em casos graves a dose pode ser dobrada (bula Cefa-Cure)",
   "fonte": "https://bula.com.br/cefa-cure-msd-saude-animal-para-caes-e-gatos"
  }
 },
 "Cefalexina": {
  "cao": {
   "min": "15",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "15 a 30 mg/kg a cada 12 h, VO (piodermite superficial: alternativa de 30 mg/kg a cada 24 h) (bula Rilexine)",
   "fonte": "https://consultaremedios.com.br/antibiotico-rilexine-para-caes-e-gatos/bula"
  },
  "gato": {
   "min": "15",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "15 a 30 mg/kg a cada 12 h, VO (piodermite superficial: alternativa de 30 mg/kg a cada 24 h) (bula Rilexine)",
   "fonte": "https://consultaremedios.com.br/antibiotico-rilexine-para-caes-e-gatos/bula"
  }
 },
 "Cefaclor": {
  "cao": {
   "min": "10",
   "max": "25",
   "unidade": "mg/kg",
   "texto": "10 a 25 mg/kg a cada 12 h, VO, por 3–30 dias (tabela de antiestafilocócicos do MSD; a tabela não especifica a espécie)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-antistaphylococcal-antimicrobials"
  }
 },
 "Cefoxitina": {
  "cao": {
   "min": "20",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "20 a 30 mg/kg a cada 6–8 h, IV",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-cephalosporins"
  },
  "gato": {
   "min": "20",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "20 a 30 mg/kg a cada 6–8 h, IV",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-cephalosporins"
  }
 },
 "Cefotaxima": {
  "cao": {
   "min": "50",
   "max": "50",
   "unidade": "mg/kg",
   "texto": "50 mg/kg a cada 12 h, IV",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-cephalosporins"
  },
  "gato": {
   "min": "50",
   "max": "50",
   "unidade": "mg/kg",
   "texto": "50 mg/kg a cada 12 h, IV",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-cephalosporins"
  }
 },
 "Ceftriaxona": {
  "cao": {
   "min": "15",
   "max": "50",
   "unidade": "mg/kg",
   "texto": "15 a 50 mg/kg a cada 12–24 h, IM ou IV (uso extra-bula)",
   "fonte": "https://www.petplace.com/article/drug-library/general/library/ceftriaxone-rocephin"
  },
  "gato": {
   "min": "25",
   "max": "50",
   "unidade": "mg/kg",
   "texto": "25 a 50 mg/kg a cada 12 h, IM, IV ou intraóssea (uso extra-bula)",
   "fonte": "https://www.petplace.com/article/drug-library/general/library/ceftriaxone-rocephin"
  }
 },
 "Ceftiofur": {
  "cao": {
   "min": "2,2",
   "max": "2,2",
   "unidade": "mg/kg",
   "texto": "2,2 mg/kg a cada 24 h, SC, por 5–14 dias (ceftiofur sódico; indicação de bula: infecção urinária canina)",
   "fonte": "https://drugs.com/vet/naxcel.html"
  }
 },
 "Cefixima": {
  "cao": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "5 a 10 mg/kg a cada 12 h, VO, por 7–14 dias (uso extra-bula; reduzir na insuficiência renal)",
   "fonte": "https://www.petplace.com/article/drug-library/drug-library/library/cefixime-suprax-for-dogs-and-cats"
  },
  "gato": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "5 a 10 mg/kg a cada 12 h, VO, por 7–14 dias (uso extra-bula; reduzir na insuficiência renal)",
   "fonte": "https://www.petplace.com/article/drug-library/drug-library/library/cefixime-suprax-for-dogs-and-cats"
  }
 },
 "Cefpodoxima": {
  "cao": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "5 a 10 mg/kg a cada 12–24 h, VO",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-cephalosporins"
  },
  "gato": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "5 a 10 mg/kg a cada 12–24 h, VO",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-cephalosporins"
  }
 },
 "Ceftazidima": {
  "cao": {
   "min": "30",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "30 mg/kg a cada 6 h, IV (a cada 8 h na insuficiência renal; uso extra-bula, 2ª linha)",
   "fonte": "https://ohiostate.pressbooks.pub/osuvmcabxuse/chapter/abx_ceftazidime-companion/"
  },
  "gato": {
   "min": "30",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "30 mg/kg a cada 6 h, IV (a cada 8 h na insuficiência renal; uso extra-bula, 2ª linha)",
   "fonte": "https://ohiostate.pressbooks.pub/osuvmcabxuse/chapter/abx_ceftazidime-companion/"
  }
 },
 "Meropenem": {
  "cao": {
   "min": "8",
   "max": "24",
   "unidade": "mg/kg",
   "texto": "8 mg/kg a cada 12 h, SC; ou 12 a 24 mg/kg a cada 8 h, IV (uso reservado)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  },
  "gato": {
   "min": "8",
   "max": "24",
   "unidade": "mg/kg",
   "texto": "8 mg/kg a cada 12 h, SC; ou 12 a 24 mg/kg a cada 8 h, IV (uso reservado)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  }
 },
 "Imipenem": {
  "cao": {
   "min": "5",
   "max": "5",
   "unidade": "mg/kg",
   "texto": "5 mg/kg a cada 6–8 h, IV (imipenem + cilastatina; uso reservado; pode reduzir o limiar convulsivo)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  },
  "gato": {
   "min": "5",
   "max": "5",
   "unidade": "mg/kg",
   "texto": "5 mg/kg a cada 6–8 h, IV (imipenem + cilastatina; uso reservado; pode reduzir o limiar convulsivo)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  }
 },
 "Ertapenem": {
  "cao": {
   "min": "30",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "30 mg/kg a cada 12 h, SC (uso reservado)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  },
  "gato": {
   "min": "30",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "30 mg/kg a cada 8 h, IV ou SC (uso reservado)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  }
 },
 "Ácido clavulânico": {
  "cao": {
   "min": "12,5",
   "max": "25",
   "unidade": "mg/kg",
   "texto": "Usado só em associação: amoxicilina + clavulanato 12,5 a 25 mg/kg (amoxicilina + clavulanato somados) a cada 12 h, VO, por até 30 dias (bula Agemoxi CL)",
   "fonte": "https://agener.com.br/wp-content/uploads/2020/03/4018330-Agemoxi-CL.pdf"
  },
  "gato": {
   "min": "12,5",
   "max": "25",
   "unidade": "mg/kg",
   "texto": "Usado só em associação: amoxicilina + clavulanato 12,5 a 25 mg/kg (amoxicilina + clavulanato somados) a cada 12 h, VO, por até 30 dias (bula Agemoxi CL)",
   "fonte": "https://agener.com.br/wp-content/uploads/2020/03/4018330-Agemoxi-CL.pdf"
  }
 },
 "Sulbactam": {
  "cao": {
   "min": "10",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "Usado só em associação: ampicilina + sulbactam 10 a 30 mg/kg a cada 6–8 h, IV",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  },
  "gato": {
   "min": "10",
   "max": "30",
   "unidade": "mg/kg",
   "texto": "Usado só em associação: ampicilina + sulbactam 10 a 30 mg/kg a cada 6–8 h, IV",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/dosages-of-penicillins"
  }
 },
 "Tazobactam": {
  "cao": {
   "min": "50",
   "max": "50",
   "unidade": "mg/kg",
   "texto": "Usado só em associação: piperacilina + tazobactam 50 mg/kg a cada 6 h, IV (uso extra-bula, reservado)",
   "fonte": "https://mdpi.com/2079-6382/14/5/425"
  }
 },
 "Vancomicina": {
  "cao": {
   "min": "15",
   "max": "15",
   "unidade": "mg/kg",
   "texto": "15 mg/kg a cada 6–8 h, IV lenta (30–60 min); uso extra-bula, último recurso",
   "fonte": "https://ohiostate.pressbooks.pub/osuvmcabxuse/chapter/abx_vancomycin-companion/"
  },
  "gato": {
   "min": "15",
   "max": "15",
   "unidade": "mg/kg",
   "texto": "15 mg/kg a cada 6–8 h, IV lenta (30–60 min); uso extra-bula, último recurso",
   "fonte": "https://ohiostate.pressbooks.pub/osuvmcabxuse/chapter/abx_vancomycin-companion/"
  }
 },
 "Noradrenalina": {
  "cao": {
   "min": "0,2",
   "max": "3",
   "unidade": "mcg/kg/min",
   "texto": "Iniciar 0,2 mcg/kg/min IV em infusão contínua; aumentar 0,2-0,5 mcg/kg/min a cada 2-5 min até 3 mcg/kg/min (choque séptico)",
   "fonte": "https://dvm360.com/view/severe-sepsis-and-septic-shock-protocol-proceedings"
  },
  "gato": {
   "min": "0,2",
   "max": "3",
   "unidade": "mcg/kg/min",
   "texto": "Mesma dose do cão (0,2 a 3 mcg/kg/min IV em infusão contínua); o protocolo indica 'como para cães', sem faixa própria para gatos",
   "fonte": "https://dvm360.com/view/severe-sepsis-and-septic-shock-protocol-proceedings"
  }
 },
 "Pimobendan": {
  "cao": {
   "min": "0,2",
   "max": "0,6",
   "unidade": "mg/kg",
   "texto": "0,5 mg/kg/dia (faixa 0,2 a 0,6 mg/kg/dia), VO, dividido em 2 doses, 1 h antes da alimentação (bula Vetmedin)",
   "fonte": "https://bula.com.br/vetmedin-para-caes-boehringer-ingelheim"
  },
  "gato": {
   "min": "0,25",
   "max": "0,25",
   "unidade": "mg/kg",
   "texto": "0,25 mg/kg VO a cada 12 h (uso extrabula); em geral 1,25 mg/gato a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Prazosina": {
  "gato": {
   "min": "0,07",
   "max": "0,07",
   "unidade": "mg/kg",
   "texto": "0,07 mg/kg VO a cada 8-12 h, ou 0,5 a 2 mg/animal VO a cada 8-12 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-cardiovascular-system/vasoactive-drugs-for-use-in-animals"
  }
 },
 "Sildenafila": {
  "cao": {
   "min": "1",
   "max": "3",
   "unidade": "mg/kg",
   "texto": "1 a 3 mg/kg VO a cada 8 h (alguns cães a cada 12 h)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  },
  "gato": {
   "min": "1",
   "max": "3",
   "unidade": "mg/kg",
   "texto": "1 a 3 mg/kg VO a cada 8 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Enalapril": {
  "gato": {
   "min": "0,25",
   "max": "0,5",
   "unidade": "mg/kg",
   "texto": "0,25 a 0,5 mg/kg VO a cada 12 h, ou 0,5 mg/kg a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-cardiovascular-system/angiotensin-converting-enzyme-inhibitors-for-use-in-animals"
  }
 },
 "Benazepril": {
  "gato": {
   "min": "0,5",
   "max": "0,5",
   "unidade": "mg/kg",
   "texto": "0,5 mg/kg VO a cada 24 h (bula Fortekor; pode ser dobrada a critério do veterinário)",
   "fonte": "https://bula.com.br/fortekor-para-caes-e-gatos"
  }
 },
 "Lisinopril": {
  "gato": {
   "min": null,
   "max": null,
   "unidade": "por animal",
   "texto": "2,5 mg/gato VO a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Ramipril": {
  "cao": {
   "min": "0,125",
   "max": "0,25",
   "unidade": "mg/kg",
   "texto": "0,125 a 0,25 mg/kg VO a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Lidocaína": {
  "cao": {
   "min": "2",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "Bolus 2 mg/kg IV em 30 s-2 min (máx. cumulativo 8 mg/kg em 30 min); depois 25 a 80 mcg/kg/min IV em infusão contínua",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  },
  "gato": {
   "min": "0,1",
   "max": "0,4",
   "unidade": "mg/kg",
   "texto": "Bolus 0,1 a 0,4 mg/kg IV em 1 min (máx. 3 doses); depois 10 a 20 mcg/kg/min IV em infusão contínua; gatos são sensíveis (efeitos no SNC)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Procainamida": {
  "cao": {
   "min": "2",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "Bolus 2 mg/kg IV em 5 min, titulando até máx. 20 mg/kg em 10-15 min; depois 25-40 mcg/kg/min IV ou 10-20 mg/kg IM/SC a cada 4-6 h; VO 10-20 mg/kg a cada 8 h (liberação lenta)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  },
  "gato": {
   "min": "1",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "1 a 2 mg/kg IV lentamente, em 20 min",
   "fonte": "https://sites.tufts.edu/cardiorush/files/2022/05/Cardiology-Drug-Formulary-4-2022.pdf"
  }
 },
 "Quinidina": {
  "cao": {
   "min": "6",
   "max": "20",
   "unidade": "mg/kg",
   "texto": "6 a 20 mg/kg VO a cada 6-8 h (sulfato: 5-10 mg/kg IV a cada 6 h; gluconato: 6-20 mg/kg IM a cada 6 h); pouco usada atualmente",
   "fonte": "https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-cardiovascular-system/antiarrhythmics-for-use-in-animals"
  }
 },
 "Mexiletina": {
  "cao": {
   "min": "4",
   "max": "8",
   "unidade": "mg/kg",
   "texto": "4 a 8 mg/kg VO a cada 8 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Propranolol": {
  "cao": {
   "min": "0,2",
   "max": "1,5",
   "unidade": "mg/kg",
   "texto": "0,2 a 1,5 mg/kg VO a cada 8 h, titulando ao efeito",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  },
  "gato": {
   "min": "0,4",
   "max": "1,2",
   "unidade": "mg/kg",
   "texto": "0,4 a 1,2 mg/kg (2,5 a 5 mg/gato) VO a cada 8 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Atenolol": {
  "cao": {
   "min": "0,2",
   "max": "1,5",
   "unidade": "mg/kg",
   "texto": "0,2 a 1,5 mg/kg VO a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  },
  "gato": {
   "min": "1",
   "max": "2,5",
   "unidade": "mg/kg",
   "texto": "1 a 2,5 mg/kg (6,25 a 12,5 mg/gato) VO a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Metoprolol": {
  "cao": {
   "min": "0,2",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "Iniciar 0,2 mg/kg VO a cada 12 h e titular lentamente até 0,4 a 1,0 mg/kg a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Esmolol": {
  "cao": {
   "min": "0,1",
   "max": "0,5",
   "unidade": "mg/kg",
   "texto": "Bolus lento 0,1 a 0,5 mg/kg IV em 2-5 min; depois 10 a 200 mcg/kg/min IV em infusão contínua, se necessário",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  },
  "gato": {
   "min": "0,1",
   "max": "0,5",
   "unidade": "mg/kg",
   "texto": "Bolus lento 0,1 a 0,5 mg/kg IV em 2-5 min; depois 10 a 200 mcg/kg/min IV em infusão contínua, se necessário (igual ao cão)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Carvedilol": {
  "cao": {
   "min": "0,2",
   "max": "1,5",
   "unidade": "mg/kg",
   "texto": "Iniciar 0,2 a 0,4 mg/kg VO a cada 12 h; titular a cada 2 semanas até 1,5 mg/kg a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  },
  "gato": {
   "min": null,
   "max": null,
   "unidade": "por animal",
   "texto": "1,6 a 3,125 mg/gato VO a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Amiodarona": {
  "cao": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "Ataque 8-10 mg/kg VO a cada 12 h por 7-10 dias; manutenção 5 a 10 mg/kg VO a cada 24 h. IV: 2-5 mg/kg em 30-60 min",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Sotalol": {
  "cao": {
   "min": "1",
   "max": "3,5",
   "unidade": "mg/kg",
   "texto": "1 a 3,5 mg/kg VO a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  },
  "gato": {
   "min": "1",
   "max": "3,5",
   "unidade": "mg/kg",
   "texto": "1 a 3,5 mg/kg VO a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Diltiazem": {
  "cao": {
   "min": "0,5",
   "max": "3",
   "unidade": "mg/kg",
   "texto": "0,5 a 3 mg/kg VO a cada 8 h (liberação imediata); liberação prolongada 2-4 mg/kg VO a cada 12 h; IV 0,05-0,1 mg/kg em bolus lento (5 min)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  },
  "gato": {
   "min": "1,5",
   "max": "3",
   "unidade": "mg/kg",
   "texto": "1,5 a 3 mg/kg (7,5 a 15 mg/gato) VO a cada 8-12 h; liberação prolongada 30-60 mg/gato a cada 12-24 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cardiac-medications-of-dogs-and-cats"
  }
 },
 "Ciproeptadina": {
  "gato": {
   "min": null,
   "max": null,
   "unidade": "por animal",
   "texto": "1–4 mg/gato VO a cada 12 h (dose fixa por animal)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/drugs-used-to-stimulate-appetite"
  }
 },
 "Mirtazapina": {
  "cao": {
   "min": null,
   "max": null,
   "unidade": "por animal",
   "texto": "VO a cada 24 h, dose fixa por faixa de peso: <7 kg 3,75 mg/cão; 7–15 kg 7,5 mg/cão; 15–30 kg 15 mg/cão; >30 kg 30 mg/cão (máx. 30 mg)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/drugs-used-to-stimulate-appetite"
  },
  "gato": {
   "min": null,
   "max": null,
   "unidade": "por animal",
   "texto": "2 mg/gato VO a cada 48 h, por até 3 semanas (bula Mirtz, Agener União)",
   "fonte": "https://agener.com.br/wp-content/uploads/2024/04/4026406-Mirtz.pdf"
  }
 },
 "Capromorelina": {
  "gato": {
   "min": "2",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "2 mg/kg VO a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/drugs-used-to-stimulate-appetite"
  }
 },
 "Carvão ativado": {
  "cao": {
   "min": "1",
   "max": "2",
   "unidade": "g/kg",
   "texto": "1–2 g/kg VO; pode repetir a cada 4–6 h se necessário (a fonte não separa por espécie)",
   "fonte": "https://www.msdvetmanual.com/toxicology/toxicology-introduction/principles-of-toxicosis-treatment-in-animals"
  },
  "gato": {
   "min": "1",
   "max": "2",
   "unidade": "g/kg",
   "texto": "1–2 g/kg VO; pode repetir a cada 4–6 h se necessário (a fonte não separa por espécie)",
   "fonte": "https://www.msdvetmanual.com/toxicology/toxicology-introduction/principles-of-toxicosis-treatment-in-animals"
  }
 },
 "Metoclopramida": {
  "cao": {
   "min": "0,2",
   "max": "0,5",
   "unidade": "mg/kg",
   "texto": "0,2–0,5 mg/kg VO ou SC a cada 8 h; ou 0,01–0,02 mg/kg/h em infusão IV",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/prokinetic-drugs"
  },
  "gato": {
   "min": "0,2",
   "max": "0,5",
   "unidade": "mg/kg",
   "texto": "0,2–0,5 mg/kg VO ou SC a cada 8 h; ou 0,01–0,02 mg/kg/h em infusão IV",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/prokinetic-drugs"
  }
 },
 "Domperidona": {
  "cao": {
   "min": "0,1",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,5–1 mg/kg VO; ou 0,1–0,5 mg/kg IM (a fonte não informa o intervalo)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/prokinetic-drugs"
  },
  "gato": {
   "min": "0,1",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,5–1 mg/kg VO; ou 0,1–0,5 mg/kg IM (a fonte não informa o intervalo)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/prokinetic-drugs"
  }
 },
 "Cimetidina": {
  "cao": {
   "min": "5",
   "max": "10",
   "unidade": "mg/kg",
   "texto": "5–10 mg/kg VO a cada 6 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/antiulcerative-drugs"
  }
 },
 "Ranitidina": {
  "cao": {
   "min": "0,5",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "0,5 mg/kg VO, SC ou IV a cada 12 h (antiulceroso); 1–2 mg/kg VO a cada 12 h (como pró-cinético)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/antiulcerative-drugs"
  },
  "gato": {
   "min": "2,5",
   "max": "3,5",
   "unidade": "mg/kg",
   "texto": "2,5 mg/kg IV a cada 12 h ou 3,5 mg/kg VO a cada 12 h",
   "fonte": "https://www.cliniciansbrief.com/column/category/column/capsules/emesis-management-cats"
  }
 },
 "Famotidina": {
  "cao": {
   "min": "0,5",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,5–1 mg/kg VO ou IV a cada 24 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/antiulcerative-drugs"
  },
  "gato": {
   "min": "0,5",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,5–1 mg/kg a cada 12–24 h (dose empírica)",
   "fonte": "https://www.cliniciansbrief.com/column/category/column/capsules/emesis-management-cats"
  }
 },
 "Nizatidina": {
  "cao": {
   "min": "2,5",
   "max": "5",
   "unidade": "mg/kg",
   "texto": "2,5–5 mg/kg VO a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/prokinetic-drugs"
  },
  "gato": {
   "min": "2,5",
   "max": "5",
   "unidade": "mg/kg",
   "texto": "2,5–5 mg/kg VO a cada 12 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/prokinetic-drugs"
  }
 },
 "Omeprazol": {
  "cao": {
   "min": "0,7",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,7–1 mg/kg VO a cada 24 h, por 28 dias (bula Gaviz V, Agener União)",
   "fonte": "https://agener.com.br/wp-content/uploads/2020/01/4034938-Gaviz-V.pdf"
  },
  "gato": {
   "min": "0,7",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,7–1 mg/kg VO a cada 24 h, por 28 dias (bula Gaviz V, Agener União)",
   "fonte": "https://agener.com.br/wp-content/uploads/2020/01/4034938-Gaviz-V.pdf"
  }
 },
 "Sucralfato": {
  "cao": {
   "min": null,
   "max": null,
   "unidade": "por animal",
   "texto": "500–1000 mg/cão VO a cada 6–8 h (dose fixa por animal)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/antiulcerative-drugs"
  },
  "gato": {
   "min": null,
   "max": null,
   "unidade": "por animal",
   "texto": "250–500 mg/gato VO a cada 8–12 h (dose fixa por animal)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/antiulcerative-drugs"
  }
 },
 "Dimenidrinato": {
  "cao": {
   "min": "4",
   "max": "8",
   "unidade": "mg/kg",
   "texto": "4–8 mg/kg VO, IM ou IV a cada 8 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/first-generation-antihistamines"
  },
  "gato": {
   "min": "4",
   "max": "8",
   "unidade": "mg/kg",
   "texto": "4–8 mg/kg VO, IM ou IV a cada 8 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/first-generation-antihistamines"
  }
 },
 "Ondansetrona": {
  "cao": {
   "min": "0,5",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "0,5–1 mg/kg VO a cada 12 h, por até 5 dias (bula Vonau Vet, Avert)",
   "fonte": "https://www.cobasi.com.br/antiemetico-para-caes-vonau-vet-avert-3912395/p"
  },
  "gato": {
   "min": "0,5",
   "max": "0,5",
   "unidade": "mg/kg",
   "texto": "0,5 mg/kg a cada 12 h (dose empírica)",
   "fonte": "https://www.cliniciansbrief.com/column/category/column/capsules/emesis-management-cats"
  }
 },
 "Maropitant": {
  "cao": {
   "min": "1",
   "max": "2",
   "unidade": "mg/kg",
   "texto": "1 mg/kg SC a cada 24 h, por até 5 dias; comprimidos: mínimo de 2 mg/kg VO a cada 24 h (bula Cerenia, Zoetis)",
   "fonte": "https://www2.zoetis.com.br/content/pt/pages/Especies/Caes-e-Gatos/Veterinario/Bulario/_assets/cerenia-injetavel.pdf"
  },
  "gato": {
   "min": "1",
   "max": "1",
   "unidade": "mg/kg",
   "texto": "1 mg/kg IV, SC ou VO a cada 24 h (dose estimada; a bula brasileira do Cerenia injetável é só para cães)",
   "fonte": "https://www.cliniciansbrief.com/column/category/column/capsules/emesis-management-cats"
  }
 },
 "Óleo mineral": {
  "gato": {
   "min": null,
   "max": null,
   "unidade": "por animal",
   "texto": "5–10 mL/gato por via retal (enema); o MSD recomenda limitar o óleo mineral à via retal",
   "fonte": "https://www.msdvetmanual.com/digestive-system/diseases-of-the-stomach-and-intestines-in-small-animals/constipation-and-obstipation-in-small-animals"
  }
 },
 "Lactulose": {
  "cao": {
   "min": "0,25",
   "max": "0,5",
   "unidade": "mL/kg",
   "texto": "0,25–0,5 mL/kg VO a cada 6–8 h",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cathartic-and-laxative-drugs"
  },
  "gato": {
   "min": "0,5",
   "max": "0,5",
   "unidade": "mL/kg",
   "texto": "0,5 mL/kg VO a cada 8–12 h (texto de pequenos animais, sem separar espécie); enema: 5–10 mL/gato",
   "fonte": "https://www.msdvetmanual.com/digestive-system/diseases-of-the-stomach-and-intestines-in-small-animals/constipation-and-obstipation-in-small-animals"
  }
 },
 "Polietilenoglicol": {
  "gato": {
   "min": null,
   "max": null,
   "unidade": "por animal",
   "texto": "PEG 3350: 0,3–0,6 g/gato VO no alimento a cada 12 h (dose fixa por animal)",
   "fonte": "https://www.msdvetmanual.com/multimedia/table/cathartic-and-laxative-drugs"
  }
 }
};
