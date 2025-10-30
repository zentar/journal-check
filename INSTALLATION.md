# Guía de Instalación - Journal Check

Esta guía te ayudará a instalar y configurar el sistema Journal Check en tu entorno local.

## 📋 Prerrequisitos

### Software Requerido
- **Node.js** (versión 16 o superior)
- **MongoDB** (versión 4.4 o superior)
- **npm** o **yarn** (gestor de paquetes)
- **Git** (para clonar el repositorio)

### Verificar Instalaciones
```bash
# Verificar Node.js
node --version
# Debe mostrar v16.0.0 o superior

# Verificar npm
npm --version
# Debe mostrar 8.0.0 o superior

# Verificar MongoDB
mongod --version
# Debe mostrar 4.4.0 o superior
```

## 🚀 Instalación Paso a Paso

### 1. Clonar el Repositorio
```bash
git clone <repository-url>
cd journal-check
```

### 2. Instalar Dependencias
```bash
# Opción 1: Instalar todo de una vez
npm run install-all

# Opción 2: Instalar por separado
npm install
cd frontend && npm install
cd ../backend && npm install
```

### 3. Configurar Base de Datos

#### Opción A: MongoDB Local
```bash
# Iniciar MongoDB
# En macOS con Homebrew
brew services start mongodb-community

# En Ubuntu/Debian
sudo systemctl start mongod

# En Windows
net start MongoDB
```

#### Opción B: MongoDB Atlas (Nube)
1. Crear cuenta en [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Crear un cluster gratuito
3. Obtener la cadena de conexión
4. Usar la cadena en la configuración

### 4. Configurar Variables de Entorno

#### Backend
```bash
# Copiar archivo de ejemplo
cp backend/config.env.example backend/.env

# Editar configuración
nano backend/.env
```

Configurar las siguientes variables:
```env
# Servidor
PORT=5000
NODE_ENV=development

# Base de datos
MONGODB_URI=mongodb://localhost:27017/journal-check
# O para MongoDB Atlas:
# MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/journal-check

# JWT (cambiar por una clave segura)
JWT_SECRET=mi_clave_secreta_muy_larga_y_segura_123456789

# Frontend
FRONTEND_URL=http://localhost:3000

# Email (opcional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu_email@gmail.com
EMAIL_PASS=tu_password_de_aplicacion
```

### 5. Iniciar la Aplicación

#### Modo Desarrollo (Recomendado)
```bash
# Ejecutar ambos servidores simultáneamente
npm run dev
```

Esto iniciará:
- Backend en `http://localhost:5000`
- Frontend en `http://localhost:3000`

#### Modo Separado
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

### 6. Verificar Instalación

1. **Backend**: Visitar `http://localhost:5000/api/health`
   - Debe mostrar: `{"status":"OK","timestamp":"...","version":"1.0.0"}`

2. **Frontend**: Visitar `http://localhost:3000`
   - Debe mostrar la página de login

3. **Base de datos**: Verificar conexión en los logs del backend
   - Debe mostrar: `✅ Conectado a MongoDB`

## 🔧 Configuración Avanzada

### Configuración de MongoDB

#### Crear Usuario de Base de Datos
```javascript
// Conectar a MongoDB
mongo

// Crear base de datos
use journal-check

// Crear usuario (opcional)
db.createUser({
  user: "journal_user",
  pwd: "password_segura",
  roles: ["readWrite"]
})
```

#### Configuración de Seguridad
```env
# Para producción, usar autenticación
MONGODB_URI=mongodb://usuario:password@localhost:27017/journal-check?authSource=admin
```

### Configuración de Email (Opcional)

#### Gmail
1. Habilitar autenticación de 2 factores
2. Generar contraseña de aplicación
3. Usar la contraseña de aplicación en `EMAIL_PASS`

#### Otros Proveedores
```env
# SendGrid
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASS=tu_api_key

# Mailgun
EMAIL_HOST=smtp.mailgun.org
EMAIL_PORT=587
EMAIL_USER=postmaster@tu-dominio.mailgun.org
EMAIL_PASS=tu_password
```

## 🐛 Solución de Problemas

### Error: "Cannot find module"
```bash
# Limpiar cache y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Error: "MongoDB connection failed"
1. Verificar que MongoDB esté ejecutándose
2. Verificar la cadena de conexión en `.env`
3. Verificar permisos de usuario

### Error: "Port already in use"
```bash
# Encontrar proceso usando el puerto
lsof -ti:5000  # Para puerto 5000
lsof -ti:3000  # Para puerto 3000

# Terminar proceso
kill -9 <PID>
```

### Error: "JWT secret not defined"
1. Verificar que `.env` existe en `backend/`
2. Verificar que `JWT_SECRET` esté definido
3. Reiniciar el servidor

## 📊 Verificación de Funcionalidad

### 1. Crear Usuario Administrador
```bash
# Usar la interfaz web o API
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Admin",
    "email": "admin@journalcheck.com",
    "password": "admin123",
    "rol": "administrador"
  }'
```

### 2. Crear Usuario Evaluador
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Evaluador",
    "email": "evaluador@journalcheck.com",
    "password": "eval123",
    "rol": "evaluador"
  }'
```

### 3. Probar Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@journalcheck.com",
    "password": "admin123"
  }'
```

## 🚀 Despliegue en Producción

### Variables de Producción
```env
NODE_ENV=production
MONGODB_URI=mongodb://usuario:password@host:puerto/database
JWT_SECRET=clave_muy_larga_y_segura_para_produccion
FRONTEND_URL=https://tu-dominio.com
```

### Comandos de Producción
```bash
# Construir frontend
cd frontend
npm run build

# Iniciar backend
cd ../backend
npm start
```

### Con PM2 (Recomendado)
```bash
# Instalar PM2
npm install -g pm2

# Iniciar aplicación
pm2 start backend/server.js --name "journal-check-api"

# Configurar inicio automático
pm2 startup
pm2 save
```

## 📞 Soporte

Si encuentras problemas durante la instalación:

1. **Verificar logs**: Revisar la consola para mensajes de error
2. **Verificar dependencias**: Asegurar que todas las dependencias estén instaladas
3. **Verificar configuración**: Revisar archivos `.env`
4. **Contactar soporte**: Reportar el problema con detalles del error

## ✅ Lista de Verificación

- [ ] Node.js 16+ instalado
- [ ] MongoDB 4.4+ instalado y ejecutándose
- [ ] Repositorio clonado
- [ ] Dependencias instaladas
- [ ] Variables de entorno configuradas
- [ ] Backend ejecutándose en puerto 5000
- [ ] Frontend ejecutándose en puerto 3000
- [ ] Base de datos conectada
- [ ] Usuario administrador creado
- [ ] Login funcionando

¡Felicitaciones! Tu sistema Journal Check está listo para usar. 🎉


