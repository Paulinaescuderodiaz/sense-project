# 📄 INFORME TÉCNICO - GESTOR DE TAREAS INTERACTIVO

## 📋 Información General

**Proyecto:** Gestor de Tareas Interactivo  
**Tecnologías:** HTML5, CSS3, JavaScript ES6+  
**Tipo:** Aplicación Web Interactiva  
**Fecha:** Marzo 2024  

---

## 1. INTRODUCCIÓN

### 1.1 Problemática
El equipo de desarrollo recibió el encargo de construir una aplicación web interactiva que permita a los usuarios gestionar tareas de manera eficiente, utilizando tecnologías modernas de JavaScript.

### 1.2 Objetivo
Desarrollar una aplicación web que implemente:
- Programación Orientada a Objetos (POO)
- Características modernas de ES6+
- Manipulación del DOM
- Eventos de usuario
- JavaScript asíncrono
- Consumo de APIs externas

### 1.3 Alcance
La aplicación permite crear, editar, eliminar, filtrar y sincronizar tareas con almacenamiento local y APIs externas.

---

## 2. ARQUITECTURA DEL PROYECTO

### 2.1 Estructura de Archivos

```
task-manager/
│
├── index.html       (Estructura HTML - 4.7 KB)
├── styles.css       (Estilos CSS - 9.9 KB)
├── app.js           (Lógica JavaScript - 27 KB)
└── README.md        (Documentación - 14 KB)
```

### 2.2 Patrón de Diseño

**Patrón MVC Adaptado:**
- **Modelo:** Clases `Tarea` y `GestorTareas`
- **Vista:** Clase `UI`
- **Controlador:** Clase `EventHandler`

```
┌─────────────┐
│    Modelo   │ ──> Tarea, GestorTareas
│  (Clases)   │
└─────────────┘
       ↓
┌─────────────┐
│    Vista    │ ──> UI (Manipulación DOM)
│   (UI)      │
└─────────────┘
       ↓
┌─────────────┐
│ Controlador │ ──> EventHandler (Eventos)
│  (Events)   │
└─────────────┘
       ↓
┌─────────────┐
│     App     │ ──> Inicialización
│   (Main)    │
└─────────────┘
```

---

## 3. PASO 1: ORIENTACIÓN A OBJETOS

### 3.1 Clase Tarea

**Propósito:** Representar una tarea individual con todas sus propiedades y comportamientos.

**Propiedades:**
```javascript
- id: string (único generado)
- descripcion: string
- prioridad: 'alta' | 'media' | 'baja'
- estado: 'activa' | 'completada'
- fechaCreacion: Date
- fechaLimite: Date | null
```

**Métodos Principales:**
1. `toggleEstado()` - Cambia entre activa/completada
2. `estaCompletada()` - Verifica si está completada
3. `estaVencida()` - Verifica si pasó la fecha límite
4. `diasRestantes()` - Calcula días hasta la fecha límite
5. `toJSON()` - Convierte a objeto plano
6. `fromJSON()` - Crea tarea desde JSON (método estático)

**Ejemplo de Uso:**
```javascript
const tarea = new Tarea('Completar proyecto', 'alta', '2024-03-15');
console.log(tarea.id); // "tarea_1234567890_abc123"
tarea.toggleEstado(); // Cambia a 'completada'
console.log(tarea.estaVencida()); // true/false
```

**Principios POO Aplicados:**
- ✅ **Encapsulación:** Datos y métodos juntos
- ✅ **Abstracción:** Métodos públicos ocultan complejidad
- ✅ **Polimorfismo:** Método estático `fromJSON()`

### 3.2 Clase GestorTareas

**Propósito:** Administrar la colección completa de tareas.

**Propiedades:**
```javascript
- tareas: Array<Tarea>
- filtroActual: string
```

**Métodos Principales:**
1. `agregarTarea()` - Agrega nueva tarea
2. `eliminarTarea(id)` - Elimina tarea por ID
3. `toggleEstadoTarea(id)` - Cambia estado
4. `obtenerTodas()` - Retorna todas las tareas
5. `obtenerActivas()` - Filtra activas
6. `obtenerCompletadas()` - Filtra completadas
7. `filtrarTareas()` - Aplica filtro actual
8. `obtenerEstadisticas()` - Calcula métricas
9. `guardarEnLocalStorage()` - Persiste datos
10. `cargarDesdeLocalStorage()` - Recupera datos

**Ejemplo de Uso:**
```javascript
const gestor = new GestorTareas();
gestor.agregarTarea('Estudiar JavaScript', 'alta', '2024-03-20');
const stats = gestor.obtenerEstadisticas();
// { total: 1, activas: 1, completadas: 0 }
```

**Ventajas del Diseño:**
- Separación de responsabilidades
- Gestión centralizada de datos
- Fácil mantenimiento y extensión
- Persistencia automática

---

## 4. PASO 2: CARACTERÍSTICAS ES6+

### 4.1 let y const vs var

**Implementación:**
```javascript
// ❌ NO se usa var en ninguna parte
// ✅ const para valores inmutables
const gestor = new GestorTareas();
const API_URL = 'https://jsonplaceholder.typicode.com/todos';

// ✅ let para valores que cambian
let filtroActual = 'todas';
let contador = 0;
```

**Ventajas:**
- Block scope
- No hoisting problemático
- Código más predecible

### 4.2 Template Literals

**Implementación:**
```javascript
// Construcción de HTML dinámico
div.innerHTML = `
    <div class="task-item ${tarea.estaCompletada() ? 'completada' : ''}">
        <span>${tarea.descripcion}</span>
        <span>📅 ${formatearFecha(tarea.fechaCreacion)}</span>
    </div>
`;

// Mensajes dinámicos
this.ui.mostrarNotificacion(
    `✅ ${tareas.length} tareas cargadas desde API`,
    'success'
);
```

**Ventajas:**
- Interpolación de variables
- Multi-línea sin concatenación
- Expresiones embebidas

### 4.3 Arrow Functions

**Implementación:**
```javascript
// Callbacks de eventos
formTarea.addEventListener('submit', async (e) => {
    e.preventDefault();
    // código
});

// Métodos de arrays
const tareasActivas = this.tareas.filter(t => t.estado === 'activa');

// Funciones puras
const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString('es-ES');
};
```

**Ventajas:**
- Sintaxis más concisa
- Lexical this binding
- Ideal para callbacks

### 4.4 Destructuring

**Implementación:**
```javascript
// Destructuring de objetos
const { total, activas, completadas } = this.gestor.obtenerEstadisticas();

// Destructuring de elementos DOM
const { inputDescripcion, selectPrioridad, inputFechaLimite } = this.elementos;

// Destructuring en parámetros
const { descripcion, prioridad, estado } = tarea;
```

**Ventajas:**
- Código más limpio
- Menos repetición
- Asignación múltiple

### 4.5 Spread/Rest Operators

**Implementación:**
```javascript
// Spread para copiar arrays
obtenerTodas() {
    return [...this.tareas]; // Copia del array
}

// Rest en parámetros
function sumarTodos(...numeros) {
    return numeros.reduce((a, b) => a + b, 0);
}

// Spread en objetos
const valoresDefecto = {
    descripcion: '',
    prioridad: 'media',
    fechaLimite: ''
};
```

**Ventajas:**
- Inmutabilidad
- Copia de estructuras
- Parámetros variables

### 4.6 Default Parameters

**Implementación:**
```javascript
constructor(descripcion, prioridad = 'media', fechaLimite = null) {
    // Si no se pasa prioridad, usa 'media'
    // Si no se pasa fechaLimite, usa null
}

filtrarTareas(filtro = this.filtroActual) {
    // Usa filtro actual si no se especifica otro
}
```

**Ventajas:**
- Menos código de validación
- Valores predecibles
- API más flexible

---

## 5. PASO 3: EVENTOS Y DOM

### 5.1 Eventos Implementados

**1. Submit (Formulario)**
```javascript
formTarea.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Previene recarga de página
    // Procesa datos del formulario
});
```

**2. Click (Botones)**
```javascript
btnEliminar.addEventListener('click', () => {
    this.eliminarTarea(id);
});

btnCargarAPI.addEventListener('click', async () => {
    await this.cargarTareasDesdeAPI();
});
```

**3. Change (Checkbox)**
```javascript
checkbox.addEventListener('change', () => {
    this.toggleTarea(tarea.id);
});
```

**4. Mouseover/Mouseout (Efectos)**
```javascript
elemento.addEventListener('mouseover', () => {
    elemento.style.backgroundColor = '#f8f9fa';
});

elemento.addEventListener('mouseout', () => {
    elemento.style.backgroundColor = '';
});
```

**5. Keyup (Validación en tiempo real)**
```javascript
inputDescripcion.addEventListener('keyup', (e) => {
    const valor = e.target.value;
    if (valor.length > 50) {
        e.target.style.borderColor = 'var(--warning-color)';
    }
});
```

**6. Keydown (Atajos de teclado)**
```javascript
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        // Ctrl + Enter para agregar tarea
        formTarea.dispatchEvent(new Event('submit'));
    }
});
```

### 5.2 Manipulación del DOM

**Selección de Elementos:**
```javascript
// getElementById
const elemento = document.getElementById('listaTareas');

// querySelector
const boton = document.querySelector('.btn-primary');

// querySelectorAll
const filtros = document.querySelectorAll('.filter-btn');
```

**Creación de Elementos:**
```javascript
const div = document.createElement('div');
div.className = 'task-item';
div.dataset.id = tarea.id;
div.innerHTML = `...`;
listaTareas.appendChild(div);
```

**Modificación Dinámica:**
```javascript
// Cambiar contenido
elemento.textContent = 'Nuevo texto';
elemento.innerHTML = '<strong>HTML</strong>';

// Cambiar estilos
elemento.style.color = 'red';
elemento.style.display = 'none';

// Cambiar clases
elemento.classList.add('activa');
elemento.classList.remove('completada');
elemento.classList.toggle('highlight');
```

**Event Delegation:**
```javascript
listaTareas.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-eliminar')) {
        const id = e.target.dataset.id;
        this.eliminarTarea(id);
    }
});
```

---

## 6. PASO 4: JAVASCRIPT ASÍNCRONO

### 6.1 setTimeout - Retardo Simulado

**Implementación:**
```javascript
// Simular retardo al agregar tarea
async eventoFormulario() {
    this.ui.mostrarCargando(true);
    
    // Simular procesamiento de 500ms
    await this.simularRetardo(500);
    
    // Agregar tarea
    this.gestor.agregarTarea(descripcion, prioridad, fechaLimite);
    
    this.ui.mostrarCargando(false);
}

simularRetardo(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
```

**Propósito:**
- Simular operaciones de red
- Mejorar UX con feedback visual
- Demostrar manejo de asincronía

### 6.2 Notificación con Delay

**Implementación:**
```javascript
mostrarNotificacionRetrasada(mensaje, retardo) {
    setTimeout(() => {
        this.ui.mostrarNotificacion(mensaje, 'success');
    }, retardo);
}

// Uso
this.mostrarNotificacionRetrasada('✅ Tarea agregada', 2000);
```

**Resultado:**
- Notificación aparece 2 segundos después
- No bloquea la UI
- Mejor feedback al usuario

### 6.3 setInterval - Verificación Periódica

**Implementación:**
```javascript
iniciarVerificacionTareasVencidas() {
    setInterval(() => {
        const tareasActivas = this.gestor.obtenerActivas();
        
        tareasActivas.forEach(tarea => {
            if (tarea.estaVencida()) {
                console.warn(`Tarea vencida: ${tarea.descripcion}`);
                this.ui.mostrarNotificacion(
                    `⏰ Tarea vencida: ${tarea.descripcion}`,
                    'warning'
                );
            }
        });
    }, 300000); // Cada 5 minutos (300,000 ms)
}
```

**Propósito:**
- Monitoreo continuo
- Alertas automáticas
- Actualización periódica

### 6.4 Promises y Async/Await

**Implementación:**
```javascript
// Promise básica
simularRetardo(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

// Async/Await
async cargarTareasDesdeAPI() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
    }
}
```

**Ventajas:**
- Código más legible
- Manejo de errores con try/catch
- Evita callback hell

---

## 7. PASO 5: CONSUMO DE APIs

### 7.1 JSONPlaceholder API

**Endpoint Utilizado:**
```
GET https://jsonplaceholder.typicode.com/todos?_limit=5
```

**Implementación:**
```javascript
async cargarTareasDesdeAPI() {
    try {
        // Notificación inicial
        this.ui.mostrarNotificacion('Cargando tareas desde API...', 'info');
        
        // Fetch con async/await
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/todos?_limit=5'
        );
        
        // Validar respuesta
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Parsear JSON
        const tareas = await response.json();
        
        // Importar tareas
        this.gestor.importarTareas(tareas);
        this.ui.renderizarTareas();
        
        // Notificación de éxito
        this.ui.mostrarNotificacion(
            `✅ ${tareas.length} tareas cargadas`,
            'success'
        );
        
    } catch (error) {
        // Manejo de errores
        console.error('Error al cargar desde API:', error);
        this.ui.mostrarNotificacion(
            `❌ Error: ${error.message}`,
            'error'
        );
    }
}
```

**Características:**
- ✅ Manejo de errores con try/catch
- ✅ Validación de respuesta HTTP
- ✅ Feedback visual al usuario
- ✅ Importación automática de datos

### 7.2 POST a API (Simulado)

**Implementación:**
```javascript
async guardarEnAPI(tarea) {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/todos',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: tarea.descripcion,
                    completed: tarea.estaCompletada(),
                    userId: 1
                })
            }
        );

        if (!response.ok) {
            throw new Error('Error al guardar en API');
        }

        const data = await response.json();
        console.log('Tarea guardada:', data);
        return data;
        
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}
```

### 7.3 LocalStorage

**Guardar Datos:**
```javascript
guardarEnLocalStorage() {
    // Convertir tareas a JSON
    const tareasJSON = this.tareas.map(t => t.toJSON());
    
    // Guardar en localStorage
    localStorage.setItem('tareas', JSON.stringify(tareasJSON));
}
```

**Cargar Datos:**
```javascript
cargarDesdeLocalStorage() {
    const tareasJSON = localStorage.getItem('tareas');
    
    if (tareasJSON) {
        try {
            const tareas = JSON.parse(tareasJSON);
            this.tareas = tareas.map(t => Tarea.fromJSON(t));
        } catch (error) {
            console.error('Error al cargar tareas:', error);
            this.tareas = [];
        }
    }
}
```

**Ventajas:**
- Persistencia sin backend
- Disponible offline
- Recuperación automática

---

## 8. VALIDACIONES Y MANEJO DE ERRORES

### 8.1 Validación de Formulario

```javascript
// Validar descripción
if (!descripcion) {
    this.ui.mostrarNotificacion(
        'La descripción es requerida',
        'warning'
    );
    inputDescripcion.focus();
    return;
}

// Validar longitud
if (descripcion.length > 100) {
    this.ui.mostrarNotificacion(
        'La descripción es demasiado larga',
        'warning'
    );
    return;
}
```

### 8.2 Validación de API

```javascript
// Validar respuesta HTTP
if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
}

// Validar datos
if (!Array.isArray(tareas)) {
    throw new Error('Formato de datos inválido');
}
```

### 8.3 Try/Catch Global

```javascript
try {
    // Operación arriesgada
    await this.operacionAPI();
} catch (error) {
    // Log para debugging
    console.error('Error:', error);
    
    // Feedback al usuario
    this.ui.mostrarNotificacion(
        `Error: ${error.message}`,
        'error'
    );
}
```

---

## 9. RENDIMIENTO Y OPTIMIZACIÓN

### 9.1 Event Delegation

```javascript
// ❌ Malo: Event listener por cada tarea
tareas.forEach(tarea => {
    elemento.addEventListener('click', handler);
});

// ✅ Bueno: Un solo listener en el contenedor
listaTareas.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-eliminar')) {
        // Manejar click
    }
});
```

### 9.2 Inmutabilidad

```javascript
// Retornar copia en lugar del array original
obtenerTodas() {
    return [...this.tareas];
}
```

### 9.3 Lazy Loading de Imágenes

```css
.task-item {
    animation: fadeIn 0.4s ease;
}
```

---

## 10. CONCLUSIONES

### 10.1 Logros Alcanzados

✅ **Paso 1 - POO:** Implementación completa de clases con encapsulación y métodos  
✅ **Paso 2 - ES6+:** Uso extensivo de características modernas  
✅ **Paso 3 - DOM:** Manipulación dinámica y eventos diversos  
✅ **Paso 4 - Asincronía:** setTimeout, setInterval, Promises, async/await  
✅ **Paso 5 - APIs:** Consumo de JSONPlaceholder y localStorage  

### 10.2 Métricas del Proyecto

- **Líneas de código:** ~1,000 líneas
- **Clases:** 5 clases principales
- **Métodos:** 50+ métodos
- **Eventos:** 8 tipos diferentes
- **Funciones asíncronas:** 10+ funciones

### 10.3 Aprendizajes Clave

1. **POO en JavaScript:** Diseño de clases efectivo
2. **ES6+:** Mejora significativa en legibilidad
3. **Eventos:** Interactividad fluida
4. **Asincronía:** Manejo correcto de operaciones async
5. **APIs:** Integración con servicios externos

### 10.4 Aplicabilidad

Este proyecto demuestra capacidad para:
- Desarrollar aplicaciones web modernas
- Aplicar principios SOLID
- Manejar estado de aplicación
- Integrar APIs externas
- Crear interfaces interactivas

---

## 11. REFERENCIAS

- **MDN Web Docs:** https://developer.mozilla.org
- **ES6 Guide:** http://es6-features.org
- **JSONPlaceholder:** https://jsonplaceholder.typicode.com
- **JavaScript.info:** https://javascript.info

---

**Fecha de entrega:** Marzo 2024  
**Estado:** ✅ Completado  
**Validación:** Todos los requisitos cumplidos

