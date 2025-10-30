const mongoose = require('mongoose');

// Esquema para criterios de evaluación completos
const criteriaSchema = new mongoose.Schema({
  // LATINDEX - 38 CARACTERÍSTICAS BÁSICAS Y COMPLEMENTARIAS
  
  // 1. IDENTIFICACIÓN (6 características)
  latindex_1_1: { // Responsables editoriales: nombres visibles y completos del equipo editorial
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_1_2: { // ISSN
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_1_3: { // Título de la revista
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_1_4: { // Institución editora
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_1_5: { // País de edición
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_1_6: { // Sitio web institucional
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // 2. POLÍTICAS EDITORIALES (8 características)
  latindex_2_1: { // Datos editoriales
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_2_2: { // Consejo editorial
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_2_3: { // Políticas editoriales
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_2_4: { // Proceso de arbitraje
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_2_5: { // Política de acceso abierto
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_2_6: { // Política de derechos de autor
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_2_7: { // Política de plagio
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_2_8: { // Política de conflictos de interés
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // 3. CONTENIDO (6 características)
  latindex_3_1: { // Originalidad y relevancia
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_3_2: { // Diversidad de autores
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_3_3: { // Diversidad geográfica
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_3_4: { // Diversidad institucional
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_3_5: { // Diversidad temática
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_3_6: { // Calidad de los resúmenes
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // 4. PERIODICIDAD (4 características)
  latindex_4_1: { // Generación continua de contenidos
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_4_2: { // Regularidad en la publicación
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_4_3: { // Número mínimo de artículos
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_4_4: { // Fechas de publicación
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // 5. VISIBILIDAD E IMPACTO (14 características)
  latindex_5_1: { // Presencia en bases de datos
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_2: { // Presencia en directorios
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_3: { // Presencia en índices
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_4: { // Presencia en repositorios
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_5: { // Presencia en redes sociales
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_6: { // Presencia en buscadores
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_7: { // Presencia en catálogos
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_8: { // Presencia en portales
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_9: { // Presencia en sistemas
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_10: { // Presencia en plataformas
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_11: { // Presencia en servicios
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_12: { // Presencia en herramientas
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_13: { // Presencia en aplicaciones
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  latindex_5_14: { // Presencia en interfaces
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // DOAJ - CRITERIOS DE ACCESO ABIERTO Y CALIDAD EDITORIAL
  
  // 1. ACCESO ABIERTO (4 criterios)
  doaj_1_1: { // Acceso abierto sin restricciones
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  doaj_1_2: { // Política de acceso abierto
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  doaj_1_3: { // Licencia de acceso abierto
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  doaj_1_4: { // Archivo de acceso abierto
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // 2. REVISIÓN POR PARES (3 criterios)
  doaj_2_1: { // Proceso de revisión por pares documentado
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  doaj_2_2: { // Política de revisión por pares
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  doaj_2_3: { // Calidad de la revisión por pares
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // 3. PRESERVACIÓN DIGITAL (2 criterios)
  doaj_3_1: { // Preservación digital
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  doaj_3_2: { // Política de preservación
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // 4. METADATOS Y DERECHOS (4 criterios)
  doaj_4_1: { // Metadatos completos
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  doaj_4_2: { // Metadatos estructurados
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  doaj_4_3: { // Identificación y derechos de autor
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  doaj_4_4: { // Política de derechos de autor
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // SCIELO - CRITERIOS CIENTÍFICOS, EDITORIALES, TÉCNICOS Y DE IMPACTO
  
  // 1. CRITERIOS CIENTÍFICOS (6 criterios)
  scielo_1_1: { // Originalidad científica
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_1_2: { // Relevancia científica
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_1_3: { // Calidad metodológica
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_1_4: { // Rigor científico
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_1_5: { // Contribución al conocimiento
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_1_6: { // Innovación científica
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // 2. CRITERIOS EDITORIALES (8 criterios)
  scielo_2_1: { // Consejo editorial reconocido
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_2_2: { // Diversidad del consejo editorial
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_2_3: { // Políticas editoriales claras
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_2_4: { // Procedimientos de arbitraje
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_2_5: { // Política de acceso abierto
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_2_6: { // Política de derechos de autor
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_2_7: { // Política de plagio
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_2_8: { // Política de conflictos de interés
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // 3. CRITERIOS TÉCNICOS (6 criterios)
  scielo_3_1: { // Plataforma web estable
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_3_2: { // Metadatos completos
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_3_3: { // Metadatos estructurados
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_3_4: { // Preservación digital
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_3_5: { // Accesibilidad web
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_3_6: { // Interoperabilidad
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // 4. CRITERIOS DE IMPACTO (6 criterios)
  scielo_4_1: { // Visibilidad internacional
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_4_2: { // Diversidad de autores
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_4_3: { // Relevancia temática
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_4_4: { // Arbitraje especializado
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_4_5: { // Periodicidad regular
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_4_6: { // Número mínimo de artículos
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },

  // 5. CRITERIOS DE GESTIÓN (4 criterios)
  scielo_5_1: { // Procedimientos de publicación
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_5_2: { // Gestión editorial
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_5_3: { // Indicadores bibliométricos
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  },
  scielo_5_4: { // Impacto científico
    respuesta: { type: String, enum: ['Sí', 'No', 'Parcial'], required: true },
    comentarios: String,
    evidencia: String,
    indicadores: [String],
    descripcion: String
  }
});

const evaluationSchema = new mongoose.Schema({
  // Información básica de la revista
  revista: {
    nombre: { type: String, required: true, trim: true },
    issn: { type: String, trim: true },
    url: { type: String, trim: true },
    editor: { type: String, trim: true },
    pais: { type: String, trim: true },
    area: { type: String, trim: true }
  },
  
  // Evaluador
  evaluador: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Criterios de evaluación
  criterios: {
    type: criteriaSchema,
    required: true
  },
  
  // Metadatos
  estado: {
    type: String,
    enum: ['borrador', 'completada', 'revisada'],
    default: 'borrador'
  },
  
  fechaCreacion: {
    type: Date,
    default: Date.now
  },
  
  fechaActualizacion: {
    type: Date,
    default: Date.now
  },
  
  fechaCompletada: {
    type: Date
  },
  
  // Puntuación calculada
  puntuacion: {
    total: { type: Number, default: 0 },
    porOrganizacion: {
      latindex: { type: Number, default: 0 },
      doaj: { type: Number, default: 0 },
      scielo: { type: Number, default: 0 }
    },
    porCategoria: {
      // Latindex
      latindex_identificacion: { type: Number, default: 0 },
      latindex_politicas: { type: Number, default: 0 },
      latindex_contenido: { type: Number, default: 0 },
      latindex_periodicidad: { type: Number, default: 0 },
      latindex_visibilidad: { type: Number, default: 0 },
      // DOAJ
      doaj_acceso: { type: Number, default: 0 },
      doaj_revision: { type: Number, default: 0 },
      doaj_preservacion: { type: Number, default: 0 },
      doaj_metadatos: { type: Number, default: 0 },
      // SciELO
      scielo_cientificos: { type: Number, default: 0 },
      scielo_editoriales: { type: Number, default: 0 },
      scielo_tecnicos: { type: Number, default: 0 },
      scielo_impacto: { type: Number, default: 0 },
      scielo_gestion: { type: Number, default: 0 }
    }
  },
  
  // Comentarios generales
  comentariosGenerales: String,
  
  // Archivos adjuntos
  archivos: [{
    nombre: String,
    url: String,
    tipo: String,
    fechaSubida: { type: Date, default: Date.now }
  }]
});

// Middleware para actualizar fecha de modificación
evaluationSchema.pre('save', function(next) {
  this.fechaActualizacion = new Date();
  next();
});

// Método para calcular puntuación
evaluationSchema.methods.calcularPuntuacion = function() {
  const criterios = this.criterios;
  
  // Definir categorías por organización
  const categorias = {
    // Latindex (38 criterios)
    latindex_identificacion: ['latindex_1_1', 'latindex_1_2', 'latindex_1_3', 'latindex_1_4', 'latindex_1_5', 'latindex_1_6'],
    latindex_politicas: ['latindex_2_1', 'latindex_2_2', 'latindex_2_3', 'latindex_2_4', 'latindex_2_5', 'latindex_2_6', 'latindex_2_7', 'latindex_2_8'],
    latindex_contenido: ['latindex_3_1', 'latindex_3_2', 'latindex_3_3', 'latindex_3_4', 'latindex_3_5', 'latindex_3_6'],
    latindex_periodicidad: ['latindex_4_1', 'latindex_4_2', 'latindex_4_3', 'latindex_4_4'],
    latindex_visibilidad: ['latindex_5_1', 'latindex_5_2', 'latindex_5_3', 'latindex_5_4', 'latindex_5_5', 'latindex_5_6', 'latindex_5_7', 'latindex_5_8', 'latindex_5_9', 'latindex_5_10', 'latindex_5_11', 'latindex_5_12', 'latindex_5_13', 'latindex_5_14'],
    
    // DOAJ (13 criterios)
    doaj_acceso: ['doaj_1_1', 'doaj_1_2', 'doaj_1_3', 'doaj_1_4'],
    doaj_revision: ['doaj_2_1', 'doaj_2_2', 'doaj_2_3'],
    doaj_preservacion: ['doaj_3_1', 'doaj_3_2'],
    doaj_metadatos: ['doaj_4_1', 'doaj_4_2', 'doaj_4_3', 'doaj_4_4'],
    
    // SciELO (30 criterios)
    scielo_cientificos: ['scielo_1_1', 'scielo_1_2', 'scielo_1_3', 'scielo_1_4', 'scielo_1_5', 'scielo_1_6'],
    scielo_editoriales: ['scielo_2_1', 'scielo_2_2', 'scielo_2_3', 'scielo_2_4', 'scielo_2_5', 'scielo_2_6', 'scielo_2_7', 'scielo_2_8'],
    scielo_tecnicos: ['scielo_3_1', 'scielo_3_2', 'scielo_3_3', 'scielo_3_4', 'scielo_3_5', 'scielo_3_6'],
    scielo_impacto: ['scielo_4_1', 'scielo_4_2', 'scielo_4_3', 'scielo_4_4', 'scielo_4_5', 'scielo_4_6'],
    scielo_gestion: ['scielo_5_1', 'scielo_5_2', 'scielo_5_3', 'scielo_5_4']
  };
  
  // Definir organizaciones
  const organizaciones = {
    latindex: ['latindex_identificacion', 'latindex_politicas', 'latindex_contenido', 'latindex_periodicidad', 'latindex_visibilidad'],
    doaj: ['doaj_acceso', 'doaj_revision', 'doaj_preservacion', 'doaj_metadatos'],
    scielo: ['scielo_cientificos', 'scielo_editoriales', 'scielo_tecnicos', 'scielo_impacto', 'scielo_gestion']
  };
  
  let totalPuntos = 0;
  let totalCriterios = 0;
  const puntuacionPorCategoria = {};
  const puntuacionPorOrganizacion = {};
  
  // Calcular puntuación por categoría
  Object.keys(categorias).forEach(categoria => {
    let puntosCategoria = 0;
    let criteriosCategoria = 0;
    
    categorias[categoria].forEach(criterio => {
      if (criterios[criterio] && criterios[criterio].respuesta) {
        criteriosCategoria++;
        totalCriterios++;
        
        switch (criterios[criterio].respuesta) {
          case 'Sí':
            puntosCategoria += 3;
            totalPuntos += 3;
            break;
          case 'Parcial':
            puntosCategoria += 1;
            totalPuntos += 1;
            break;
          case 'No':
            puntosCategoria += 0;
            totalPuntos += 0;
            break;
        }
      }
    });
    
    puntuacionPorCategoria[categoria] = criteriosCategoria > 0 ? 
      Math.round((puntosCategoria / (criteriosCategoria * 3)) * 100) : 0;
  });
  
  // Calcular puntuación por organización
  Object.keys(organizaciones).forEach(org => {
    let puntosOrg = 0;
    let criteriosOrg = 0;
    
    organizaciones[org].forEach(categoria => {
      const criteriosCategoria = categorias[categoria];
      criteriosCategoria.forEach(criterio => {
        if (criterios[criterio] && criterios[criterio].respuesta) {
          criteriosOrg++;
          switch (criterios[criterio].respuesta) {
            case 'Sí':
              puntosOrg += 3;
              break;
            case 'Parcial':
              puntosOrg += 1;
              break;
            case 'No':
              puntosOrg += 0;
              break;
          }
        }
      });
    });
    
    puntuacionPorOrganizacion[org] = criteriosOrg > 0 ? 
      Math.round((puntosOrg / (criteriosOrg * 3)) * 100) : 0;
  });
  
  this.puntuacion.total = totalCriterios > 0 ? Math.round((totalPuntos / (totalCriterios * 3)) * 100) : 0;
  this.puntuacion.porCategoria = puntuacionPorCategoria;
  this.puntuacion.porOrganizacion = puntuacionPorOrganizacion;
  
  return this.puntuacion;
};

module.exports = mongoose.model('Evaluation', evaluationSchema);
