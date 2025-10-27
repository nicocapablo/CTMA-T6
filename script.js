// --- PREGUNTAS ---
const preguntas = [
  {
  texto: "Quin és l’objectiu principal de l’ecoetiquetatge?",
  opciones: [
    "a) Informar el consumidor sobre les característiques ambientals dels productes",
    "b) Regular els preus dels productes ecològics",
    "c) Substituir els certificats ISO",
    "d) Afavorir el consum d’energia elèctrica"
  ],
  correcta: "a"
},
{
  texto: "Quin tipus de mecanisme és l’ecoetiquetatge segons la seva funció?",
  opciones: [
    "a) Un mecanisme de mercat voluntari",
    "b) Una norma legal obligatòria",
    "c) Un sistema de control financer",
    "d) Un impost ecològic"
  ],
  correcta: "a"
},
{
  texto: "Quina és l’ecoetiqueta oficial de la Unió Europea?",
  opciones: [
    "a) L’Ecolabel europeu (flor amb estrelles)",
    "b) El segell Energy Star",
    "c) L’etiqueta AENOR verd",
    "d) El logotip ISO 14001"
  ],
  correcta: "a"
},
{
  texto: "Quan es va crear l’Ecolabel europeu?",
  opciones: [
    "a) 1987",
    "b) 1992",
    "c) 2001",
    "d) 2010"
  ],
  correcta: "b"
},
{
  texto: "Quin reglament regula actualment l’Ecolabel europeu?",
  opciones: [
    "a) Reglament (CE) 66/2010",
    "b) Reglament (UE) 2001/12",
    "c) Reglament (CE) 1221/2009",
    "d) Directiva 75/2010"
  ],
  correcta: "a"
},
{
  texto: "A quin organisme correspon la gestió de l’Ecolabel a Espanya?",
  opciones: [
    "a) El Ministeri per a la Transició Ecològica (MITECO)",
    "b) La Comissió Europea",
    "c) L’Agència Catalana de Residus",
    "d) AENOR"
  ],
  correcta: "a"
},
{
  texto: "Quin tipus d’etiqueta és l’Ecolabel segons la classificació ISO 14020?",
  opciones: [
    "a) Tipus I (basada en criteris múltiples i verificació externa)",
    "b) Tipus II (autodeclaració ambiental)",
    "c) Tipus III (declaració ambiental de producte)",
    "d) Tipus IV (declaració voluntària de qualitat)"
  ],
  correcta: "a"
},
{
  texto: "Quina d’aquestes característiques defineix les etiquetes ambientals de Tipus I segons ISO 14024?",
  opciones: [
    "a) Són voluntàries, basades en criteris múltiples i verificades per tercers independents",
    "b) Són obligatòries per a tots els productes industrials",
    "c) Només s’apliquen a serveis",
    "d) Són autodeclaracions fetes pel fabricant"
  ],
  correcta: "a"
},
{
  texto: "Quina és la característica de les ecoetiquetes de Tipus II segons ISO 14021?",
  opciones: [
    "a) Són autodeclaracions ambientals del fabricant sense verificació externa",
    "b) Són certificacions oficials de la UE",
    "c) Són obligatoris per a productes alimentaris",
    "d) Són gestionades per organismes públics"
  ],
  correcta: "a"
},
{
  texto: "Quina és la característica principal de les etiquetes de Tipus III segons ISO 14025?",
  opciones: [
    "a) Basades en dades quantificades procedents d’un ACV i verificades per tercers",
    "b) Basades en criteris qualitatius sense verificació",
    "c) Aplicables només a serveis de neteja",
    "d) Exclusivament orientades al sector alimentari"
  ],
  correcta: "a"
},
{
  texto: "Quina és una diferència entre l’Ecolabel i l’etiqueta Energy Star?",
  opciones: [
    "a) L’Ecolabel avalua l’impacte ambiental global; Energy Star només l’eficiència energètica",
    "b) Energy Star és europea i Ecolabel és americana",
    "c) L’Ecolabel és obligatori per a ordinadors",
    "d) Energy Star requereix ACV complet"
  ],
  correcta: "a"
},
{
  texto: "Què significa la 'producció neta' segons el Programa de Nacions Unides per al Medi Ambient (PNUMA)?",
  opciones: [
    "a) Una estratègia preventiva que aplica processos, productes i serveis per reduir riscos per a les persones i el medi ambient",
    "b) Un sistema de control econòmic del reciclatge",
    "c) Un programa de compensació d’emissions",
    "d) Un conjunt de mesures correctores després de produir contaminació"
  ],
  correcta: "a"
},
{
  texto: "Quina és la diferència principal entre producció neta i tractament final?",
  opciones: [
    "a) La producció neta és preventiva; el tractament final és correctiu",
    "b) El tractament final és més econòmic",
    "c) La producció neta s’aplica només a grans empreses",
    "d) El tractament final no redueix residus"
  ],
  correcta: "a"
},
{
  texto: "Quin objectiu té la producció neta dins la indústria?",
  opciones: [
    "a) Millorar l’eficiència en l’ús de recursos i reduir la generació de residus i emissions",
    "b) Augmentar la productivitat sense tenir en compte el medi ambient",
    "c) Incrementar el consum d’energia",
    "d) Substituir la normativa IPPC"
  ],
  correcta: "a"
},
{
  texto: "Quins són els tres nivells de prevenció de la contaminació segons el PNUMA?",
  opciones: [
    "a) Prevenció en origen, reciclatge intern i tractament final",
    "b) Transport, distribució i consum",
    "c) Reciclatge, residus i emissions",
    "d) Producció, màrqueting i consum"
  ],
  correcta: "a"
},
{
  texto: "Quin és un exemple de mesura de prevenció en origen?",
  opciones: [
    "a) Substitució de productes tòxics per alternatives menys perilloses",
    "b) Tractament d’aigües residuals després de produir",
    "c) Eliminació de residus per incineració",
    "d) Construcció d’abocadors segellats"
  ],
  correcta: "a"
},
{
  texto: "Què significa la 'ecoeficiència' dins la producció neta?",
  opciones: [
    "a) Produir més amb menys recursos i impacte ambiental",
    "b) Produir més energia a partir de fonts fòssils",
    "c) Reduir el temps de producció sense considerar residus",
    "d) Ampliar la capacitat de producció a qualsevol cost"
  ],
  correcta: "a"
},
{
  texto: "Quina fórmula expressa la ecoeficiència?",
  opciones: [
    "a) Valor del producte / Impacte ambiental",
    "b) Impacte ambiental / Valor del producte",
    "c) Cost / Recursos utilitzats",
    "d) Emissions / Productivitat"
  ],
  correcta: "a"
},
{
  texto: "Quin és un exemple pràctic d’ecoeficiència?",
  opciones: [
    "a) Reduir el consum d’aigua i energia mantenint el mateix nivell de producció",
    "b) Augmentar les hores de treball per unitat produïda",
    "c) Emprar més matèries primeres per producte",
    "d) Traslladar la producció a altres països"
  ],
  correcta: "a"
},
{
  texto: "Quina és la principal eina de la producció neta per aconseguir ecoeficiència?",
  opciones: [
    "a) Auditoria ambiental i optimització de processos",
    "b) Avaluació econòmica del mercat",
    "c) Ampliació d’instal·lacions",
    "d) Ús intensiu de combustibles fòssils"
  ],
  correcta: "a"
},
{
  texto: "Quina és la diferència entre ecoeficiència i ecodisseny?",
  opciones: [
    "a) L’ecoeficiència optimitza processos existents; l’ecodisseny actua des de la fase de concepció del producte",
    "b) L’ecodisseny se centra només en residus finals",
    "c) L’ecoeficiència és obligatòria per llei",
    "d) L’ecodisseny només s’aplica a edificis"
  ],
  correcta: "a"
},
{
  texto: "Quin és l’objectiu principal de l’ecodisseny?",
  opciones: [
    "a) Reduir l’impacte ambiental d’un producte durant tot el seu cicle de vida",
    "b) Augmentar el cost de producció",
    "c) Facilitar la fabricació en sèrie",
    "d) Millorar exclusivament l’estètica del producte"
  ],
  correcta: "a"
},
{
  texto: "Quina norma europea promou l’ecodisseny de productes relacionats amb l’energia?",
  opciones: [
    "a) Directiva 2009/125/CE",
    "b) Directiva 2015/720/UE",
    "c) Reglament (CE) 66/2010",
    "d) Directiva 75/2010/UE"
  ],
  correcta: "a"
},
{
  texto: "Quin és un exemple d’aplicació de l’ecodisseny?",
  opciones: [
    "a) Utilitzar materials reciclats i fàcilment separables",
    "b) Afegir més components per millorar el rendiment",
    "c) Augmentar la potència sense millorar l’eficiència",
    "d) Reduir la vida útil del producte per incrementar vendes"
  ],
  correcta: "a"
},
{
  texto: "Quin benefici aporta l’ecodisseny a les empreses?",
  opciones: [
    "a) Redueix costos i millora la imatge ambiental",
    "b) Augmenta la despesa energètica",
    "c) Redueix la qualitat dels productes",
    "d) Limita la innovació tecnològica"
  ],
  correcta: "a"
},
{
  texto: "Quina relació hi ha entre l’ecodisseny i el cicle de vida del producte?",
  opciones: [
    "a) L’ecodisseny integra la visió de tot el cicle de vida des del disseny inicial",
    "b) El cicle de vida només s’analitza després de la producció",
    "c) L’ecodisseny no considera la fase de reciclatge",
    "d) El cicle de vida no s’aplica a productes industrials"
  ],
  correcta: "a"
},
{
  texto: "Quin instrument permet avaluar quantitativament l’efectivitat d’un ecodisseny?",
  opciones: [
    "a) L’Anàlisi de Cicle de Vida (ACV)",
    "b) L’auditoria financera",
    "c) L’avaluació de riscos laborals",
    "d) El pla de màrqueting"
  ],
  correcta: "a"
},
{
  texto: "Quin és un exemple d’estratègia de producció neta?",
  opciones: [
    "a) Canviar a matèries primeres menys tòxiques",
    "b) Incrementar la velocitat de producció sense control ambiental",
    "c) Substituir la depuradora per una planta d’incineració",
    "d) Utilitzar més aigua per netejar instal·lacions"
  ],
  correcta: "a"
},
{
  texto: "Quina eina pot utilitzar-se per identificar oportunitats de producció neta?",
  opciones: [
    "a) Auditoria ambiental i balanç de materials",
    "b) Estudi de mercat i vendes",
    "c) Pla d’expansió comercial",
    "d) Informe financer trimestral"
  ],
  correcta: "a"
},
{
  texto: "Quin és un exemple d’aplicació del principi de producció neta en el sector tèxtil?",
  opciones: [
    "a) Reutilitzar aigua de rentat i reduir productes químics",
    "b) Incrementar la temperatura dels rentats",
    "c) Utilitzar tints amb metalls pesants",
    "d) Descartar teixits reciclats"
  ],
  correcta: "a"
},
{
  texto: "Quin avantatge ofereix l’ecoetiquetatge a les empreses?",
  opciones: [
    "a) Millora la imatge i competitivitat al mercat",
    "b) Redueix les vendes de productes",
    "c) Evita el compliment legal",
    "d) Incrementa els costos administratius"
  ],
  correcta: "a"
},
{
  texto: "Quin avantatge aporta l’ecoetiquetatge al consumidor?",
  opciones: [
    "a) Permet escollir productes ambientalment preferibles",
    "b) Redueix la informació disponible",
    "c) Augmenta la confusió entre marques",
    "d) Només informa del preu final"
  ],
  correcta: "a"
},
{
  texto: "Quin és un dels principals reptes de l’ecoetiquetatge?",
  opciones: [
    "a) Evitar l’excés de segells i etiquetes que confonen el consumidor",
    "b) Reduir el nombre d’empreses certificades",
    "c) Substituir els controls ambientals per autodeclaracions",
    "d) Eliminar els criteris de verificació"
  ],
  correcta: "a"
},
{
  texto: "Què significa el terme 'greenwashing'?",
  opciones: [
    "a) Pràctica d’empreses que es presenten com sostenibles sense complir realment criteris ambientals",
    "b) Procés de neteja ecològica d’aigües residuals",
    "c) Certificació europea de productes verds",
    "d) Estratègia d’eficiència energètica"
  ],
  correcta: "a"
},
{
  texto: "Com es pot evitar el greenwashing?",
  opciones: [
    "a) Utilitzant etiquetes verificades externament i comunicant de manera transparent",
    "b) Simplificant tota la informació ambiental",
    "c) Evitant la publicitat ecològica",
    "d) Utilitzant colors verds en els envasos"
  ],
  correcta: "a"
},
{
  texto: "Quin és un benefici global de la producció neta per a la societat?",
  opciones: [
    "a) Reduir la contaminació i conservar recursos naturals",
    "b) Augmentar la generació de residus industrials",
    "c) Incrementar la dependència energètica",
    "d) Substituir la innovació per processos antics"
  ],
  correcta: "a"
},
{
  texto: "Quin concepte combina la competitivitat econòmica amb la sostenibilitat ambiental?",
  opciones: [
    "a) Desenvolupament sostenible",
    "b) Productivitat industrial",
    "c) Greenwashing",
    "d) Control de qualitat"
  ],
  correcta: "a"
},
{
  texto: "Quina diferència hi ha entre un producte ecològic i un producte ecoetiquetat?",
  opciones: [
    "a) El producte ecoetiquetat ha estat verificat per tercers segons criteris oficials",
    "b) El producte ecològic sempre és més barat",
    "c) El producte ecoetiquetat és només d’origen agrícola",
    "d) No hi ha cap diferència real"
  ],
  correcta: "a"
},
{
  texto: "Quin és un exemple d’etiqueta de Tipus II?",
  opciones: [
    "a) Logotip 'reciclable' imprès pel mateix fabricant sense verificació externa",
    "b) Ecolabel europeu",
    "c) Etiqueta Energy Star",
    "d) Declaració ambiental de producte"
  ],
  correcta: "a"
},
{
  texto: "Quina d’aquestes afirmacions és certa sobre la producció neta?",
  opciones: [
    "a) És una estratègia preventiva aplicable a tots els sectors industrials",
    "b) Només s’aplica a empreses grans",
    "c) És obligatòria per llei a la UE",
    "d) Només tracta residus sòlids"
  ],
  correcta: "a"
}
];
// --- FRASES DE ÁNIMO ---
const frases_animo = [
  "¡Muy bien! 😎",
  "¡Eso es, perfecto, te camelo caramelo! 🔥",
  "¡Ole tú huevos! 💪",
  "¡Exacto, estás on fire! 🚀",
  "¡Qué máquina eres! 😍",
  "¡Correcto, así se hace! 👏",
  "¡Te lo sabes de memoria ya! 💥"
];

// --- VARIABLES ---
let i = 0;
let puntuacion = 0;
let preguntasParaEsteTest = [];

// --- FUNCIONES ---

/**
 * Baraja un array aleatoriamente (algoritmo Fisher-Yates).
 * @param {Array} array El array a barajar.
 */
function barajarPreguntas(array) {
  let currentIndex = array.length,  randomIndex;

  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
  return array;
}

/**
 * Muestra un mensaje en el chat.
 * @param {string} texto El contenido del mensaje.
 * @param {string} tipo 'bot' o 'user'.
 */
function mostrarMensaje(texto, tipo) {
  const chat = document.getElementById("chat");
  const msg = document.createElement("div");
  msg.classList.add("message", tipo);
  // Convierte los saltos de línea (\n) en etiquetas <br>
  msg.innerHTML = texto.replace(/\n/g, "<br>");
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

/**
 * Muestra la pregunta actual y sus opciones en un solo mensaje.
 */
function mostrarPregunta() {
  // Usa el array de 20 preguntas
  if (!preguntasParaEsteTest[i]) return;

  const p = preguntasParaEsteTest[i];
  // Une la pregunta y las opciones en un solo texto
  const textoCompleto = `${p.texto}\n\n${p.opciones.join("\n")}`;
  mostrarMensaje(textoCompleto, "bot");
}

/**
 * Procesa la respuesta del usuario.
 * @param {string} opcionElegida "a", "b", "c" o "d".
 */
function responder(opcionElegida) {
  // Usa el array de 20 preguntas
  if (!preguntasParaEsteTest[i]) return;

  const p = preguntasParaEsteTest[i];
  // Muestra solo la letra, como pediste
  mostrarMensaje(`${opcionElegida.toUpperCase()}`, "user");

  if (opcionElegida === p.correcta) {
    puntuacion++;
    mostrarMensaje(frases_animo[Math.floor(Math.random() * frases_animo.length)], "bot");
  } else {
    mostrarMensaje(`❌ Incorrecto. La respuesta correcta era ${p.correcta.toUpperCase()}.`, "bot");
  }

  i++;
  // Comprueba si quedan preguntas en el array de 20
  if (i < preguntasParaEsteTest.length) {
    setTimeout(mostrarPregunta, 800);
  } else {
    setTimeout(() => {
      // Muestra la puntuación final sobre 20 (o el total que haya)
      mostrarMensaje(`🏁 Has acertado ${puntuacion} de ${preguntasParaEsteTest.length} preguntas. 💡`, "bot");
      desactivarBotones();
    }, 800);
  }
}

/**
 * Desactiva los botones de opción al final del test.
 */
function desactivarBotones() {
  document.querySelectorAll(".btn-opcion").forEach(btn => btn.disabled = true);
}

// --- ARRANQUE ---
document.addEventListener("DOMContentLoaded", () => {
  i = 0;
  puntuacion = 0;
  
  // 1. Barajamos TODO el array de preguntas
  barajarPreguntas(preguntas); 
  
  // 2. Nos quedamos solo con las 20 primeras (o menos, si el array es más corto)
  preguntasParaEsteTest = preguntas.slice(0, 20); 

  mostrarMensaje(`🧠 Bienvenido al test. Se han elegido ${preguntasParaEsteTest.length} preguntas al azar. 💬`, "bot");
  setTimeout(mostrarPregunta, 500);

  document.getElementById("btnA").onclick = () => responder("a");
  document.getElementById("btnB").onclick = () => responder("b");
  document.getElementById("btnC").onclick = () => responder("c");
  document.getElementById("btnD").onclick = () => responder("d");
});


