const catalogoMusica = [
    { id: "c1", titulo: "Bohemian Rhapsody", artista: "Queen", imagen: "./public/queen.jpg" },
    { id: "c2", titulo: "Stairway to Heaven", artista: "Led Zeppelin", imagen: "./public/ledzeppelin.jpg" },
    { id: "c3", titulo: "Hotel California", artista: "Eagles", imagen: "./public/eagles.jpg" },
    { id: "c4", titulo: "Sweet Child O' Mine", artista: "Guns N' Roses", imagen: "./public/gunsnroses.jpg" },
    { id: "c5", titulo: "Imagine", artista: "John Lennon", imagen: "./public/lennon.jpg" },
    { id: "c6", titulo: "Smells Like Teen Spirit", artista: "Nirvana", imagen: "./public/nirvana.jpg" },
    { id: "c7", titulo: "Billie Jean", artista: "Michael Jackson", imagen: "./public/jackson.jpg" },
    { id: "c8", titulo: "Wonderwall", artista: "Oasis", imagen: "./public/oasis.jpg" },
    { id: "c9", titulo: "Back In Black", artista: "AC/DC", imagen: "./public/acdc.jpg" },
    { id: "c10", titulo: "Cheri Cheri Lady", artista: "Modern Talking", imagen: "./public/modern.jpg" },
    { id: "c11", titulo: "Easy Lover", artista: "Phil Collins", imagen: "./public/phil.jpg" }
];

let cancionSonando = null; 
let listaReproduccion = []; 
let historial = []; 
let estaReproduciendo = false;
let bloqueadoPorTransicion = false; 

const gridCatalogo = document.getElementById('catalogo-grid');
const gridCola = document.getElementById('cola-reproduccion');
const zonaReproductor = document.getElementById('zona-reproductor');
const contadorCola = document.getElementById('contador-cola');
const estadoVacio = document.getElementById('estado-vacio');
const tituloActual = document.getElementById('titulo-actual');
const artistaActual = document.getElementById('artista-actual');
const coverActual = document.getElementById('cover-actual');
const viniloTocadiscos = document.getElementById('vinilo-tocadiscos');
const brazoTocadiscos = document.getElementById('brazo-tocadiscos');
const btnPlay = document.getElementById('btn-play');
const btnNext = document.getElementById('btn-next');
const btnPrev = document.getElementById('btn-prev');
const iconoPlay = document.getElementById('icono-play');

const SVG_PLAY = '<path d="M8 5v14l11-7z"/>';
const SVG_PAUSE = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';

const DURACION_TRANSICION = 500;
const DISTANCIA_ANIMACION_COLA = 48;

function generarUUID() {
    return Date.now().toString() + Math.random().toString(36).substring(2, 9);
}

function animarContador() {
    contadorCola.classList.remove('pulso-verde');
    void contadorCola.offsetWidth;
    contadorCola.classList.add('pulso-verde');
}

function animarTarjeta(idElementoCatalogo) {
    const tarjeta = document.querySelector(`.catalogo-item[data-id="${idElementoCatalogo}"]`);
    if (tarjeta) {
        tarjeta.classList.remove('pulso-verde-tarjeta');
        void tarjeta.offsetWidth;
        tarjeta.classList.add('pulso-verde-tarjeta');
    }
}

function renderizarCatalogo() {
    gridCatalogo.innerHTML = '';
    catalogoMusica.forEach(cancion => {
        const article = document.createElement('article');
        article.dataset.id = cancion.id; 
        article.className = `catalogo-item relative p-4 rounded-xl cursor-grab bg-neutral-800/30 hover:bg-neutral-800/80 transition-colors flex flex-col group`;

        article.innerHTML = `
            <div class="vista-catalogo w-full h-full pointer-events-none flex flex-col relative">
                <img src="${cancion.imagen}" class="w-full aspect-square object-cover rounded-md shadow-[0_8px_24px_rgba(0,0,0,0.5)] mb-4">
                <div class="info-textos flex flex-col px-1">
                    <h3 class="font-bold text-base text-white truncate">${cancion.titulo}</h3>
                    <p class="text-neutral-400 text-sm truncate mt-1">${cancion.artista}</p>
                </div>
            </div>
            <button class="vista-catalogo-btn absolute right-6 bottom-[88px] bg-emerald-500 hover:scale-105 hover:bg-emerald-400 text-black p-3.5 rounded-full opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl z-20" aria-label="Añadir a la cola">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"></path></svg>
            </button>
            <div class="vista-cola hidden relative w-full h-full bg-neutral-800/80 border-2 border-dashed border-neutral-500 p-3 rounded-lg items-center justify-between z-10 opacity-70">
                <div class="absolute -left-10 top-1/2 -translate-y-1/2 w-16 h-16 bg-black rounded-full border border-neutral-800 z-[-1] flex items-center justify-center">
                    <div class="w-6 h-6 rounded-full border border-neutral-600 overflow-hidden flex items-center justify-center">
                        <img src="${cancion.imagen}" class="w-full h-full object-cover opacity-60 pointer-events-none">
                    </div>
                </div>
                <div class="flex-1 min-w-0 pr-4 pl-2 z-10">
                    <p class="font-semibold text-sm text-white truncate">${cancion.titulo}</p>
                    <p class="text-xs text-neutral-400 truncate">${cancion.artista}</p>
                </div>
            </div>
        `;

        const btn = article.querySelector('.vista-catalogo-btn');
        article.addEventListener('click', () => {
            const añadido = añadirALaColaOReproducir(cancion);
            if (añadido) {
                const iconoOriginal = btn.innerHTML;
                btn.innerHTML = `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"></path></svg>`;
                setTimeout(() => btn.innerHTML = iconoOriginal, 600);
            }
        });
        gridCatalogo.appendChild(article);
    });
}

const temporizadoresSalida = new Map();

function crearElementoCola(cancion) {
    const li = document.createElement('li');
    li.dataset.uuid = cancion.uuid;
    li.dataset.id = cancion.id;
    li.className = `relative bg-neutral-800 border border-neutral-700 p-3 rounded-lg flex items-center justify-between group shadow-md z-10 select-none transition-colors cursor-grab active:cursor-grabbing`;

    li.innerHTML = `
        <div class="absolute -left-10 top-1/2 -translate-y-1/2 w-16 h-16 bg-black rounded-full border border-neutral-800 z-[-1] flex items-center justify-center shadow-lg transition-transform duration-300">
            <div class="w-6 h-6 rounded-full border border-neutral-600 flex items-center justify-center overflow-hidden">
                <img src="${cancion.imagen}" class="w-full h-full object-cover opacity-60 pointer-events-none">
                <div class="absolute w-1.5 h-1.5 bg-neutral-200 rounded-full pointer-events-none"></div>
            </div>
        </div>
        <div class="flex-1 min-w-0 pr-4 z-10 pointer-events-none">
            <p class="font-semibold text-sm text-white truncate">${cancion.titulo}</p>
            <p class="text-xs text-neutral-400 truncate">${cancion.artista}</p>
        </div>
        <div class="flex items-center gap-2 z-10">
            <button class="text-neutral-500 hover:text-white drag-handle p-2 cursor-grab" aria-label="Reordenar">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-12a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z"></path></svg>
            </button>
        </div>
    `;

    añadirEventosSwipe(li, cancion.uuid);
    return li;
}

function renderizarCola(direccionEntrada = 'izquierda') {
    const uuidsDeseados = new Set(listaReproduccion.map(cancion => cancion.uuid));

    Array.from(gridCola.children).forEach(li => {
        const uuid = li.dataset.uuid;
        if (uuidsDeseados.has(uuid) || li.dataset.saliendo === 'true') return;

        li.dataset.saliendo = 'true';
        li.style.transition = `transform ${DURACION_TRANSICION}ms ease, opacity ${DURACION_TRANSICION}ms ease`;
        li.style.transform = `translateX(${DISTANCIA_ANIMACION_COLA}px)`;
        li.style.opacity = '0';
        li.style.pointerEvents = 'none';

        const temporizador = setTimeout(() => {
            li.remove();
            temporizadoresSalida.delete(uuid);
        }, DURACION_TRANSICION + 20);
        temporizadoresSalida.set(uuid, temporizador);
    });

    listaReproduccion.forEach(cancion => {
        let li = Array.from(gridCola.children).find(
            elemento => elemento.dataset.uuid === cancion.uuid
        );

        if (li) {
            if (temporizadoresSalida.has(cancion.uuid)) {
                clearTimeout(temporizadoresSalida.get(cancion.uuid));
                temporizadoresSalida.delete(cancion.uuid);
                li.dataset.saliendo = 'false';
                li.style.transition = 'none';
                li.style.transform = 'translateX(0)';
                li.style.opacity = '1';
                li.style.pointerEvents = '';
            }
            gridCola.appendChild(li);
        } else {
            li = crearElementoCola(cancion);

            const desplazamientoInicial = direccionEntrada === 'derecha'
                ? DISTANCIA_ANIMACION_COLA
                : -DISTANCIA_ANIMACION_COLA;

            li.style.opacity = '0';
            li.style.transform = `translateX(${desplazamientoInicial}px)`;
            li.style.transition = 'none';
            gridCola.appendChild(li);

            requestAnimationFrame(() => {
                li.style.transition = `transform ${DURACION_TRANSICION}ms ease, opacity ${DURACION_TRANSICION}ms ease`;
                li.style.transform = 'translateX(0)';
                li.style.opacity = '1';

                setTimeout(() => {
                    li.style.transition = '';
                    li.style.transform = '';
                    li.style.opacity = '';
                }, DURACION_TRANSICION + 20);
            });
        }
    });

    if (listaReproduccion.length === 0) {
        estadoVacio.classList.remove('opacity-0');
    } else {
        estadoVacio.classList.add('opacity-0');
    }

    contadorCola.textContent = `${listaReproduccion.length} ${listaReproduccion.length === 1 ? 'canción' : 'canciones'}`;
}

function añadirEventosSwipe(elementoLista, uuidCancion) {
    let startX = 0;
    let currentX = 0;

    const move = (e) => {
        let clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
        currentX = clientX - startX;

        if (currentX < 0) {
            elementoLista.style.transform = `translateX(${currentX}px)`;
            elementoLista.style.opacity = 1 - (Math.abs(currentX) / 200);
        }
    };

    const end = () => {
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseup', end);
        elementoLista.removeEventListener('touchmove', move);
        elementoLista.removeEventListener('touchend', end);

        elementoLista.style.transition = 'transform 0.3s ease, opacity 0.3s ease';

        if (currentX < -80) {
            elementoLista.style.transform = `translateX(-100%)`;
            elementoLista.style.opacity = 0;
            setTimeout(() => eliminarDeLaCola(uuidCancion), 300);
        } else {
            elementoLista.style.transform = `translateX(0)`;
            elementoLista.style.opacity = 1;
        }
    };

    const start = (e) => {
        if (e.target.closest('.drag-handle') || e.target.closest('button')) return;

        startX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
        currentX = 0;
        elementoLista.style.transition = 'none';

        if (e.type.includes('mouse')) {
            window.addEventListener('mousemove', move);
            window.addEventListener('mouseup', end);
        } else {
            elementoLista.addEventListener('touchmove', move, { passive: true });
            elementoLista.addEventListener('touchend', end);
        }
    };

    elementoLista.addEventListener('mousedown', start);
    elementoLista.addEventListener('touchstart', start, { passive: true });
}

async function cambiarCancionAnimada(nuevaCancion, direccion = 'derecha') {
    if (!nuevaCancion && !cancionSonando) return;

    bloqueadoPorTransicion = true;
    renderizarCola(direccion === 'izquierda' ? 'derecha' : 'izquierda');

    brazoTocadiscos.classList.remove('rotate-[35deg]');
    viniloTocadiscos.classList.remove('animate-[spin_3s_linear_infinite]');

    if (cancionSonando) {
        const salidaX = direccion === 'derecha' ? '-translate-x-32' : 'translate-x-32';
        viniloTocadiscos.classList.remove('translate-x-0', 'opacity-100');
        viniloTocadiscos.classList.add(salidaX, 'opacity-0');
        await new Promise(r => setTimeout(r, DURACION_TRANSICION));
        viniloTocadiscos.classList.remove(salidaX);
    }

    cancionSonando = nuevaCancion;

    if (cancionSonando) {
        tituloActual.textContent = cancionSonando.titulo;
        artistaActual.textContent = cancionSonando.artista;
        coverActual.src = cancionSonando.imagen;

        const entradaX = direccion === 'derecha' ? 'translate-x-32' : '-translate-x-32';

        viniloTocadiscos.classList.remove('transition-all', 'duration-500');
        viniloTocadiscos.classList.add(entradaX);

        void viniloTocadiscos.offsetWidth;

        viniloTocadiscos.classList.add('transition-all', 'duration-500');
        viniloTocadiscos.classList.remove(entradaX, 'opacity-0');
        viniloTocadiscos.classList.add('translate-x-0', 'opacity-100');

        await new Promise(r => setTimeout(r, DURACION_TRANSICION));

        if (estaReproduciendo) {
            brazoTocadiscos.classList.add('rotate-[35deg]');
            viniloTocadiscos.classList.add('animate-[spin_3s_linear_infinite]');
        }
    } else {
        tituloActual.textContent = "Nada sonando";
        artistaActual.textContent = "-";
        coverActual.src = "";
        viniloTocadiscos.classList.add('opacity-0');
        estaReproduciendo = false;
        actualizarIconoYAnimacion();
    }

    bloqueadoPorTransicion = false;
}

function actualizarIconoYAnimacion() {
    iconoPlay.innerHTML = estaReproduciendo ? SVG_PAUSE : SVG_PLAY;

    if (!bloqueadoPorTransicion) {
        if (estaReproduciendo && cancionSonando) {
            brazoTocadiscos.classList.add('rotate-[35deg]');
            viniloTocadiscos.classList.add('animate-[spin_3s_linear_infinite]');
        } else {
            brazoTocadiscos.classList.remove('rotate-[35deg]');
            viniloTocadiscos.classList.remove('animate-[spin_3s_linear_infinite]');
        }
    }
}

function alternarReproduccion() {
    if (bloqueadoPorTransicion) return;

    if (!cancionSonando && listaReproduccion.length > 0) {
        estaReproduciendo = true;
        actualizarIconoYAnimacion();
        cambiarCancionAnimada(listaReproduccion.shift(), 'derecha');
        return;
    }

    if (!cancionSonando) return;

    estaReproduciendo = !estaReproduciendo;
    actualizarIconoYAnimacion();
}

function saltarSiguiente() {
    if (bloqueadoPorTransicion) return;
    if (cancionSonando) historial.push(cancionSonando);

    let siguiente = null;
    if (listaReproduccion.length > 0) {
        siguiente = listaReproduccion.shift();
        estaReproduciendo = true;
    } else {
        estaReproduciendo = false;
    }

    actualizarIconoYAnimacion();
    cambiarCancionAnimada(siguiente, 'derecha');
}

function saltarAnterior() {
    if (bloqueadoPorTransicion || historial.length === 0) return;
    if (cancionSonando) listaReproduccion.unshift(cancionSonando);

    let anterior = historial.pop();
    estaReproduciendo = true;

    actualizarIconoYAnimacion();
    cambiarCancionAnimada(anterior, 'izquierda');
}

function añadirALaColaOReproducir(cancionBase) {
    if (bloqueadoPorTransicion) return false;

    const cancion = { ...cancionBase, uuid: generarUUID() };

    if (!cancionSonando) {
        estaReproduciendo = true;
        actualizarIconoYAnimacion();
        cambiarCancionAnimada(cancion, 'derecha');
    } else {
        listaReproduccion.push(cancion);
        renderizarCola();
    }
    animarContador();
    animarTarjeta(cancion.id);
    return true;
}

function eliminarDeLaCola(uuid) {
    listaReproduccion = listaReproduccion.filter(c => c.uuid !== uuid);
    renderizarCola();
}

btnPlay.addEventListener('click', alternarReproduccion);
btnNext.addEventListener('click', saltarSiguiente);
btnPrev.addEventListener('click', saltarAnterior);

new Sortable(gridCatalogo, {
    group: { name: 'compartido', pull: 'clone', put: false },
    sort: false,
    forceFallback: true,
    fallbackOnBody: true,
    fallbackClass: 'vinilo-drag',
    animation: 150,
    onStart: function () {
        document.body.classList.add('is-dragging');
    },
    onEnd: function () {
        document.body.classList.remove('is-dragging');
    }
});

new Sortable(gridCola, {
    group: 'compartido',
    animation: 150,
    ghostClass: 'cola-ghost',
    handle: '.drag-handle',
    forceFallback: true,
    onStart: function () {
        document.body.classList.add('is-dragging');
    },
    onAdd: function (evt) {
        const id = evt.item.dataset.id;
        const cancionBase = catalogoMusica.find(c => c.id === id);

        evt.item.remove();

        if (cancionBase) {
            const cancion = { ...cancionBase, uuid: generarUUID() };
            
            if (!cancionSonando && !bloqueadoPorTransicion) {
                estaReproduciendo = true;
                actualizarIconoYAnimacion();
                cambiarCancionAnimada(cancion, 'derecha');
                animarContador();
                animarTarjeta(cancion.id);
            } else {
                const nuevoIndice = Math.min(evt.newIndex, listaReproduccion.length);
                listaReproduccion.splice(nuevoIndice, 0, cancion);
                renderizarCola();
                animarContador();
                animarTarjeta(cancion.id);
            }
        }
    },
    onEnd: function (evt) {
        document.body.classList.remove('is-dragging');
        if (evt.from !== gridCola || evt.to !== gridCola) return;
        if (evt.oldIndex === evt.newIndex) return;

        const itemMovido = listaReproduccion.splice(evt.oldIndex, 1)[0];
        if (itemMovido) {
            listaReproduccion.splice(evt.newIndex, 0, itemMovido);
            renderizarCola();
        }
    }
});

new Sortable(zonaReproductor, {
    group: 'compartido',
    animation: 150,
    ghostClass: 'hidden', 
    onAdd: function (evt) {
        const id = evt.item.dataset.id;
        const uuidOriginal = evt.item.dataset.uuid;
        const vieneDeCola = evt.from === gridCola;
        const cancionBase = catalogoMusica.find(c => c.id === id);

        evt.item.remove();

        if (!cancionBase) return;

        if (bloqueadoPorTransicion) {
            if (vieneDeCola) {
                setTimeout(() => renderizarCola(), 0);
            }
            return;
        }

        if (vieneDeCola && uuidOriginal) {
            listaReproduccion = listaReproduccion.filter(c => c.uuid !== uuidOriginal);
        }

        const cancion = { ...cancionBase, uuid: generarUUID() };
        
        if (cancionSonando) {
            historial.push(cancionSonando);
        }
        
        estaReproduciendo = true;
        actualizarIconoYAnimacion();

        setTimeout(() => {
            cambiarCancionAnimada(cancion, 'derecha');
            animarContador();
            animarTarjeta(cancion.id);
        }, 0);
    }
});

viniloTocadiscos.classList.add('opacity-0');
renderizarCatalogo();
renderizarCola();