// Lo usan varios efectos del sitio: si el sistema pide menos movimiento,
// se apagan solos.
const prefersReducedMotion = !!(window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches);

// ---------------------------------------------------------------------
// ESTACIONES: qué fotos usa cada una. La estación que se
// muestra se elige con ?estacion=... en la URL; los botones de la barra
// de arriba y los de la pantalla "Estaciones" la cambian y recargan la
// página (ver "BARRA DE ESTACIONES" más abajo). Sin un parámetro válido
// NO hay estación elegida: la web arranca en la pantalla "Estaciones",
// donde se elige la estación.
//
// Los poemas de la estación salen de assets/poemas/<estacion>.yaml.
// Verano todavía no tiene poemas ni fotos: su página muestra solo el
// fondo. Las fotos van en assets/imagenes/fotos/<estacion>/ y las
// plantas en assets/imagenes/plantas/ (sus escaneos originales en
// plantas/escaneos/). Si sumás o sacás alguna, actualizá la lista
// correspondiente acá.
// ---------------------------------------------------------------------
// Plantas prensadas (fondo ya quitado, PNG con transparencia). Van
// aparte de "fotos", no se mezclan con esas -ni intercalarFotos ni el
// pase de la pestaña "Estaciones" las tocan-. Burdeo, zarzamora,
// ciruela, ruda, roble y abedul son las de la web-para-ti (copiadas de
// recursos/fotos/sin-fondo de ese repo); burdeo-reves, abedul-amento,
// y peritas, recortes de escaneos propios.
// PLANTAS_OTONO_INVIERNO: la zarzamora y la rama burdeo (solo hojas
// moradas), por delante y por el revés; solo en otoño e invierno.
const PLANTAS_OTONO_INVIERNO = [
  'assets/imagenes/plantas/zarzamora.png',
  'assets/imagenes/plantas/burdeo.png',
  'assets/imagenes/plantas/burdeo-reves.png',
];
// ruda con flores amarillas: solo en otoño y primavera.
const PLANTA_RUDA = 'assets/imagenes/plantas/ruda.png';
// rama con ciruela: solo en otoño.
const PLANTA_CIRUELA = 'assets/imagenes/plantas/ciruela.png';
// PLANTAS_PRIMAVERA: solo en primavera (las de abedul, la de roble, las
// y las peritas son de primavera). Abedul-amento y peritas salen de escaneos del 14 de noviembre, recortados aparte (no
// vienen de web-para-ti).
const PLANTAS_PRIMAVERA = [
  'assets/imagenes/plantas/roble.png',
  'assets/imagenes/plantas/abedul.png',
  'assets/imagenes/plantas/abedul-amento.png',
  'assets/imagenes/plantas/peritas.png',
];

const ESTACIONES = {
  otono: {
    // nombre y año para el rótulo del pase de fotos de la pestaña
    // "Estaciones" (ver "FOTOS DE LA PESTAÑA ESTACIONES").
    nombre: 'Otoño',
    anio: 2026,
    fotos: [
      'assets/imagenes/fotos/otono/otono-01.jpg',
      'assets/imagenes/fotos/otono/otono-02.jpg',
      'assets/imagenes/fotos/otono/otono-03.jpg',
      'assets/imagenes/fotos/otono/otono-04.jpg',
      'assets/imagenes/fotos/otono/otono-05.jpg',
      'assets/imagenes/fotos/otono/otono-06.jpg',
      'assets/imagenes/fotos/otono/otono-07.jpg',
      'assets/imagenes/fotos/otono/otono-08.jpg',
      'assets/imagenes/fotos/otono/otono-09.jpg',
    ],
    plantas: [...PLANTAS_OTONO_INVIERNO, PLANTA_RUDA, PLANTA_CIRUELA],
  },
  invierno: {
    // nombre y año para el rótulo del pase de fotos de la pestaña
    // "Estaciones" (ver "FOTOS DE LA PESTAÑA ESTACIONES").
    nombre: 'Invierno',
    anio: 2026,
    fotos: [
      'assets/imagenes/fotos/invierno/invierno-01.jpg',
      'assets/imagenes/fotos/invierno/invierno-02.jpg',
      'assets/imagenes/fotos/invierno/invierno-03.jpg',
      'assets/imagenes/fotos/invierno/invierno-04.jpg',
      'assets/imagenes/fotos/invierno/invierno-05.jpg',
      'assets/imagenes/fotos/invierno/invierno-06.jpg',
      'assets/imagenes/fotos/invierno/invierno-07.jpg',
      'assets/imagenes/fotos/invierno/invierno-08.jpg',
      'assets/imagenes/fotos/invierno/invierno-09.jpg',
      'assets/imagenes/fotos/invierno/invierno-10.jpg',
      'assets/imagenes/fotos/invierno/invierno-11.jpg',
    ],
    plantas: PLANTAS_OTONO_INVIERNO,
  },
  primavera: {
    // nombre y año para el rótulo del pase de fotos de la pestaña
    // "Estaciones" (ver "FOTOS DE LA PESTAÑA ESTACIONES").
    nombre: 'Primavera',
    anio: 2026,
    fotos: [
      'assets/imagenes/fotos/primavera/primavera-01.jpg',
      'assets/imagenes/fotos/primavera/primavera-02.jpg',
      'assets/imagenes/fotos/primavera/primavera-03.jpg',
      'assets/imagenes/fotos/primavera/primavera-04.jpg',
      'assets/imagenes/fotos/primavera/primavera-05.jpg',
      'assets/imagenes/fotos/primavera/primavera-06.jpg',
      'assets/imagenes/fotos/primavera/primavera-07.jpg',
      'assets/imagenes/fotos/primavera/primavera-08.jpg',
    ],
    plantas: [...PLANTAS_PRIMAVERA, PLANTA_RUDA],
  },
  verano: {
    // nombre y año para el rótulo del pase de fotos de la pestaña
    // "Estaciones" (ver "FOTOS DE LA PESTAÑA ESTACIONES").
    nombre: 'Verano',
    anio: 2026,
    // todavía no hay poemas (assets/poemas/verano.yaml está vacío), ni
    // fotos ni plantas: por ahora la página muestra solo su fondo de tela.
    fotos: [],
    plantas: [],
  },
};
// Estación pedida por la URL (?estacion=otono). Si no es una de las que
// tienen assets, queda null: no se cargan poemas y se muestra la
// pestaña "Estaciones" (página en blanco con fotos, la de entrada; ver
// "BARRA DE ESTACIONES" y .vista-estaciones en style.css).
const CURRENT_SEASON = (function () {
  const pedida = new URLSearchParams(location.search).get('estacion');
  return (pedida && ESTACIONES[pedida]) ? pedida : null;
})();

// Config de la estación actual. Si todavía no se eligió, un molde vacío
// para que lo de abajo no explote; igual no se usa, porque la carga de
// fotos y poemas se saltea cuando CURRENT_SEASON es null.
const SEASON_CFG = ESTACIONES[CURRENT_SEASON] || { fotos: [] };

// Marca la estación en el <body> para que el CSS pueda cambiar cosas por
// estación (por ahora, el color del velo; ver body[data-estacion] en
// style.css). Sin estación elegida no se marca nada (no hay velo).
if (CURRENT_SEASON) document.body.dataset.estacion = CURRENT_SEASON;

// Sin ?estacion=... se muestra la pestaña "Estaciones": una página
// aparte, en blanco, con fotos (index.html, #estacionesHome). Con una
// estación elegida es al revés. Ver .vista-estaciones en style.css.
document.body.classList.toggle('vista-estaciones', !CURRENT_SEASON);

// ---------------------------------------------------------------------
// Lectura de poemas: carga los poemas de la estación actual desde su
// YAML (assets/poemas/<estacion>.yaml), los ordena por fecha y los
// muestra en una columna, cada uno con su fecha. Cada poema entra con un
// fundido cuando aparece en pantalla al hacer scroll.
// La estación activa (CURRENT_SEASON) se resuelve más arriba, junto con
// el mapa ESTACIONES.
// ---------------------------------------------------------------------
const poemCard = document.getElementById('poemCard');

// =====================================================================
// EFECTO ESCRITURA (opcional)
// ---------------------------------------------------------------------
// Cuando un poema entra en pantalla, su título y sus versos no aparecen
// de golpe: se "teclean" letra por letra, uno abajo del otro, con un
// cursor parpadeante al final de la línea que se está escribiendo.
//
// PARA DESACTIVARLO: poné EFECTO_ESCRITURA en false. Los poemas siguen
// entrando con el fundido de siempre, pero con el texto completo desde
// el arranque (sin tecleo ni cursor). No hace falta tocar nada más.
//
// El efecto también se apaga solo si el sistema pide menos movimiento
// (prefers-reduced-motion).
//
// Cada poema se teclea cuando entra en pantalla al hacer scroll y queda
// completo y quieto.
//
// Para ajustar el ritmo sin desactivarlo, tocá los tiempos de abajo (en
// milisegundos):
//   TYPE_CHAR_MS        - lo que tarda cada letra (más alto = más lento)
//   TYPE_LINE_PAUSE     - pausa al saltar de un verso al siguiente
//   TYPE_SENTENCE_PAUSE - pausa larga en las paradas fuertes: punto,
//                         signos de exclamación/interrogación, puntos
//                         suspensivos y punto y coma (. ! ? … ;)
//   TYPE_COMMA_PAUSE    - pausa media en las paradas suaves: coma y dos
//                         puntos (, :)
//
// BORRADO POR INACTIVIDAD:
//   Con ESCRITURA_CONSTANTE en true, si la pantalla se mantiene SIN
//   ninguna señal de actividad —ni scroll, ni mover el cursor, ni rueda,
//   ni teclas, ni toques— durante TYPE_IDLE_BORRAR_MS (30 s), cada poema
//   visible ya tecleado se borra solo —de atrás hacia adelante, letra por
//   letra, tomándose también las pausas en los puntos y las comas, aunque
//   sea al revés— y después se vuelve a teclear desde cero.
//   Cualquier actividad reinicia esa cuenta de 30 s. Y si llega mientras
//   el poema se está borrando, el borrado se FRENA en el acto y el poema
//   se completa desde donde había quedado (no reinicia de cero).
//   Con ESCRITURA_CONSTANTE en false se teclea una sola vez y queda fijo.
//   Tiempos del borrado (ms):
//     TYPE_ERASE_MS       - lo que tarda en borrarse cada letra (las
//                           pausas de punto y coma se respetan igual)
//     TYPE_IDLE_BORRAR_MS - cuánto hay que estar sin actividad para que
//                           el poema empiece a borrarse
//     TYPE_EMPTY_MS       - pausa con el poema vacío antes de reescribirlo
//     SCROLL_RESET_MS     - cada cuánto, como mucho, la actividad seguida
//                           (mousemove sobre todo) se procesa
// =====================================================================
const EFECTO_ESCRITURA = false;

const TYPE_CHAR_MS = 33;
const TYPE_LINE_PAUSE = 280;
const TYPE_SENTENCE_PAUSE = 900;
const TYPE_COMMA_PAUSE = 370;
const PUNTO = /[.!?…;]/;         // parada fuerte (. ! ? … ;): pausa larga
const COMA = /[,:]/;             // parada suave (, :): pausa media
const FIN_ORACION = /[.!?…;]$/;  // el verso cierra una oración (o punto y coma)

const ESCRITURA_CONSTANTE = true;
const TYPE_ERASE_MS = 32;
const TYPE_IDLE_BORRAR_MS = 30000;
const TYPE_EMPTY_MS = 700;
const SCROLL_RESET_MS = 200;
// prefersReducedMotion está definido arriba de todo (lo comparten varios
// efectos del sitio).

// efecto escritura: decide qué hacer con un poema que acaba de entrar en
// pantalla. Si el efecto está apagado (o el sistema pide menos
// movimiento), vuelca el texto completo sin animar. Si no, lo empieza a
// teclear.
function startTypewriter(article) {
  const targets = (article && article._typeTargets) || [];
  if (targets.length === 0) return;

  if (!EFECTO_ESCRITURA || prefersReducedMotion) {
    targets.forEach(el => { el.textContent = el.dataset.full || ''; });
    return;
  }

  runTypewriter(article);
}

// Cuánto esperar después de una letra según qué signo se acaba de tocar:
// pausa larga en las paradas fuertes (. ! ? … ;), media en las suaves
// (, :), y el ritmo `base` en cualquier otro caso. `base` es el ritmo
// normal: el del tecleo al escribir, o el del borrado al borrar.
function pausaTrasSigno(ch, base) {
  if (ch && PUNTO.test(ch)) return TYPE_SENTENCE_PAUSE;
  if (ch && COMA.test(ch)) return TYPE_COMMA_PAUSE;
  return base;
}

// efecto escritura: teclea de verdad un poema. Recorre en orden sus
// elementos "tecleables" (título y versos, guardados en
// article._typeTargets con su texto en dataset.full) y va escribiendo
// cada uno carácter a carácter. Mientras una línea se teclea (o se borra)
// lleva la clase .typing, que en style.css le dibuja un cursor
// parpadeante al final.
//
// Cada pasada (teclear o borrar) lleva un número de generación
// (article._twGen). Si algo la cancela —por ejemplo, la persona mueve el
// cursor mientras el poema se está borrando— se sube ese número y la
// pasada vieja, al despertar de su próximo setTimeout, ve que ya no es la
// vigente y se corta sola. article._twEstado lleva en qué anda el poema:
// 'escribiendo', 'listo' (tecleado y quieto) o 'borrando'.

// Teclea los targets de un poema. Reanuda desde lo que cada verso ya
// tenga escrito (útil cuando venimos de frenar un borrado a mitad de
// camino) y llama a onDone al terminar.
function escribirTodo(targets, gen, article, onDone) {
  let ti = 0;
  (function typeElement() {
    if (article._twGen !== gen) return;
    if (ti >= targets.length) { if (onDone) onDone(); return; }
    const el = targets[ti];
    const full = el.dataset.full || '';
    // Si lo que hay ya es un prefijo de full, seguí desde ahí; si no,
    // arrancá de cero. Un verso ya completo se saltea sin tocarlo.
    let ci = full.startsWith(el.textContent) ? el.textContent.length : 0;
    if (ci >= full.length) {
      el.classList.remove('typing');
      ti++;
      typeElement();
      return;
    }
    el.classList.add('typing');
    (function typeChar() {
      if (article._twGen !== gen) return;
      el.textContent = full.slice(0, ci);
      if (ci < full.length) {
        // si la letra recién tecleada fue un punto o una coma y todavía
        // queda verso por delante, frená un momento antes de seguir.
        const recien = ci > 0 ? full[ci - 1] : '';
        ci++;
        setTimeout(typeChar, pausaTrasSigno(recien, TYPE_CHAR_MS));
      } else {
        el.classList.remove('typing');
        ti++;
        // pausa larga si el verso cierra una oración, pausa corta si solo
        // es un salto de línea dentro de la frase.
        const cierraOracion = FIN_ORACION.test(full.replace(/["'»)\]]+$/, ''));
        setTimeout(typeElement, cierraOracion ? TYPE_SENTENCE_PAUSE : TYPE_LINE_PAUSE);
      }
    })();
  })();
}

// Borra los targets del último al primero, letra por letra. Aunque vaya
// al revés, se toma las mismas pausas: si al sacar una letra la que queda
// expuesta al final es un punto o una coma, frena igual que al escribir.
function borrarTodo(targets, gen, article, onDone) {
  let ti = targets.length - 1;
  (function eraseElement() {
    if (article._twGen !== gen) return;
    if (ti < 0) { if (onDone) onDone(); return; }
    const el = targets[ti];
    el.classList.add('typing');
    (function eraseChar() {
      if (article._twGen !== gen) return;
      const txt = el.textContent;
      if (txt.length > 0) {
        const quedan = txt.slice(0, -1);
        el.textContent = quedan;
        const ultimo = quedan ? quedan[quedan.length - 1] : '';
        setTimeout(eraseChar, pausaTrasSigno(ultimo, TYPE_ERASE_MS));
      } else {
        el.classList.remove('typing');
        ti--;
        // pausa entre versos, al revés: si el verso de arriba (el que sigue
        // en borrarse) cierra una oración, respirá antes de atacarlo.
        const prev = ti >= 0 ? (targets[ti].dataset.full || '') : '';
        const cierraOracion = FIN_ORACION.test(prev.replace(/["'»)\]]+$/, ''));
        setTimeout(eraseElement, cierraOracion ? TYPE_SENTENCE_PAUSE : TYPE_LINE_PAUSE);
      }
    })();
  })();
}

function runTypewriter(article) {
  const targets = (article && article._typeTargets) || [];
  if (targets.length === 0) return;
  // Ya se está tecleando o borrando: no arrancar otra pasada encima.
  if (article._twEstado === 'escribiendo' || article._twEstado === 'borrando') return;
  article._twEstado = 'escribiendo';
  article._twGen = (article._twGen || 0) + 1;
  const gen = article._twGen;
  escribirTodo(targets, gen, article, () => {
    if (article._twGen !== gen) return;
    article._twEstado = 'listo';
    programarBorradoOcioso(article);
  });
}

// BORRADO POR INACTIVIDAD: borra el poema y lo vuelve a teclear, y al
// terminar deja armada otra cuenta de inactividad. Solo aplica a un poema
// que ya terminó de escribirse ('listo').
function reescribirCiclo(article) {
  const targets = (article && article._typeTargets) || [];
  if (targets.length === 0) return;
  if (article._twEstado !== 'listo') return;
  article._twEstado = 'borrando';
  article._twGen = (article._twGen || 0) + 1;
  const gen = article._twGen;
  borrarTodo(targets, gen, article, () => {
    if (article._twGen !== gen) return;
    article._twEstado = 'escribiendo';
    setTimeout(() => {
      if (article._twGen !== gen) return;
      escribirTodo(targets, gen, article, () => {
        if (article._twGen !== gen) return;
        article._twEstado = 'listo';
        programarBorradoOcioso(article);
      });
    }, TYPE_EMPTY_MS);
  });
}

// Si el poema se está borrando y algo lo interrumpe (la persona mueve el
// cursor o scrollea), cortá el borrado y volvé a teclear desde donde
// quedó hasta completarlo.
function frenarBorradoYCompletar(article) {
  if (article._twEstado !== 'borrando') return;
  if (article._idleTimer) { clearTimeout(article._idleTimer); article._idleTimer = null; }
  article._twGen = (article._twGen || 0) + 1;
  const gen = article._twGen;
  article._twEstado = 'escribiendo';
  escribirTodo(article._typeTargets || [], gen, article, () => {
    if (article._twGen !== gen) return;
    article._twEstado = 'listo';
    programarBorradoOcioso(article);
  });
}

// BORRADO POR INACTIVIDAD: (re)arranca la cuenta de TYPE_IDLE_BORRAR_MS
// para un poema. Si al vencer el poema sigue 'listo' y visible, dispara el
// ciclo borrar + reescribir; si quedó fuera de pantalla, vuelve a esperar.
// Cualquier actividad de la persona llama a esto de nuevo y reinicia la cuenta.
function programarBorradoOcioso(article) {
  if (!EFECTO_ESCRITURA || !ESCRITURA_CONSTANTE || prefersReducedMotion) return;
  if (article._idleTimer) clearTimeout(article._idleTimer);
  article._idleTimer = setTimeout(() => {
    article._idleTimer = null;
    if (article._twEstado !== 'listo') return;
    if (!poemaEnPantalla(article)) { programarBorradoOcioso(article); return; }
    reescribirCiclo(article);
  }, TYPE_IDLE_BORRAR_MS);
}

// ¿Este poema está, aunque sea en parte, dentro de la pantalla?
function poemaEnPantalla(el) {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < (window.innerHeight || document.documentElement.clientHeight);
}

// BORRADO POR INACTIVIDAD: cualquier señal de que la persona está ahí
// —scroll, mover el cursor, la rueda del mouse, una tecla, un toque en la
// pantalla— cuenta como actividad. Con cada actividad:
//   - un poema que se está BORRANDO frena y vuelve a completarse;
//   - un poema 'listo' reinicia su cuenta de 30 s.
// Las señales que llegan seguidas (mousemove sobre todo) se juntan: como
// mucho un disparo cada SCROLL_RESET_MS.
let actividadPend = false;
function alHaberActividad() {
  if (!EFECTO_ESCRITURA || !ESCRITURA_CONSTANTE || prefersReducedMotion) return;
  if (actividadPend) return;
  actividadPend = true;
  setTimeout(() => {
    actividadPend = false;
    poemCard.querySelectorAll('.poem').forEach(article => {
      if (article._twEstado === 'borrando') frenarBorradoYCompletar(article);
      else if (article._twEstado === 'listo') programarBorradoOcioso(article);
    });
  }, SCROLL_RESET_MS);
}
['scroll', 'mousemove', 'pointermove', 'wheel', 'keydown', 'touchstart'].forEach(ev => {
  window.addEventListener(ev, alHaberActividad, { passive: true });
});

function renderPoemList(poems) {
  poemCard.innerHTML = '';

  poems
    .filter(poem => !poem.oculto)   // poemas con "oculto: true" no se muestran
    .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
    .forEach((poem, poemIndex) => {
      const article = document.createElement('article');
      // Poemas impares (1º, 3º…) van pegados a la izquierda; los pares a la
      // derecha (ver .poem-izq/.poem-der en style.css). El lado se marca
      // con una clase, no con nth-child/nth-of-type: así no se desordena
      // si el poema termina emparejado con una foto dentro de un
      // .poem-con-foto (ver intercalarFotos) en vez de ser hijo directo
      // de .poem-card. El escalonado diagonal se corre hacia el lado
      // contrario al margen de cada uno.
      const alignRight = poemIndex % 2 === 1;
      article.className = 'poem ' + (alignRight ? 'poem-der' : 'poem-izq');
      // efecto escritura: elementos que se van a teclear, en orden.
      const typeTargets = [];

      if (poem.fecha_texto) {
        const fecha = document.createElement('div');
        fecha.className = 'poem-fecha';
        fecha.textContent = poem.fecha_texto;
        article.appendChild(fecha);
      }

      if (poem.titulo) {
        const titulo = document.createElement('h2');
        titulo.className = 'poem-titulo';
        // efecto escritura: el texto real queda en dataset.full y el
        // elemento arranca vacío; startTypewriter lo va llenando.
        titulo.dataset.full = poem.titulo;
        article.appendChild(titulo);
        typeTargets.push(titulo);
      }

      // Escalonado diagonal: cada línea de una frase encabalgada se corre un
      // escalón más adentro que la anterior. La frase "abre" en cuanto una
      // línea NO termina en coma, dos puntos, punto y coma o punto, y sigue
      // escalonando en cada línea siguiente —incluida la que finalmente cierra
      // con esos signos, que arrastra la distancia acumulada— hasta que después
      // de esa línea de cierre se vuelve al margen.
      const STEP_EM = 1.6;          // ancho de cada escalón
      const MAX_LEVEL = 8;          // tope para que no se escape del recuadro
      const CIERRA = /[,;:.]$/;     // signos que cortan la diagonal
      let level = 0;
      let vieneAbierta = false;     // la línea anterior quedó sin cerrar

      (poem.texto || '')
        .split('\n')
        .map(line => line.trim())
        .filter(Boolean)
        .forEach(line => {
          const cierra = CIERRA.test(line.replace(/["'»)\]]+$/, ''));
          if (!cierra || vieneAbierta) level = Math.min(level + 1, MAX_LEVEL);

          const p = document.createElement('p');
          p.className = 'poem-linea';
          // efecto escritura: el verso arranca vacío; su texto vive en
          // dataset.full hasta que startTypewriter lo teclea.
          p.dataset.full = line;
          if (level > 0) {
            p.style[alignRight ? 'marginRight' : 'marginLeft'] = (level * STEP_EM) + 'em';
          }
          article.appendChild(p);
          typeTargets.push(p);

          vieneAbierta = !cierra;
          if (cierra) level = 0;
        });

      // efecto escritura: se dispara cuando el poema entra en pantalla
      // (ver revealOnScroll).
      article._typeTargets = typeTargets;
      poemCard.appendChild(article);
    });

  intercalarFotos();
  intercalarPlantas();
  revealOnScroll();
}

// Empareja CADA poema con una foto de la estación actual (ESTACIONES.
// <estacion>.fotos): los dos quedan uno al lado del otro en la misma
// fila -ver .poem-con-foto en style.css-, alternando el lado: poema a la
// izquierda y foto a la derecha, después foto a la izquierda y poema a
// la derecha, y así (el lado lo marca .poem-izq/.poem-der, que ya
// alterna poema por medio). Si hay menos fotos que poemas, las fotos se
// vuelven a usar en otra vuelta, barajadas de nuevo y sin que la misma
// foto quede en dos poemas seguidos. Si hay más fotos que poemas, se
// usan solo las que entran.
function intercalarFotos() {
  const fotos = (SEASON_CFG && SEASON_CFG.fotos) || [];
  if (fotos.length === 0) return;
  const poems = Array.from(poemCard.querySelectorAll('.poem'));
  if (poems.length === 0) return;

  // una foto por poema: vueltas barajadas de la lista completa
  const elegidas = [];
  while (elegidas.length < poems.length) {
    const vuelta = barajar(fotos.slice());
    // que la primera de la vuelta no sea igual a la última de la anterior
    if (vuelta.length > 1 && vuelta[0] === elegidas[elegidas.length - 1]) {
      [vuelta[0], vuelta[1]] = [vuelta[1], vuelta[0]];
    }
    elegidas.push(...vuelta);
  }

  poems.forEach((poem, idx) => {
    const ruta = elegidas[idx];
    // el lado de la foto es el CONTRARIO al del poema -el poema se
    // queda en su margen de siempre (ver poem-izq/poem-der) y la foto
    // ocupa el otro costado de la fila, en vez de competir por el mismo
    // lado-.
    const poemEsIzq = poem.classList.contains('poem-izq');
    const fig = document.createElement('figure');
    fig.className = 'poem-foto';
    const img = document.createElement('img');
    img.src = ruta;
    img.alt = '';
    img.loading = 'lazy';
    fig.appendChild(img);

    const fila = document.createElement('div');
    // misma clase de lado que llevaría el poema solo, para que la fila
    // entera tenga el mismo margen de la orilla (ver style.css): si no,
    // quedaba pegada a todo el ancho, poema y foto tocando el borde.
    fila.className = 'poem-con-foto ' + (poemEsIzq ? 'poem-con-foto-izq' : 'poem-con-foto-der');
    poem.insertAdjacentElement('beforebegin', fila);
    if (poemEsIzq) {
      fila.appendChild(poem);
      fila.appendChild(fig);
    } else {
      fila.appendChild(fig);
      fila.appendChild(poem);
    }
  });
}

// Plantas en los huecos (pedido explícito): cada poema tiene su foto al
// lado y las filas alternan el lado (ver intercalarFotos), así que ENCIMA
// de cada poema queda un hueco: abajo de la foto de la fila anterior
// (que va en ese mismo lado) y al lado de la foto de su propia fila. Cada
// uno de esos huecos lleva una planta, del tamaño justo: puede montarse
// sobre las fotos de alrededor hasta un 10% de su alto/ancho, pero nunca
// sobre el poema. Si el hueco es más ancho que alto, la planta va
// acostada.
//
// En celular (poema y foto uno arriba del otro) el hueco es el espacio
// entre una fila y la siguiente.
//
// Las plantas se van usando en vueltas barajadas: si hay más huecos que
// plantas se repiten, pero nunca la misma en dos huecos seguidos.
//
// Van como hijas de .poem-card (position: relative) en position:
// absolute, así no corren nada. Se vuelven a medir al cambiar el tamaño
// de la ventana y cuando terminan de cargar las letras.
// Tamaño PAREJO: todas las ramas ocupan más o menos la misma superficie
// (las anchas, como las peritas, un poco más cortas que las angostas,
// como la ruda). PLANTA_LARGO_BASE es el largo de una rama de proporción
// 0.55 (ancho/alto); solo se achica si de verdad no entra en el hueco.
const PLANTA_LARGO_BASE = 440;  // px
const PLANTA_LARGO_MAX = 520;   // px: largo máximo de una rama
const PLANTA_MARGEN_BORDE = 24; // px de aire con el borde de la página
// Plantas que van más grandes o más chicas que el resto (pedido
// explícito). El número multiplica su tamaño parejo.
const PLANTA_ESCALA = {
  'assets/imagenes/plantas/abedul-amento.png': 1.2,
  'assets/imagenes/plantas/peritas.png': 0.7,
};
// Plantas que van SOLO en los huecos donde caben enteras, con su tamaño
// completo, montándose sobre las fotos como mucho lo que dice el número
// (sobre ellas). Nunca se achican: si en un hueco no caben, ahí va otra planta.
const PLANTAS_SOLO_SI_CABEN = {};
// De vez en cuando dos plantas juntas en un mismo hueco (pedido
// explícito): probabilidad, qué parte del hueco usa la primera y px de
// separación entre las dos.
// PLANTA_PAREJA_CRUCE: cuánto se monta la segunda sobre la primera
// (parte del ancho de la primera, pedido explícito: que se superpongan).
const PLANTA_PAREJA = 0.33;
// combinaciones que no van en una misma pareja (pedido explícito)
const PLANTAS_NO_JUNTAS = [
  ['assets/imagenes/plantas/ruda.png', 'assets/imagenes/plantas/zarzamora.png'],
];
const PLANTA_PAREJA_PARTE = 0.62;
const PLANTA_ENTRE_PAREJA = 8;
const PLANTA_PAREJA_CRUCE = 0.3;
const PLANTA_HOLGURA = 0.98;    // qué parte del hueco ocupa (un pelito de aire)
const PLANTA_SOBRE_FOTO = 0.1;  // cuánto puede montarse sobre una foto (10% de su alto/ancho)
const PLANTA_SEPARACION = 12;   // px de aire con el poema
let plantasEnHuecos = [];       // { fig, img, hueco: () => rect }

function intercalarPlantas() {
  const plantas = (SEASON_CFG && SEASON_CFG.plantas) || [];
  const filas = Array.from(poemCard.querySelectorAll(':scope > .poem-con-foto'));
  if (plantas.length === 0 || filas.length < 2) return;

  // las plantas salen de una bolsa barajada que se rellena al vaciarse:
  // todas se usan parejo y nunca sale la misma dos veces seguidas
  let bolsa = [];
  let ultima = null;
  // evitar: plantas que no pueden salir ahora (ver PLANTAS_NO_JUNTAS)
  const siguiente = (evitar = []) => {
    const sirve = r => r !== ultima && !evitar.includes(r);
    if (bolsa.length === 0) bolsa = barajar(plantas.slice());
    let k = bolsa.findIndex(sirve);
    if (k < 0) {
      // en lo que queda de la bolsa no hay ninguna que sirva: se saca
      // una de una vuelta nueva, sin vaciar la bolsa actual
      const otra = barajar(plantas.slice()).find(sirve);
      if (otra) return (ultima = otra);
      k = 0;
    }
    ultima = bolsa.splice(k, 1)[0];
    return ultima;
  };
  // las que no pueden ir en la misma pareja que la planta dada
  const noJuntas = (ruta) => PLANTAS_NO_JUNTAS
    .filter(par => par.includes(ruta))
    .map(par => par[0] === ruta ? par[1] : par[0]);

  plantasEnHuecos = [];
  for (let i = 1; i < filas.length; i++) {
    const fila = filas[i];
    const anterior = filas[i - 1];
    const poema = fila.querySelector(':scope > .poem');
    const esIzq = fila.classList.contains('poem-con-foto-izq');
    // la foto de la fila anterior que queda justo arriba del poema: la
    // del mismo lado (la fila anterior tiene el poema del lado contrario)
    const fotoArriba = anterior.querySelector(':scope > .poem-foto');
    if (!poema || !fotoArriba) continue;

    // la foto de esta misma fila (al lado del poema)
    const fotoLado = fila.querySelector(':scope > .poem-foto');

    // El hueco puede meterse hasta un 10% en las fotos que lo rodean
    // (PLANTA_SOBRE_FOTO, pedido explícito), nunca en el poema: con el
    // poema deja PLANTA_SEPARACION de aire.
    const hueco = (sobre = PLANTA_SOBRE_FOTO) => {
      if (window.innerWidth <= 820) {
        // celular: entre una fila y la siguiente, a todo el ancho
        const a = anterior.getBoundingClientRect();
        const f = fila.getBoundingClientRect();
        const ultimo = anterior.lastElementChild;
        const primero = fila.firstElementChild;
        const arriba = ultimo && ultimo.classList.contains('poem-foto')
          ? ultimo.getBoundingClientRect().height * sobre : -PLANTA_SEPARACION;
        const abajo = primero && primero.classList.contains('poem-foto')
          ? primero.getBoundingClientRect().height * sobre : -PLANTA_SEPARACION;
        return { left: f.left, right: f.right, top: a.bottom - arriba, bottom: f.top + abajo };
      }
      const fa = fotoArriba.getBoundingClientRect();
      const p = poema.getBoundingClientRect();
      const c = poemCard.getBoundingClientRect();
      // hacia afuera puede crecer hasta cerca del borde de la página (el
      // margen libre a los costados de la fila), así no se achica de más
      const h = {
        left: esIzq ? c.left + PLANTA_MARGEN_BORDE : p.left,
        right: esIzq ? p.right : c.right - PLANTA_MARGEN_BORDE,
        top: fa.bottom - fa.height * sobre,
        bottom: p.top - PLANTA_SEPARACION,
      };
      if (fotoLado) {
        const fl = fotoLado.getBoundingClientRect();
        // hacia la foto del lado: hasta el 10% de su ancho
        if (esIzq) h.right = fl.left + fl.width * sobre;
        else h.left = fl.right - fl.width * sobre;
      }
      // el medio de la página queda del lado de la foto de esta fila
      h.medio = esIzq ? 'der' : 'izq';
      return h;
    };

    // Segundo hueco, al otro lado: debajo del poema de la fila anterior y
    // encima de la foto de esta fila. Solo lo usan las plantas que van
    // únicamente donde caben enteras (PLANTAS_SOLO_SI_CABEN) cuando no
    // caben en el primero. Nunca toca un poema.
    const poemaArriba = anterior.querySelector(':scope > .poem');
    const hueco2 = (sobre = PLANTA_SOBRE_FOTO) => {
      if (window.innerWidth <= 820 || !poemaArriba || !fotoLado) return null;
      const fa = fotoArriba.getBoundingClientRect();
      const fl = fotoLado.getBoundingClientRect();
      const pa = poemaArriba.getBoundingClientRect();
      const p = poema.getBoundingClientRect();
      const c = poemCard.getBoundingClientRect();
      const h = esIzq
        ? { left: Math.max(fa.right - fa.width * sobre, p.right + PLANTA_SEPARACION),
            right: c.right - PLANTA_MARGEN_BORDE }
        : { left: c.left + PLANTA_MARGEN_BORDE,
            right: Math.min(fa.left + fa.width * sobre, p.left - PLANTA_SEPARACION) };
      h.top = pa.bottom + PLANTA_SEPARACION;
      h.bottom = fl.top + fl.height * sobre;
      if (h.right <= h.left || h.bottom <= h.top) return null;
      h.medio = esIzq ? 'izq' : 'der';
      h.poemaArriba = true; // si sobra alto, apoyada arriba (no al poema)
      return h;
    };

    // de vez en cuando (PLANTA_PAREJA), dos plantas una al lado de la
    // otra en el mismo hueco
    const pareja = plantas.length > 1 && Math.random() < PLANTA_PAREJA;
    const crear = (par, evitar = []) => {
      const fig = document.createElement('figure');
      fig.className = 'poem-planta poem-planta-hueco';
      // inclinación propia de cada planta (se suma a la de acostada)
      fig._giro = Math.random() * 16 - 8;
      fig._lado = Math.random() < 0.5 ? 1 : -1;
      fig._acostar = Math.random() < 0.6;
      fig._ruta = siguiente(evitar);
      const img = document.createElement('img');
      img.alt = '';
      const entrada = { fig, img, hueco, hueco2, par };
      img.addEventListener('load', () => colocarPlanta(entrada));
      img.src = fig._ruta;
      fig.appendChild(img);
      poemCard.appendChild(fig);
      plantasEnHuecos.push(entrada);
      return entrada;
    };
    if (pareja) {
      const a = crear('a');
      const b = crear('b', noJuntas(a.fig._ruta));
      a.otra = b;
      b.otra = a;
      // superpuestas: sombra más suave (ver .poem-planta-pareja en style.css)
      a.fig.classList.add('poem-planta-pareja');
      b.fig.classList.add('poem-planta-pareja');
      // al superponerse, a veces queda encima una y a veces la otra
      (Math.random() < 0.5 ? a : b).fig.style.zIndex = '4';
      // y una de las dos va en diagonal (35 a 55°), así se cruzan
      (Math.random() < 0.5 ? a : b).fig._diagonal =
        (Math.random() < 0.5 ? 1 : -1) * (35 + Math.random() * 20);
    } else {
      crear(null);
    }
  }
}

// Mide el hueco y le da a la planta el tamaño y la posición justos.
// En una pareja, la primera ('a') usa la parte del hueco que da al medio
// (PLANTA_PAREJA_PARTE) y la segunda ('b') el resto, pegada a la
// primera: por eso la 'b' se coloca recién cuando la 'a' ya está puesta.
function colocarPlanta(entrada, enHueco2 = false) {
  const { fig, img, hueco, hueco2, par, otra } = entrada;
  if (!img.naturalWidth || !img.naturalHeight) return;
  if (par === 'b' && otra && otra.fig._borde == null) return; // espera a la 'a'
  const soloSiCabe = PLANTAS_SOLO_SI_CABEN[fig._ruta];
  const h = (enHueco2 ? hueco2 : hueco)(soloSiCabe != null ? soloSiCabe : PLANTA_SOBRE_FOTO);
  if (par && !h.medio) h.medio = 'izq'; // celular: de izquierda a derecha
  if (par === 'a') {
    const parte = (h.right - h.left) * PLANTA_PAREJA_PARTE;
    if (h.medio === 'der') h.left = h.right - parte;
    else h.right = h.left + parte;
  } else if (par === 'b') {
    // se monta sobre la primera: arranca un poco ANTES de su borde
    const cruce = (otra.fig._ancho || 0) * PLANTA_PAREJA_CRUCE;
    if (h.medio === 'der') h.right = otra.fig._borde + cruce;
    else h.left = otra.fig._borde - cruce;
  }
  const card = poemCard.getBoundingClientRect();
  const anchoH = (h.right - h.left) * PLANTA_HOLGURA;
  const altoH = (h.bottom - h.top) * PLANTA_HOLGURA;
  const prop = img.naturalWidth / img.naturalHeight; // ancho / alto
  // largo que le corresponde por su forma (misma superficie para todas)
  const escala = PLANTA_ESCALA[fig._ruta] || 1;
  const objetivo = Math.min(PLANTA_LARGO_MAX, PLANTA_LARGO_BASE * Math.sqrt(0.55 / prop)) * escala;

  // El TAMAÑO no depende del hueco (pedido explícito: no achicar las
  // plantas): siempre es el parejo (objetivo). El hueco solo decide la
  // posición y si va parada o acostada: la que mejor entre.
  const cuantoEntra = (grados) => {
    const r = grados * Math.PI / 180;
    const c = Math.abs(Math.cos(r)), si = Math.abs(Math.sin(r));
    return Math.min(anchoH / (prop * c + si), altoH / (prop * si + c));
  };
  const rotParada = fig._giro;
  const rotAcostada = fig._lado * 90 + fig._giro;
  const parada = Math.min(objetivo, cuantoEntra(rotParada));
  const acostada = Math.min(objetivo, cuantoEntra(rotAcostada));
  // la que mejor entre; si en las dos entra entera, la elegida al azar
  const acostar = Math.abs(acostada - parada) < 1 ? fig._acostar : acostada > parada;
  // en una pareja, una va en diagonal (fig._diagonal, en grados)
  const diagonal = fig._diagonal;
  const largo = objetivo;
  // si es de las que van solo donde caben y acá no cabe entera, se cambia
  // por otra planta de la estación (se vuelve a colocar al cargar)
  if (soloSiCabe != null) {
    const cabe = diagonal ? cuantoEntra(diagonal) : Math.max(parada, acostada);
    if (cabe < objetivo - 1) {
      // antes de cambiarla, se prueba en el otro hueco (sola, no en pareja)
      if (!enHueco2 && !par && hueco2 && hueco2(soloSiCabe)) {
        colocarPlanta(entrada, true);
        return;
      }
      cambiarPlanta(entrada);
      return;
    }
  }
  fig.style.display = '';
  const rot = diagonal || (acostar ? rotAcostada : rotParada);
  fig.style.setProperty('--rot', rot.toFixed(1) + 'deg');
  img.style.height = largo.toFixed(0) + 'px';
  // Horizontal: pegada al borde del hueco que da al MEDIO de la página
  // (el lado de la foto de su fila), no centrada en el hueco -que la
  // corría hacia la orilla-. h.medio lo marca hueco(): 'izq' o 'der'.
  // En celular (sin h.medio) va centrada.
  const r = rot * Math.PI / 180;
  const anchoCaja = largo * (prop * Math.abs(Math.cos(r)) + Math.abs(Math.sin(r)));
  let cx = (h.left + h.right) / 2;
  if (h.medio) {
    const margen = (h.right - h.left) * (1 - PLANTA_HOLGURA) / 2;
    cx = h.medio === 'der'
      ? h.right - margen - anchoCaja / 2
      : h.left + margen + anchoCaja / 2;
  }
  // que no se salga por el borde de la página
  const minX = card.left + PLANTA_MARGEN_BORDE + anchoCaja / 2;
  const maxX = card.right - PLANTA_MARGEN_BORDE - anchoCaja / 2;
  if (minX <= maxX) cx = Math.min(maxX, Math.max(minX, cx));
  fig.style.left = (cx - card.left).toFixed(0) + 'px';
  // Vertical: centrada en el hueco; si es más alta que el hueco, apoyada
  // en su borde de abajo, así lo que sobra se monta sobre la foto de
  // arriba y nunca sobre el poema.
  const altoCaja = largo * (prop * Math.abs(Math.sin(r)) + Math.abs(Math.cos(r)));
  const cy = altoCaja > (h.bottom - h.top)
    ? (h.poemaArriba ? h.top + altoCaja / 2 : h.bottom - altoCaja / 2)
    : (h.top + h.bottom) / 2;
  fig.style.top = (cy - card.top).toFixed(0) + 'px';
  // borde de la planta hacia la orilla: ahí se apoya su compañera
  fig._borde = h.medio === 'der' ? cx - anchoCaja / 2 : cx + anchoCaja / 2;
  fig._ancho = anchoCaja;
  if (par === 'a' && otra) colocarPlanta(otra);
}

// Cambia la planta de una entrada por otra de la estación que no sea de
// las que van solo donde caben, ni la de su pareja, ni una que no pueda
// ir con su pareja (PLANTAS_NO_JUNTAS).
function cambiarPlanta(entrada) {
  const { fig, img, otra } = entrada;
  const plantas = (SEASON_CFG && SEASON_CFG.plantas) || [];
  const deLaOtra = otra ? otra.fig._ruta : null;
  const prohibidas = deLaOtra ? PLANTAS_NO_JUNTAS
    .filter(par => par.includes(deLaOtra))
    .map(par => par[0] === deLaOtra ? par[1] : par[0]) : [];
  const opciones = plantas.filter(r => !(r in PLANTAS_SOLO_SI_CABEN)
    && r !== deLaOtra && !prohibidas.includes(r));
  if (opciones.length === 0) {
    fig.style.display = 'none';
    return;
  }
  const nueva = opciones[Math.floor(Math.random() * opciones.length)];
  fig._ruta = nueva;
  fig._borde = null;
  img.src = nueva; // al cargar, colocarPlanta la vuelve a ubicar
}

function recolocarPlantas() {
  plantasEnHuecos.forEach(e => colocarPlanta(e));
}
let recolocarPend = null;
window.addEventListener('resize', () => {
  clearTimeout(recolocarPend);
  recolocarPend = setTimeout(recolocarPlantas, 150);
});
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(recolocarPlantas);
}

// Muestra cada poema (título, fecha y versos) con un fundido cuando entra
// en el viewport.
//
// En pantallas angostas (mismo corte que el resto del sitio, ver
// style.css) se muestran TODOS juntos de una, no de a uno a medida que
// cada uno entra en pantalla al scrollear -esto último es lo que hace
// el IntersectionObserver de más abajo, pensado para desktop-.
function revealOnScroll() {
  const items = poemCard.querySelectorAll('.poem, .poem-foto, .poem-planta');
  // todos de una, en cualquier pantalla: sin fundido al bajar (pedido
  // explícito, que se vean altiro). El observer de más abajo queda solo
  // por si se vuelve a querer el efecto: cambiá true por
  // window.innerWidth <= 820.
  const revelarTodosJuntos = true;
  if (revelarTodosJuntos || !('IntersectionObserver' in window)) {
    items.forEach(el => {
      el.classList.add('visible');
      startTypewriter(el);
    });
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        startTypewriter(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });
  items.forEach(el => io.observe(el));
}

function loadSeasonPoem(season) {
  if (!poemCard || typeof jsyaml === 'undefined') return;
  // ?t=... para que al actualizar los poemas se vean sin esperar la caché
  fetch('assets/poemas/' + season + '.yaml?t=' + Date.now(), { cache: 'no-store' })
    .then(res => res.text())
    .then(yamlText => {
      const poems = jsyaml.load(yamlText);
      if (!Array.isArray(poems) || poems.length === 0) return;
      renderPoemList(poems);
    })
    .catch(err => console.error('No se pudieron cargar los poemas:', err));
}

if (CURRENT_SEASON) loadSeasonPoem(CURRENT_SEASON);

// Fisher-Yates: mezcla el array en el lugar. La usa el pase de fotos de
// la pestaña "Estaciones" (ver "FOTOS DE LA PESTAÑA ESTACIONES").
function barajar(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// =====================================================================
// BARRA DE ESTACIONES
// ---------------------------------------------------------------------
// La barra de arriba (index.html, <nav class="topbar">) tiene 5 botones:
// "Estaciones" + las 4 estaciones, y se muestra SIEMPRE, en todas las
// vistas.
//
//   - "Estaciones" es la pestaña de entrada: sin ?estacion=... en la URL
//     se ve #estacionesHome (página en blanco con fotos). Es lo primero
//     al abrir la web.
//   - "Otoño" / "Invierno" / "Primavera" ponen ?estacion=... y recargan:
//     se arman de cero los poemas de esa estación (desde ESTACIONES y
//     assets/poemas/<estacion>.yaml).
//   - "Verano" todavía no tiene poemas: muestra solo su fondo.
//
// Cada botón navega cambiando la URL; el estado vive en el parámetro, no
// en memoria.
// =====================================================================
(function () {
  const barra = document.getElementById('topbar');
  if (!barra) return;

  // Marca visualmente la pestaña activa: la estación, o "Estaciones"
  // (data-accion="intro") cuando no hay ninguna elegida.
  const selActivo = CURRENT_SEASON
    ? '[data-season="' + CURRENT_SEASON + '"]'
    : '[data-accion="intro"]';
  const btnActual = barra.querySelector(selActivo);
  if (btnActual) btnActual.classList.add('is-active');

  // Navega a una vista: pone (o saca, para "Estaciones") ?estacion=... y
  // recarga. Ignora las estaciones que no están en ESTACIONES y la vista
  // que ya se está mostrando.
  function irA(season) {
    if (season && (!ESTACIONES[season] || season === CURRENT_SEASON)) return;
    if (!season && !CURRENT_SEASON) return; // ya en "Estaciones"
    const url = new URL(location.href);
    if (season) url.searchParams.set('estacion', season);
    else url.searchParams.delete('estacion');
    location.assign(url);
  }

  barra.querySelectorAll('.topbar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      irA(btn.dataset.accion === 'intro' ? null : btn.dataset.season);
    });
  });
})();

// =====================================================================
// EFECTO BARRA
// ---------------------------------------------------------------------
// Al scrollear para abajo dentro de .scroll-area (la única caja que
// scrollea, ver style.css), la barra de botones sube y se esconde; al
// scrollear para arriba —o al llegar arriba del todo— vuelve a bajar.
//
// En desktop es un toggle con transición propia (.topbar--oculta en
// style.css anima margin-top medio segundo): la barra se esconde y el
// contenido sube y ocupa su lugar. En celular la barra va PEGADA al
// dedo: cada píxel que se scrollea la corre ese mismo píxel (sin
// transición CSS de por medio, que quedaba a otra velocidad que el
// resto del scroll y se sentía desincronizada), hasta quedar
// completamente afuera de pantalla; al revés al scrollear para arriba,
// sea cual sea la posición.
//
// En las páginas de estación (invierno/otoño) la barra queda SUPERPUESTA
// -no reserva lugar propio, ver .scroll-area/#cscroll en el @media de
// style.css- y tapa/destapa su borde de arriba al aparecer/esconderse,
// en vez de correr el contenido.
//
// En la portada ("Estaciones") SÍ se sigue reservando el lugar de la
// barra (el título quedaría tapado si no) pero el contenido (.scroll-
// area) y la barra de scroll propia (#cscroll) suben con ella al
// esconderse, para no dejar tampoco ahí un hueco vacío: como el
// contenido de la portada es corto, el margen que queda libre abajo al
// subir es chico y no se nota.
//
// Al subir (mostrar) la barra reacciona más rápido que al bajar
// (esconder): FACTOR_SUBIDA multiplica cuánto se destapa por cada
// píxel que se scrollea para arriba, así no hace falta scrollear tanto
// para volver a verla.
// =====================================================================
const EFECTO_BARRA = true;
(function () {
  if (!EFECTO_BARRA || prefersReducedMotion) return;
  const barra = document.getElementById('topbar');
  const area = document.querySelector('.scroll-area');
  if (!barra || !area) return;

  if (window.matchMedia('(max-width: 820px)').matches) {
    const FACTOR_SUBIDA = 2.5;
    const esPortada = !CURRENT_SEASON;
    const cscroll = document.getElementById('cscroll');
    let ultimoScroll = area.scrollTop;
    let offset = 0; // 0 = barra en su lugar; -altoBarra = del todo afuera
    area.addEventListener('scroll', () => {
      const actual = area.scrollTop;
      const delta = actual - ultimoScroll;
      const altoBarra = barra.offsetHeight;
      const avance = delta > 0 ? delta : delta * FACTOR_SUBIDA;
      offset = Math.max(-altoBarra, Math.min(0, offset - avance));
      const t = 'translateY(' + offset + 'px)';
      barra.style.transform = t;
      if (esPortada) {
        area.style.transform = t;
        if (cscroll) cscroll.style.transform = t;
      }
      ultimoScroll = actual;
    }, { passive: true });
    return;
  }

  const UMBRAL_ARRIBA = 8; // px: cerca del tope, la barra siempre se ve
  let ultimoScroll = area.scrollTop;

  area.addEventListener('scroll', () => {
    const actual = area.scrollTop;
    if (actual <= UMBRAL_ARRIBA) {
      barra.classList.remove('topbar--oculta');
    } else if (actual > ultimoScroll) {
      barra.classList.add('topbar--oculta');       // bajando: se esconde
    } else if (actual < ultimoScroll) {
      barra.classList.remove('topbar--oculta');     // subiendo: vuelve
    }
    ultimoScroll = actual;
  }, { passive: true });
})();

// =====================================================================
// FOTOS DE LA PESTAÑA "ESTACIONES"
// ---------------------------------------------------------------------
// El recuadro de arriba a la derecha (#estacionesHome .estaciones-cuadro)
// pasa las fotos de cada estación —juntando las de todas
// (ESTACIONES.<x>.fotos)— de a UNA, cambiando cada
// ESTACIONES_FOTO_MS con un fundido cruzado (dos capas <img>). Debajo de
// cada foto, un rótulo con su estación y año ("Otoño 2026" / "Invierno
// 2026"), que sale de ESTACIONES.<x>.nombre y .anio. A los lados hay dos
// flechas para retroceder / avanzar a mano; cada clic reinicia la cuenta
// del pase automático. Solo corre en la pestaña de entrada (sin estación
// elegida).
// =====================================================================
const ESTACIONES_FOTO_MS = 5000;
(function () {
  if (CURRENT_SEASON) return;
  const cuadro = document.querySelector('.estaciones-cuadro');
  if (!cuadro) return;

  // Cada entrada: la ruta de la foto y el rótulo de su estación, para
  // poder escribir "Otoño 2026" / "Invierno 2026" debajo.
  const items = [];
  Object.keys(ESTACIONES).forEach(key => {
    const cfg = ESTACIONES[key];
    const etiqueta = (cfg.nombre || key) + (cfg.anio ? ' ' + cfg.anio : '');
    (cfg.fotos || []).forEach(r => items.push({ ruta: r, etiqueta }));
  });
  if (items.length === 0) return;
  barajar(items);

  // dos capas para el fundido cruzado
  const a = document.createElement('img');
  const b = document.createElement('img');
  a.alt = b.alt = '';
  cuadro.appendChild(a);
  cuadro.appendChild(b);

  // rótulo con la estación y el año de la foto visible: pegado a la
  // esquina inferior derecha de la foto (dentro de .estaciones-cuadro).
  const pie = document.createElement('div');
  pie.className = 'estaciones-cuadro-pie';
  cuadro.appendChild(pie);

  let i = 0;
  let visible = a, oculta = b;
  a.src = items[0].ruta;
  a.classList.add('visible');
  pie.textContent = items[0].etiqueta;
  pie.classList.add('visible');

  // Muestra la foto `nuevo` (con vuelta: -1 => la última). Precarga la
  // imagen y recién ahí hace el fundido cruzado. `pedido` descarta las
  // cargas que quedaron viejas si se aprietan las flechas rápido.
  let pedido = 0;
  function mostrar(nuevo) {
    nuevo = (nuevo % items.length + items.length) % items.length;
    if (nuevo === i) return;
    i = nuevo;
    const req = ++pedido;
    const pre = new Image();
    pre.onload = () => {
      if (req !== pedido) return;           // llegó primero una foto más nueva
      oculta.src = items[i].ruta;           // ya cacheada: sin parpadeo
      oculta.classList.add('visible');
      visible.classList.remove('visible');
      const t = visible; visible = oculta; oculta = t;
      pie.textContent = items[i].etiqueta;
    };
    pre.src = items[i].ruta;
  }

  // Pase automático: cada ESTACIONES_FOTO_MS avanza una foto. Se
  // (re)programa al arrancar y después de cada flecha, así un clic manual
  // no queda seguido de un salto inmediato. Con una sola foto, o si el
  // sistema pide menos movimiento, no hay pase automático (las flechas
  // igual andan).
  let timer = null;
  function programar() {
    if (timer) clearInterval(timer);
    timer = null;
    if (items.length < 2 || prefersReducedMotion) return;
    timer = setInterval(() => mostrar(i + 1), ESTACIONES_FOTO_MS);
  }

  // Flechas a ambos lados de la foto para retroceder / avanzar a mano.
  if (items.length >= 2) {
    const flechaPrev = document.createElement('button');
    const flechaNext = document.createElement('button');
    flechaPrev.type = flechaNext.type = 'button';
    flechaPrev.className = 'estaciones-flecha estaciones-flecha--prev';
    flechaNext.className = 'estaciones-flecha estaciones-flecha--next';
    flechaPrev.setAttribute('aria-label', 'Foto anterior');
    flechaNext.setAttribute('aria-label', 'Foto siguiente');
    // el triángulo lo dibuja el CSS (.estaciones-flecha::before), no es
    // texto: así sale igual en cualquier navegador (ver style.css).
    // DENTRO de .estaciones-cuadro (no tiene overflow:hidden, las <img>
    // ya calzan justo con object-fit): así quedan ancladas a la caja de
    // fotos de verdad -mismo padding-box- en vez de depender de un
    // cálculo aparte contra .estaciones-home, que se desalineaba según
    // cuánto sobrara de alto libre alrededor del texto.
    cuadro.appendChild(flechaPrev);
    cuadro.appendChild(flechaNext);
    flechaPrev.addEventListener('click', () => { mostrar(i - 1); programar(); });
    flechaNext.addEventListener('click', () => { mostrar(i + 1); programar(); });
  }

  programar();
})();

// =====================================================================
// BARRA DE SCROLL PROPIA
// ---------------------------------------------------------------------
// Chrome (Windows) le dibuja flechitas a la barra de scroll de los
// contenedores internos (.scroll-area) y no hay CSS que las saque. Así
// que ocultamos la barra nativa (ver style.css) y dibujamos la nuestra:
// un carril fijo pegado a la derecha, que arranca justo debajo de la
// barra de botones, con un pulgar redondeado. Sin flechitas, y se puede
// arrastrar o clickear el carril para saltar.
// =====================================================================
(function () {
  const area = document.querySelector('.scroll-area');
  const bar = document.getElementById('cscroll');
  const thumb = document.getElementById('cscrollThumb');
  if (!area || !bar || !thumb) return;

  const leerTop = () => parseFloat((thumb.style.transform.match(/-?[\d.]+/) || [0])[0]) || 0;

  // Ajusta alto y posición del pulgar según cuánto se scrolleó.
  function sync() {
    const vis = area.clientHeight;
    const total = area.scrollHeight;
    if (total <= vis + 1) { bar.hidden = true; return; }  // no hay nada que scrollear
    bar.hidden = false;
    const track = bar.clientHeight;
    const h = Math.max(24, Math.round(track * vis / total));
    const maxTop = Math.max(0, track - h);
    const top = maxTop * (area.scrollTop / (total - vis));
    thumb.style.height = h + 'px';
    thumb.style.transform = 'translateY(' + top + 'px)';
  }

  let raf = 0;
  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; sync(); });
  }
  area.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', sync);
  // fuentes e imágenes que todavía están cargando pueden cambiar el
  // alto de la página: re-medimos un rato por las dudas.
  const remedir = setInterval(sync, 250);
  setTimeout(() => clearInterval(remedir), 12000);
  window.addEventListener('load', sync);

  // Llevar el scroll a la posición que corresponde a un `top` de pulgar.
  function scrollAtop(top) {
    const track = bar.clientHeight;
    const maxTop = Math.max(1, track - thumb.offsetHeight);
    const t = Math.max(0, Math.min(maxTop, top));
    area.scrollTop = (t / maxTop) * (area.scrollHeight - area.clientHeight);
  }

  // Arrastre del pulgar.
  let dragY = 0, dragTop = 0;
  thumb.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    try { thumb.setPointerCapture(e.pointerId); } catch (_) {}
    thumb.classList.add('drag');
    dragY = e.clientY;
    dragTop = leerTop();
  });
  thumb.addEventListener('pointermove', (e) => {
    if (!thumb.classList.contains('drag')) return;
    scrollAtop(dragTop + (e.clientY - dragY));
  });
  const finDrag = (e) => {
    thumb.classList.remove('drag');
    try { thumb.releasePointerCapture(e.pointerId); } catch (_) {}
  };
  thumb.addEventListener('pointerup', finDrag);
  thumb.addEventListener('pointercancel', finDrag);

  // Clic en el carril (fuera del pulgar): saltar ahí.
  bar.addEventListener('pointerdown', (e) => {
    if (e.target === thumb) return;
    const rect = bar.getBoundingClientRect();
    scrollAtop((e.clientY - rect.top) - thumb.offsetHeight / 2);
  });

  sync();
})();