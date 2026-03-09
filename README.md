# 📋 Gestor de Tareas Interactivo

## 🎯 Descripción del Proyecto

Aplicación web interactiva para gestionar tareas de manera eficiente, desarrollada con JavaScript moderno (ES6+). Implementa principios de Programación Orientada a Objetos, manipulación del DOM, eventos, asincronía y consumo de APIs.

---

## ✅ Requisitos Cumplidos

### Paso 1: Orientación a Objetos en JavaScript ✓
- ✅ Clase `Tarea` con propiedades: id, descripción, estado, fechaCreación, prioridad, fechaLimite
- ✅ Métodos para cambiar estado (`toggleEstado()`) y eliminar tareas
- ✅ Clase `GestorTareas` que administra la lista de tareas
- ✅ Métodos para agregar, eliminar, filtrar y obtener estadísticas
- ✅ Instanciación y ejemplos funcionales

### Paso 2: Características JavaScript ES6+ ✓
- ✅ Uso de `let` y `const` en lugar de `var`
- ✅ Template literals para HTML dinámico
- ✅ Arrow functions en métodos y callbacks
- ✅ Destructuring para objetos y parámetros
- ✅ Spread/Rest operators para manipulación de datos
- ✅ Clases ES6 con constructor y métodos
- ✅ Métodos estáticos y de instancia

### Paso 3: Eventos y Manipulación del DOM ✓
- ✅ Formulario HTML para agregar tareas
- ✅ Eventos `submit` y `click` implementados
- ✅ Modificación dinámica del DOM
- ✅ Eventos `mouseover` para interactividad
- ✅ Eventos `keyup` para validación en tiempo real
- ✅ Event listeners para checkbox, botones y filtros

### Paso 4: JavaScript Asíncrono ✓
- ✅ Simulación de retardo con `setTimeout` al agregar tareas
- ✅ Notificaciones con delay de 2 segundos
- ✅ Verificación periódica con `setInterval` para tareas vencidas
- ✅ Promises y async/await implementados
- ✅ Contador regresivo para tareas con fecha límite

### Paso 5: Consumo de APIs ✓
- ✅ `fetch()` para obtener datos de JSONPlaceholder API
- ✅ Almacenamiento y recuperación desde `localStorage`
- ✅ Función para guardar tareas en API
- ✅ Función para recuperar tareas desde API
- ✅ Manejo de errores con `try/catch`
- ✅ Validación de respuestas HTTP

---

## 🚀 Características Principales

### Gestión de Tareas
- ✅ Crear tareas con descripción, prioridad y fecha límite
- ✅ Marcar tareas como completadas
- ✅ Eliminar tareas individuales
- ✅ Limpiar todas las tareas
- ✅ Edición de estado de tareas

### Organización
- ✅ Filtros: Todas, Activas, Completadas, Alta Prioridad
- ✅ Prioridades: Alta, Media, Baja
- ✅ Fechas límite con contador de días restantes
- ✅ Detección de tareas vencidas

### Persistencia de Datos
- ✅ Almacenamiento automático en `localStorage`
- ✅ Carga automática al iniciar
- ✅ Sincronización con API externa (JSONPlaceholder)
- ✅ Importación/Exportación de tareas

### Interfaz Interactiva
- ✅ Diseño moderno y responsive
- ✅ Animaciones CSS
- ✅ Notificaciones toast
- ✅ Estadísticas en tiempo real
- ✅ Estados de carga
- ✅ Efectos hover y transiciones

---

## 📁 Estructura del Proyecto

```
task-manager/
│
├── index.html          # Estructura HTML
├── styles.css          # Estilos CSS
├── app.js              # Lógica JavaScript
└── README.md           # Documentación
```

---

## 🛠️ Instalación y Uso

### Opción 1: Abrir Directamente
1. Descarga todos los archivos del proyecto
2. Abre `index.html` en tu navegador
3. ¡Comienza a gestionar tus tareas!

### Opción 2: Servidor Local
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (npx)
npx serve

# Luego abre: http://localhost:8000
```

---

## 💻 Código - Explicación Técnica

### 1. Clase Tarea (POO)

```javascript
class Tarea {
    constructor(descripcion, prioridad = 'media', fechaLimite = null) {
        this.id = this.generarId();
        this.descripcion = descripcion;
        this.prioridad = prioridad;
        this.estado = 'activa';
        this.fechaCreacion = new Date();
        this.fechaLimite = fechaLimite ? new Date(fechaLimite) : null;
    }

    toggleEstado() {
        this.estado = this.estado === 'activa' ? 'completada' : 'activa';
        return this.estado;
    }

    estaVencida() {
        if (!this.fechaLimite) return false;
        return new Date() > this.fechaLimite && !this.estaCompletada();
    }

    // ... más métodos
}
```

**Características POO:**
- ✅ Encapsulación de datos
- ✅ Métodos de instancia
- ✅ Métodos estáticos (`fromJSON`)
- ✅ Valores por defecto en parámetros

### 2. Clase GestorTareas (POO)

```javascript
class GestorTareas {
    constructor() {
        this.tareas = [];
        this.filtroActual = 'todas';
        this.cargarDesdeLocalStorage();
    }

    agregarTarea(descripcion, prioridad, fechaLimite) {
        const tarea = new Tarea(descripcion, prioridad, fechaLimite);
        this.tareas.push(tarea);
        this.guardarEnLocalStorage();
        return tarea;
    }

    filtrarTareas(filtro = this.filtroActual) {
        switch (filtro) {
            case 'activas':
                return this.obtenerActivas();
            case 'completadas':
                return this.obtenerCompletadas();
            case 'alta':
                return this.obtenerPorPrioridad('alta');
            default:
                return this.obtenerTodas();
        }
    }
}
```

**Características:**
- ✅ Gestión centralizada de tareas
- ✅ Métodos de búsqueda y filtrado
- ✅ Integración con localStorage

### 3. ES6+ Features

```javascript
// Destructuring
const { inputDescripcion, selectPrioridad } = this.ui.elementos;

// Template Literals
const html = `
    <div class="task-item ${tarea.estaCompletada() ? 'completada' : ''}">
        <span>${tarea.descripcion}</span>
    </div>
`;

// Arrow Functions
const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString('es-ES');
};

// Spread Operator
const todasTareas = [...this.tareas];

// Default Parameters
agregarTarea(descripcion, prioridad = 'media', fechaLimite = null) {
    // código
}
```

### 4. Eventos del DOM

```javascript
// Evento Submit
formTarea.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Código de manejo
});

// Evento Click
btnEliminar.addEventListener('click', () => {
    this.eliminarTarea(id);
});

// Evento Mouseover
elemento.addEventListener('mouseover', () => {
    elemento.style.backgroundColor = '#f8f9fa';
});

// Evento Keyup
inputDescripcion.addEventListener('keyup', (e) => {
    if (e.target.value.length > 50) {
        e.target.style.borderColor = 'red';
    }
});
```

### 5. JavaScript Asíncrono

```javascript
// setTimeout - Retardo simulado
async eventoFormulario() {
    this.ui.mostrarCargando(true);
    await this.simularRetardo(500);
    // Agregar tarea
    this.ui.mostrarCargando(false);
}

// Notificación con retardo
mostrarNotificacionRetrasada(mensaje, retardo) {
    setTimeout(() => {
        this.ui.mostrarNotificacion(mensaje, 'success');
    }, retardo);
}

// setInterval - Verificación periódica
iniciarVerificacionTareasVencidas() {
    setInterval(() => {
        const tareasActivas = this.gestor.obtenerActivas();
        tareasActivas.forEach(tarea => {
            if (tarea.estaVencida()) {
                console.warn(`Tarea vencida: ${tarea.descripcion}`);
            }
        });
    }, 300000); // Cada 5 minutos
}
```

### 6. Consumo de APIs

```javascript
// GET - Cargar tareas desde API
async cargarTareasDesdeAPI() {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/todos?_limit=5'
        );
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const tareas = await response.json();
        this.gestor.importarTareas(tareas);
        
    } catch (error) {
        console.error('Error:', error);
        this.ui.mostrarNotificacion(`Error: ${error.message}`, 'error');
    }
}

// POST - Guardar en API
async guardarEnAPI(tarea) {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/todos',
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: tarea.descripcion,
                    completed: tarea.estaCompletada()
                })
            }
        );
        
        if (!response.ok) throw new Error('Error al guardar');
        
        return await response.json();
        
    } catch (error) {
        throw error;
    }
}

// LocalStorage
guardarEnLocalStorage() {
    const tareasJSON = this.tareas.map(t => t.toJSON());
    localStorage.setItem('tareas', JSON.stringify(tareasJSON));
}

cargarDesdeLocalStorage() {
    const tareasJSON = localStorage.getItem('tareas');
    if (tareasJSON) {
        const tareas = JSON.parse(tareasJSON);
        this.tareas = tareas.map(t => Tarea.fromJSON(t));
    }
}
```

---

## 🎓 Conceptos Implementados

### Programación Orientada a Objetos
- ✅ Clases y objetos
- ✅ Encapsulación
- ✅ Métodos de instancia
- ✅ Métodos estáticos
- ✅ Constructor
- ✅ This binding

### JavaScript ES6+
- ✅ let y const
- ✅ Arrow functions
- ✅ Template literals
- ✅ Destructuring
- ✅ Spread/Rest operators
- ✅ Default parameters
- ✅ Classes
- ✅ Array methods (map, filter, find, forEach)

### DOM Manipulation
- ✅ querySelector/querySelectorAll
- ✅ createElement
- ✅ appendChild
- ✅ innerHTML
- ✅ classList
- ✅ dataset
- ✅ Event delegation

### Eventos
- ✅ addEventListener
- ✅ submit
- ✅ click
- ✅ mouseover/mouseout
- ✅ keyup/keydown
- ✅ change

### Asincronía
- ✅ setTimeout
- ✅ setInterval
- ✅ Promises
- ✅ async/await
- ✅ try/catch

### APIs
- ✅ fetch API
- ✅ JSONPlaceholder
- ✅ localStorage
- ✅ HTTP methods (GET, POST)
- ✅ Error handling

---

## 📊 Funcionalidades Detalladas

### Crear Tarea
1. Usuario completa el formulario
2. Se dispara evento `submit`
3. Se validan los datos
4. Se simula un retardo (500ms)
5. Se crea instancia de `Tarea`
6. Se agrega al `GestorTareas`
7. Se guarda en `localStorage`
8. Se actualiza el DOM
9. Se muestra notificación

### Marcar como Completada
1. Usuario hace click en checkbox
2. Se dispara evento `change`
3. Se llama a `toggleEstado()`
4. Se actualiza `localStorage`
5. Se re-renderiza la tarea
6. Se actualizan estadísticas

### Filtrar Tareas
1. Usuario hace click en filtro
2. Se dispara evento `click`
3. Se actualiza clase `active`
4. Se llama a `filtrarTareas()`
5. Se re-renderiza la lista

### Cargar desde API
1. Usuario hace click en "Cargar desde API"
2. Se ejecuta `fetch` a JSONPlaceholder
3. Se valida respuesta
4. Se importan tareas
5. Se guardan en `localStorage`
6. Se actualiza UI

---

## 🔧 Validaciones Implementadas

```javascript
// Validación de formulario
if (!descripcion) {
    this.ui.mostrarNotificacion('La descripción es requerida', 'warning');
    return;
}

// Validación de respuesta API
if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
}

// Validación de localStorage
try {
    const tareas = JSON.parse(tareasJSON);
    this.tareas = tareas.map(t => Tarea.fromJSON(t));
} catch (error) {
    console.error('Error al cargar tareas:', error);
    this.tareas = [];
}
```

---

## 🎨 Características de UI/UX

- ✅ Diseño responsive (móvil y desktop)
- ✅ Animaciones suaves
- ✅ Feedback visual inmediato
- ✅ Notificaciones toast
- ✅ Estados de carga
- ✅ Validación en tiempo real
- ✅ Efectos hover
- ✅ Colores según prioridad
- ✅ Iconos descriptivos

---

## 📱 Responsive Design

```css
@media (max-width: 768px) {
    .form-row {
        grid-template-columns: 1fr;
    }
    
    .task-item {
        flex-direction: column;
    }
}
```

---

## 🐛 Manejo de Errores

```javascript
try {
    // Operación arriesgada
    const data = await fetch(url);
    // Procesamiento
} catch (error) {
    console.error('Error:', error);
    this.ui.mostrarNotificacion(`Error: ${error.message}`, 'error');
}
```

---

## 📈 Estadísticas en Tiempo Real

```javascript
obtenerEstadisticas() {
    return {
        total: this.tareas.length,
        activas: this.obtenerActivas().length,
        completadas: this.obtenerCompletadas().length
    };
}
```

---

## 🔐 LocalStorage

### Guardar
```javascript
localStorage.setItem('tareas', JSON.stringify(tareasJSON));
```

### Cargar
```javascript
const tareasJSON = localStorage.getItem('tareas');
const tareas = JSON.parse(tareasJSON);
```

---

## 🌐 APIs Utilizadas

### JSONPlaceholder
- Endpoint: `https://jsonplaceholder.typicode.com/todos`
- Métodos: GET, POST
- Propósito: Demostración de consumo de API

---

## ⚡ Atajos de Teclado

- `Ctrl + Enter`: Agregar tarea rápidamente

---

## 🚀 Mejoras Futuras

1. Backend real con base de datos
2. Autenticación de usuarios
3. Colaboración en tiempo real
4. Notificaciones push
5. Categorías personalizadas
6. Etiquetas y búsqueda avanzada
7. Exportar/Importar tareas
8. Tema claro/oscuro
9. PWA (Progressive Web App)
10. Sincronización multi-dispositivo

---

## 📚 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos y animaciones
- **JavaScript ES6+**: Lógica de la aplicación
- **JSONPlaceholder API**: API de prueba
- **LocalStorage**: Persistencia de datos

---

## 👨‍💻 Autor

Proyecto desarrollado como demostración de JavaScript moderno con POO, DOM, Eventos y APIs.

---

## 📄 Licencia

Proyecto de código abierto para fines educativos.

---

## 🆘 Soporte

Si encuentras algún problema:
1. Verifica la consola del navegador
2. Asegúrate de usar un navegador moderno
3. Limpia el localStorage si hay errores persistentes

---

**¡Gracias por revisar este proyecto!** 🎉

Para comenzar, simplemente abre `index.html` en tu navegador.
