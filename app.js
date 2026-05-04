// ============================================================
// 1. SELECCIÓN DE ELEMENTOS DEL DOM
// ============================================================

const inputTarea = document.querySelector('#input-tarea');
const btnAgregar = document.querySelector('#btn-agregar');
const listaTareas = document.querySelector('#lista-tareas');

const totalEl = document.querySelector('#total');
const pendientesEl = document.querySelector('#pendientes');
const completadasEl = document.querySelector('#completadas');


// ============================================================
// 2. ESTADO DE LA APLICACIÓN
// ============================================================

// Cargamos las tareas guardadas en localStorage.
// JSON.parse convierte el string guardado de vuelta a un array de objetos.
// Si no hay nada guardado, getItem devuelve null y usamos un array vacío.
let tareas = JSON.parse(localStorage.getItem('tareas')) || [];


// ============================================================
// 3. FUNCIONES PRINCIPALES
// ============================================================

// Guarda el array de tareas en localStorage como string
function guardarTareas() {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

// Recalcula y muestra los contadores según el estado actual del DOM
function actualizarEstadisticas() {
    const total = listaTareas.querySelectorAll('li').length;
    const completadas = listaTareas.querySelectorAll('li.completada').length;

    totalEl.textContent = total;
    completadasEl.textContent = completadas;
    pendientesEl.textContent = total - completadas;
}

// Crea y devuelve un elemento <li> completo a partir de un objeto tarea
function crearElementoTarea(tarea) {
    const li = document.createElement('li');
    li.textContent = tarea.texto;

    // Si la tarea ya estaba completada, aplicamos la clase desde el inicio
    if (tarea.completada) {
        li.classList.add('completada');
    }

    // Botón para eliminar la tarea
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';

    btnEliminar.addEventListener('click', function() {
        tareas = tareas.filter(t => t.id !== tarea.id);
        listaTareas.removeChild(li);
        guardarTareas();
        actualizarEstadisticas();
    });

    // Clic en el <li> para marcar o desmarcar como completada
    li.addEventListener('click', function(e) {
        if (e.target === btnEliminar) return;
        tarea.completada = !tarea.completada;
        li.classList.toggle('completada');
        guardarTareas();
        actualizarEstadisticas();
    });

    li.appendChild(btnEliminar);
    return li;
}

// Lee el array de tareas y renderiza cada una en el DOM
// Se llama al cargar la página para reconstruir el estado guardado
function renderizarTareas() {
    listaTareas.innerHTML = '';
    tareas.forEach(function(tarea) {
        const li = crearElementoTarea(tarea);
        listaTareas.appendChild(li);
    });
    actualizarEstadisticas();
}


// ============================================================
// 4. EVENTOS
// ============================================================

// Evento principal: agregar una nueva tarea al hacer clic en el botón
btnAgregar.addEventListener('click', function() {
    const texto = inputTarea.value.trim();

    if (texto === '') {
        alert('Por favor, ingresa una tarea.');
        return;
    }

    // Creamos el objeto que representa la tarea
    const nuevaTarea = {
        id: Date.now(),
        texto: texto,
        completada: false
    };

    // Lo guardamos en el array y en localStorage
    tareas.push(nuevaTarea);
    guardarTareas();

    // Creamos el elemento visual y lo insertamos en el DOM
    const li = crearElementoTarea(nuevaTarea);
    listaTareas.appendChild(li);

    inputTarea.value = '';
    actualizarEstadisticas();
});


// ============================================================
// 5. INICIALIZACIÓN
// ============================================================

renderizarTareas();