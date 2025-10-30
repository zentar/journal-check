const express = require('express');
const { auth } = require('../middleware/auth');
const Evaluation = require('../models/Evaluation');
const router = express.Router();

// Obtener todas las evaluaciones del usuario
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, estado, search } = req.query;
    const skip = (page - 1) * limit;
    
    let query = { evaluador: req.user._id };
    
    if (estado) {
      query.estado = estado;
    }
    
    if (search) {
      query['revista.nombre'] = { $regex: search, $options: 'i' };
    }

    const evaluations = await Evaluation.find(query)
      .populate('evaluador', 'nombre email')
      .sort({ fechaActualizacion: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Evaluation.countDocuments(query);

    res.json({
      success: true,
      data: {
        evaluations,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total
        }
      }
    });
  } catch (error) {
    console.error('Error obteniendo evaluaciones:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Obtener evaluación por ID
router.get('/:id', auth, async (req, res) => {
  try {
    const evaluation = await Evaluation.findOne({
      _id: req.params.id,
      evaluador: req.user._id
    }).populate('evaluador', 'nombre email');

    if (!evaluation) {
      return res.status(404).json({
        success: false,
        message: 'Evaluación no encontrada'
      });
    }

    res.json({
      success: true,
      data: { evaluation }
    });
  } catch (error) {
    console.error('Error obteniendo evaluación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Crear nueva evaluación
router.post('/', auth, async (req, res) => {
  try {
    const { revista, criterios } = req.body;

    if (!revista || !criterios) {
      return res.status(400).json({
        success: false,
        message: 'Datos de revista y criterios son requeridos'
      });
    }

    const evaluation = new Evaluation({
      revista,
      criterios,
      evaluador: req.user._id
    });

    // Calcular puntuación inicial
    evaluation.calcularPuntuacion();

    await evaluation.save();

    res.status(201).json({
      success: true,
      message: 'Evaluación creada exitosamente',
      data: { evaluation }
    });
  } catch (error) {
    console.error('Error creando evaluación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Actualizar evaluación
router.put('/:id', auth, async (req, res) => {
  try {
    const { revista, criterios, comentariosGenerales, estado } = req.body;

    const evaluation = await Evaluation.findOne({
      _id: req.params.id,
      evaluador: req.user._id
    });

    if (!evaluation) {
      return res.status(404).json({
        success: false,
        message: 'Evaluación no encontrada'
      });
    }

    // Actualizar campos
    if (revista) evaluation.revista = { ...evaluation.revista, ...revista };
    if (criterios) evaluation.criterios = { ...evaluation.criterios, ...criterios };
    if (comentariosGenerales !== undefined) evaluation.comentariosGenerales = comentariosGenerales;
    if (estado) evaluation.estado = estado;

    // Si se marca como completada, actualizar fecha
    if (estado === 'completada' && evaluation.estado !== 'completada') {
      evaluation.fechaCompletada = new Date();
    }

    // Recalcular puntuación
    evaluation.calcularPuntuacion();

    await evaluation.save();

    res.json({
      success: true,
      message: 'Evaluación actualizada exitosamente',
      data: { evaluation }
    });
  } catch (error) {
    console.error('Error actualizando evaluación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Eliminar evaluación
router.delete('/:id', auth, async (req, res) => {
  try {
    const evaluation = await Evaluation.findOneAndDelete({
      _id: req.params.id,
      evaluador: req.user._id
    });

    if (!evaluation) {
      return res.status(404).json({
        success: false,
        message: 'Evaluación no encontrada'
      });
    }

    res.json({
      success: true,
      message: 'Evaluación eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando evaluación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Duplicar evaluación
router.post('/:id/duplicate', auth, async (req, res) => {
  try {
    const originalEvaluation = await Evaluation.findOne({
      _id: req.params.id,
      evaluador: req.user._id
    });

    if (!originalEvaluation) {
      return res.status(404).json({
        success: false,
        message: 'Evaluación no encontrada'
      });
    }

    // Crear copia sin _id y con nuevo nombre
    const duplicatedData = originalEvaluation.toObject();
    delete duplicatedData._id;
    delete duplicatedData.fechaCreacion;
    delete duplicatedData.fechaActualizacion;
    delete duplicatedData.fechaCompletada;
    
    duplicatedData.revista.nombre = `${duplicatedData.revista.nombre} (Copia)`;
    duplicatedData.estado = 'borrador';

    const newEvaluation = new Evaluation(duplicatedData);
    await newEvaluation.save();

    res.status(201).json({
      success: true,
      message: 'Evaluación duplicada exitosamente',
      data: { evaluation: newEvaluation }
    });
  } catch (error) {
    console.error('Error duplicando evaluación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Obtener estadísticas del usuario
router.get('/stats/overview', auth, async (req, res) => {
  try {
    const stats = await Evaluation.aggregate([
      { $match: { evaluador: req.user._id } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          completadas: {
            $sum: { $cond: [{ $eq: ['$estado', 'completada'] }, 1, 0] }
          },
          borradores: {
            $sum: { $cond: [{ $eq: ['$estado', 'borrador'] }, 1, 0] }
          },
          promedioPuntuacion: { $avg: '$puntuacion.total' }
        }
      }
    ]);

    const categoriaStats = await Evaluation.aggregate([
      { $match: { evaluador: req.user._id } },
      {
        $group: {
          _id: null,
          identificacion: { $avg: '$puntuacion.porCategoria.identificacion' },
          accesibilidad: { $avg: '$puntuacion.porCategoria.accesibilidad' },
          calidad: { $avg: '$puntuacion.porCategoria.calidad' },
          consejoEditorial: { $avg: '$puntuacion.porCategoria.consejoEditorial' },
          produccion: { $avg: '$puntuacion.porCategoria.produccion' }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        general: stats[0] || { total: 0, completadas: 0, borradores: 0, promedioPuntuacion: 0 },
        porCategoria: categoriaStats[0] || {
          identificacion: 0,
          accesibilidad: 0,
          calidad: 0,
          consejoEditorial: 0,
          produccion: 0
        }
      }
    });
  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

module.exports = router;


