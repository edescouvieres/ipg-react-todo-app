# Mi Primera Aplicación en React — Lista de Tareas

Aplicación web construida con **React** y **Vite** que implementa una lista de tareas (To-Do List) con soporte para **Modo Claro** y **Modo Oscuro**. Desarrollada como parte del encargo de la asignatura de Programación Front End.

---

## Tabla de Contenidos

1. [Descripción y flujo de la aplicación](#1-descripción-y-flujo-de-la-aplicación)
2. [Tecnologías utilizadas](#2-tecnologías-utilizadas)
3. [Instalación y ejecución](#3-instalación-y-ejecución)
4. [Estructura del proyecto](#4-estructura-del-proyecto)
5. [Decisiones de diseño](#5-decisiones-de-diseño)
6. [Explicación de los componentes](#6-explicación-de-los-componentes)
7. [Estado y flujo de datos](#7-estado-y-flujo-de-datos)
8. [Mejoras futuras](#8-mejoras-futuras)

---

## 1. Descripción y flujo de la aplicación

La aplicación permite al usuario **gestionar su lista personal de tareas** de manera simple y visualmente atractiva. El usuario puede:

- **Escribir** una tarea en el campo de texto.
- **Agregarla** a la lista presionando el botón "Agregar" o la tecla Enter.
- **Marcar** una tarea como completada mediante un checkbox (el texto aparece tachado).
- **Eliminar** una tarea individual con el botón ×.
- **Alternar** entre Modo Claro y Modo Oscuro desde el botón de la esquina superior derecha.
- **Conservar** sus tareas y la preferencia de tema entre sesiones (gracias a `localStorage`).

### Flujo visual

```
┌────────────────────────────────────────┐
│  [ Mis Tareas ]              [ 🌙 ]   │  ← Header con título y toggle
├────────────────────────────────────────┤
│  [ ¿Qué necesitas hacer? ] [Agregar]  │  ← TaskInput
├────────────────────────────────────────┤
│  2 pendientes de 3                    │
│  ☐  Estudiar para el examen       ×   │
│  ☐  Hacer el encargo de React     ×   │  ← TaskList / TaskItem
│  ☑  Leer el enunciado             ×   │
└────────────────────────────────────────┘
```

---

## 2. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| **React 18** | Librería para construir la interfaz con componentes y hooks. |
| **Vite 5** | Herramienta de build y servidor de desarrollo rápido. |
| **JavaScript (ES Modules)** | Lenguaje base de los componentes `.jsx`. |
| **CSS puro** | Estilos con Variables CSS, Flexbox, animaciones y media queries. |
| **localStorage API** | Persistencia de tareas y tema en el navegador. |
| **Google Fonts (Inter)** | Tipografía moderna y legible. |

**Hooks de React utilizados:** `useState` (manejo de estado), `useEffect` (sincronización con `localStorage` y `document.body`).

---

## 3. Instalación y ejecución

### Requisitos previos

- [Node.js](https://nodejs.org/) versión 18 o superior.
- npm (incluido con Node.js).

### Pasos

```bash
# 1. Instalar las dependencias
npm install

# 2. Levantar el servidor de desarrollo
npm run dev
```

Una vez iniciado, abre en el navegador la URL que aparece en la terminal (generalmente **http://localhost:5173**).

### Otros comandos disponibles

```bash
# Generar la versión optimizada de producción en /dist
npm run build

# Previsualizar localmente el build de producción
npm run preview
```

---

## 4. Estructura del proyecto

```
Encargo_Front_End/
├── index.html                    # HTML raíz con <div id="root">
├── package.json                  # Dependencias y scripts
├── vite.config.js                # Configuración de Vite
├── .gitignore
├── README.md                     # Este archivo
└── src/
    ├── main.jsx                  # Punto de entrada — monta <App />
    ├── App.jsx                   # Componente raíz con estado global
    ├── App.css                   # Estilos de layout y componentes
    ├── index.css                 # Variables CSS, reset y temas
    └── components/
        ├── Header.jsx            # Encabezado con título y toggle
        ├── ThemeToggle.jsx       # Botón de cambio de tema
        ├── TaskInput.jsx         # Formulario para agregar tareas
        ├── TaskList.jsx          # Contenedor <ul> de tareas
        └── TaskItem.jsx          # Fila <li> individual
```

---

## 5. Decisiones de diseño

### 5.1 División en 5 componentes (supera el mínimo requerido)

Aunque la rúbrica pide **mínimo 3 componentes**, se optó por **5 componentes** para respetar el principio de **responsabilidad única** y maximizar la reutilización:

- `App` es el **único componente con estado** (stateful). Todos los demás son **presentacionales**: reciben datos vía `props` y notifican eventos mediante *callbacks*. Esto sigue el patrón **"container / presentational"** recomendado en la comunidad React.
- Separar `TaskList` de `TaskItem` permite que `TaskItem` sea completamente reutilizable en otras vistas (por ejemplo, en una futura vista de "archivadas").
- Separar `ThemeToggle` del `Header` permite colocar el toggle en otros lugares (p. ej. un menú lateral) sin duplicar lógica.

### 5.2 Sistema de temas con CSS Variables

El cambio de tema se implementa con **variables CSS** (`--bg`, `--text`, `--primary`, etc.) definidas bajo las clases `body.light` y `body.dark`. Cuando cambia el estado `theme` en React, un `useEffect` actualiza `document.body.className`, lo que recalcula **todas las variables** en cascada.

**Ventajas de este enfoque:**
- Un solo toggle intercambia toda la paleta del sitio.
- Los componentes no necesitan conocer el tema actual: solo usan `var(--bg)`, `var(--text)`, etc.
- Las transiciones `background-color 0.3s` y `color 0.3s` animan el cambio suavemente.

### 5.3 Persistencia en localStorage

Aunque la rúbrica solo exige `useState`, se añadió persistencia con `useEffect` + `localStorage`. Esto:
- Mejora la experiencia de usuario (las tareas no se pierden al recargar).
- Demuestra dominio de `useEffect` y del ciclo de vida de React.
- No agrega dependencias externas (es una API nativa del navegador).

### 5.4 Paleta y tipografía

- **Tipografía:** `Inter`, una fuente sans-serif moderna de Google Fonts.
- **Color primario (acento):** tonos **índigo** (`#6366f1` claro / `#818cf8` oscuro), que combinan bien con ambos fondos y transmiten profesionalismo.
- **Color de peligro:** rojo (`#ef4444` / `#f87171`) para el botón de eliminar.
- **Contenedores** con `border-radius: 16px`, sombra suave y *hover effects* (escala, traslación, cambio de borde) para dar sensación de calidad visual.

### 5.5 HTML Semántico

Se priorizó usar las etiquetas correctas para cada sección:

- `<header>` para el encabezado (título + toggle).
- `<main>` para el contenido principal.
- `<section>` con `aria-label` para agrupar el formulario y la lista.
- `<form>` con `onSubmit` en `TaskInput` (permite enviar con **Enter** de forma natural).
- `<ul>` / `<li>` para la lista de tareas.
- `<button type="submit">` vs `<button type="button">` diferenciados correctamente.
- Atributos `aria-label` en botones sin texto visible (toggle de tema, eliminar).

---

## 6. Explicación de los componentes

| Componente | Archivo | Props que recibe | Responsabilidad |
|---|---|---|---|
| **App** | `src/App.jsx` | — | Componente raíz. Mantiene el estado global (`tasks`, `theme`), define los *handlers* y compone la UI. |
| **Header** | `src/components/Header.jsx` | `theme`, `onToggleTheme` | Encabezado semántico `<header>` con el título de la app y el `ThemeToggle`. |
| **ThemeToggle** | `src/components/ThemeToggle.jsx` | `theme`, `onToggleTheme` | Botón circular que muestra 🌙 o ☀️ según el tema actual. Al hacer clic, invoca el callback. |
| **TaskInput** | `src/components/TaskInput.jsx` | `onAddTask` | Formulario controlado con su propio `useState` local para el valor del input. Al enviar, llama a `onAddTask(texto)` y limpia el campo. El botón está deshabilitado si el input está vacío. |
| **TaskList** | `src/components/TaskList.jsx` | `tasks`, `onDeleteTask`, `onToggleTask` | Renderiza `<ul>` iterando sobre `tasks`. Si la lista está vacía, muestra un mensaje amigable. |
| **TaskItem** | `src/components/TaskItem.jsx` | `task`, `onDelete`, `onToggle` | Representa una tarea individual como `<li>`: checkbox, texto y botón de eliminar. Aplica la clase `completed` cuando `task.completed` es `true` (tachado + opacidad). |

---

## 7. Estado y flujo de datos

Siguiendo el patrón de **"estado elevado"** (*lifting state up*), todo el estado importante vive en `App.jsx`:

```js
const [tasks, setTasks]   = useState(/* lee de localStorage */);
const [theme, setTheme]   = useState(/* lee de localStorage */);
```

### Diagrama de flujo

```
              ┌──────────────────┐
              │       App        │ ← estado: tasks, theme
              └────────┬─────────┘
                       │ props + callbacks
        ┌──────────────┼──────────────────┐
        ▼              ▼                  ▼
     Header        TaskInput          TaskList
        │                                  │
        ▼                                  ▼
   ThemeToggle                         TaskItem (×N)
```

### Handlers definidos en App

| Handler | Acción |
|---|---|
| `handleAddTask(texto)` | Agrega una nueva tarea al inicio del array. |
| `handleDeleteTask(id)` | Elimina la tarea con el id especificado. |
| `handleToggleTask(id)` | Invierte el valor `completed` de la tarea. |
| `handleToggleTheme()` | Alterna entre `"light"` y `"dark"`. |

### Efectos de sincronización

```js
// Guardar tareas al cambiar
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

// Guardar tema y aplicarlo al <body>
useEffect(() => {
  localStorage.setItem("theme", theme);
  document.body.className = theme;
}, [theme]);
```

---

## 8. Mejoras futuras

Ideas para extender la aplicación en el futuro:

- **Editar** tareas existentes (doble clic para entrar en modo edición).
- **Filtros**: ver solo pendientes, solo completadas o todas.
- **Categorías o etiquetas** con colores personalizados.
- **Fechas de vencimiento** y notificaciones.
- **Drag & drop** para reordenar tareas.
- **Sincronización en la nube** mediante una API (Firebase, Supabase, etc.).
- **Tests unitarios** con Vitest y React Testing Library.
- **Migración a TypeScript** para seguridad de tipos.

---

## Autor

Encargo desarrollado para la asignatura de **Programación Front End** — IPG, 2026.
