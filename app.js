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
    console.log(' Inicializando aplicación...');
    
    // Verificar que los elementos necesarios existan antes de inicializar
    const requiredElements = [
        'total-canciones', 'total-generos', 'total-interpretes', 'total-usuarios',
        'canciones-table', 'generos-table', 'interpretes-table', 'usuarios-table'
    ];
    
    const missingElements = requiredElements.filter(id => !document.getElementById(id));
    if (missingElements.length > 0) {
        console.log('Elementos faltantes:', missingElements);
        console.log('Esta página no tiene los elementos necesarios para el dashboard');
        return;
    }
    
    // Esperar un poco más para asegurar que todos los elementos estén cargados
    setTimeout(() => {
        try {
            initializeCarousel();
            loadData();
            setupEventListeners();
        } catch (error) {
            console.error('Error en la inicialización:', error);
        }
    }, 500);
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
    console.log(' Cargando datos...');
    
    // Verificar que los elementos del DOM existan antes de cargar datos
    const requiredElements = [
        'total-canciones', 'total-generos', 'total-interpretes', 'total-usuarios',
        'canciones-table', 'generos-table', 'interpretes-table', 'usuarios-table'
    ];
    
    const missingElements = requiredElements.filter(id => !document.getElementById(id));
    if (missingElements.length > 0) {
        console.log('Elementos faltantes:', missingElements);
        console.log('Esta página no tiene los elementos necesarios para el dashboard');
        return;
    }
    
    // Cargar datos de todas las tablas
    Promise.all([
        fetchData('canciones'),
        fetchData('generos'),
        fetchData('interpretes'),
        fetchData('usuarios')
    ]).then(([canciones, generos, interpretes, usuarios]) => {
        data.canciones = canciones || [];
        data.generos = generos || [];
        data.interpretes = interpretes || [];
        data.usuarios = usuarios || [];
        
        console.log(' Datos cargados:', data);
        
        updateStats();
        renderTables();
    }).catch(error => {
        console.error(' Error cargando datos:', error);
        // Inicializar con datos vacíos en caso de error
        data.canciones = [];
        data.generos = [];
        data.interpretes = [];
        data.usuarios = [];
        updateStats();
        renderTables();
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
    try {
        // Cambio de pestañas
        const tabs = document.querySelectorAll('[data-bs-toggle="tab"]');
        if (tabs.length > 0) {
            tabs.forEach(tab => {
                tab.addEventListener('shown.bs.tab', function(e) {
                    const target = e.target.getAttribute('data-bs-target');
                    if (target) {
                        currentTable = target.substring(1); // Remover el #
                        console.log(' Cambiando a tabla:', currentTable);
                        renderTables();
                    }
                });
            });
        } else {
            console.log('No se encontraron pestañas para configurar');
        }
    } catch (error) {
        console.error('Error configurando event listeners:', error);
    }
}

// Actualizar estadísticas
function updateStats() {
    try {
        const totalCanciones = document.getElementById('total-canciones');
        const totalGeneros = document.getElementById('total-generos');
        const totalInterpretes = document.getElementById('total-interpretes');
        const totalUsuarios = document.getElementById('total-usuarios');
        
        if (totalCanciones) {
            totalCanciones.textContent = (data.canciones && data.canciones.length) || 0;
        } else {
            console.log('Elemento total-canciones no encontrado');
        }
        
        if (totalGeneros) {
            totalGeneros.textContent = (data.generos && data.generos.length) || 0;
        } else {
            console.log('Elemento total-generos no encontrado');
        }
        
        if (totalInterpretes) {
            totalInterpretes.textContent = (data.interpretes && data.interpretes.length) || 0;
        } else {
            console.log('Elemento total-interpretes no encontrado');
        }
        
        if (totalUsuarios) {
            totalUsuarios.textContent = (data.usuarios && data.usuarios.length) || 0;
        } else {
            console.log('Elemento total-usuarios no encontrado');
        }
    } catch (error) {
        console.error('Error actualizando estadísticas:', error);
    }
}

// Renderizar tablas
function renderTables() {
    try {
        // Verificar que los elementos de las tablas existan antes de renderizar
        const tableElements = [
            'canciones-table', 'generos-table', 'interpretes-table', 'usuarios-table'
        ];
        
        const missingElements = tableElements.filter(id => !document.getElementById(id));
        if (missingElements.length > 0) {
            console.log('Elementos de tabla faltantes:', missingElements);
            return;
        }
        
        renderCanciones();
        renderGeneros();
        renderInterpretes();
        renderUsuarios();
    } catch (error) {
        console.error('Error renderizando tablas:', error);
    }
}

function renderCanciones() {
    try {
        const tbody = document.getElementById('canciones-table');
        if (!tbody) {
            console.log('Elemento canciones-table no encontrado');
            return;
        }
        
        tbody.innerHTML = '';
        
        if (!data.canciones || !Array.isArray(data.canciones)) {
            console.log('No hay datos de canciones');
            return;
        }
        
        data.canciones.forEach(cancion => {
            const row = `
                <tr>
                    <td>${cancion.IDCANCIONES || cancion.id || ''}</td>
                    <td>${cancion.titulo || ''}</td>
                    <td>${cancion.duracion || ''}</td>
                    <td>${cancion.tiempo || ''}</td>
                    <td>${cancion.idioma || ''}</td>
                    <td>${cancion.instrumental || ''}</td>
                    <td>
                        <button class="btn btn-warning btn-sm me-2" onclick="editRecord('cancion', ${cancion.IDCANCIONES || cancion.id || 0})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteRecord('cancion', ${cancion.IDCANCIONES || cancion.id || 0})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error('Error renderizando canciones:', error);
    }
}

function renderGeneros() {
    try {
        const tbody = document.getElementById('generos-table');
        if (!tbody) {
            console.log('Elemento generos-table no encontrado');
            return;
        }
        
        tbody.innerHTML = '';
        
        if (!data.generos || !Array.isArray(data.generos)) {
            console.log('No hay datos de géneros');
            return;
        }
        
        data.generos.forEach(genero => {
            const row = `
                <tr>
                    <td>${genero.IDGENEROS || genero.id || ''}</td>
                    <td>${genero.nombre || ''}</td>
                    <td>${genero.descripcion || ''}</td>
                    <td>
                        <button class="btn btn-warning btn-sm me-2" onclick="editRecord('genero', ${genero.IDGENEROS || genero.id || 0})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteRecord('genero', ${genero.IDGENEROS || genero.id || 0})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error('Error renderizando géneros:', error);
    }
}

function renderInterpretes() {
    try {
        const tbody = document.getElementById('interpretes-table');
        if (!tbody) {
            console.log('Elemento interpretes-table no encontrado');
            return;
        }
        
        tbody.innerHTML = '';
        
        if (!data.interpretes || !Array.isArray(data.interpretes)) {
            console.log('No hay datos de intérpretes');
            return;
        }
        
        data.interpretes.forEach(interprete => {
            const row = `
                <tr>
                    <td>${interprete.IDINTERPRETES || interprete.id || ''}</td>
                    <td>${interprete.nombre || ''}</td>
                    <td>${interprete.anolanzamiento || ''}</td>
                    <td>${interprete.anoretiro || ''}</td>
                    <td>${interprete.tipointerprete || ''}</td>
                    <td>
                        <button class="btn btn-warning btn-sm me-2" onclick="editRecord('interprete', ${interprete.IDINTERPRETES || interprete.id || 0})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteRecord('interprete', ${interprete.IDINTERPRETES || interprete.id || 0})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error('Error renderizando intérpretes:', error);
    }
}

function renderUsuarios() {
    try {
        const tbody = document.getElementById('usuarios-table');
        if (!tbody) {
            console.log('Elemento usuarios-table no encontrado');
            return;
        }
        
        tbody.innerHTML = '';
        
        if (!data.usuarios || !Array.isArray(data.usuarios)) {
            console.log('No hay datos de usuarios');
            return;
        }
        
        data.usuarios.forEach(usuario => {
            const row = `
                <tr>
                    <td>${usuario.IDUSUARIOS || usuario.id || ''}</td>
                    <td>${usuario.USUARIO || usuario.usuario || ''}</td>
                    <td>${'*'.repeat((usuario.CONTRASENA || usuario.contrasena || '').length)}</td>
                    <td>
                        <button class="btn btn-warning btn-sm me-2" onclick="editRecord('usuario', ${usuario.IDUSUARIOS || usuario.id || 0})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteRecord('usuario', ${usuario.IDUSUARIOS || usuario.id || 0})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error('Error renderizando usuarios:', error);
    }
}

// Abrir modal para crear/editar
function openModal(table) {
    try {
        console.log(' Abriendo modal para:', table);
        
        // Convertir singular a plural
        const tableMapping = {
            'cancion': 'canciones',
            'genero': 'generos',
            'interprete': 'interpretes',
            'usuario': 'usuarios'
        };
        
        currentTable = tableMapping[table] || table;
        currentEditId = null;
        
        const modalElement = document.getElementById('dataModal');
        if (!modalElement) {
            console.error('Modal dataModal no encontrado');
            return;
        }
        
        const modal = new bootstrap.Modal(modalElement);
        const modalTitle = document.getElementById('modalTitle');
        const formFields = document.getElementById('formFields');
        
        if (!modalTitle || !formFields) {
            console.error('Elementos del modal no encontrados');
            return;
        }
        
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
        
        // Configurar validaciones después de que el modal se haya mostrado
        setTimeout(() => {
            setupFormValidation();
        }, 100);
    } catch (error) {
        console.error('Error abriendo modal:', error);
    }
}

// Generar campos del formulario
function generateFormFields(table) {
    try {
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
        
        if (!fields[table]) {
            console.error('Tabla no válida:', table);
            return '';
        }
        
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
    } catch (error) {
        console.error('Error generando campos del formulario:', error);
        return '';
    }
}

function generateFieldHTML(field) {
    try {
        const placeholder = getFieldPlaceholder(field.name, '');
        const maxLength = getFieldMaxLength(field.name, '');
        const onblur = `onblur="validateField('${field.name}', '${currentTable}')"`;
        
        if (field.type === 'select') {
            let options = field.options ? field.options.map(option => `<option value="${option}">${option}</option>`).join('') : '';
            return `<select class="form-control" id="${field.name}" name="${field.name}" ${field.required ? 'required' : ''}>${options}</select>
                    <div class="invalid-feedback" id="${field.name}-error"></div>`;
        } else if (field.type === 'textarea') {
            return `<textarea class="form-control" id="${field.name}" name="${field.name}" rows="3" 
                             placeholder="${placeholder}" maxlength="${maxLength}" 
                             ${field.required ? 'required' : ''} ${onblur}></textarea>
                    <div class="invalid-feedback" id="${field.name}-error"></div>`;
        } else {
            return `<input type="${field.type}" class="form-control" id="${field.name}" name="${field.name}" 
                           placeholder="${placeholder}" maxlength="${maxLength}" 
                           ${field.required ? 'required' : ''} ${onblur}>
                    <div class="invalid-feedback" id="${field.name}-error"></div>`;
        }
    } catch (error) {
        console.error('Error generando HTML del campo:', error);
        return '';
    }
}

// Editar registro
function editRecord(table, id) {
    try {
        console.log(' Editando:', table, id);
        
        // Convertir singular a plural
        const tableMapping = {
            'cancion': 'canciones',
            'genero': 'generos',
            'interprete': 'interpretes',
            'usuario': 'usuarios'
        };
        
        currentTable = tableMapping[table] || table;
        currentEditId = id;
        
        const modalElement = document.getElementById('dataModal');
        if (!modalElement) {
            console.error('Modal dataModal no encontrado');
            return;
        }
        
        const modal = new bootstrap.Modal(modalElement);
        const modalTitle = document.getElementById('modalTitle');
        const formFields = document.getElementById('formFields');
        
        if (!modalTitle || !formFields) {
            console.error('Elementos del modal no encontrados');
            return;
        }
        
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
        const tableData = data[currentTable];
        const record = tableData ? tableData.find(item => (item['ID' + currentTable.slice(0, -1).toUpperCase()] || item.id) === id) : null;
        if (record) {
            Object.keys(record).forEach(key => {
                if (key !== 'id' && !key.startsWith('ID')) {
                    const field = document.getElementById(key);
                    if (field) {
                        field.value = record[key] || '';
                    }
                }
            });
        }
        
        modal.show();
        
        // Configurar validaciones después de que el modal se haya mostrado
        setTimeout(() => {
            setupFormValidation();
        }, 100);
    } catch (error) {
        console.error('Error editando registro:', error);
    }
}

// Validaciones mejoradas
function validateForm(data, table) {
    try {
        const errors = {};
        const requiredFields = {
            canciones: ['titulo', 'duracion', 'tiempo', 'idioma', 'instrumental'],
            generos: ['nombre', 'descripcion'],
            interpretes: ['nombre', 'anolanzamiento', 'tipointerprete'],
            usuarios: ['usuario', 'contrasena']
        };

    // Validar campos requeridos
    if (requiredFields[table]) {
        requiredFields[table].forEach(field => {
            if (!data[field] || data[field].trim() === '') {
                errors[field] = `${getFieldDisplayName(field)} es un campo requerido`;
            }
        });
    }

    // No hay validación de email para usuarios en este sistema

    // Validar año de lanzamiento para intérpretes
    if (table === 'interpretes' && data.anolanzamiento) {
        if (!isValidYear(data.anolanzamiento)) {
            errors.anolanzamiento = 'Por favor ingrese un año válido (1900-2025)';
        }
    }

    // Validar año de retiro para intérpretes (opcional)
    if (table === 'interpretes' && data.anoretiro && data.anoretiro.trim() !== '') {
        if (!isValidYear(data.anoretiro)) {
            errors.anoretiro = 'Por favor ingrese un año válido (1900-2025)';
        }
    }

    // Validar que no haya solo espacios en blanco
    Object.keys(data).forEach(key => {
        if (typeof data[key] === 'string' && data[key].trim() === '' && data[key].length > 0) {
            errors[key] = `${getFieldDisplayName(key)} no puede contener solo espacios en blanco`;
        }
    });

    // Validar longitud máxima
    const maxLengths = {
        nombre: 100,
        usuario: 50,
        titulo: 200,
        descripcion: 500,
        idioma: 50,
        duracion: 20,
        tiempo: 10
    };

    Object.keys(data).forEach(key => {
        if (maxLengths[key] && data[key] && data[key].length > maxLengths[key]) {
            errors[key] = `${getFieldDisplayName(key)} no puede tener más de ${maxLengths[key]} caracteres`;
        }
    });

    // Validar contraseña (si aplica) - validación básica
    if (table === 'usuarios' && data.contrasena) {
        if (data.contrasena.length < 3) {
            errors.contrasena = 'La contraseña debe tener al menos 3 caracteres';
        }
    }

    return Object.keys(errors).length === 0 ? null : errors;
    } catch (error) {
        console.error('Error validando formulario:', error);
        return { error: 'Error de validación' };
    }
}

// Función para validar email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

// Función para validar año
function isValidYear(year) {
    const currentYear = new Date().getFullYear();
    const yearInt = parseInt(year, 10);
    return !isNaN(yearInt) && yearInt >= 1900 && yearInt <= currentYear + 1;
}

// Función para validar duración (MM:SS)
function isValidDuration(duration) {
    const re = /^([0-5]?[0-9]):([0-5][0-9])$/;
    return re.test(duration);
}

// Obtener nombre de campo para mostrar
function getFieldDisplayName(field) {
    const fieldNames = {
        'titulo': 'Título',
        'duracion': 'Duración',
        'tiempo': 'Tiempo',
        'idioma': 'Idioma',
        'instrumental': 'Instrumental',
        'nombre': 'Nombre',
        'descripcion': 'Descripción',
        'anolanzamiento': 'Año Lanzamiento',
        'anoretiro': 'Año Retiro',
        'tipointerprete': 'Tipo Intérprete',
        'usuario': 'Usuario',
        'contrasena': 'Contraseña'
    };
    return fieldNames[field] || field;
}

// Mostrar errores de validación
function showValidationErrors(errors) {
    try {
        const errorContainer = document.getElementById('validationErrors');
        if (errorContainer && errors) {
            errorContainer.innerHTML = Object.keys(errors).map(key => 
                `<div class="alert alert-danger alert-dismissible fade show" role="alert">
                    <i class="fas fa-exclamation-triangle me-2"></i>${errors[key]}
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>`
            ).join('');
        }
    } catch (error) {
        console.error('Error mostrando errores de validación:', error);
    }
}

// Limpiar errores de validación
function clearValidationErrors() {
    try {
        const errorContainer = document.getElementById('validationErrors');
        if (errorContainer) {
            errorContainer.innerHTML = '';
        }
    } catch (error) {
        console.error('Error limpiando errores de validación:', error);
    }
}

// Función para guardar o actualizar datos
async function saveData() {
    try {
        const formData = getFormData();
        
        // Validar formulario
        const validationErrors = validateForm(formData, currentTable);
        if (validationErrors) {
            showValidationErrors(validationErrors);
            return;
        }

        // Limpiar errores si la validación es exitosa
        clearValidationErrors();

        // Determinar si es una actualización o creación
        const isUpdate = currentEditId !== null;
        const url = `api.php?table=${currentTable}`;
        const method = isUpdate ? 'PUT' : 'POST';
        
        // Si es una actualización, agregar el ID a los datos
        if (isUpdate) {
            formData.id = currentEditId;
        }

        // Mostrar indicador de carga
        const submitBtn = document.getElementById('saveBtn');
        const originalBtnText = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Procesando...';
        }

        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Error al procesar la solicitud');
        }

        // Mostrar mensaje de éxito
        showAlert(
            isUpdate ? '¡Registro actualizado correctamente!' : '¡Registro creado exitosamente!',
            'success'
        );

        // Cerrar el modal y recargar datos
        const modal = bootstrap.Modal.getInstance(document.getElementById('dataModal'));
        if (modal) modal.hide();
        
        // Recargar datos
        await loadData();
        
        // Resetear el formulario
        const form = document.getElementById('dataForm');
        if (form) form.reset();
        currentEditId = null;
        
    } catch (error) {
        console.error('Error:', error);
        showAlert(
            error.message || 'Error al guardar los datos. Por favor, intente nuevamente.',
            'danger'
        );
    } finally {
        // Restaurar el botón
        const submitBtn = document.getElementById('saveBtn');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Guardar';
        }
    }
}

// Función para eliminar un registro
async function deleteRecord(table, id) {
    try {
        console.log('🗑️ Eliminando:', table, id);
        
        if (!confirm('¿Está seguro de que desea eliminar este registro? Esta acción no se puede deshacer.')) {
            return;
        }

        // Convertir singular a plural
        const tableMapping = {
            'cancion': 'canciones',
            'genero': 'generos',
            'interprete': 'interpretes',
            'usuario': 'usuarios'
        };
        
        const tableName = tableMapping[table] || table;

        const response = await fetch(`api.php?table=${tableName}&id=${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();
        
        if (result.success) {
            console.log('✅ Eliminado exitosamente');
            showAlert('Registro eliminado correctamente', 'success');
            await loadData(); // Recargar datos después de eliminar
        } else {
            console.error('❌ Error eliminando:', result.error);
            showAlert(`Error eliminando el registro: ${result.error}`, 'danger');
        }
        
    } catch (error) {
        console.error('❌ Error al eliminar:', error);
        showAlert('Error de conexión al eliminar el registro', 'danger');
    }
}

// Obtener datos del formulario
function getFormData() {
    try {
        const form = document.getElementById('dataForm');
        if (!form) {
            console.error('Formulario dataForm no encontrado');
            return {};
        }
        
        const formData = new FormData(form);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }
        
        return data;
    } catch (error) {
        console.error('Error obteniendo datos del formulario:', error);
        return {};
    }
}

// Mostrar alertas
function showAlert(message, type) {
    try {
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
    } catch (error) {
        console.error('Error mostrando alerta:', error);
    }
}

// Cerrar sesión
function logout() {
    try {
        if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
            window.location.href = 'index.html';
        }
    } catch (error) {
        console.error('Error cerrando sesión:', error);
    }
}

// Configurar validaciones en tiempo real para los campos del formulario
function setupFormValidation() {
    try {
        const form = document.getElementById('dataForm');
        if (!form) {
            console.log('Formulario dataForm no encontrado');
            return;
        }

        // Validar al perder el foco (blur)
        form.addEventListener('focusout', function(e) {
            const input = e.target;
            if (input && (input.tagName === 'INPUT' || input.tagName === 'TEXTAREA' || input.tagName === 'SELECT')) {
                validateField(input.name, currentTable);
            }
        }, true);

        // Validar al escribir (input)
        form.addEventListener('input', function(e) {
            const input = e.target;
            if (input && (input.tagName === 'INPUT' || input.tagName === 'TEXTAREA') && 
                input.type !== 'submit' && input.type !== 'button') {
                validateField(input.name, currentTable);
            }
        });

        // Prevenir envío del formulario con Enter en campos de texto
        form.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && 
                e.target && e.target.tagName === 'INPUT' && 
                e.target.type !== 'submit' && 
                e.target.type !== 'button') {
                e.preventDefault();
                validateField(e.target.name, currentTable);
            }
        });
    } catch (error) {
        console.error('Error configurando validaciones del formulario:', error);
    }
}

// Función para validar un campo individual
function validateField(fieldName, table) {
    try {
        const input = document.querySelector(`[name="${fieldName}"]`);
        if (!input) {
            console.log(`Campo ${fieldName} no encontrado`);
            return true;
        }

        const value = input.value ? input.value.trim() : '';
        const formGroup = input.closest('.form-group') || input.closest('.mb-3');
        const errorElement = formGroup ? formGroup.querySelector('.invalid-feedback') : null;
    
    // Limpiar clases de validación
    input.classList.remove('is-invalid', 'is-valid');
    if (errorElement) errorElement.remove();

    // Si el campo está vacío y no es requerido, no mostrar error
    if (!value) {
        const requiredFields = {
            canciones: ['titulo', 'duracion', 'tiempo', 'idioma', 'instrumental'],
            generos: ['nombre', 'descripcion'],
            interpretes: ['nombre', 'anolanzamiento', 'tipointerprete'],
            usuarios: ['usuario', 'contrasena']
        };

        if (!requiredFields[table] || !requiredFields[table].includes(fieldName)) {
            return true;
        }
    }

    // Validaciones específicas por campo
    let isValid = true;
    let errorMessage = '';

    // Validar campos requeridos
    if (value === '') {
        isValid = false;
        errorMessage = `${getFieldDisplayName(fieldName)} es un campo requerido`;
    } 
    // Validar año de lanzamiento
    else if (fieldName === 'anolanzamiento' && !isValidYear(value)) {
        isValid = false;
        errorMessage = 'Por favor ingrese un año válido (1900-2025)';
    }
    // Validar año de retiro (opcional)
    else if (fieldName === 'anoretiro' && value && !isValidYear(value)) {
        isValid = false;
        errorMessage = 'Por favor ingrese un año válido (1900-2025)';
    }
    // Validar contraseña
    else if (fieldName === 'contrasena') {
        if (value.length < 3) {
            isValid = false;
            errorMessage = 'La contraseña debe tener al menos 3 caracteres';
        }
    }
    // Validar longitud máxima
    else {
        const maxLengths = {
            nombre: 100,
            usuario: 50,
            titulo: 200,
            descripcion: 500,
            idioma: 50,
            duracion: 20,
            tiempo: 10
        };

        if (maxLengths[fieldName] && value.length > maxLengths[fieldName]) {
            isValid = false;
            errorMessage = `Máximo ${maxLengths[fieldName]} caracteres permitidos`;
        }
    }

    // Aplicar estilos y mostrar mensaje de error si es necesario
    if (!isValid) {
        input.classList.add('is-invalid');
        
        if (formGroup) {
            let errorElement = formGroup.querySelector('.invalid-feedback');
            if (!errorElement) {
                errorElement = document.createElement('div');
                errorElement.className = 'invalid-feedback';
                formGroup.appendChild(errorElement);
            }
            errorElement.textContent = errorMessage;
        }
    } else {
        input.classList.add('is-valid');
    }

    return isValid;
    } catch (error) {
        console.error('Error validando campo:', error);
        return true;
    }
}

// Obtener placeholder para campos
function getFieldPlaceholder(field, table) {
    try {
        const placeholders = {
            'usuario': 'usuario123',
            'duracion': '3:45',
            'tiempo': '225',
            'anolanzamiento': '2020',
            'anoretiro': '2024',
            'titulo': 'Nombre de la canción',
            'nombre': 'Nombre del género/intérprete',
            'idioma': 'Español',
            'descripcion': 'Descripción del género'
        };
        return placeholders[field] || '';
    } catch (error) {
        console.error('Error obteniendo placeholder:', error);
        return '';
    }
}

// Obtener longitud máxima para campos
function getFieldMaxLength(field, table) {
    try {
        const maxLengths = {
            'usuario': 50,
            'duracion': 20,
            'tiempo': 10,
            'anolanzamiento': 4,
            'anoretiro': 4,
            'titulo': 200,
            'nombre': 100,
            'descripcion': 500,
            'idioma': 50
        };
        return maxLengths[field] || 255;
    } catch (error) {
        console.error('Error obteniendo longitud máxima:', error);
        return 255;
    }
}
