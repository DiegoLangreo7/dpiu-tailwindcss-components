const talleres = [
  { id: "t1", nombre: "React desde cero a producción", categoria: "Frontend", desc: "Hooks, gestión de estado y despliegue rápido." },
  { id: "t2", nombre: "Arquitectura Hexagonal en Node.js", categoria: "Backend", desc: "Separa la lógica usando SOLID y Clean Architecture." },
  { id: "t3", nombre: "Docker y Kubernetes para Novatos", categoria: "DevOps", desc: "Conteneriza y orquesta entornos de alta disponibilidad." },
  { id: "t4", nombre: "Figma: Sistemas de Diseño", categoria: "UI/UX", desc: "Variables y componentes escalables para equipos." },
  { id: "t5", nombre: "Machine Learning con Python", categoria: "Data", desc: "Entrena modelos predictivos con Scikit-Learn y Pandas." },
  { id: "t6", nombre: "Testing E2E con Cypress", categoria: "Frontend", desc: "Automatiza pruebas UI y asegura producción." },
  { id: "t7", nombre: "Accesibilidad Web (a11y)", categoria: "UI/UX", desc: "Audita y repara problemas para una web universal." },
  { id: "t8", nombre: "Optimización de Consultas SQL", categoria: "Backend", desc: "Detecta cuellos de botella y acelera tu BBDD." },
  { id: "t9", nombre: "CI/CD con GitHub Actions", categoria: "DevOps", desc: "Pipelines automáticos con cada push al repo." },
  { id: "t10", nombre: "Desarrollo Móvil con Flutter", categoria: "Mobile", desc: "Apps nativas iOS/Android con código Dart único." },
  { id: "t11", nombre: "Jetpack Compose Nativo", categoria: "Mobile", desc: "Interfaces declarativas modernas para Android." },
];

const MAX_SELECCION = 3;
let seleccionados = [];
let filtroActual = "Todos";

const gridTalleres = document.getElementById("grid-talleres");
const contenedorFiltros = document.getElementById("contenedor-filtros");
const listaSeleccion = document.getElementById("lista-seleccion");
const barraProgreso = document.getElementById("barra-progreso");
const textoContador = document.getElementById("texto-contador");
const btnConfirmar = document.getElementById("btn-confirmar");

function init() {
  renderizarFiltros();
  renderizarCatálogo();
  renderizarSeleccion();
}

function renderizarFiltros() {
  const categorias = ["Todos", ...new Set(talleres.map((t) => t.categoria))];

  contenedorFiltros.innerHTML = "";
  categorias.forEach((cat) => {
    const btn = document.createElement("button");
    const activo = cat === filtroActual;

    btn.textContent = cat;
    btn.className = `font-mono text-xs uppercase font-bold px-3 py-1.5 border-2 transition-all ${
      activo
        ? "bg-black text-white border-black shadow-hard-sm"
        : "bg-white text-black border-black hover:bg-red-50 hover:text-red-600 hover:border-red-600"
    }`;

    btn.addEventListener("click", () => {
      filtroActual = cat;
      renderizarFiltros();
      renderizarCatálogo();
    });

    contenedorFiltros.appendChild(btn);
  });
}

function renderizarCatálogo() {
  gridTalleres.innerHTML = "";

  const limiteAlcanzado = seleccionados.length >= MAX_SELECCION;
  const talleresMostrados =
    filtroActual === "Todos"
      ? talleres
      : talleres.filter((t) => t.categoria === filtroActual);

  talleresMostrados.forEach((taller) => {
    const estaSeleccionado = seleccionados.find((s) => s.id === taller.id);
    const card = document.createElement("article");

    card.className = `relative bg-white border-4 border-black p-6 flex flex-col h-full transition-transform duration-200 ${
      estaSeleccionado
        ? "card-seleccionada shadow-none translate-y-1 translate-x-1"
        : "shadow-hard hover:-translate-y-1 hover:-translate-x-1 hover:shadow-hard-red"
    }`;

    card.innerHTML = `
            <div class="sello-rojo">Elegido</div>
            
            <div class="contenido-card flex flex-col h-full pointer-events-none">
                <div class="mb-4">
                    <span class="inline-block font-mono bg-zinc-200 text-black px-2 py-0.5 text-xs font-bold uppercase border-2 border-black">
                        ${taller.categoria}
                    </span>
                </div>
                <h3 class="text-xl font-bold leading-tight mb-2 tracking-tight uppercase">${taller.nombre}</h3>
                <p class="text-zinc-600 text-sm flex-1 mb-8">${taller.desc}</p>
            </div>
            
            <button class="btn-accion w-full font-mono text-sm font-bold uppercase py-3 border-4 border-black transition-colors ${
              estaSeleccionado
                ? "bg-zinc-200 text-black hover:bg-red-600 hover:text-white hover:border-red-600"
                : limiteAlcanzado
                  ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed"
                  : "bg-black text-white hover:bg-white hover:text-black"
            }" ${limiteAlcanzado && !estaSeleccionado ? "disabled" : ""}>
                ${estaSeleccionado ? "[ Retirar ]" : "[ Añadir ]"}
            </button>
        `;

    const btn = card.querySelector(".btn-accion");
    btn.addEventListener("click", () => {
      if (estaSeleccionado) eliminarTaller(taller.id);
      else añadirTaller(taller);
    });

    gridTalleres.appendChild(card);
  });
}

function añadirTaller(taller) {
  if (
    seleccionados.length < MAX_SELECCION &&
    !seleccionados.find((t) => t.id === taller.id)
  ) {
    seleccionados.push(taller);
    actualizarUI();
  }
}

function eliminarTaller(id) {
  seleccionados = seleccionados.filter((t) => t.id !== id);
  actualizarUI();
}

function actualizarUI() {
  renderizarCatálogo();
  renderizarSeleccion();
}

function renderizarSeleccion() {
  listaSeleccion.innerHTML = "";
  const cantidad = seleccionados.length;

  textoContador.textContent = `[ ${cantidad} / ${MAX_SELECCION} ] SLOTS`;
  barraProgreso.style.width = `${(cantidad / MAX_SELECCION) * 100}%`;
  barraProgreso.classList.toggle("border-black", cantidad > 0);

  if (cantidad > 0) {
    btnConfirmar.disabled = false;
    btnConfirmar.className =
      "w-full mt-6 bg-red-600 text-white font-mono text-xl uppercase font-bold py-4 px-4 border-4 border-black shadow-hard hover:-translate-y-1 hover:shadow-hard-red transition-all";
  } else {
    btnConfirmar.disabled = true;
    btnConfirmar.className =
      "w-full mt-6 font-mono text-lg uppercase font-bold py-4 px-4 border-4 border-black opacity-50 bg-zinc-200 cursor-not-allowed";
  }

  if (cantidad === 0) {
    listaSeleccion.innerHTML = `
            <div class="flex flex-col items-center justify-center text-center text-zinc-400 py-12 font-mono text-sm uppercase">
                <div class="text-4xl mb-2">∅</div>
                <p>Ticket vacío.</p>
                <p>Selecciona un taller.</p>
            </div>
        `;
    return;
  }

  seleccionados.forEach((taller) => {
    const li = document.createElement("li");
    li.className =
      "flex items-center justify-between gap-3 bg-white border-2 border-black p-3";

    li.innerHTML = `
            <div class="flex-1 min-w-0">
                <p class="font-mono text-[10px] font-bold text-red-600 uppercase tracking-widest">${taller.categoria}</p>
                <p class="text-sm font-bold truncate uppercase tracking-tight">${taller.nombre}</p>
            </div>
            <button class="text-zinc-400 hover:text-white bg-zinc-100 hover:bg-red-600 border-2 border-transparent hover:border-black p-2 transition-colors" aria-label="Eliminar">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
        `;

    const btnRemove = li.querySelector("button");
    btnRemove.addEventListener("click", () => eliminarTaller(taller.id));

    listaSeleccion.appendChild(li);
  });
}

init();

btnConfirmar.addEventListener("click", () => {
    btnConfirmar.innerHTML = `[ PROCESANDO... ]`;
    
    const listaHTML = seleccionados.map(s => 
        `<li class="mb-2 bg-zinc-100 border-2 border-black p-2 text-sm text-left">
            <span class="text-red-600 mr-2">></span>${s.nombre}
        </li>`
    ).join("");
    
    setTimeout(() => {
        btnConfirmar.innerHTML = `Confirmar`;
        
        Swal.fire({
            title: 'TICKET GENERADO',
            html: `
                <p class="font-mono text-xs uppercase text-zinc-500 mb-4 tracking-widest border-b-2 border-black pb-2 text-left">Reserva confirmada para ${seleccionados.length} taller(es)</p>
                <ul class="font-mono font-bold uppercase text-black">
                    ${listaHTML}
                </ul>
                <div class="mt-6 p-3 bg-yellow-300 border-2 border-black font-mono text-xs font-bold uppercase">
                    Guarda esta confirmación
                </div>
            `,
            icon: 'success',
            background: '#ffffff',
            customClass: {
                popup: 'border-4 border-black shadow-hard rounded-none font-sans',
                title: 'font-bold uppercase tracking-tighter text-3xl text-black mt-2',
                confirmButton: 'font-mono text-lg uppercase font-bold py-3 px-6 bg-black text-white border-4 border-black hover:bg-red-600 hover:border-red-600 rounded-none w-full mt-4 transition-colors',
                icon: 'border-4 border-black text-black'
            },
            buttonsStyling: false, 
            confirmButtonText: '[ CERRAR ]'
        }).then(() => {
            seleccionados = [];
            actualizarUI();
        });
        
    }, 800);
});