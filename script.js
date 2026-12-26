"use strict";

/* ============================================================
   CONFIGURACIÓN EDITABLE
   Cambia aquí los sectores, sus nombres y sus URLs.
   Cada sector debe tener: nombre, etiqueta (texto corto para
   la ruleta) y url. El número de sectores puede cambiar; la
   ruleta se redibuja automáticamente para cualquier cantidad.
   ============================================================ */
const CONFIGURACION = {
  // Audio opcional: coloca "ruleta.mp3" junto a index.html y
  // escribe "ruleta.mp3" aquí. Si queda vacío (o el archivo falla),
  // la aplicación genera el sonido con la Web Audio API.
  archivoAudio: "",

  // Duración y velocidad del giro.
  duracionGiroMs: 8000,
  duracionGiroReducidoMs: 2200,
  vueltasMin: 6,
  vueltasMax: 9,
  vueltasReducidoMin: 2,
  vueltasReducidoMax: 3,

  // Colores alternos de los sectores (rojo y verde profundo).
  coloresSectores: ["#76192c", "#0c2b26"],

  // Lista de sectores. Edita nombre, etiqueta y URL libremente.
  // Lista sincronizada con los proyectos públicos de Consorcioweb (26).
  sectores: [
    {
      nombre: "365 Frases",
      etiqueta: "Frases",
      url: "https://consorcioweb.github.io/365-Frases/"
    },
    {
      nombre: "Cartelera",
      etiqueta: "Cine",
      url: "https://consorcioweb.github.io/Cartelera/"
    },
    {
      nombre: "Código QR",
      etiqueta: "QR",
      url: "https://consorcioweb.github.io/Codigo-QR/"
    },
    {
      nombre: "Ley de Tránsito Terrestre",
      etiqueta: "Tránsito",
      url: "https://consorcioweb.github.io/Ley-de-transito-terrestre/"
    },
    {
      nombre: "Ley de Antecedentes Penales",
      etiqueta: "Penales",
      url: "https://consorcioweb.github.io/Ley-de-Antecendentes-Penales/"
    },
    {
      nombre: "Ley de Delitos Informáticos",
      etiqueta: "Delitos",
      url: "https://consorcioweb.github.io/Ley-Delitos-Informaticos/"
    },
    {
      nombre: "Ley de Delitos Informáticos · nueva versión",
      etiqueta: "Delitos v2",
      url: "https://consorcioweb.github.io/leydelitos/"
    },
    {
      nombre: "Aprendemos Juntos",
      etiqueta: "Aprende",
      url: "https://consorcioweb.github.io/AzarAprendamosJuntos/"
    },
    {
      nombre: "Pablo Chalakani",
      etiqueta: "Chalakani",
      url: "https://consorcioweb.github.io/pablo-chalakani/"
    },
    {
      nombre: "Perfil de MercadoLibre Venezuela",
      etiqueta: "Perfil",
      url: "https://consorcioweb.github.io/perfil/"
    },
    {
      nombre: "Consorcioweb Web · sitio en construcción",
      etiqueta: "Web",
      url: "https://consorcioweb.github.io/Web/"
    },
    {
      nombre: "La Ruleta de las Ideas",
      etiqueta: "Ideas",
      url: "https://portafolio.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de la Grandeza · Lewis Howes",
      etiqueta: "Grandeza",
      url: "https://lewishowes.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta filosófica · Roxana Kreimer",
      etiqueta: "Filosofía",
      url: "https://roxana.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de la Gata · La gata de Schrödinger",
      etiqueta: "La Gata",
      url: "https://lagata.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de Cachetada · CACHETADA",
      etiqueta: "Cachetada",
      url: "https://cachetada.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de Aladetres · Aprendizaje a través de la escucha",
      etiqueta: "Aladetres",
      url: "https://aladetres.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de El Angelito · Inventos, experimentos y reparaciones",
      etiqueta: "Angelito",
      url: "https://elangelito.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de The Diary Of A CEO · Steven Bartlett",
      etiqueta: "Diary",
      url: "https://thediaryofaceo.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta digital · DW Tecnología y mundo digital",
      etiqueta: "DW Tech",
      url: "https://dwtecnologia.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de Tengo un Plan",
      etiqueta: "TengoPlan",
      url: "https://tengounplan.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de InvernovAH · Álvaro H. Jarque",
      etiqueta: "Invernov",
      url: "https://invernovah.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de Farwell Investor",
      etiqueta: "Farwell",
      url: "https://farwellinvestor.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de MrBeast",
      etiqueta: "MrBeast",
      url: "https://mrbeast.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de Euge Oller",
      etiqueta: "Euge",
      url: "https://eugeoller.tu.ia.ve/"
    },
    {
      nombre: "La Ruleta de la Longevidad · Dr. La Rosa",
      etiqueta: "La Rosa",
      url: "https://drlarosa.tu.ia.ve/"
    }
  ]
};

/* ============================================================
   CONSTANTES Y ESTADO
   ============================================================ */
const TAU = Math.PI * 2;
const PUNTERO_ANGULO = -Math.PI / 2; // El puntero está arriba (12 en punto).
const SECTORES = CONFIGURACION.sectores;
const TOTAL_SECTORES = SECTORES.length;
const ANGULO_SECTOR = TAU / TOTAL_SECTORES;
const MOVIMIENTO_REDUCIDO = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const lienzo = document.getElementById("ruleta-canvas");
const contexto = lienzo.getContext("2d");
const ruleta = document.getElementById("ruleta");
const puntero = document.getElementById("puntero");
const botonCentro = document.getElementById("boton-centro");
const hubLabel = document.getElementById("hub-label");
const botonGirar = document.getElementById("boton-girar");
const textoGirar = document.getElementById("texto-girar");
const estado = document.getElementById("estado");
const estadoTexto = document.getElementById("estado-texto");
const resultado = document.getElementById("resultado");
const resultadoNombre = document.getElementById("resultado-nombre");
const resultadoDominio = document.getElementById("resultado-dominio");
const abrirPagina = document.getElementById("abrir-pagina");
const destellos = document.getElementById("destellos");
const pistaRuleta = document.getElementById("pista-ruleta");
const catalogo = document.getElementById("catalogo-paginas");
const catalogoAnterior = document.getElementById("catalogo-anterior");
const catalogoSiguiente = document.getElementById("catalogo-siguiente");
const navegadorDestinos = document.querySelector(".destination-browser");
const tarjetasCatalogo = [];

let anchoRuleta = 0;
let rotacion = PUNTERO_ANGULO - ANGULO_SECTOR / 2; // El primer sector queda arriba.
let estaGirando = false;
let indiceGanador = -1;
let frameGiro = 0;
let frameAjuste = 0;
let frameAlineacion = 0;
let frameFlechasCatalogo = 0;
let ultimoSectorTick = -1;
let ultimoTiempoTick = 0;
let temporizadorFanfarria = 0;
let temporizadorDestellos = 0;
let catalogoBloqueado = false;
let cacheGradientes = null;
let motorAudio = null;

/* ============================================================
   UTILIDADES MATEMÁTICAS
   ============================================================ */
function normalizarAngulo(angulo) {
  const vuelta = angulo % TAU;
  return vuelta < 0 ? vuelta + TAU : vuelta;
}

function limitar(valor, minimo, maximo) {
  return Math.min(maximo, Math.max(minimo, valor));
}

function aleatorioEntre(minimo, maximo) {
  return minimo + Math.random() * (maximo - minimo);
}

function enteroAleatorio(minimo, maximo) {
  return Math.floor(aleatorioEntre(minimo, maximo + 1));
}

function indiceBajoPuntero(angulo) {
  const relativo = normalizarAngulo(PUNTERO_ANGULO - angulo);
  return Math.floor(relativo / ANGULO_SECTOR) % TOTAL_SECTORES;
}

function facilidadGiro(progreso) {
  // Desaceleración marcada al principio y muy suave al final.
  return 1 - Math.pow(1 - limitar(progreso, 0, 1), 4.4);
}

/* ============================================================
   AUDIO
   - Si CONFIGURACION.archivoAudio contiene un archivo válido, se usa.
   - Si no, se sintetiza un sonido de ruleta con Web Audio API:
     un murmullo de giro + un chasquido cada vez que pasa un sector.
   - Todo se inicia desde el clic del usuario (política de autoplay).
   ============================================================ */
function crearMotorAudio(configuracion) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  let audioContexto = null;
  let maestro = null;
  let archivo = null;
  let archivoActivo = false;
  let archivoFallido = false;
  let nodoSintetico = null;
  let bufferRuido = null;

  if (configuracion.archivoAudio) {
    archivo = new Audio();
    archivo.src = configuracion.archivoAudio;
    archivo.loop = true;
    archivo.preload = "auto";
    archivo.volume = 0.62;
    archivo.addEventListener("error", () => {
      archivoFallido = true;
    });
  }

  function asegurarContexto() {
    if (!AudioContextClass) return null;

    if (!audioContexto) {
      audioContexto = new AudioContextClass();
      maestro = audioContexto.createGain();
      maestro.gain.value = 0.82;
      maestro.connect(audioContexto.destination);
    }

    if (audioContexto.state === "suspended") {
      // Se reanuda dentro del gesto del usuario (clic en la ruleta/botón).
      audioContexto.resume().catch(() => {});
    }

    return audioContexto;
  }

  function obtenerBufferRuido(contextoAudio) {
    if (bufferRuido) return bufferRuido;

    const duracion = 2;
    const buffer = contextoAudio.createBuffer(
      1,
      Math.floor(contextoAudio.sampleRate * duracion),
      contextoAudio.sampleRate
    );
    const datos = buffer.getChannelData(0);
    let suave = 0;

    // Ruido marrón: más cálido y menos agresivo que el ruido blanco.
    for (let i = 0; i < datos.length; i += 1) {
      const blanco = Math.random() * 2 - 1;
      suave = (suave + 0.018 * blanco) / 1.018;
      datos[i] = suave * 3.2;
    }

    bufferRuido = buffer;
    return bufferRuido;
  }

  function iniciarSintetico() {
    const contextoAudio = asegurarContexto();
    if (!contextoAudio) return;

    detenerSintetico(0.025);

    const ahora = contextoAudio.currentTime + 0.01;

    const fuenteRuido = contextoAudio.createBufferSource();
    fuenteRuido.buffer = obtenerBufferRuido(contextoAudio);
    fuenteRuido.loop = true;

    const filtro = contextoAudio.createBiquadFilter();
    filtro.type = "bandpass";
    filtro.Q.value = 0.55;
    filtro.frequency.setValueAtTime(720, ahora);
    filtro.frequency.linearRampToValueAtTime(1080, ahora + 1.1);

    const gananciaRuido = contextoAudio.createGain();
    gananciaRuido.gain.setValueAtTime(0.0001, ahora);
    gananciaRuido.gain.exponentialRampToValueAtTime(0.055, ahora + 0.3);
    gananciaRuido.gain.setValueAtTime(0.055, ahora + 4.5);

    fuenteRuido.connect(filtro);
    filtro.connect(gananciaRuido);
    gananciaRuido.connect(maestro);

    // Rumor grave, como el rodamiento de la ruleta.
    const osciladorGrave = contextoAudio.createOscillator();
    osciladorGrave.type = "triangle";
    osciladorGrave.frequency.setValueAtTime(52, ahora);
    osciladorGrave.frequency.linearRampToValueAtTime(42, ahora + 5.5);

    const gananciaGrave = contextoAudio.createGain();
    gananciaGrave.gain.setValueAtTime(0.0001, ahora);
    gananciaGrave.gain.exponentialRampToValueAtTime(0.016, ahora + 0.4);
    gananciaGrave.gain.setValueAtTime(0.016, ahora + 4.8);

    osciladorGrave.connect(gananciaGrave);
    gananciaGrave.connect(maestro);

    // Pequeña modulación del filtro para que el aire no sea estático.
    const lfo = contextoAudio.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.7;
    const profundidadLfo = contextoAudio.createGain();
    profundidadLfo.gain.value = 180;
    lfo.connect(profundidadLfo);
    profundidadLfo.connect(filtro.frequency);

    nodoSintetico = {
      fuentes: [fuenteRuido, osciladorGrave, lfo],
      ganancias: [gananciaRuido, gananciaGrave]
    };

    fuenteRuido.start(ahora);
    osciladorGrave.start(ahora);
    lfo.start(ahora);
  }

  function detenerSintetico(desvanecido = 0.32) {
    if (!nodoSintetico || !audioContexto) return;

    const ahora = audioContexto.currentTime;
    const final = ahora + desvanecido;

    nodoSintetico.ganancias.forEach((ganancia) => {
      const valorActual = Math.max(0.0001, ganancia.gain.value);
      ganancia.gain.cancelScheduledValues(ahora);
      ganancia.gain.setValueAtTime(valorActual, ahora);
      ganancia.gain.exponentialRampToValueAtTime(0.0001, final);
    });

    nodoSintetico.fuentes.forEach((fuente) => {
      try {
        fuente.stop(final + 0.04);
      } catch (error) {
        // La fuente pudo haberse detenido antes; no es un fallo funcional.
      }
    });

    nodoSintetico = null;
  }

  function tick() {
    // Con archivo de audio externo no superponemos chasquidos sintéticos.
    if (!audioContexto || archivoActivo || audioContexto.state !== "running") return;

    const ahora = audioContexto.currentTime;
    const oscilador = audioContexto.createOscillator();
    const ganancia = audioContexto.createGain();

    oscilador.type = "triangle";
    oscilador.frequency.setValueAtTime(880 + Math.random() * 260, ahora);
    oscilador.frequency.exponentialRampToValueAtTime(235, ahora + 0.045);

    ganancia.gain.setValueAtTime(0.0001, ahora);
    ganancia.gain.exponentialRampToValueAtTime(0.075, ahora + 0.0035);
    ganancia.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.06);

    oscilador.connect(ganancia);
    ganancia.connect(maestro);
    oscilador.start(ahora);
    oscilador.stop(ahora + 0.07);
  }

  async function iniciar() {
    asegurarContexto();

    if (archivo && !archivoFallido) {
      try {
        archivo.pause();
        archivo.currentTime = 0;
        await archivo.play();
        archivoActivo = true;
        return "archivo";
      } catch (error) {
        archivoFallido = true;
      }
    }

    iniciarSintetico();
    return "sintetico";
  }

  function detener() {
    if (archivo) {
      archivo.pause();
      try {
        archivo.currentTime = 0;
      } catch (error) {
        // Algunos navegadores no permiten cambiar currentTime si aún no cargó.
      }
    }

    archivoActivo = false;
    detenerSintetico();
  }

  function fanfarria() {
    const contextoAudio = asegurarContexto();
    if (!contextoAudio || contextoAudio.state !== "running") return;

    const ahora = contextoAudio.currentTime + 0.02;
    const notas = [523.25, 659.25, 783.99, 1046.5];

    notas.forEach((frecuencia, indice) => {
      const inicio = ahora + indice * 0.115;
      const oscilador = contextoAudio.createOscillator();
      const ganancia = contextoAudio.createGain();

      oscilador.type = "sine";
      oscilador.frequency.setValueAtTime(frecuencia, inicio);

      ganancia.gain.setValueAtTime(0.0001, inicio);
      ganancia.gain.exponentialRampToValueAtTime(0.052, inicio + 0.025);
      ganancia.gain.exponentialRampToValueAtTime(0.0001, inicio + 0.5);

      oscilador.connect(ganancia);
      ganancia.connect(maestro);
      oscilador.start(inicio);
      oscilador.stop(inicio + 0.55);
    });
  }

  return { iniciar, detener, tick, fanfarria };
}

/* ============================================================
   DIBUJO DE LA RULETA
   ============================================================ */
function prepararGradientes(cx, cy, rInterior, rExterior) {
  if (cacheGradientes && cacheGradientes.ancho === anchoRuleta) {
    return cacheGradientes;
  }

  const rojo = contexto.createRadialGradient(cx, cy, rInterior, cx, cy, rExterior);
  rojo.addColorStop(0, "#360812");
  rojo.addColorStop(0.45, CONFIGURACION.coloresSectores[0]);
  rojo.addColorStop(0.82, "#8f2339");
  rojo.addColorStop(1, "#5b1021");

  const verde = contexto.createRadialGradient(cx, cy, rInterior, cx, cy, rExterior);
  verde.addColorStop(0, "#04120f");
  verde.addColorStop(0.45, CONFIGURACION.coloresSectores[1]);
  verde.addColorStop(0.82, "#16483e");
  verde.addColorStop(1, "#09241f");

  const centro = contexto.createRadialGradient(
    cx - rInterior * 0.3,
    cy - rInterior * 0.35,
    rInterior * 0.08,
    cx,
    cy,
    rInterior
  );
  centro.addColorStop(0, "#1e4b41");
  centro.addColorStop(0.5, "#092a24");
  centro.addColorStop(1, "#020e0c");

  const bordeOro = contexto.createRadialGradient(
    cx - rExterior * 0.34,
    cy - rExterior * 0.4,
    rExterior * 0.2,
    cx,
    cy,
    rExterior
  );
  bordeOro.addColorStop(0, "#fff7cf");
  bordeOro.addColorStop(0.12, "#edd48d");
  bordeOro.addColorStop(0.3, "#b78632");
  bordeOro.addColorStop(0.47, "#f4dda0");
  bordeOro.addColorStop(0.66, "#855817");
  bordeOro.addColorStop(0.84, "#d8ad58");
  bordeOro.addColorStop(1, "#49300a");

  cacheGradientes = { ancho: anchoRuleta, rojo, verde, centro, bordeOro };
  return cacheGradientes;
}

function trazarSector(cx, cy, rExterior, rInterior, desde, hasta) {
  contexto.beginPath();
  contexto.arc(cx, cy, rExterior, desde, hasta);
  contexto.arc(cx, cy, rInterior, hasta, desde, true);
  contexto.closePath();
}

function dibujarRuleta(angulo) {
  if (!anchoRuleta || !contexto) return;

  const tamano = anchoRuleta;
  const cx = tamano / 2;
  const cy = tamano / 2;
  const R = tamano / 2;
  const ahora = performance.now();

  // Proporciones de la ruleta (en relación con el radio total).
  const rBorde = R - 1;
  const rCara = R * 0.9;
  const rSectores = R * 0.866;
  const rInterior = R * 0.248;
  const rNumeros = R * 0.812;
  // Con muchos sectores acercamos las etiquetas al borde para aprovechar
  // un arco mayor y mantener los nombres legibles.
  const rEtiquetas = R * (TOTAL_SECTORES > 18 ? 0.67 : 0.57);

  contexto.clearRect(0, 0, tamano, tamano);

  /* --- Aro exterior metálico --- */
  const gradientes = prepararGradientes(cx, cy, rInterior, rSectores);

  contexto.beginPath();
  contexto.arc(cx, cy, rBorde, 0, TAU);
  contexto.fillStyle = gradientes.bordeOro;
  contexto.fill();

  contexto.beginPath();
  contexto.arc(cx, cy, R * 0.945, 0, TAU);
  contexto.strokeStyle = "rgba(60, 36, 6, 0.55)";
  contexto.lineWidth = Math.max(1, R * 0.006);
  contexto.stroke();

  contexto.beginPath();
  contexto.arc(cx, cy, R * 0.906, 0, TAU);
  contexto.strokeStyle = "rgba(255, 244, 198, 0.45)";
  contexto.lineWidth = Math.max(1, R * 0.0035);
  contexto.stroke();

  /* --- Fondo de la cara --- */
  contexto.beginPath();
  contexto.arc(cx, cy, rCara, 0, TAU);
  contexto.fillStyle = "#041411";
  contexto.fill();

  /* --- Sectores --- */
  for (let i = 0; i < TOTAL_SECTORES; i += 1) {
    const desde = angulo + i * ANGULO_SECTOR;
    const hasta = desde + ANGULO_SECTOR;

    trazarSector(cx, cy, rSectores, rInterior, desde, hasta);
    contexto.fillStyle = i % 2 === 0 ? gradientes.rojo : gradientes.verde;
    contexto.fill();

    // Reflejo interior del sector, para dar volumen a cada cuña.
    contexto.save();
    trazarSector(cx, cy, rSectores, rInterior, desde, hasta);
    contexto.clip();
    const brilloSector = contexto.createLinearGradient(
      cx + Math.cos(desde) * rInterior,
      cy + Math.sin(desde) * rInterior,
      cx + Math.cos(hasta) * rSectores,
      cy + Math.sin(hasta) * rSectores
    );
    brilloSector.addColorStop(0, "rgba(255,255,255,0.055)");
    brilloSector.addColorStop(0.48, "rgba(255,255,255,0)");
    brilloSector.addColorStop(1, "rgba(0,0,0,0.13)");
    contexto.fillStyle = brilloSector;
    contexto.fillRect(0, 0, tamano, tamano);
    contexto.restore();
  }

  /* --- Sector ganador resaltado (solo tras detenerse) --- */
  if (indiceGanador >= 0 && indiceGanador < TOTAL_SECTORES) {
    const desde = angulo + indiceGanador * ANGULO_SECTOR;
    const hasta = desde + ANGULO_SECTOR;

    trazarSector(cx, cy, rSectores - 1, rInterior + 1, desde, hasta);
    contexto.fillStyle = "rgba(255, 225, 139, 0.15)";
    contexto.fill();

    contexto.save();
    contexto.shadowColor = "rgba(255, 235, 170, 0.9)";
    contexto.shadowBlur = R * 0.035;
    trazarSector(cx, cy, rSectores - 1.5, rInterior + 1.5, desde, hasta);
    contexto.strokeStyle = "rgba(255, 240, 184, 0.95)";
    contexto.lineWidth = Math.max(1.6, R * 0.007);
    contexto.stroke();
    contexto.restore();
  }

  /* --- Brillo general y sombra del aro --- */
  contexto.save();
  contexto.beginPath();
  contexto.arc(cx, cy, rCara, 0, TAU);
  contexto.clip();

  const brilloGeneral = contexto.createLinearGradient(cx - R, cy - R, cx + R * 0.8, cy + R);
  brilloGeneral.addColorStop(0, "rgba(255, 250, 226, 0.11)");
  brilloGeneral.addColorStop(0.34, "rgba(255, 255, 255, 0.015)");
  brilloGeneral.addColorStop(0.7, "rgba(0, 0, 0, 0.09)");
  brilloGeneral.addColorStop(1, "rgba(0, 0, 0, 0.26)");
  contexto.fillStyle = brilloGeneral;
  contexto.fillRect(0, 0, tamano, tamano);
  contexto.restore();

  contexto.beginPath();
  contexto.arc(cx, cy, rCara, 0, TAU);
  contexto.strokeStyle = "rgba(0, 0, 0, 0.63)";
  contexto.lineWidth = Math.max(2, R * 0.014);
  contexto.stroke();

  /* --- Separadores y remaches --- */
  for (let i = 0; i < TOTAL_SECTORES; i += 1) {
    const borde = angulo + i * ANGULO_SECTOR;

    contexto.save();
    contexto.translate(cx, cy);
    contexto.rotate(borde);

    contexto.beginPath();
    contexto.moveTo(rInterior, 0);
    contexto.lineTo(rSectores, 0);
    contexto.strokeStyle = "rgba(255, 232, 165, 0.63)";
    contexto.lineWidth = Math.max(1, R * 0.004);
    contexto.stroke();

    contexto.beginPath();
    contexto.moveTo(rInterior, 0);
    contexto.lineTo(rSectores, 0);
    contexto.strokeStyle = "rgba(0, 0, 0, 0.24)";
    contexto.lineWidth = Math.max(0.8, R * 0.0018);
    contexto.stroke();

    // Pequeño rombo dorado en el borde exterior.
    contexto.translate(rSectores - R * 0.014, 0);
    contexto.rotate(Math.PI / 4);
    contexto.fillStyle = "rgba(255, 236, 172, 0.82)";
    contexto.fillRect(-R * 0.006, -R * 0.006, R * 0.012, R * 0.012);
    contexto.restore();
  }

  contexto.beginPath();
  contexto.arc(cx, cy, rSectores, 0, TAU);
  contexto.strokeStyle = "rgba(255, 237, 178, 0.38)";
  contexto.lineWidth = Math.max(1, R * 0.0045);
  contexto.stroke();

  contexto.beginPath();
  contexto.arc(cx, cy, rInterior + 1, 0, TAU);
  contexto.strokeStyle = "rgba(255, 230, 161, 0.42)";
  contexto.lineWidth = Math.max(1, R * 0.0045);
  contexto.stroke();

  /* --- Etiquetas y números de cada sector --- */
  // Con más de doce sectores reducimos ligeramente la tipografía para que
  // los nombres sigan cabiendo dentro de cada cuña.
  const factorEtiqueta = TOTAL_SECTORES > 18 ? 0.0295 : TOTAL_SECTORES > 12 ? 0.036 : 0.041;
  const fuenteEtiqueta = `700 ${Math.max(7.2, R * factorEtiqueta)}px "Trebuchet MS", "Segoe UI", sans-serif`;
  const fuenteNumero = `700 ${Math.max(9, R * 0.034)}px Georgia, "Times New Roman", serif`;
  const anchoMaximoEtiqueta = Math.min(R * 0.285, ANGULO_SECTOR * rEtiquetas * 0.9);

  for (let i = 0; i < TOTAL_SECTORES; i += 1) {
    const centro = angulo + i * ANGULO_SECTOR + ANGULO_SECTOR / 2;
    const sector = SECTORES[i];

    // Nombre corto, orientado tangencialmente.
    contexto.save();
    contexto.translate(cx, cy);
    contexto.rotate(centro);
    contexto.translate(rEtiquetas, 0);
    contexto.rotate(Math.PI / 2);
    contexto.fillStyle = "#fff5dd";
    contexto.font = fuenteEtiqueta;
    contexto.textAlign = "center";
    contexto.textBaseline = "middle";
    contexto.shadowColor = "rgba(0, 0, 0, 0.78)";
    contexto.shadowBlur = Math.max(2, R * 0.012);
    contexto.shadowOffsetY = Math.max(1, R * 0.003);
    contexto.fillText(sector.etiqueta, 0, 0, anchoMaximoEtiqueta);
    contexto.restore();

    // Ficha con el número, más cerca del borde.
    contexto.save();
    contexto.translate(cx, cy);
    contexto.rotate(centro);
    contexto.translate(rNumeros, 0);
    contexto.rotate(Math.PI / 2);

    contexto.beginPath();
    contexto.arc(0, 0, Math.max(9, R * 0.044), 0, TAU);
    contexto.fillStyle = "rgba(3, 16, 13, 0.78)";
    contexto.fill();
    contexto.strokeStyle = "rgba(255, 235, 172, 0.64)";
    contexto.lineWidth = Math.max(1, R * 0.0035);
    contexto.stroke();

    contexto.fillStyle = "#ffe6a1";
    contexto.font = fuenteNumero;
    contexto.textAlign = "center";
    contexto.textBaseline = "middle";
    contexto.fillText(String(i + 1), 0, R * 0.001);
    contexto.restore();
  }

  /* --- Centro metálico --- */
  contexto.beginPath();
  contexto.arc(cx, cy, rInterior, 0, TAU);
  contexto.fillStyle = gradientes.centro;
  contexto.fill();

  contexto.beginPath();
  contexto.arc(cx, cy, rInterior * 0.94, 0, TAU);
  contexto.strokeStyle = "rgba(252, 230, 170, 0.42)";
  contexto.lineWidth = Math.max(1, R * 0.004);
  contexto.stroke();

  contexto.beginPath();
  contexto.arc(cx, cy, rInterior * 0.78, 0, TAU);
  contexto.strokeStyle = "rgba(255, 245, 211, 0.1)";
  contexto.lineWidth = 1;
  contexto.stroke();

  /* --- Luces del aro --- */
  const totalLuces = 28;
  const luzCentral = estaGirando ? Math.floor(ahora / 95) : 0;

  for (let i = 0; i < totalLuces; i += 1) {
    const posicion = (i / totalLuces) * TAU - Math.PI / 2;
    const x = cx + Math.cos(posicion) * R * 0.953;
    const y = cy + Math.sin(posicion) * R * 0.953;
    const encendida = estaGirando ? (i + luzCentral) % 3 === 0 : i % 4 === 0;
    const radioLuz = Math.max(2, R * 0.0105);

    contexto.save();
    if (encendida) {
      contexto.shadowColor = "rgba(255, 231, 157, 0.92)";
      contexto.shadowBlur = R * 0.026;
    }

    contexto.beginPath();
    contexto.arc(x, y, radioLuz, 0, TAU);
    contexto.fillStyle = encendida ? "#fff7cf" : "rgba(255, 225, 149, 0.4)";
    contexto.fill();

    if (encendida) {
      contexto.beginPath();
      contexto.arc(x - radioLuz * 0.24, y - radioLuz * 0.3, radioLuz * 0.36, 0, TAU);
      contexto.fillStyle = "rgba(255, 255, 255, 0.88)";
      contexto.fill();
    }
    contexto.restore();
  }
}

/* ============================================================
   AJUSTE RESPONSIVO DEL LIENZO
   ============================================================ */
function ajustarLienzo() {
  const rect = lienzo.getBoundingClientRect();
  const tamano = Math.floor(Math.min(rect.width, rect.height));

  if (tamano <= 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const pixeles = Math.round(tamano * dpr);

  if (lienzo.width !== pixeles || lienzo.height !== pixeles) {
    lienzo.width = pixeles;
    lienzo.height = pixeles;
  }

  contexto.setTransform(dpr, 0, 0, dpr, 0, 0);
  anchoRuleta = tamano;
  cacheGradientes = null;
  dibujarRuleta(rotacion);
}

function programarAjuste() {
  cancelAnimationFrame(frameAjuste);
  frameAjuste = requestAnimationFrame(ajustarLienzo);
}

/* ============================================================
   INTERFAZ Y ANIMACIONES DE ACOMPAÑAMIENTO
   ============================================================ */
function golpearPuntero() {
  if (MOVIMIENTO_REDUCIDO || typeof puntero.animate !== "function") return;

  puntero.getAnimations().forEach((animacion) => animacion.cancel());
  puntero.animate(
    [
      { transform: "translateX(-50%) rotate(0deg)" },
      { transform: "translateX(-50%) rotate(-3.4deg)", offset: 0.35 },
      { transform: "translateX(-50%) rotate(1.1deg)", offset: 0.7 },
      { transform: "translateX(-50%) rotate(0deg)" }
    ],
    { duration: 92, easing: "ease-out" }
  );
}

function celebrarPuntero() {
  if (MOVIMIENTO_REDUCIDO || typeof puntero.animate !== "function") return;

  puntero.getAnimations().forEach((animacion) => animacion.cancel());
  puntero.animate(
    [
      { transform: "translateX(-50%) rotate(0deg) scale(1)" },
      { transform: "translateX(-50%) rotate(-5deg) scale(1.06)", offset: 0.25 },
      { transform: "translateX(-50%) rotate(2deg) scale(1.02)", offset: 0.55 },
      { transform: "translateX(-50%) rotate(0deg) scale(1)" }
    ],
    { duration: 520, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
  );
}

function crearDestellos() {
  if (MOVIMIENTO_REDUCIDO) return;

  clearTimeout(temporizadorDestellos);
  destellos.replaceChildren();

  const fragmento = document.createDocumentFragment();
  const colores = ["#ffe9a5", "#fff7d6", "#d8ad57", "#8fe7cf"];

  for (let i = 0; i < 18; i += 1) {
    const chispa = document.createElement("span");
    const angulo = Math.random() * TAU;
    const distancia = aleatorioEntre(34, 150);
    const tamano = aleatorioEntre(3, 7);

    chispa.className = "sparkle";
    chispa.style.setProperty("--dx", `${Math.cos(angulo) * distancia}px`);
    chispa.style.setProperty("--dy", `${Math.sin(angulo) * distancia * 0.72}px`);
    chispa.style.setProperty("--size", `${tamano}px`);
    chispa.style.setProperty("--duration", `${aleatorioEntre(0.8, 1.5)}s`);
    chispa.style.setProperty("--delay", `${aleatorioEntre(0, 0.16)}s`);
    chispa.style.setProperty("--spark-color", colores[i % colores.length]);
    fragmento.appendChild(chispa);
  }

  destellos.appendChild(fragmento);
  temporizadorDestellos = window.setTimeout(() => {
    destellos.replaceChildren();
  }, 1900);
}

/* ------------------------------------------------------------
   Catálogo horizontal de acceso directo
   ------------------------------------------------------------ */
function construirCatalogo() {
  if (!catalogo) return;

  const fragmento = document.createDocumentFragment();

  SECTORES.forEach((sector, indice) => {
    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = "destination-card";
    tarjeta.dataset.indice = String(indice);
    tarjeta.setAttribute("aria-pressed", "false");
    tarjeta.setAttribute("aria-label", `Seleccionar ${sector.nombre} directamente`);

    const numero = document.createElement("span");
    numero.className = "destination-card__number";
    numero.textContent = String(indice + 1).padStart(2, "0");

    const cuerpo = document.createElement("span");
    cuerpo.className = "destination-card__body";

    const nombre = document.createElement("span");
    nombre.className = "destination-card__name";
    nombre.textContent = sector.nombre;

    const dominio = document.createElement("span");
    dominio.className = "destination-card__domain";
    dominio.textContent = mostrarDominio(sector.url);

    const flecha = document.createElement("span");
    flecha.className = "destination-card__go";
    flecha.setAttribute("aria-hidden", "true");
    flecha.textContent = "→";

    cuerpo.append(nombre, dominio);
    tarjeta.append(numero, cuerpo, flecha);
    tarjeta.addEventListener("click", () => seleccionarPaginaDirectamente(indice));

    tarjetasCatalogo.push(tarjeta);
    fragmento.appendChild(tarjeta);
  });

  catalogo.replaceChildren(fragmento);
  programarActualizarFlechasCatalogo();
}

function actualizarFlechasCatalogo() {
  if (!catalogo || !catalogoAnterior || !catalogoSiguiente) return;

  if (catalogoBloqueado) {
    catalogoAnterior.disabled = true;
    catalogoSiguiente.disabled = true;
    return;
  }

  const desplazamientoMaximo = Math.max(0, catalogo.scrollWidth - catalogo.clientWidth);
  catalogoAnterior.disabled = catalogo.scrollLeft <= 2;
  catalogoSiguiente.disabled =
    desplazamientoMaximo <= 2 || catalogo.scrollLeft >= desplazamientoMaximo - 2;
}

function programarActualizarFlechasCatalogo() {
  cancelAnimationFrame(frameFlechasCatalogo);
  frameFlechasCatalogo = requestAnimationFrame(actualizarFlechasCatalogo);
}

function desplazarCatalogo(direccion) {
  if (!catalogo || catalogoBloqueado) return;

  const distancia = Math.max(220, catalogo.clientWidth * 0.82);
  catalogo.scrollBy({
    left: direccion * distancia,
    behavior: MOVIMIENTO_REDUCIDO ? "auto" : "smooth"
  });
}

function bloquearCatalogo(bloqueado) {
  catalogoBloqueado = bloqueado;
  navegadorDestinos?.classList.toggle("is-locked", bloqueado);
  catalogo?.setAttribute("aria-busy", String(bloqueado));
  tarjetasCatalogo.forEach((tarjeta) => {
    tarjeta.disabled = bloqueado;
  });
  programarActualizarFlechasCatalogo();
}

function marcarTarjetaSeleccionada(indice) {
  tarjetasCatalogo.forEach((tarjeta, posicion) => {
    const seleccionada = posicion === indice;
    tarjeta.classList.toggle("is-selected", seleccionada);
    tarjeta.setAttribute("aria-pressed", String(seleccionada));
  });
}

function centrarTarjetaEnCatalogo(indice) {
  const tarjeta = tarjetasCatalogo[indice];
  if (!catalogo || !tarjeta) return;

  const rectCatalogo = catalogo.getBoundingClientRect();
  const rectTarjeta = tarjeta.getBoundingClientRect();
  const posicion = catalogo.scrollLeft +
    (rectTarjeta.left - rectCatalogo.left) -
    (rectCatalogo.width - rectTarjeta.width) / 2;
  const maxima = Math.max(0, catalogo.scrollWidth - catalogo.clientWidth);

  catalogo.scrollTo({
    left: limitar(posicion, 0, maxima),
    behavior: MOVIMIENTO_REDUCIDO ? "auto" : "smooth"
  });
}

function actualizarEstado(tipo, mensaje) {
  estado.classList.remove("is-spinning", "is-winner");
  if (tipo) estado.classList.add(tipo);
  estadoTexto.textContent = mensaje;
}

function prepararInterfazDeGiro() {
  estaGirando = true;
  indiceGanador = -1;
  cancelAnimationFrame(frameAlineacion);
  frameAlineacion = 0;
  resultado.hidden = true;
  resultado.classList.remove("is-visible");
  botonGirar.disabled = true;
  botonCentro.disabled = true;
  botonGirar.setAttribute("aria-busy", "true");
  botonCentro.setAttribute("aria-busy", "true");
  ruleta.classList.add("is-spinning");
  ruleta.classList.remove("is-winner");
  ruleta.setAttribute("aria-busy", "true");
  botonCentro.classList.add("is-spinning");
  hubLabel.textContent = "Girando";
  textoGirar.textContent = "Girando…";
  pistaRuleta.lastChild.textContent = " La suerte está en movimiento…";
  actualizarEstado("is-spinning", "La ruleta está girando. Que la suerte decida.");
  destellos.replaceChildren();
  clearTimeout(temporizadorFanfarria);
  marcarTarjetaSeleccionada(-1);
  bloquearCatalogo(true);
}

function restaurarInterfazGanadora(sector) {
  estaGirando = false;
  botonGirar.disabled = false;
  botonCentro.disabled = false;
  botonGirar.removeAttribute("aria-busy");
  botonCentro.removeAttribute("aria-busy");
  ruleta.classList.remove("is-spinning");
  ruleta.classList.add("is-winner");
  ruleta.removeAttribute("aria-busy");
  botonCentro.classList.remove("is-spinning");
  hubLabel.textContent = "Girar";
  textoGirar.textContent = "Girar nuevamente";
  pistaRuleta.lastChild.textContent = " La suerte ya habló. ¿Giras otra vez?";
  actualizarEstado("is-winner", `Destino seleccionado: ${sector.nombre}.`);
  bloquearCatalogo(false);

  resultadoNombre.textContent = sector.nombre;
  resultadoDominio.textContent = mostrarDominio(sector.url);
  abrirPagina.href = sector.url;
  abrirPagina.title = `Abrir ${sector.nombre} en una pestaña nueva`;
  abrirPagina.setAttribute("aria-label", `Abrir ${sector.nombre} en una pestaña nueva`);
}

function mostrarDominio(url) {
  try {
    const direccion = new URL(url);
    return `${direccion.hostname}${direccion.pathname}`;
  } catch (error) {
    return url;
  }
}

function revelarResultado() {
  // Reinicia la animación aunque ya hubiera un resultado visible.
  resultado.classList.remove("is-visible");
  resultado.hidden = false;
  // Fuerza un reflow para reiniciar la animación de entrada en cada giro.
  void resultado.offsetWidth;
  resultado.classList.add("is-visible");
  crearDestellos();
  celebrarPuntero();

  window.setTimeout(() => {
    const rect = resultado.getBoundingClientRect();
    const fueraDeVista = rect.top < 8 || rect.bottom > window.innerHeight - 8;
    const pantallaEstrecha = window.matchMedia("(max-width: 1020px)").matches;

    if (pantallaEstrecha || fueraDeVista) {
      resultado.scrollIntoView({
        behavior: MOVIMIENTO_REDUCIDO ? "auto" : "smooth",
        block: "center"
      });
    }
  }, 160);
}

/* ============================================================
   GIRO
   ============================================================ */
function calcularRotacionFinal(anguloInicial, indiceObjetivo, vueltas) {
  // El centro del sector ganador debe quedar bajo el puntero.
  const centroSector = (indiceObjetivo + 0.5) * ANGULO_SECTOR;
  const desvio = aleatorioEntre(-ANGULO_SECTOR * 0.22, ANGULO_SECTOR * 0.22);
  const objetivo = normalizarAngulo(PUNTERO_ANGULO - centroSector + desvio);
  const actual = normalizarAngulo(anguloInicial);
  const diferencia = normalizarAngulo(objetivo - actual);

  return anguloInicial + vueltas * TAU + diferencia;
}

function alinearRuletaConSector(indice) {
  const centroSector = (indice + 0.5) * ANGULO_SECTOR;
  const objetivo = PUNTERO_ANGULO - centroSector;
  const desde = rotacion;
  const diferencia = normalizarAngulo(objetivo - normalizarAngulo(desde));
  const hasta = desde + diferencia;
  const duracion = MOVIMIENTO_REDUCIDO ? 0 : 640;

  cancelAnimationFrame(frameAlineacion);

  if (duracion === 0 || Math.abs(hasta - desde) < 0.001) {
    rotacion = hasta;
    dibujarRuleta(rotacion);
    return;
  }

  const inicio = performance.now();

  function paso(ahora) {
    const progreso = limitar((ahora - inicio) / duracion, 0, 1);
    rotacion = desde + (hasta - desde) * facilidadGiro(progreso);
    dibujarRuleta(rotacion);

    if (progreso < 1) {
      frameAlineacion = requestAnimationFrame(paso);
    } else {
      rotacion = hasta;
      dibujarRuleta(rotacion);
    }
  }

  frameAlineacion = requestAnimationFrame(paso);
}

function seleccionarPaginaDirectamente(indice) {
  if (estaGirando || indice < 0 || indice >= TOTAL_SECTORES) return;

  cancelAnimationFrame(frameAlineacion);
  frameAlineacion = 0;
  clearTimeout(temporizadorFanfarria);

  const sector = SECTORES[indice];
  indiceGanador = indice;

  // Reutiliza la interfaz de resultado, pero deja claro que fue una elección manual.
  restaurarInterfazGanadora(sector);
  textoGirar.textContent = "Girar la ruleta";
  pistaRuleta.lastChild.textContent = " Elegiste una página directamente. También puedes probar suerte.";
  actualizarEstado("is-winner", `Página elegida: ${sector.nombre}.`);

  marcarTarjetaSeleccionada(indice);
  centrarTarjetaEnCatalogo(indice);
  revelarResultado();
  alinearRuletaConSector(indice);
}

function procesarSonidoDePaso(ahora) {
  const sectorActual = indiceBajoPuntero(rotacion);

  if (sectorActual !== ultimoSectorTick) {
    if (ahora - ultimoTiempoTick >= 38) {
      motorAudio.tick();
      golpearPuntero();
      ultimoTiempoTick = ahora;
    }
    ultimoSectorTick = sectorActual;
  }
}

function finalizarGiro() {
  // El ganador se determina por la posición final real de la ruleta.
  indiceGanador = indiceBajoPuntero(rotacion);
  const sector = SECTORES[indiceGanador];

  dibujarRuleta(rotacion);
  motorAudio.detener();
  restaurarInterfazGanadora(sector);
  marcarTarjetaSeleccionada(indiceGanador);
  centrarTarjetaEnCatalogo(indiceGanador);
  revelarResultado();

  temporizadorFanfarria = window.setTimeout(() => {
    motorAudio.fanfarria();
  }, 190);
}

function animarGiro(rotacionInicial, rotacionFinal, duracion) {
  const inicio = performance.now();

  function paso(ahora) {
    const progreso = limitar((ahora - inicio) / duracion, 0, 1);
    rotacion = rotacionInicial + (rotacionFinal - rotacionInicial) * facilidadGiro(progreso);

    procesarSonidoDePaso(ahora);
    dibujarRuleta(rotacion);

    if (progreso < 1) {
      frameGiro = requestAnimationFrame(paso);
    } else {
      rotacion = rotacionFinal;
      finalizarGiro();
    }
  }

  frameGiro = requestAnimationFrame(paso);
}

async function girarRuleta() {
  if (estaGirando) return;

  // Todos los sonidos se crean desde este gesto del usuario. Si el audio
  // fallara por una restricción del navegador, el giro continúa igualmente.
  try {
    Promise.resolve(motorAudio.iniciar()).catch(() => {});
  } catch (error) {
    // La experiencia visual no debe depender del sonido.
  }

  prepararInterfazDeGiro();

  const duracion = MOVIMIENTO_REDUCIDO
    ? CONFIGURACION.duracionGiroReducidoMs
    : CONFIGURACION.duracionGiroMs;
  const vueltas = MOVIMIENTO_REDUCIDO
    ? enteroAleatorio(CONFIGURACION.vueltasReducidoMin, CONFIGURACION.vueltasReducidoMax)
    : enteroAleatorio(CONFIGURACION.vueltasMin, CONFIGURACION.vueltasMax);
  const indiceObjetivo = enteroAleatorio(0, TOTAL_SECTORES - 1);
  const rotacionFinal = calcularRotacionFinal(rotacion, indiceObjetivo, vueltas);

  ultimoSectorTick = indiceBajoPuntero(rotacion);
  ultimoTiempoTick = 0;

  cancelAnimationFrame(frameGiro);
  animarGiro(rotacion, rotacionFinal, duracion);
}

/* ============================================================
   EVENTOS E INICIALIZACIÓN
   ============================================================ */
function iniciarAplicacion() {
  if (TOTAL_SECTORES < 2) {
    actualizarEstado("", "La ruleta necesita al menos dos sectores configurados.");
    return;
  }

  motorAudio = crearMotorAudio(CONFIGURACION);
  construirCatalogo();

  // Clic directo en cualquier parte de la ruleta.
  ruleta.addEventListener("click", (evento) => {
    if (evento.target.closest("#boton-centro")) return;
    girarRuleta();
  });

  botonCentro.addEventListener("click", girarRuleta);
  botonGirar.addEventListener("click", girarRuleta);

  // Flechas laterales del catálogo horizontal.
  catalogoAnterior.addEventListener("click", () => desplazarCatalogo(-1));
  catalogoSiguiente.addEventListener("click", () => desplazarCatalogo(1));
  catalogo.addEventListener("scroll", programarActualizarFlechasCatalogo, { passive: true });
  window.addEventListener("resize", programarActualizarFlechasCatalogo, { passive: true });

  // Atajos de teclado: espacio o Enter sobre el botón central ya funcionan
  // de forma nativa por ser un <button>.
  document.addEventListener("keydown", (evento) => {
    if (evento.code !== "Space" || evento.repeat) return;

    const activo = document.activeElement;
    const interactivo = activo && (activo.tagName === "BUTTON" || activo.tagName === "A");
    if (!interactivo && !estaGirando) {
      evento.preventDefault();
      girarRuleta();
    }
  });

  if ("ResizeObserver" in window) {
    const observador = new ResizeObserver(programarAjuste);
    observador.observe(lienzo);
  } else {
    window.addEventListener("resize", programarAjuste, { passive: true });
  }

  window.addEventListener("resize", programarAjuste, { passive: true });

  // Primer dibujado.
  requestAnimationFrame(() => {
    ajustarLienzo();
    actualizarEstado("", "La ruleta está lista. ¡Buena suerte!");
  });
}

iniciarAplicacion();
