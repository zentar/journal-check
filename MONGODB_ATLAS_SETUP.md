# Configuración de MongoDB Atlas

## 🗄️ Conexión a MongoDB Atlas

El sistema está configurado para conectarse a tu cluster de MongoDB Atlas:

```
mongodb+srv://robigarci:<db_password>@ta-test.aiagfht.mongodb.net/journal-check?retryWrites=true&w=majority&appName=TA-test
```

## 🔧 Pasos para Configurar

### 1. Configurar la Contraseña

1. **Edita el archivo de configuración:**
   ```bash
   cp backend/mongodb-atlas.env backend/.env
   nano backend/.env
   ```

2. **Reemplaza `<db_password>` con tu contraseña real:**
   ```env
   MONGODB_URI=mongodb+srv://robigarci:TU_PASSWORD_REAL@ta-test.aiagfht.mongodb.net/journal-check?retryWrites=true&w=majority&appName=TA-test
   ```

### 2. Configurar Acceso en MongoDB Atlas

1. **Ve a tu cluster en MongoDB Atlas**
2. **Configura el acceso de red:**
   - Ve a "Network Access"
   - Agrega tu IP actual o usa `0.0.0.0/0` para permitir acceso desde cualquier lugar
3. **Verifica el usuario de base de datos:**
   - Ve a "Database Access"
   - Asegúrate de que el usuario `robigarci` tenga permisos de lectura y escritura

### 3. Iniciar el Sistema

```bash
# Opción 1: Usar el script automático
./start-atlas.sh

# Opción 2: Iniciar manualmente
cd backend
npm install
npm run dev
```

## 🔍 Verificar la Conexión

### 1. Verificar en el Log del Servidor

Cuando inicies el servidor, deberías ver:
```
✅ Conectado a MongoDB Atlas
```

### 2. Verificar en MongoDB Atlas

1. Ve a tu cluster en MongoDB Atlas
2. Haz clic en "Browse Collections"
3. Deberías ver la base de datos `journal-check` con las colecciones:
   - `users`
   - `evaluations`

## 🛠️ Solución de Problemas

### Error: "Authentication failed"

**Causa:** Contraseña incorrecta o usuario no existe
**Solución:**
1. Verifica la contraseña en el archivo `.env`
2. Verifica que el usuario `robigarci` existe en MongoDB Atlas
3. Verifica que el usuario tiene permisos de lectura y escritura

### Error: "Network access denied"

**Causa:** Tu IP no está en la lista de acceso
**Solución:**
1. Ve a "Network Access" en MongoDB Atlas
2. Agrega tu IP actual
3. O temporalmente usa `0.0.0.0/0` (menos seguro)

### Error: "Database not found"

**Causa:** La base de datos no existe
**Solución:**
1. La base de datos se creará automáticamente cuando se conecte
2. O crea manualmente la base de datos `journal-check` en MongoDB Atlas

## 📊 Estructura de la Base de Datos

### Colección: `users`
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (hasheada),
  role: String ('evaluator' | 'admin'),
  createdAt: Date
}
```

### Colección: `evaluations`
```javascript
{
  _id: ObjectId,
  revista: {
    nombre: String,
    issn: String,
    url: String,
    editor: String,
    pais: String,
    area: String
  },
  criterios: {
    // 81 criterios completos
    latindex_1_1: { respuesta, comentarios, evidencia, indicadores, descripcion },
    // ... todos los criterios
  },
  evaluador: ObjectId (ref: 'User'),
  fechaCreacion: Date,
  fechaActualizacion: Date,
  estado: String,
  puntuacion: {
    total: Number,
    porCategoria: Object,
    porOrganizacion: Object
  }
}
```

## 🔒 Seguridad

### Recomendaciones de Seguridad

1. **Nunca commitees el archivo `.env`** (está en `.gitignore`)
2. **Usa contraseñas fuertes** para el usuario de base de datos
3. **Restringe el acceso de red** a IPs específicas en producción
4. **Rota las contraseñas** regularmente
5. **Usa variables de entorno** en producción

### Variables de Entorno para Producción

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://robigarci:TU_PASSWORD_SEGURA@ta-test.aiagfht.mongodb.net/journal-check?retryWrites=true&w=majority&appName=TA-test
JWT_SECRET=clave_secreta_muy_larga_y_segura_para_produccion
FRONTEND_URL=https://tu-dominio.com
```

## 📈 Monitoreo

### Métricas Disponibles

1. **Conexiones activas** en MongoDB Atlas
2. **Operaciones por segundo** en el dashboard
3. **Uso de almacenamiento** en la base de datos
4. **Logs de aplicación** en el servidor

### Alertas Recomendadas

1. **Alto uso de CPU** (>80%)
2. **Muchas conexiones** (>100)
3. **Alto uso de memoria** (>80%)
4. **Errores de conexión** frecuentes

---

**¡Tu sistema está listo para usar MongoDB Atlas!** 🚀


