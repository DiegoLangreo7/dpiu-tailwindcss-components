```text
+--------------------------------------------------------------+
|                                                              |
|   +---+ +---+   _____ _   ___ _ __      _____ _  _ ___       |
|   | # | | ~ |  |_   _/_\ |_ _| |\ \    / /_ _| \| |   \      |
|   +---+ +---+    | |/ _ \ | || |_\ \/\/ / | || .` | |) |     |
|   [=========]    |_/_/ \_\___|____\_/\_/ |___|_|\_|___/      |
|                                                              |
|     > Componentes interactivos en Tailwind CSS y Vanilla JS  |
|                                                              |
+--------------------------------------------------------------+
```

---

## Qué es

Colección de dos componentes interactivos de interfaz de usuario desarrollados con **Tailwind CSS 4** y **JavaScript nativo** (sin jQuery ni Bootstrap), centrados en la usabilidad, el feedback visual y la fluidez de interacción.

- **Componente 1 — Espotifai (`Componente1/`):** creador y organizador de listas de reproducción inspirado en Spotify (tema oscuro). Incluye catálogo de canciones con portadas, arrastre de discos en formato vinilo hacia la cola o el reproductor/tocadiscos, reordenación con **SortableJS**, retirada de pistas y animaciones de feedback.
- **Componente 2 — #DEVCON26 (`Componente2/`):** selector de talleres de estilo neobrutalista para un evento formativo. Permite filtrar talleres por categoría, consultar su descripción, seleccionar un máximo de 3 plazas con barra de progreso y sello visual en el ticket lateral, retirar selecciones y confirmar la inscripción mediante **SweetAlert2**.

```text
DPIU-TailwindCSS/
|-- Componente1/             # Espotifai (playlist drag-and-drop + tocadiscos)
|   |-- index.html
|   |-- script.js            # Logica del catalogo, cola y SortableJS
|   |-- estilo.css           # CSS compilado de Tailwind v4
|   |-- src/input.css        # Fuente Tailwind CSS
|   +-- public/              # Portadas de discos (.jpg)
+-- Componente2/             # #DEVCON26 (selector de talleres, max. 3)
    |-- index.html
    |-- script.js            # Filtrado, ticket de seleccion y SweetAlert2
    |-- estilo.css           # CSS compilado de Tailwind v4
    +-- src/input.css        # Fuente Tailwind CSS
```

---

## Tecnologías

![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-UI-E34F26?style=flat-square&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![SortableJS](https://img.shields.io/badge/SortableJS-Drag%20%26%20Drop-555555?style=flat-square)
![SweetAlert2](https://img.shields.io/badge/SweetAlert2-Alerts-7066E0?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## Cómo probarlo

Los estilos `estilo.css` ya vienen compilados, así que basta con abrir cualquiera de los dos componentes directamente en el navegador (o con Live Server):

```bash
git clone https://github.com/DiegoLangreo7/DPIU-TailwindCSS.git
cd DPIU-TailwindCSS
```

- **Componente 1:** abre `Componente1/index.html` en tu navegador.
- **Componente 2:** abre `Componente2/index.html` en tu navegador.

*(Opcional)* Si modificas clases de Tailwind, puedes recompilar `estilo.css` dentro de `Componente1/` o `Componente2/`:

```bash
npm install
npx @tailwindcss/cli -i ./src/input.css -o ./estilo.css --watch
```

---

## Licencia

El código fuente de este repositorio se distribuye bajo la licencia **MIT** ([LICENSE](LICENSE)).

> **Aviso sobre recursos de terceros:** la licencia MIT aplica únicamente al código fuente (`HTML`, `CSS`, `JavaScript`). Las portadas de discos en `Componente1/public/` se incluyen exclusivamente con fines educativos y de demostración no comercial, y pertenecen a sus respectivos propietarios de derechos de autor.

---

## Autor

- **Diego García González** ([@DiegoLangreo7](https://github.com/DiegoLangreo7))
