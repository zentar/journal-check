# Journal Check - Sistema de Evaluación de Revistas Científicas

Sistema web completo para la autoevaluación de revistas científicas basado en los indicadores de Latindex, DOAJ y SciELO.

## 🚀 Características Principales

### Evaluación Integral
- **18 criterios de evaluación** organizados en 5 categorías principales
- **Indicadores de referencia** de Latindex, DOAJ y SciELO
- **Sistema de puntuación** automático con porcentajes por categoría
- **Comentarios y evidencia** para cada criterio

### Categorías de Evaluación
1. **Identificación y Transparencia** (5 criterios)
2. **Accesibilidad y Visibilidad** (4 criterios)
3. **Calidad Científica y Contenido** (5 criterios)
4. **Consejo Editorial y Ética** (2 criterios)
5. **Producción y Gestión** (3 criterios)

### Funcionalidades del Sistema
- ✅ **Formulario interactivo** con navegación por pasos
- ✅ **Autenticación y roles** (Evaluador/Administrador)
- ✅ **Gestión de evaluaciones** (crear, editar, duplicar, eliminar)
- ✅ **Generación de reportes** (PDF individual, Excel múltiple)
- ✅ **Panel de administración** completo
- ✅ **Dashboard con estadísticas** y métricas
- ✅ **Diseño responsivo** para móvil y escritorio
- ✅ **Interfaz en español** completamente localizada

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18** con hooks y context API
- **Material-UI (MUI)** para componentes de interfaz
- **React Router** para navegación
- **React Query** para gestión de estado del servidor
- **Axios** para peticiones HTTP
- **jsPDF** para generación de PDFs
- **xlsx** para exportación a Excel

### Backend
- **Node.js** con Express.js
- **MongoDB** con Mongoose
- **JWT** para autenticación
- **bcryptjs** para hash de contraseñas
- **Joi** para validación de datos
- **Helmet** para seguridad
- **CORS** para políticas de origen cruzado

## 📋 Prerrequisitos

- Node.js (versión 16 o superior)
- MongoDB (versión 4.4 o superior)
- npm o yarn

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone <repository-url>
cd journal-check
```

### 2. Instalar dependencias
```bash
# Instalar dependencias de todos los proyectos
npm run install-all

# O instalar por separado
npm install
cd frontend && npm install
cd ../backend && npm install
```

### 3. Configurar variables de entorno
```bash
# Copiar archivo de ejemplo
cp backend/config.env.example backend/.env

# Editar variables de entorno
nano backend/.env
```

Configurar las siguientes variables:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/journal-check
JWT_SECRET=tu_jwt_secret_muy_seguro_aqui
FRONTEND_URL=http://localhost:3000
```

### 4. Iniciar MongoDB
```bash
# En macOS con Homebrew
brew services start mongodb-community

# En Ubuntu/Debian
sudo systemctl start mongod

# En Windows
net start MongoDB
```

### 5. Ejecutar la aplicación
```bash
# Modo desarrollo (ambos servidores)
npm run dev

# O ejecutar por separado
npm run server  # Backend en puerto 5000
npm run client  # Frontend en puerto 3000
```

## 📖 Uso del Sistema

### Para Evaluadores
1. **Registrarse** o iniciar sesión
2. **Crear nueva evaluación** desde el dashboard
3. **Completar formulario** paso a paso
4. **Guardar borrador** o completar evaluación
5. **Generar reportes** PDF o Excel
6. **Gestionar evaluaciones** existentes

### Para Administradores
1. **Acceso completo** a todas las funcionalidades
2. **Gestión de usuarios** (crear, editar, eliminar)
3. **Panel de estadísticas** del sistema
4. **Exportación de datos** masiva
5. **Monitoreo de evaluaciones** globales

## 📊 Estructura del Proyecto

```
journal-check/
├── frontend/                 # Aplicación React
│   ├── src/
│   │   ├── components/       # Componentes reutilizables
│   │   ├── contexts/         # Contextos de React
│   │   ├── pages/           # Páginas principales
│   │   └── App.js           # Componente principal
│   └── public/              # Archivos estáticos
├── backend/                 # API Node.js
│   ├── models/              # Modelos de MongoDB
│   ├── routes/              # Rutas de la API
│   ├── middleware/          # Middleware personalizado
│   └── server.js            # Servidor principal
├── database/                # Scripts de base de datos
└── docs/                   # Documentación
```

## 🔧 API Endpoints

### Autenticación
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión
- `GET /api/auth/profile` - Obtener perfil
- `PUT /api/auth/profile` - Actualizar perfil
- `PUT /api/auth/change-password` - Cambiar contraseña

### Evaluaciones
- `GET /api/evaluations` - Listar evaluaciones
- `POST /api/evaluations` - Crear evaluación
- `GET /api/evaluations/:id` - Obtener evaluación
- `PUT /api/evaluations/:id` - Actualizar evaluación
- `DELETE /api/evaluations/:id` - Eliminar evaluación
- `POST /api/evaluations/:id/duplicate` - Duplicar evaluación

### Reportes
- `GET /api/reports/pdf/:id` - Descargar PDF
- `GET /api/reports/excel` - Descargar Excel
- `GET /api/reports/stats` - Estadísticas (admin)

### Administración
- `GET /api/admin/users` - Listar usuarios
- `POST /api/admin/users` - Crear usuario
- `PUT /api/admin/users/:id` - Actualizar usuario
- `DELETE /api/admin/users/:id` - Eliminar usuario
- `GET /api/admin/stats` - Estadísticas del sistema

## 🎨 Criterios de Evaluación

### Identificación y Transparencia
1. **Nombre claro de la revista** (Latindex: 1.1; SciELO: 1.1)
2. **ISSN válido** (Latindex: 1.2; SciELO: 1.2)
3. **Datos editoriales claros** (Latindex: 2.1; SciELO: 1.4)
4. **Políticas editoriales visibles** (Latindex: 2.3; SciELO: 2.1)
5. **Derechos de autor y licencias** (DOAJ: 4.3; SciELO: 2.3)

### Accesibilidad y Visibilidad
6. **Acceso abierto** (DOAJ: 1.1; SciELO: 4.1)
7. **Plataforma web estable** (Latindex: 1.6; SciELO: 3)
8. **Metadatos completos** (DOAJ: 4.2; SciELO: 3.3)
9. **Preservación digital** (DOAJ: 3.1; SciELO: 5)

### Calidad Científica y Contenido
10. **Publicación periódica** (Latindex: 4.1; SciELO: 4.6)
11. **Revisión por pares** (Latindex: 2.4; SciELO: 4.4)
12. **Originalidad y relevancia** (Latindex: 3.1; SciELO: 4.3)
13. **Diversidad en autores** (Latindex: 3.2; SciELO: 4.2)
14. **Registro de fechas editorial** (Latindex: 2.4; SciELO: 4.4)

### Consejo Editorial y Ética
15. **Consejo editorial reconocido** (Latindex: 2.2; SciELO: 2.2)
16. **Políticas éticas aplicadas** (Latindex: 2.3; SciELO: 2.4)

### Producción y Gestión
17. **Número mínimo de artículos** (Latindex: 4.1; SciELO: 4.6)
18. **Procedimientos de publicación** (Latindex: 2.4; SciELO: 4.4)
19. **Indicadores bibliométricos** (Latindex: 5; SciELO: 5; DOAJ: 5)

## 🔒 Seguridad

- **Autenticación JWT** con tokens seguros
- **Hash de contraseñas** con bcrypt
- **Validación de datos** con Joi
- **Headers de seguridad** con Helmet
- **Rate limiting** para prevenir ataques
- **CORS configurado** apropiadamente

## 📱 Responsive Design

El sistema está completamente optimizado para:
- **Móviles** (320px - 768px)
- **Tablets** (768px - 1024px)
- **Escritorio** (1024px+)

## 🚀 Despliegue en Producción

### Variables de Entorno de Producción
```env
NODE_ENV=production
MONGODB_URI=mongodb://usuario:password@host:puerto/database
JWT_SECRET=clave_secreta_muy_larga_y_segura
FRONTEND_URL=https://tu-dominio.com
```

### Comandos de Producción
```bash
# Construir frontend
cd frontend && npm run build

# Iniciar servidor de producción
cd backend && npm start
```

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas sobre el sistema, contactar al equipo de desarrollo.

---

**Journal Check** - Evaluación profesional de revistas científicas basada en estándares internacionales.


