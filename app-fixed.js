// Variables globales
let currentSlide = 0;
let currentTable = '';
let currentEditId = null;
let data = {
    canciones: [],
    generos: [],
    interpretes: [],
    usuarios: []
};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Inicializando aplicación...');
    initializeCarousel();
    loadData();
    setupEventListeners();
});

// Carrusel de imágenes
function initializeCarousel() {
    const slides = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.carousel-indicators button');
    
    if (slides.length > 0) {
        setInterval(() => {
            const nextSlide = (currentSlide + 1) % slides.length;
            changeSlide(nextSlide);
        }, 5000);
    }
}

function changeSlide(index) {
    const slides = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.carousel-indicators button');
    
    if (slides.length > 0) {
        slides[currentSlide].classList.remove('active');
        if (indicators[currentSlide]) indicators[currentSlide].classList.remove('active');
        
        currentSlide = index;
        
        slides[currentSlide].classList.add('active');
        if (indicators[currentSlide]) indicators[currentSlide].classList.add('active');
    }
}

// Cargar datos desde la base de datos
function loadData() {
    console.log('📊 Cargando datos...');
    
    // Cargar datos de todas las tablas
    Promise.all([
        fetchData('canciones'),
        fetchData('generos'),
        fetchData('interpretes'),
        fetchData('usuarios')
    ]).then(([canciones, generos, interpretes, usuarios]) => {
        data.canciones = canciones;
        data.generos = generos;
        data.interpretes = interpretes;
        data.usuarios = usuarios;
        
        console.log('✅ Datos cargados:', data);
        
        updateStats();
        renderTables();
    }).catch(error => {
        console.error('❌ Error cargando datos:', error);
        showAlert('Error cargando datos de la base de datos', 'danger');
    });
}

// Función para obtener datos de la API
function fetchData(table) {
    return fetch(`api.php?table=${table}`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            return response.json();
        })
        .catch(error => {
            console.error(`Error cargando ${table}:`, error);
            return [];
        });
}

// Configurar event listeners
function setupEventListeners() {
    // Cambio de pestañas
    document.querySelectorAll('[data-bs-toggle="tab"]').forEach(tab => {
        tab.addEventListener('shown.bs.tab', function(e) {
            const target = e.target.getAttribute('data-bs-target');
            currentTable = target.substring(1); // Remover el #
            console.log('🔄 Cambiando a tabla:', currentTable);
            renderTables();
        });
    });
}

// Actualizar estadísticas
function updateStats() {
    const totalCanciones = document.getElementById('total-canciones');
    const totalGeneros = document.getElementById('total-generos');
    const totalInterpretes = document.getElementById('total-interpretes');
    const totalUsuarios = document.getElementById('total-usuarios');
    
    if (totalCanciones) totalCanciones.textContent = data.canciones.length;
    if (totalGeneros) totalGeneros.textContent = data.generos.length;
    if (totalInterpretes) totalInterpretes.textContent = data.interpretes.length;
    if (totalUsuarios) totalUsuarios.textContent = data.usuarios.length;
}

// Renderizar tablas
function renderTables() {
    renderCanciones();
    renderGeneros();
    renderInterpretes();
    renderUsuarios();
}

function renderCanciones() {
    const tbody = document.getElementById('canciones-table');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    data.canciones.forEach(cancion => {
        const row = `
            <tr>
                <td>${cancion.IDCANCIONES || cancion.id}</td>
                <td>${cancion.titulo}</td>
                <td>${cancion.duracion}</td>
                <td>${cancion.tiempo}</td>
                <td>${cancion.idioma}</td>
                <td>${cancion.instrumental}</td>
                <td>
                    <button class="btn btn-warning btn-sm me-2" onclick="editRecord('cancion', ${cancion.IDCANCIONES || cancion.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="deleteRecord('cancion', ${cancion.IDCANCIONES || cancion.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function renderGeneros() {
    const tbody = document.getElementById('generos-table');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    data.generos.forEach(genero => {
        const row = `
            <tr>
                <td>${genero.IDGENEROS || genero.id}</td>
                <td>${genero.nombre}</td>
                <td>${genero.descripcion}</td>
                <td>
                    <button class="btn btn-warning btn-sm me-2" onclick="editRecord('genero', ${genero.IDGENEROS || genero.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="deleteRecord('genero', ${genero.IDGENEROS || genero.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function renderInterpretes() {
    const tbody = document.getElementById('interpretes-table');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    data.interpretes.forEach(interprete => {
        const row = `
            <tr>
                <td>${interprete.IDINTERPRETES || interprete.id}</td>
                <td>${interprete.nombre}</td>
                <td>${interprete.anolanzamiento}</td>
                <td>${interprete.anoretiro}</td>
                <td>${interprete.tipointerprete}</td>
                <td>
                    <button class="btn btn-warning btn-sm me-2" onclick="editRecord('interprete', ${interprete.IDINTERPRETES || interprete.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="deleteRecord('interprete', ${interprete.IDINTERPRETES || interprete.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function renderUsuarios() {
    const tbody = document.getElementById('usuarios-table');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    data.usuarios.forEach(usuario => {
        const row = `
            <tr>
                <td>${usuario.IDUSUARIOS || usuario.id}</td>
                <td>${usuario.USUARIO || usuario.usuario}</td>
                <td>${'*'.repeat((usuario.CONTRASENA || usuario.contrasena || '').length)}</td>
                <td>
                    <button class="btn btn-warning btn-sm me-2" onclick="editRecord('usuario', ${usuario.IDUSUARIOS || usuario.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="deleteRecord('usuario', ${usuario.IDUSUARIOS || usuario.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Abrir modal para crear/editar
function openModal(table) {
    console.log('📝 Abriendo modal para:', table);
    
    currentTable = table;
    currentEditId = null;
    
    const modal = new bootstrap.Modal(document.getElementById('dataModal'));
    const modalTitle = document.getElementById('modalTitle');
    const formFields = document.getElementById('formFields');
    
    // Configurar título
    const titles = {
        'cancion': 'Nueva Canción',
        'genero': 'Nuevo Género',
        'interprete': 'Nuevo Intérprete',
        'usuario': 'Nuevo Usuario'
    };
    modalTitle.textContent = titles[table];
    
    // Generar campos del formulario
    formFields.innerHTML = generateFormFields(table);
    
    modal.show();
}

// Generar campos del formulario
function generateFormFields(table) {
    const fields = {
        'cancion': [
            { name: 'titulo', label: 'Título', type: 'text', required: true },
            { name: 'duracion', label: 'Duración', type: 'text', required: true },
            { name: 'tiempo', label: 'Tiempo (segundos)', type: 'text', required: true },
            { name: 'idioma', label: 'Idioma', type: 'text', required: true },
            { name: 'instrumental', label: 'Instrumental', type: 'select', required: true, options: ['Sí', 'No'] }
        ],
        'genero': [
            { name: 'nombre', label: 'Nombre', type: 'text', required: true },
            { name: 'descripcion', label: 'Descripción', type: 'textarea', required: true }
        ],
        'interprete': [
            { name: 'nombre', label: 'Nombre', type: 'text', required: true },
            { name: 'anolanzamiento', label: 'Año Lanzamiento', type: 'text', required: true },
            { name: 'anoretiro', label: 'Año Retiro', type: 'text', required: false },
            { name: 'tipointerprete', label: 'Tipo', type: 'select', required: true, options: ['Solista', 'Banda', 'Grupo', 'Orquesta'] }
        ],
        'usuario': [
            { name: 'usuario', label: 'Usuario', type: 'text', required: true },
            { name: 'contrasena', label: 'Contraseña', type: 'password', required: true }
        ]
    };
    
    let html = '';
    fields[table].forEach(field => {
        html += `
            <div class="mb-3">
                <label for="${field.name}" class="form-label">${field.label} ${field.required ? '*' : ''}</label>
                ${generateFieldHTML(field)}
            </div>
        `;
    });
    
    return html;
}

function generateFieldHTML(field) {
    if (field.type === 'select') {
        let options = field.options.map(option => `<option value="${option}">${option}</option>`).join('');
        return `<select class="form-control" id="${field.name}" name="${field.name}" ${field.required ? 'required' : ''}>${options}</select>`;
    } else if (field.type === 'textarea') {
        return `<textarea class="form-control" id="${field.name}" name="${field.name}" rows="3" ${field.required ? 'required' : ''}></textarea>`;
    } else {
        return `<input type="${field.type}" class="form-control" id="${field.name}" name="${field.name}" ${field.required ? 'required' : ''}>`;
    }
}

// Editar registro
function editRecord(table, id) {
    console.log('✏️ Editando:', table, id);
    
    currentTable = table;
    currentEditId = id;
    
    const modal = new bootstrap.Modal(document.getElementById('dataModal'));
    const modalTitle = document.getElementById('modalTitle');
    const formFields = document.getElementById('formFields');
    
    // Configurar título
    const titles = {
        'cancion': 'Editar Canción',
        'genero': 'Editar Género',
        'interprete': 'Editar Intérprete',
        'usuario': 'Editar Usuario'
    };
    modalTitle.textContent = titles[table];
    
    // Generar campos del formulario
    formFields.innerHTML = generateFormFields(table);
    
    // Llenar campos con datos existentes
    const record = data[table + 's'].find(item => (item['ID' + table.toUpperCase() + 'S'] || item.id) === id);
    if (record) {
        Object.keys(record).forEach(key => {
            if (key !== 'id' && !key.startsWith('ID')) {
                const field = document.getElementById(key);
                if (field) {
                    field.value = record[key];
                }
            }
        });
    }
    
    modal.show();
}

// Guardar datos
function saveData() {
    console.log('💾 Guardando datos...');
    
    const formData = getFormData();
    console.log('📝 Datos del formulario:', formData);
    
    const url = `api.php?table=${currentTable}`;
    const method = currentEditId ? 'PUT' : 'POST';
    
    if (currentEditId) {
        formData.id = currentEditId;
    }
    
    fetch(url, {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(result => {
        console.log('✅ Respuesta del servidor:', result);
        
        if (result.success) {
            // Cerrar modal y recargar datos
            bootstrap.Modal.getInstance(document.getElementById('dataModal')).hide();
            loadData();
            showAlert('Registro guardado exitosamente', 'success');
        } else {
            showAlert('Error guardando el registro: ' + (result.error || 'Error desconocido'), 'danger');
        }
    })
    .catch(error => {
        console.error('❌ Error guardando datos:', error);
        showAlert('Error de conexión con la base de datos', 'danger');
    });
}

// Obtener datos del formulario
function getFormData() {
    const form = document.getElementById('dataForm');
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    return data;
}

// Eliminar registro
function deleteRecord(table, id) {
    console.log('🗑️ Eliminando:', table, id);
    
    if (confirm('¿Estás seguro de que quieres eliminar este registro?')) {
        fetch(`api.php?table=${table}&id=${id}`, {
            method: 'DELETE'
        })
        .then(response => response.json())
        .then(result => {
            if (result.success) {
                loadData();
                showAlert('Registro eliminado exitosamente', 'success');
            } else {
                showAlert('Error eliminando el registro: ' + (result.error || 'Error desconocido'), 'danger');
            }
        })
        .catch(error => {
            console.error('❌ Error eliminando datos:', error);
            showAlert('Error de conexión con la base de datos', 'danger');
        });
    }
}

// Mostrar alertas
function showAlert(message, type) {
    const alertContainer = document.createElement('div');
    alertContainer.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertContainer.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertContainer.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertContainer);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (alertContainer.parentNode) {
            alertContainer.parentNode.removeChild(alertContainer);
        }
    }, 5000);
}

// Cerrar sesión
function logout() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        window.location.href = 'index.html';
    }
}










