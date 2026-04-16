# Sistema Musical - CRUD Web

Una aplicación web moderna para la gestión de datos musicales con interfaz responsive y carrusel de imágenes de fondo.

## 🎵 Características

- **Login con validaciones específicas**: Usuario `@LLL.NNN` y contraseña `LLL@NNN#`
- **Carrusel de imágenes de fondo**: Rotación automática cada 5 segundos
- **CRUD completo** para 4 tablas:
  - **Canciones**: Título, duración, tiempo, idioma, instrumental
  - **Géneros**: Nombre y descripción
  - **Intérpretes**: Nombre, años de lanzamiento/retiro, tipo
  - **Usuarios**: Usuario y contraseña
- **Validaciones robustas** en todos los formularios
- **Interfaz moderna** con Bootstrap 5 y efectos visuales
- **Responsive design** para todos los dispositivos

## 🚀 Cómo usar

1. **Abrir la aplicación**: Abre `index.html` en tu navegador
2. **Iniciar sesión**:
   - Usuario: `@LLL.NNN`
   - Contraseña: `LLL@NNN#`
3. **Navegar**: Usa las pestañas para acceder a cada sección
4. **Gestionar datos**: Crear, editar y eliminar registros

## 📋 Validaciones implementadas

### Login
- Usuario: Formato `@LLL.NNN` (ej: @ABC.XYZ)
- Contraseña: Formato `LLL@NNN#` (ej: ABC@XYZ#)

### Formularios CRUD
- **Campos requeridos**: Validación de campos obligatorios
- **Años**: Formato de 4 dígitos para años
- **Usuarios**: Mismo formato que el login
- **Contraseñas**: Mismo formato que el login

## 🎨 Características visuales

- **Carrusel automático**: Cambia de imagen cada 5 segundos
- **Efectos glassmorphism**: Fondos translúcidos con blur
- **Gradientes modernos**: Colores atractivos en botones y headers
- **Animaciones suaves**: Transiciones y hover effects
- **Iconos FontAwesome**: Iconografía consistente

## 📁 Estructura del proyecto

```
PAGINAWEBCRUD/
├── index.html          # Página de login
├── dashboard.html      # Dashboard principal
├── app.js             # Lógica JavaScript
├── README.md          # Este archivo
└── images/            # Imágenes para el carrusel
    ├── 1.jpeg
    ├── 2.jpg
    ├── 3.jpeg
    ├── 4.jpg
    ├── 5.jpg
    └── 6.jpg
```

## 🔧 Tecnologías utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos y responsive
- **JavaScript ES6+**: Lógica de la aplicación
- **Bootstrap 5**: Framework CSS
- **FontAwesome**: Iconos
- **Glassmorphism**: Efectos visuales modernos

## 📱 Responsive Design

La aplicación está optimizada para:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Pantallas grandes (1200px+)

## 🎯 Funcionalidades del CRUD

### Crear registros
- Formularios dinámicos según la tabla
- Validaciones en tiempo real
- Confirmación visual de éxito

### Editar registros
- Pre-carga de datos existentes
- Validaciones actualizadas
- Preservación de datos no modificados

### Eliminar registros
- Confirmación antes de eliminar
- Actualización automática de estadísticas
- Feedback visual

### Visualización
- Tablas responsive
- Estadísticas en tiempo real
- Navegación por pestañas

## 🚨 Notas importantes

- Los datos se almacenan en memoria (localStorage podría implementarse)
- Las validaciones son estrictas según los formatos especificados
- El carrusel funciona automáticamente en todas las páginas
- La aplicación es completamente funcional sin servidor

¡Disfruta gestionando tu colección musical! 🎵






