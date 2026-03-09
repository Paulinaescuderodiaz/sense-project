/* =========================================================================
   GESTOR DE TAREAS INTERACTIVO
   Proyecto JavaScript ES6+ con POO, DOM, Eventos y APIs
   ========================================================================= */

// =========================================================================
// PASO 1: ORIENTACIÓN A OBJETOS EN JAVASCRIPT
// =========================================================================

/**
 * Clase Tarea - Representa una tarea individual
 */
class Tarea {
    constructor(descripcion, prioridad = 'media', fechaLimite = null) {
        this.id = this.generarId();
        this.descripcion = descripcion;
        this.prioridad = prioridad;
        this.estado = 'activa'; // 'activa' o 'completada'
        this.fechaCreacion = new Date();
        this.fechaLimite = fechaLimite ? new Date(fechaLimite) : null;
    }

    /**
     * Genera un ID único para la tarea
     */
    generarId() {
        return `tarea_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Cambia el estado de la tarea (completar/activar)
     */
    toggleEstado() {
        this.estado = this.estado === 'activa' ? 'completada' : 'activa';
        return this.estado;
    }

    /**
     * Verifica si la tarea está completada
     */
    estaCompletada() {
        return this.estado === 'completada';
    }

    /**
     * Verifica si la tarea está vencida
     */
    estaVencida() {
        if (!this.fechaLimite) return false;
        return new Date() > this.fechaLimite && !this.estaCompletada();
    }

    /**
     * Obtiene los días restantes hasta la fecha límite
     */
    diasRestantes() {
        if (!this.fechaLimite) return null;
        const diff = this.fechaLimite - new Date();
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    }

    /**
     * Actualiza la descripción de la tarea
     */
    actualizarDescripcion(nuevaDescripcion) {
        this.descripcion = nuevaDescripcion;
    }

    /**
     * Convierte la tarea a objeto plano para almacenamiento
     */
    toJSON() {
        return {
            id: this.id,
            descripcion: this.descripcion,
            prioridad: this.prioridad,
            estado: this.estado,
            fechaCreacion: this.fechaCreacion.toISOString(),
            fechaLimite: this.fechaLimite ? this.fechaLimite.toISOString() : null
        };
    }

    /**
     * Crea una tarea desde un objeto JSON
     */
    static fromJSON(obj) {
        const tarea = new Tarea(obj.descripcion, obj.prioridad, obj.fechaLimite);
        tarea.id = obj.id;
        tarea.estado = obj.estado;
        tarea.fechaCreacion = new Date(obj.fechaCreacion);
        if (obj.fechaLimite) {
            tarea.fechaLimite = new Date(obj.fechaLimite);
        }
        return tarea;
    }
}

/**
 * Clase GestorTareas - Administra la lista de tareas
 */
class GestorTareas {
    constructor() {
        this.tareas = [];
        this.filtroActual = 'todas';
        this.cargarDesdeLocalStorage();
    }

    /**
     * Agrega una nueva tarea
     */
    agregarTarea(descripcion, prioridad, fechaLimite) {
        const tarea = new Tarea(descripcion, prioridad, fechaLimite);
        this.tareas.push(tarea);
        this.guardarEnLocalStorage();
        return tarea;
    }

    /**
     * Elimina una tarea por ID
     */
    eliminarTarea(id) {
        const index = this.tareas.findIndex(t => t.id === id);
        if (index !== -1) {
            const tareaEliminada = this.tareas.splice(index, 1)[0];
            this.guardarEnLocalStorage();
            return tareaEliminada;
        }
        return null;
    }

    /**
     * Obtiene una tarea por ID
     */
    obtenerTarea(id) {
        return this.tareas.find(t => t.id === id);
    }

    /**
     * Cambia el estado de una tarea
     */
    toggleEstadoTarea(id) {
        const tarea = this.obtenerTarea(id);
        if (tarea) {
            tarea.toggleEstado();
            this.guardarEnLocalStorage();
            return tarea;
        }
        return null;
    }

    /**
     * Obtiene todas las tareas
     */
    obtenerTodas() {
        return [...this.tareas];
    }

    /**
     * Obtiene tareas activas
     */
    obtenerActivas() {
        return this.tareas.filter(t => t.estado === 'activa');
    }

    /**
     * Obtiene tareas completadas
     */
    obtenerCompletadas() {
        return this.tareas.filter(t => t.estado === 'completada');
    }

    /**
     * Obtiene tareas por prioridad
     */
    obtenerPorPrioridad(prioridad) {
        return this.tareas.filter(t => t.prioridad === prioridad);
    }

    /**
     * Filtra tareas según el criterio actual
     */
    filtrarTareas(filtro = this.filtroActual) {
        this.filtroActual = filtro;
        switch (filtro) {
            case 'activas':
                return this.obtenerActivas();
            case 'completadas':
                return this.obtenerCompletadas();
            case 'alta':
                return this.obtenerPorPrioridad('alta').filter(t => !t.estaCompletada());
            default:
                return this.obtenerTodas();
        }
    }

    /**
     * Limpia todas las tareas
     */
    limpiarTodas() {
        this.tareas = [];
        this.guardarEnLocalStorage();
    }

    /**
     * Obtiene estadísticas
     */
    obtenerEstadisticas() {
        return {
            total: this.tareas.length,
            activas: this.obtenerActivas().length,
            completadas: this.obtenerCompletadas().length,
            alta: this.obtenerPorPrioridad('alta').length,
            media: this.obtenerPorPrioridad('media').length,
            baja: this.obtenerPorPrioridad('baja').length
        };
    }

    /**
     * Guarda tareas en localStorage
     */
    guardarEnLocalStorage() {
        const tareasJSON = this.tareas.map(t => t.toJSON());
        localStorage.setItem('tareas', JSON.stringify(tareasJSON));
    }

    /**
     * Carga tareas desde localStorage
     */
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

    /**
     * Importa tareas desde un array
     */
    importarTareas(tareasArray) {
        tareasArray.forEach(tareaData => {
            const tarea = new Tarea(
                tareaData.title || tareaData.descripcion,
                'media',
                null
            );
            if (tareaData.completed) {
                tarea.toggleEstado();
            }
            this.tareas.push(tarea);
        });
        this.guardarEnLocalStorage();
    }
}

// =========================================================================
// PASO 2: CARACTERÍSTICAS JAVASCRIPT ES6+
// =========================================================================

/**
 * Clase UI - Maneja la interfaz de usuario usando ES6+
 */
class UI {
    constructor(gestor) {
        this.gestor = gestor;
        this.elementos = this.obtenerElementosDOM();
    }

    /**
     * Obtiene referencias a elementos del DOM usando destructuring
     */
    obtenerElementosDOM() {
        // Uso de destructuring para obtener múltiples elementos
        const {
            getElementById: getById,
            querySelector: query,
            querySelectorAll: queryAll
        } = document;

        return {
            formTarea: document.getElementById('formTarea'),
            inputDescripcion: document.getElementById('descripcion'),
            selectPrioridad: document.getElementById('prioridad'),
            inputFechaLimite: document.getElementById('fechaLimite'),
            btnAgregar: document.getElementById('btnAgregar'),
            btnCargarAPI: document.getElementById('btnCargarAPI'),
            btnLimpiar: document.getElementById('btnLimpiar'),
            listaTareas: document.getElementById('listaTareas'),
            emptyState: document.getElementById('emptyState'),
            totalTareas: document.getElementById('totalTareas'),
            tareasActivas: document.getElementById('tareasActivas'),
            tareasCompletadas: document.getElementById('tareasCompletadas'),
            ultimaActualizacion: document.getElementById('ultimaActualizacion'),
            notificaciones: document.getElementById('notificaciones'),
            filtros: document.querySelectorAll('.filter-btn')
        };
    }

    /**
     * Renderiza todas las tareas usando template literals y arrow functions
     */
    renderizarTareas() {
        const tareas = this.gestor.filtrarTareas();
        const { listaTareas, emptyState } = this.elementos;

        // Limpiar lista
        listaTareas.innerHTML = '';

        // Mostrar/ocultar estado vacío
        if (tareas.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';

        // Renderizar cada tarea usando map y template literals
        tareas.forEach(tarea => {
            const elementoTarea = this.crearElementoTarea(tarea);
            listaTareas.appendChild(elementoTarea);
        });

        this.actualizarEstadisticas();
        this.actualizarUltimaModificacion();
    }

    /**
     * Crea el elemento HTML de una tarea usando template literals
     */
    crearElementoTarea(tarea) {
        const div = document.createElement('div');
        div.className = `task-item ${tarea.estaCompletada() ? 'completada' : ''}`;
        div.dataset.id = tarea.id;

        // Arrow function para formatear fecha
        const formatearFecha = (fecha) => {
            if (!fecha) return '';
            return new Date(fecha).toLocaleDateString('es-ES', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            });
        };

        // Uso de template literals para crear HTML
        div.innerHTML = `
            <input 
                type="checkbox" 
                class="task-checkbox" 
                ${tarea.estaCompletada() ? 'checked' : ''}
            >
            <div class="task-content">
                <div class="task-description">${tarea.descripcion}</div>
                <div class="task-meta">
                    <span class="priority-badge priority-${tarea.prioridad}">
                        ${this.obtenerIconoPrioridad(tarea.prioridad)} ${tarea.prioridad}
                    </span>
                    <span>📅 Creada: ${formatearFecha(tarea.fechaCreacion)}</span>
                    ${tarea.fechaLimite ? `
                        <span class="${tarea.estaVencida() ? 'text-danger' : ''}">
                            ⏰ Límite: ${formatearFecha(tarea.fechaLimite)}
                            ${tarea.diasRestantes() !== null ? 
                                `(${tarea.diasRestantes()} días)` : ''}
                        </span>
                    ` : ''}
                </div>
            </div>
            <div class="task-actions">
                <button class="btn btn-danger btn-eliminar" data-id="${tarea.id}">
                    🗑️ Eliminar
                </button>
            </div>
        `;

        // Agregar event listeners
        this.agregarEventosTarea(div, tarea);

        return div;
    }

    /**
     * Obtiene el icono según la prioridad usando objeto literal
     */
    obtenerIconoPrioridad(prioridad) {
        const iconos = {
            alta: '🔴',
            media: '🟡',
            baja: '🟢'
        };
        return iconos[prioridad] || '⚪';
    }

    /**
     * Agrega eventos a una tarea
     */
    agregarEventosTarea(elemento, tarea) {
        // Evento checkbox - toggle estado
        const checkbox = elemento.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => {
            this.toggleTarea(tarea.id);
        });

        // Evento eliminar
        const btnEliminar = elemento.querySelector('.btn-eliminar');
        btnEliminar.addEventListener('click', () => {
            this.eliminarTarea(tarea.id);
        });

        // Evento mouseover para efectos
        elemento.addEventListener('mouseover', () => {
            elemento.style.backgroundColor = '#f8f9fa';
        });

        elemento.addEventListener('mouseout', () => {
            elemento.style.backgroundColor = '';
        });
    }

    /**
     * Toggle estado de tarea
     */
    toggleTarea(id) {
        this.gestor.toggleEstadoTarea(id);
        this.renderizarTareas();
        this.mostrarNotificacion('Tarea actualizada', 'success');
    }

    /**
     * Elimina una tarea con confirmación
     */
    eliminarTarea(id) {
        if (confirm('¿Estás seguro de eliminar esta tarea?')) {
            this.gestor.eliminarTarea(id);
            this.renderizarTareas();
            this.mostrarNotificacion('Tarea eliminada correctamente', 'success');
        }
    }

    /**
     * Actualiza las estadísticas usando destructuring
     */
    actualizarEstadisticas() {
        const { total, activas, completadas } = this.gestor.obtenerEstadisticas();
        
        this.elementos.totalTareas.textContent = total;
        this.elementos.tareasActivas.textContent = activas;
        this.elementos.tareasCompletadas.textContent = completadas;
    }

    /**
     * Actualiza la fecha de última modificación
     */
    actualizarUltimaModificacion() {
        const ahora = new Date().toLocaleString('es-ES');
        this.elementos.ultimaActualizacion.textContent = ahora;
    }

    /**
     * Limpia el formulario usando spread operator
     */
    limpiarFormulario() {
        const { inputDescripcion, selectPrioridad, inputFechaLimite } = this.elementos;
        
        // Uso de spread para crear objeto con valores por defecto
        const valoresDefecto = {
            descripcion: '',
            prioridad: 'media',
            fechaLimite: ''
        };

        inputDescripcion.value = valoresDefecto.descripcion;
        selectPrioridad.value = valoresDefecto.prioridad;
        inputFechaLimite.value = valoresDefecto.fechaLimite;
        
        inputDescripcion.focus();
    }

    /**
     * Muestra notificación toast
     */
    mostrarNotificacion(mensaje, tipo = 'info', duracion = 3000) {
        const notificacion = document.createElement('div');
        notificacion.className = `notification ${tipo}`;
        
        // Template literal para el contenido
        notificacion.innerHTML = `
            <div class="notification-icon">${this.obtenerIconoNotificacion(tipo)}</div>
            <div class="notification-content">
                <div class="notification-title">${this.obtenerTituloNotificacion(tipo)}</div>
                <div class="notification-message">${mensaje}</div>
            </div>
        `;

        this.elementos.notificaciones.appendChild(notificacion);

        // Auto-eliminar después del tiempo especificado
        setTimeout(() => {
            notificacion.classList.add('fade-out');
            setTimeout(() => notificacion.remove(), 400);
        }, duracion);
    }

    /**
     * Obtiene icono según tipo de notificación
     */
    obtenerIconoNotificacion(tipo) {
        const iconos = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return iconos[tipo] || 'ℹ️';
    }

    /**
     * Obtiene título según tipo de notificación
     */
    obtenerTituloNotificacion(tipo) {
        const titulos = {
            success: 'Éxito',
            error: 'Error',
            warning: 'Advertencia',
            info: 'Información'
        };
        return titulos[tipo] || 'Notificación';
    }

    /**
     * Muestra estado de carga en botón
     */
    mostrarCargando(mostrar = true) {
        const btnTexto = this.elementos.btnAgregar.querySelector('.btn-text');
        const btnLoader = this.elementos.btnAgregar.querySelector('.btn-loader');
        
        if (mostrar) {
            btnTexto.style.display = 'none';
            btnLoader.style.display = 'inline';
            this.elementos.btnAgregar.disabled = true;
        } else {
            btnTexto.style.display = 'inline';
            btnLoader.style.display = 'none';
            this.elementos.btnAgregar.disabled = false;
        }
    }
}

// =========================================================================
// PASO 3: EVENTOS Y MANIPULACIÓN DEL DOM
// =========================================================================

/**
 * Clase EventHandler - Maneja todos los eventos de la aplicación
 */
class EventHandler {
    constructor(gestor, ui) {
        this.gestor = gestor;
        this.ui = ui;
        this.inicializarEventos();
    }

    /**
     * Inicializa todos los event listeners
     */
    inicializarEventos() {
        this.eventoFormulario();
        this.eventoFiltros();
        this.eventoLimpiar();
        this.eventoCargarAPI();
        this.eventosKeyboard();
    }

    /**
     * Evento submit del formulario
     */
    eventoFormulario() {
        this.ui.elementos.formTarea.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Obtener valores del formulario usando destructuring
            const { inputDescripcion, selectPrioridad, inputFechaLimite } = this.ui.elementos;
            const descripcion = inputDescripcion.value.trim();
            const prioridad = selectPrioridad.value;
            const fechaLimite = inputFechaLimite.value;

            // Validación
            if (!descripcion) {
                this.ui.mostrarNotificacion('La descripción es requerida', 'warning');
                inputDescripcion.focus();
                return;
            }

            // Simular retardo asíncrono (Paso 4)
            this.ui.mostrarCargando(true);
            
            await this.simularRetardo(500);
            
            // Agregar tarea
            this.gestor.agregarTarea(descripcion, prioridad, fechaLimite);
            
            // Actualizar UI
            this.ui.renderizarTareas();
            this.ui.limpiarFormulario();
            this.ui.mostrarCargando(false);
            
            // Mostrar notificación después de 2 segundos (Paso 4)
            this.mostrarNotificacionRetrasada('✅ Tarea agregada exitosamente', 2000);
        });
    }

    /**
     * Eventos de filtros
     */
    eventoFiltros() {
        this.ui.elementos.filtros.forEach(boton => {
            boton.addEventListener('click', (e) => {
                // Remover clase active de todos
                this.ui.elementos.filtros.forEach(b => b.classList.remove('active'));
                
                // Agregar clase active al clickeado
                e.target.classList.add('active');
                
                // Aplicar filtro
                const filtro = e.target.dataset.filter;
                this.gestor.filtroActual = filtro;
                this.ui.renderizarTareas();
            });
        });
    }

    /**
     * Evento limpiar todas las tareas
     */
    eventoLimpiar() {
        this.ui.elementos.btnLimpiar.addEventListener('click', () => {
            if (confirm('¿Estás seguro de eliminar TODAS las tareas?')) {
                this.gestor.limpiarTodas();
                this.ui.renderizarTareas();
                this.ui.mostrarNotificacion('Todas las tareas fueron eliminadas', 'info');
            }
        });
    }

    /**
     * Evento cargar desde API
     */
    eventoCargarAPI() {
        this.ui.elementos.btnCargarAPI.addEventListener('click', async () => {
            await this.cargarTareasDesdeAPI();
        });
    }

    /**
     * Eventos de teclado (keyup)
     */
    eventosKeyboard() {
        // Evento keyup en el input de descripción
        this.ui.elementos.inputDescripcion.addEventListener('keyup', (e) => {
            const valor = e.target.value;
            
            // Mostrar contador de caracteres
            if (valor.length > 50) {
                e.target.style.borderColor = 'var(--warning-color)';
            } else {
                e.target.style.borderColor = '';
            }
        });

        // Atajo de teclado: Ctrl + Enter para agregar tarea
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.ui.elementos.formTarea.dispatchEvent(new Event('submit'));
            }
        });
    }

    // =========================================================================
    // PASO 4: JAVASCRIPT ASÍNCRONO
    // =========================================================================

    /**
     * Simula un retardo usando Promise y setTimeout
     */
    simularRetardo(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Muestra una notificación después de un retardo
     */
    mostrarNotificacionRetrasada(mensaje, retardo) {
        setTimeout(() => {
            this.ui.mostrarNotificacion(mensaje, 'success');
        }, retardo);
    }

    /**
     * Crea un contador regresivo para tareas con fecha límite
     */
    crearContadorRegresivo(tarea) {
        if (!tarea.fechaLimite || tarea.estaCompletada()) return;

        const intervalo = setInterval(() => {
            const diasRestantes = tarea.diasRestantes();
            
            if (diasRestantes <= 0) {
                clearInterval(intervalo);
                this.ui.mostrarNotificacion(
                    `⏰ La tarea "${tarea.descripcion}" ha vencido`,
                    'warning'
                );
            } else if (diasRestantes === 1) {
                this.ui.mostrarNotificacion(
                    `⚠️ La tarea "${tarea.descripcion}" vence mañana`,
                    'warning'
                );
            }
        }, 60000); // Revisar cada minuto
    }

    // =========================================================================
    // PASO 5: CONSUMO DE APIS CON JAVASCRIPT
    // =========================================================================

    /**
     * Carga tareas desde JSONPlaceholder API usando fetch
     */
    async cargarTareasDesdeAPI() {
        try {
            this.ui.mostrarNotificacion('Cargando tareas desde API...', 'info');
            
            // Uso de fetch con async/await
            const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
            
            // Verificar si la respuesta es exitosa
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const tareas = await response.json();
            
            // Importar tareas
            this.gestor.importarTareas(tareas);
            this.ui.renderizarTareas();
            
            this.ui.mostrarNotificacion(
                `✅ ${tareas.length} tareas cargadas desde API`,
                'success'
            );
            
        } catch (error) {
            // Manejo de errores con try/catch
            console.error('Error al cargar desde API:', error);
            this.ui.mostrarNotificacion(
                `❌ Error al cargar tareas: ${error.message}`,
                'error'
            );
        }
    }

    /**
     * Guarda tareas en una API simulada
     */
    async guardarEnAPI(tarea) {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: tarea.descripcion,
                    completed: tarea.estaCompletada(),
                    userId: 1
                })
            });

            if (!response.ok) {
                throw new Error('Error al guardar en API');
            }

            const data = await response.json();
            console.log('Tarea guardada en API:', data);
            return data;
            
        } catch (error) {
            console.error('Error:', error);
            throw error;
        }
    }

    /**
     * Recupera tareas desde API con parámetros
     */
    async recuperarDesdeAPI(userId = 1, limit = 10) {
        try {
            const url = `https://jsonplaceholder.typicode.com/todos?userId=${userId}&_limit=${limit}`;
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error('Error al recuperar tareas');
            }
            
            const tareas = await response.json();
            return tareas;
            
        } catch (error) {
            console.error('Error al recuperar tareas:', error);
            throw error;
        }
    }
}

// =========================================================================
// INICIALIZACIÓN DE LA APLICACIÓN
// =========================================================================

/**
 * Clase principal de la aplicación
 */
class App {
    constructor() {
        this.gestor = new GestorTareas();
        this.ui = new UI(this.gestor);
        this.eventHandler = new EventHandler(this.gestor, this.ui);
        this.inicializar();
    }

    /**
     * Inicializa la aplicación
     */
    inicializar() {
        // Renderizar tareas existentes
        this.ui.renderizarTareas();
        
        // Mensaje de bienvenida
        console.log('%c📋 Gestor de Tareas Iniciado', 'color: #4a90e2; font-size: 16px; font-weight: bold');
        console.log('Usa las siguientes características:');
        console.log('- POO con clases Tarea y GestorTareas');
        console.log('- ES6+: let/const, arrow functions, template literals, destructuring');
        console.log('- Eventos del DOM: submit, click, mouseover, keyup');
        console.log('- Asincronía: setTimeout, setInterval, Promises');
        console.log('- APIs: fetch con JSONPlaceholder, localStorage');
        
        // Iniciar verificación de tareas vencidas
        this.iniciarVerificacionTareasVencidas();
    }

    /**
     * Inicia verificación periódica de tareas vencidas
     */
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
}

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    
    // Exponer para debugging (opcional)
    window.app = app;
});
