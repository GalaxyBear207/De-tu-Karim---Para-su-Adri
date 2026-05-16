//© Zero - Código libre no comercial


// Cargar el SVG y animar los corazones
fetch('Img/treelove.svg')
  .then(res => res.text())
  .then(svgText => {
    const container = document.getElementById('tree-container');
    container.innerHTML = svgText;
    const svg = container.querySelector('svg');
    if (!svg) return;

    // Animación de "dibujo" para todos los paths
    const allPaths = Array.from(svg.querySelectorAll('path'));
    allPaths.forEach(path => {
      path.style.stroke = '#222';
      path.style.strokeWidth = '2.5';
      path.style.fillOpacity = '0';
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.style.transition = 'none';
    });

    // Forzar reflow y luego animar
    setTimeout(() => {
      allPaths.forEach((path, i) => {
        path.style.transition = `stroke-dashoffset 1.2s cubic-bezier(.77,0,.18,1) ${i * 0.08}s, fill-opacity 0.5s ${0.9 + i * 0.08}s`;
        path.style.strokeDashoffset = 0;
        setTimeout(() => {
          path.style.fillOpacity = '1';
          path.style.stroke = '';
          path.style.strokeWidth = '';
        }, 1200 + i * 80);
      });

      // Después de la animación de dibujo, mueve y agranda el SVG
      const totalDuration = 1200 + (allPaths.length - 1) * 80 + 500;
      setTimeout(() => {
        svg.classList.add('move-and-scale');
        // Mostrar texto con efecto typing
        setTimeout(() => {
          showDedicationText();
          // Mostrar petalos flotando
          startFloatingObjects();
          // Mostrar cuenta regresiva
          showCountdown();
          // Iniciar música de fondo
          playBackgroundMusic();
        }, 1200); //Tiempo para agrandar el SVG
      }, totalDuration);
    }, 50);

    // Selecciona los corazones (formas rojas)
    const heartPaths = allPaths.filter(el => {
      const style = el.getAttribute('style') || '';
      return style.includes('#FC6F58') || style.includes('#C1321F');
    });
    heartPaths.forEach(path => {
      path.classList.add('animated-heart');
    });
  });

// Efecto máquina de escribir para el texto de dedicatoria (seguidores)
function getURLParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function showDedicationText() { //seguidores
  let text = getURLParam('text');
  if (!text) {
    text = `Amor, cuando llegues a leer todo esto completo, quiero que lo hagas sabiendo que cada palabra sale desde la parte más sincera de mi corazón, tuve que agregar muchas cosas, cosas que quería decirte el día de nuestro mesversario, cumpliendo 5 meses juntos hasta ahora que estamos pasando una situación en la que tienes aún dudas de mi amor
No estoy escribiéndote esto por costumbre, ni porque quiera sonar bonito por un momento, te lo escribo porque desde que llegaste a mi vida te convertiste en alguien demasiado importante para mí, alguien que logró cambiar muchas cosas dentro de mí sin siquiera proponérselo, antes de conocerte yo no estaba bien realmente, había muchas cosas que cargaba por dentro, pensamientos, cansancio emocional, días donde simplemente me sentía despreciado, sin motivo, con miedo y muchas veces que dolor, y aunque seguía adelante, no sentía esa emoción genuina por vivir o por esperar algo bonito del futuro, pero entonces apareciste tú, y no sé cómo explicarlo exactamente, pero contigo las cosas empezaron a sentirse diferentes
Al inicio quizá no entendía por qué me emocionaba tanto hablar contigo o por qué mi ánimo cambiaba completamente cuando recibía un mensaje tuyo, poco a poco empecé a acostumbrarme a tu presencia, a tu voz, a tus mensajes, a tu manera de preocuparte por mí, los pequeños ratos en los que jugábamos y pasamos tiempo juntos, no me quería alejar de ti, y buscaba cualquier excusa para acercarme a ti, y sin darme cuenta comenzaste a convertirte en esa persona que iluminaba mis días incluso cuando yo me sentía mal por dentro
Creo que ahí fue cuando me enamoré de ti, aunque tardé en entenderlo, porque enamorarse no siempre es algo que pasa de golpe, a veces simplemente empiezas a sentir paz con alguien, empiezas a necesitar hablar con esa persona para sentirte bien, empiezas a pensar en ella en cada momento del día y poco a poco tu corazón ya no quiere irse de ahí, eso me pasó contigo, me acompañaste, me escuchaste, lloré, cuando sentía dolor, me curabas con tus palabras y tú forma tan linda de ser, me sacaste una sonrisa cuando solo quería llorar
Me enamoré de cómo me hacías sentir escuchado, comprendido y querido, me enamoré de tus detalles, de tu manera de hablarme, de cómo intentabas tranquilizarme cuando sobrepensaba demasiado, me enamoré de sentir que contigo podía mostrar mi lado más vulnerable sin miedo a sentirme juzgado, porque contigo fui completamente yo, y eso es algo que nunca me había pasado de una manera tan real
Tú llegaste a mi vida en el momento exacto donde más necesitaba cariño sincero, y sin darte cuenta comenzaste a salvar partes de mí que ya estaban muy cansadas, había días donde lo único que me hacía sentir mejor era hablar contigo, escuchar tu voz o simplemente saber que estabas ahí conmigo, tú te convertiste en mi tranquilidad, en mi lugar seguro, en esa persona que me hacía querer levantarme de buen ánimo incluso en los días donde todo parecía pesado
Y mientras más tiempo pasaba contigo, más claro tenía algo, yo no quería algo pasajero contigo, nunca te vi como una experiencia temporal ni como alguien reemplazable, desde hace muchísimo tiempo mi corazón empezó a verte como la persona con la que quería construir mi vida
Por eso cuando pienso en el futuro, pienso en ti, pienso en el día en que podamos vernos por primera vez y abrazarte tan fuerte después de tanta espera, pienso en agarrar tus manos mientras te digo cuánto te amo mirándote directamente a los ojos Pienso en poder besarte, acariciarte el cabello, abrazarte cuando tengas frío y hacerte sentir amada de todas las maneras posibles
Pienso en caminar contigo por lugares nuevos, viajar juntos, tomarnos fotos, reírnos de cosas tontas, quedarnos despiertos hablando hasta tarde mientras planeamos nuestro futuro, pienso en salir contigo a comer cuando tengamos ganas, en comprarte postres, ropa o cualquier cosita que te haga feliz, porque sinceramente una de las cosas que más ilusión me hace es consentirte y verte sonreír
También imagino lo bonito que sería poder vivir juntos algún día, imagino despertarme y verte al lado mío, cocinar contigo aunque hagamos desastre, dormir abrazados después de días cansados, acompañarnos en momentos difíciles y celebrar juntos cada logro que consigamos, porque contigo entendí que el amor verdadero no se trata solo de momentos perfectos, también se trata de construir paz incluso en medio de las dificultades
Y sí, también sueño con casarme contigo algún día, imagino un lugar bonito, tranquilo, rodeados de las personas que amamos, pudiendo decir frente a todos que después de todo lo vivido seguimos eligiéndonos mutuamente, imagino verte vestida hermosa mientras pienso lo afortunado que soy de tener a la mujer que amo frente a mí, imagino poder llamarte mi esposa y sentir orgullo todos los días de la vida que construimos juntos
Quiero presentarte orgullosamente a mis padres y a toda mi familia, quiero decirles lo feliz que me hace haberte conocido, lo mucho que cambiaste mi vida y lo profundamente enamorado que estoy de ti, porque sinceramente jamás sentiría vergüenza de amarte, al contrario, eres el tipo de persona que presumiría con orgullo toda mi vida
Y algo que quiero que sepas es que desde que decidí amarte, también decidí algo más, esforzarme por darte la vida bonita que mereces, no hablo solo de dinero o cosas materiales, hablo de darte tranquilidad, estabilidad emocional, cariño, apoyo, compañía y amor sincero todos los días
Quiero trabajar duro, crecer y mejorar para que nunca te falte nada, incluso si doy lo último que tenga, quiero ayudarte a cumplir tus sueños, apoyarte cuando tengas miedo, motivarte cuando dudes de ti misma y estar a tu lado en cada meta que quieras alcanzar, tus sueños se volvieron importantes para mí porque tú te volviste importante para mí
Quiero darte detalles, flores, ropa, regalos, viajes y momentos felices, quiero que podamos salir a comer sin preocuparnos, viajar cuando queramos, construir un hogar tranquilo y vivir una vida donde ambos podamos sentir paz, y aunque todavía falte mucho para lograr todo eso, quiero que sepas que mis intenciones contigo siempre son reales, porque contigo no sueño a medias, contigo sueño en serio
Y también quiero que recuerdes todo el amor que intenté darte incluso desde ahora, cada detalle, cada regalo, cada noche quedándome contigo, cada palabra bonita, cada vez que intentaba escucharte o tranquilizarte, cada esfuerzo que hacía para verte sonreír todo nació porque te amo profundamente
Te amo de esta manera, me duele todavía más saber que hubo momentos donde te hice sentir insegura, donde te hice sobrepensar o terminé decepcionando a la persona que menos quería lastimar
Perdón si alguna vez hice que dudaras de mi amor o de mis intenciones contigo, porque jamás quise convertirme en alguien que te quitara tranquilidad, tú siempre fuiste la persona que más cuidé emocionalmente y también la persona que más miedo me da perder
Sé que cometí errores y que hubo cosas que manejé mal, pero nunca dejaron de existir mis sentimientos sinceros por ti, incluso en mis peores momentos, mi corazón seguía completamente enamorado de ti y aferrándose a todo lo bonito que soñábamos juntos
Pero hay algo que sí puedo asegurarte con toda sinceridad, entre todo lo que pasó, mis sentimientos por ti nunca cambiaron
Entiendo que sobrepienses y tengas miedo, porque si hubiera estado en tu lugar probablemente también me habría dolido mucho, pero incluso así, nunca dejaste de ser mi prioridad ni la persona que más amé, yo jamás sería capaz de dejar de amarte o permitir que alguien te haga sentir menos, y si te di mi cuenta sin dudarlo, fue porque nunca quise ocultarte nada que contradijera el amor que siempre intento demostrarte con mis palabras, mis acciones y mi manera de quedarme contigo
Porque al final, mi intención contigo siempre fue la misma, amarte de verdad, cuidarte y construir un futuro bonito a tu lado
Por eso quiero aprender de todo esto, mejorar y demostrarte con acciones que mi amor por ti sigue siendo real, profundo y lleno de ganas de construir algo bonito contigo
Y si dudaras de mi, no solo lo prometería, lo demostraría, y si tengo que volver a construir esa confianza que me diste, lo haría sin dudar, lo haría por qué te amo, lo haría por es contigo por quien decidí pasar toda mi vida
Nunca dudé en amarte 
Nunca dudé en corresponderte 
Nunca dudé en demostrarte lo mucho que significas para mí incluso con lo poco que tenía
Muchas veces daba lo mío sin pensarlo demasiado porque me hacía feliz saber que podía ayudarte o hacerte sentir querida aunque fuera un poquito más
Porque verte feliz se volvió una de mis cosas favoritas, y honestamente, si sigo aquí escribiéndote todo esto, es porque todavía sigo completamente enamorado de ti, no de una versión imaginaria, sino de ti realmente, de tus virtudes, de tus defectos, de tus inseguridades, de tus emociones, de tu manera de amar, de tu forma de preocuparte por mí y hasta de esos pequeños detalles que probablemente tú ni notas
Yo no quiero una vida perfecta, quiero una vida contigo, quiero ser la persona que te acompañe cuando estés cansada, la persona que te abrace cuando quieras llorar, la persona que te escuche cuando sobrepienses demasiado y la persona que te recuerde todos los días lo increíble y valiosa que eres
Y aunque sé que todavía somos jóvenes y que falta muchísimo camino por recorrer, hay algo que siento completamente seguro dentro de mí, si tengo que construir mi futuro con alguien, quiero que seas tú
Porque tú me enseñaste que el amor de verdad sí existe Me enseñaste lo que se siente querer quedarse con alguien incluso cuando las cosas se ponen difíciles, me enseñaste lo que significa sentirse amado sinceramente
Y por eso mismo quiero pasar el resto de mi vida demostrándote que mi amor por ti es real, no solo con palabras bonitas, sino con acciones, esfuerzo, paciencia y todo lo que sea necesario para verte feliz
Quiero seguir enamorándome de ti todos los días, quiero seguir descubriendo nuevas razones para amarte incluso cuando pasen los años Quiero que cuando miremos atrás podamos sentir orgullo de todo lo que superamos juntos
Porque si algún día logramos construir esa vida tranquila y bonita que tanto imaginamos, quiero que recuerdes algo
Desde el primer momento en que me hiciste sentir amado, mi corazón decidió quedarse contigo para siempre`;  } else {
    text = decodeURIComponent(text).replace(/\\n/g, '\n');
  }
  const container = document.getElementById('dedication-text');
  container.classList.add('typing');
  let i = 0;
  function type() {
    if (i <= text.length) {

    i += 6;

    container.textContent =
      text.slice(0, i);

    setTimeout(type, 8);

  } else {

    setTimeout(showSignature, 400);
    }
  }
  type();
}

// Firma manuscrita animada
function showSignature() {
  // Cambia para buscar la firma dentro del contenedor de dedicatoria
  const dedication = document.getElementById('dedication-text');
  let signature = dedication.querySelector('#signature');
  if (!signature) {
    signature = document.createElement('div');
    signature.id = 'signature';
    signature.className = 'signature';
    dedication.appendChild(signature);
  }
  let firma = getURLParam('firma');
  signature.textContent = firma ? decodeURIComponent(firma) : "Con amor, tu niño tontito, Karim, para el amor de mi vida, por quien daria hasta el mundo";
  signature.classList.add('visible');
}



// Controlador de objetos flotantes
function startFloatingObjects() {
  const container = document.getElementById('floating-objects');
  let count = 0;
  function spawn() {
    let el = document.createElement('div');
    el.className = 'floating-petal';
    // Posición inicial
    el.style.left = `${Math.random() * 90 + 2}%`;
    el.style.top = `${100 + Math.random() * 10}%`;
    el.style.opacity = 0.7 + Math.random() * 0.3;
    container.appendChild(el);

    // Animación flotante
    const duration = 6000 + Math.random() * 4000;
    const drift = (Math.random() - 0.5) * 60;
    setTimeout(() => {
      el.style.transition = `transform ${duration}ms linear, opacity 1.2s`;
      el.style.transform = `translate(${drift}px, -110vh) scale(${0.8 + Math.random() * 0.6}) rotate(${Math.random() * 360}deg)`;
      el.style.opacity = 0.2;
    }, 30);

    // Eliminar después de animar
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, duration + 2000);

    // Generar más objetos
    if (count++ < 32) setTimeout(spawn, 350 + Math.random() * 500);
    else setTimeout(spawn, 1200 + Math.random() * 1200);
  }
  spawn();
}

// Cuenta regresiva o fecha especial
function showCountdown() {
  const container = document.getElementById('countdown');
  let startParam = getURLParam('start');
  let eventParam = getURLParam('event');
  let startDate = startParam ? new Date(startParam + 'T00:00:00') : new Date('2026-01-12T00:00:00'); 
  let eventDate = eventParam ? new Date(eventParam + 'T00:00:00') : new Date('2027-01-12T00:00:00');

  function update() {
    const now = new Date();
    let diff = now - startDate;
    let days = Math.floor(diff / (1000 * 60 * 60 * 24));
    let eventDiff = eventDate - now;
    let eventDays = Math.max(0, Math.floor(eventDiff / (1000 * 60 * 60 * 24)));
    let eventHours = Math.max(0, Math.floor((eventDiff / (1000 * 60 * 60)) % 24));
    let eventMinutes = Math.max(0, Math.floor((eventDiff / (1000 * 60)) % 60));
    let eventSeconds = Math.max(0, Math.floor((eventDiff / 1000) % 60));

    container.innerHTML =
      `Llevamos juntos: <b>${days}</b> días<br>` +
      `Nuestro aniversario: <b>${eventDays}d ${eventHours}h ${eventMinutes}m ${eventSeconds}s</b>`;
    container.classList.add('visible');
  }
  update();
  setInterval(update, 1000);
}

// --- Música de fondo ---
function playBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  if (!audio) return;

  // --- Opción archivo local por parámetro 'musica' ---
  let musicaParam = getURLParam('musica');
  if (musicaParam) {
    // Decodifica y previene rutas maliciosas
    musicaParam = decodeURIComponent(musicaParam).replace(/[^\w\d .\-]/g, '');
    audio.src = 'Music/' + musicaParam;
  }

  // --- Opción YouTube (solo mensaje de ayuda) ---
  let youtubeParam = getURLParam('youtube');
  if (youtubeParam) {
    // Muestra mensaje de ayuda para descargar el audio
    let helpMsg = document.getElementById('yt-help-msg');
    if (!helpMsg) {
      helpMsg = document.createElement('div');
      helpMsg.id = 'yt-help-msg';
      helpMsg.style.position = 'fixed';
      helpMsg.style.right = '18px';
      helpMsg.style.bottom = '180px';
      helpMsg.style.background = 'rgba(255,255,255,0.95)';
      helpMsg.style.color = '#e60026';
      helpMsg.style.padding = '10px 16px';
      helpMsg.style.borderRadius = '12px';
      helpMsg.style.boxShadow = '0 2px 8px #e6002633';
      helpMsg.style.fontSize = '1.05em';
      helpMsg.style.zIndex = 100;
      helpMsg.innerHTML = 'Para usar música de YouTube, descarga el audio (por ejemplo, usando y2mate, 4K Video Downloader, etc.), colócalo en la carpeta <b>Music</b> y usa la URL así:<br><br><code>?musica=nombre.mp3</code>';
      document.body.appendChild(helpMsg);
      setTimeout(() => { if(helpMsg) helpMsg.remove(); }, 15000);
    }
  }

  let btn = document.getElementById('music-btn');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'music-btn';
    btn.textContent = '🔊 Música';
    btn.style.position = 'fixed';
    btn.style.bottom = '18px';
    btn.style.right = '18px';
    btn.style.zIndex = 99;
    btn.style.background = 'rgba(255,255,255,0.85)';
    btn.style.border = 'none';
    btn.style.borderRadius = '24px';
    btn.style.padding = '10px 18px';
    btn.style.fontSize = '1.1em';
    btn.style.cursor = 'pointer';
    document.body.appendChild(btn);
  }
  audio.volume = 0.7;
  audio.loop = true;
  // Intentar reproducir inmediatamente
  audio.play().then(() => {
    btn.textContent = '🔊 Música';
  }).catch(() => {
    // Si falla el autoplay, esperar click en el botón
    btn.textContent = '▶️ Música';
  });
  btn.onclick = () => {
    if (audio.paused) {
      audio.play();
      btn.textContent = '🔊 Música';
    } else {
      audio.pause();
      btn.textContent = '🔈 Música';
    }
  };
}

// Intentar reproducir la música lo antes posible (al cargar la página)
window.addEventListener('DOMContentLoaded', () => {
  playBackgroundMusic();
});
// Pétalos sakura PNG siguiendo el mouse
document.addEventListener("mousemove", (e) => {

  const petal = document.createElement("img");

  petal.src = "Img/sakura.png";

  petal.className = "sakura-petal";

  petal.style.left = e.clientX + "px";
  petal.style.top = e.clientY + "px";

  // tamaño aleatorio
  const size = 12 + Math.random() * 18;

  petal.style.width = size + "px";

  // rotación aleatoria
  petal.style.rotate =
    Math.random() * 360 + "deg";

  document.body.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 2500);

});
const songs = [

  "Music/until I found you. Stephen Sanchez ft. em beihold.mp3",

  "Music/little moth - chloe moriondo.mp3",

  "Music/Ricky Montgomery - Line Without a Hook.mp3",

  "Music/Dream lantern.mp3",

  "Music/Nandemonaiya - movie ver..mp3",

  "Music/JANE DOE acoustic cover.mp3"

];

let currentSong = 0;

const audio =
  document.getElementById("bg-music");

const songName =
  document.getElementById("song-name");

const playBtn =
  document.getElementById("play-btn");

function loadSong(index){

  audio.src = songs[index];

  const cleanName =
    songs[index]
      .split("/")
      .pop()
      .replace(".mp3","");

  songName.textContent = cleanName;
}

loadSong(currentSong);

audio.volume = 0.7;

playBtn.onclick = () => {

  if(audio.paused){

    audio.play();

    playBtn.textContent = "⏸️";

  }else{

    audio.pause();

    playBtn.textContent = "▶️";
  }
};

function nextSongWithFade(){

  let fadeOut = setInterval(() => {

    if(audio.volume > 0.05){

      audio.volume -= 0.05;

    }else{

      clearInterval(fadeOut);

      audio.volume = 0;

      currentSong++;

      if(currentSong >= songs.length){
        currentSong = 0;
      }

      loadSong(currentSong);

      audio.play();

      let fadeIn = setInterval(() => {

        if(audio.volume < 0.65){

          audio.volume += 0.05;

        }else{

          audio.volume = 0.7;

          clearInterval(fadeIn);
        }

      }, 120);
    }

  }, 120);
}

document.getElementById("next-btn").onclick = () => {

  nextSongWithFade();

};

document.getElementById("prev-btn").onclick = () => {

  let fadeOut = setInterval(() => {

    if(audio.volume > 0.05){

      audio.volume -= 0.05;

    }else{

      clearInterval(fadeOut);

      audio.volume = 0;

      currentSong--;

      if(currentSong < 0){
        currentSong = songs.length - 1;
      }

      loadSong(currentSong);

      audio.play();

      let fadeIn = setInterval(() => {

        if(audio.volume < 0.65){

          audio.volume += 0.05;

        }else{

          audio.volume = 0.7;

          clearInterval(fadeIn);
        }

      }, 120);

    }

  }, 120);

};

audio.addEventListener("ended", () => {

  nextSongWithFade();

});
const photos =
  document.querySelectorAll(".photo");

photos.forEach(photo => {

  let isDragging = false;

  let offsetX = 0;
  let offsetY = 0;

  photo.addEventListener("mousedown", (e) => {

    isDragging = true;

    offsetX =
      e.clientX - photo.getBoundingClientRect().left;

    offsetY =
      e.clientY - photo.getBoundingClientRect().top;

    photo.style.cursor = "grabbing";

    photo.style.zIndex = "9999";
  });

  document.addEventListener("mousemove", (e) => {

    if(!isDragging) return;

    photo.style.left =
      (e.clientX - offsetX) + "px";

    photo.style.top =
      (e.clientY - offsetY) + "px";

    photo.style.right = "auto";
  });

  document.addEventListener("mouseup", () => {

    isDragging = false;

    photo.style.cursor = "grab";
  });

});
document.addEventListener("mousemove", (e) => {

  const x =
    (window.innerWidth / 2 - e.clientX) / 25;

  const y =
    (window.innerHeight / 2 - e.clientY) / 25;

  // VIDEO
  const bgVideo =
    document.getElementById("bg-video");

  if(bgVideo){

    bgVideo.style.transform =
      `translate(${x/2}px, ${y/2}px) scale(1.08)`;
  }

  // ÁRBOL
  const tree =
    document.getElementById("tree-container");

  if(tree){

    tree.style.transform =
      `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
  }

  // FOTOS
  const photos =
    document.querySelectorAll(".photo");

  photos.forEach((photo, index) => {

    const depth =
      (index + 1) * 0.7;

    photo.style.transform =
      `translate(${x * depth}px, ${y * depth}px)`;
  });

});