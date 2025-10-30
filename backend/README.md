# Journal Check - Backend API

API REST para el sistema de evaluación de revistas científicas.

## 🚀 Características

- **API REST** completa con Express.js
- **Base de datos MongoDB** con Mongoose
- **Autenticación JWT** segura
- **Validación de datos** con Joi
- **Generación de reportes** PDF y Excel
- **Middleware de seguridad** (Helmet, CORS, Rate Limiting)
- **Sistema de roles** (Evaluador/Administrador)

## 📋 Prerrequisitos

- Node.js 16+
- MongoDB 4.4+
- npm o yarn

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno para MongoDB Atlas
cp mongodb-atlas.env .env

# Editar .env y reemplazar <db_password> con tu contraseña real
nano .env
```

## ⚙️ Configuración

### Variables de Entorno

```env
# Servidor
PORT=5000
NODE_ENV=development

# Base de datos MongoDB Atlas
MONGODB_URI=mongodb+srv://robigarci:<db_password>@ta-test.aiagfht.mongodb.net/journal-check?retryWrites=true&w=majority&appName=TA-test

# JWT
JWT_SECRET=tu_jwt_secret_muy_seguro_aqui

# Frontend
FRONTEND_URL=http://localhost:3000

# Email (opcional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu_email@gmail.com
EMAIL_PASS=tu_password_de_aplicacion

# Archivos
UPLOAD_DIR=uploads
MAX_FILE_SIZE=10485760
```

## 🚀 Ejecución

```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## 📊 Modelos de Datos

### User
```javascript
{
  nombre: String,
  email: String (único),
  password: String (hasheado),
  rol: 'evaluador' | 'administrador',
  activo: Boolean,
  fechaCreacion: Date,
  ultimoAcceso: Date
}
```

### Evaluation
```javascript
{
  revista: {
    nombre: String,
    issn: String,
    url: String,
    editor: String,
    pais: String,
    area: String
  },
  evaluador: ObjectId (User),
  criterios: {
    // 18 criterios de evaluación
    nombreRevista: { respuesta, comentarios, evidencia, indicadores },
    issnValido: { respuesta, comentarios, evidencia, indicadores },
    // ... más criterios
  },
  estado: 'borrador' | 'completada' | 'revisada',
  puntuacion: {
    total: Number,
    porCategoria: {
      identificacion: Number,
      accesibilidad: Number,
      calidad: Number,
      consejoEditorial: Number,
      produccion: Number
    }
  },
  comentariosGenerales: String,
  archivos: [Object],
  fechaCreacion: Date,
  fechaActualizacion: Date,
  fechaCompletada: Date
}
```

## 🔌 Endpoints de la API

### Autenticación
```
POST   /api/auth/register          # Registro de usuario
POST   /api/auth/login             # Inicio de sesión
GET    /api/auth/profile           # Obtener perfil
PUT    /api/auth/profile           # Actualizar perfil
PUT    /api/auth/change-password   # Cambiar contraseña
```

### Evaluaciones
```
GET    /api/evaluations                    # Listar evaluaciones
POST   /api/evaluations                    # Crear evaluación
GET    /api/evaluations/:id                # Obtener evaluación
PUT    /api/evaluations/:id                # Actualizar evaluación
DELETE /api/evaluations/:id                # Eliminar evaluación
POST   /api/evaluations/:id/duplicate      # Duplicar evaluación
GET    /api/evaluations/stats/overview     # Estadísticas del usuario
```

### Reportes
```
GET    /api/reports/pdf/:id        # Descargar PDF individual
GET    /api/reports/excel          # Descargar Excel múltiple
GET    /api/reports/stats          # Estadísticas generales (admin)
```

### Administración
```
GET    /api/admin/users            # Listar usuarios
POST   /api/admin/users            # Crear usuario
PUT    /api/admin/users/:id        # Actualizar usuario
DELETE /api/admin/users/:id        # Eliminar usuario
GET    /api/admin/evaluations      # Listar todas las evaluaciones
GET    /api/admin/stats            # Estadísticas del sistema
GET    /api/admin/export/evaluations # Exportar datos
POST   /api/admin/import/evaluations # Importar datos
```

## 🔒 Autenticación

El sistema utiliza JWT (JSON Web Tokens) para la autenticación.

### Headers requeridos
```
Authorization: Bearer <token>
Content-Type: application/json
```

### Respuesta de login exitoso
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "user": {
      "id": "user_id",
      "nombre": "Nombre Usuario",
      "email": "usuario@email.com",
      "rol": "evaluador"
    },
    "token": "jwt_token_here"
  }
}
```

## 📊 Sistema de Puntuación

### Cálculo de Puntuación
- **Sí**: 3 puntos
- **Parcial**: 1 punto  
- **No**: 0 puntos

### Fórmula
```
Puntuación = (Puntos Obtenidos / Puntos Máximos) * 100
```

### Categorías
1. **Identificación y Transparencia** (5 criterios × 3 = 15 puntos)
2. **Accesibilidad y Visibilidad** (4 criterios × 3 = 12 puntos)
3. **Calidad Científica y Contenido** (5 criterios × 3 = 15 puntos)
4. **Consejo Editorial y Ética** (2 criterios × 3 = 6 puntos)
5. **Producción y Gestión** (3 criterios × 3 = 9 puntos)

**Total**: 57 puntos máximos

## 🛡️ Seguridad

### Middleware de Seguridad
- **Helmet**: Headers de seguridad HTTP
- **CORS**: Políticas de origen cruzado
- **Rate Limiting**: Límite de 100 requests por 15 minutos
- **bcryptjs**: Hash seguro de contraseñas
- **JWT**: Tokens seguros con expiración

### Validación de Datos
- **Joi**: Validación de esquemas
- **Mongoose**: Validación de modelos
- **Sanitización**: Limpieza de datos de entrada

## 📈 Generación de Reportes

### PDF Individual
- Información de la revista
- Criterios detallados con respuestas
- Puntuación por categorías
- Comentarios y evidencia
- Metadatos de la evaluación

### Excel Múltiple
- Resumen de evaluaciones seleccionadas
- Puntuaciones y estados
- Fechas de creación/actualización
- Información de evaluadores

## 🧪 Testing

```bash
# Ejecutar tests
npm test

# Tests con coverage
npm run test:coverage
```

## 📝 Logs

El sistema registra:
- Errores de aplicación
- Intentos de autenticación
- Operaciones de base de datos
- Generación de reportes

## 🚀 Despliegue

### Variables de Producción
```env
NODE_ENV=production
MONGODB_URI=mongodb://usuario:password@host:puerto/database
JWT_SECRET=clave_secreta_muy_larga_y_segura
FRONTEND_URL=https://tu-dominio.com
```

### Comandos de Despliegue
```bash
# Instalar dependencias de producción
npm install --production

# Iniciar servidor
npm start

# Con PM2 (recomendado)
pm2 start server.js --name "journal-check-api"
```

## 📞 Soporte

Para soporte técnico o reportar bugs, contactar al equipo de desarrollo.

---

**Journal Check API** - Backend robusto y escalable para evaluación de revistas científicas.
