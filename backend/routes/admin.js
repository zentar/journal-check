const express = require('express');
const { adminAuth } = require('../middleware/auth');
const User = require('../models/User');
const Evaluation = require('../models/Evaluation');
const router = express.Router();

// Obtener todos los usuarios
router.get('/users', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, search, rol } = req.query;
    const skip = (page - 1) * limit;
    
    let query = {};
    
    if (search) {
      query.$or = [
        { nombre: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (rol) {
      query.rol = rol;
    }

    const users = await User.find(query)
      .select('-password')
      .sort({ fechaCreacion: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total
        }
      }
    });
  } catch (error) {
    console.error('Error obteniendo usuarios:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Obtener todas las evaluaciones (administradores)
router.get('/evaluations', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, estado, search, evaluador } = req.query;
    const skip = (page - 1) * limit;
    
    let query = {};
    
    if (estado) {
      query.estado = estado;
    }
    
    if (search) {
      query['revista.nombre'] = { $regex: search, $options: 'i' };
    }
    
    if (evaluador) {
      query.evaluador = evaluador;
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

// Crear usuario (administradores)
router.post('/users', adminAuth, async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nombre, email y contraseña son requeridos'
      });
    }

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'El usuario ya existe con este email'
      });
    }

    const user = new User({
      nombre,
      email,
      password,
      rol: rol || 'evaluador'
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: 'Usuario creado exitosamente',
      data: {
        user: {
          id: user._id,
          nombre: user.nombre,
          email: user.email,
          rol: user.rol,
          activo: user.activo
        }
      }
    });
  } catch (error) {
    console.error('Error creando usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Actualizar usuario
router.put('/users/:id', adminAuth, async (req, res) => {
  try {
    const { nombre, email, rol, activo } = req.body;
    const updates = {};

    if (nombre) updates.nombre = nombre;
    if (email) {
      // Verificar si el email ya existe
      const existingUser = await User.findOne({ email, _id: { $ne: req.params.id } });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'El email ya está en uso por otro usuario'
        });
      }
      updates.email = email;
    }
    if (rol) updates.rol = rol;
    if (activo !== undefined) updates.activo = activo;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, select: '-password' }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Usuario actualizado exitosamente',
      data: { user }
    });
  } catch (error) {
    console.error('Error actualizando usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Eliminar usuario
router.delete('/users/:id', adminAuth, async (req, res) => {
  try {
    // Verificar si el usuario tiene evaluaciones
    const evaluationsCount = await Evaluation.countDocuments({ evaluador: req.params.id });
    
    if (evaluationsCount > 0) {
      return res.status(400).json({
        success: false,
        message: 'No se puede eliminar el usuario porque tiene evaluaciones asociadas'
      });
    }

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Usuario eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Obtener estadísticas generales del sistema
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ activo: true });
    const totalEvaluations = await Evaluation.countDocuments();
    const completedEvaluations = await Evaluation.countDocuments({ estado: 'completada' });

    const averageScore = await Evaluation.aggregate([
      { $group: { _id: null, promedio: { $avg: '$puntuacion.total' } } }
    ]);

    const evaluationsByMonth = await Evaluation.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$fechaCreacion' },
            month: { $month: '$fechaCreacion' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    const topEvaluators = await Evaluation.aggregate([
      {
        $group: {
          _id: '$evaluador',
          totalEvaluations: { $sum: 1 },
          averageScore: { $avg: '$puntuacion.total' }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'evaluator'
        }
      },
      {
        $unwind: '$evaluator'
      },
      {
        $project: {
          nombre: '$evaluator.nombre',
          email: '$evaluator.email',
          totalEvaluations: 1,
          averageScore: 1
        }
      },
      { $sort: { totalEvaluations: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      data: {
        general: {
          totalUsers,
          activeUsers,
          totalEvaluations,
          completedEvaluations,
          averageScore: averageScore[0]?.promedio || 0
        },
        evaluationsByMonth,
        topEvaluators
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

// Exportar todas las evaluaciones
router.get('/export/evaluations', adminAuth, async (req, res) => {
  try {
    const evaluations = await Evaluation.find()
      .populate('evaluador', 'nombre email')
      .sort({ fechaActualizacion: -1 });

    res.json({
      success: true,
      data: { evaluations }
    });
  } catch (error) {
    console.error('Error exportando evaluaciones:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Importar evaluaciones
router.post('/import/evaluations', adminAuth, async (req, res) => {
  try {
    const { evaluations } = req.body;

    if (!Array.isArray(evaluations)) {
      return res.status(400).json({
        success: false,
        message: 'Los datos deben ser un array de evaluaciones'
      });
    }

    const importedEvaluations = [];
    const errors = [];

    for (let i = 0; i < evaluations.length; i++) {
      try {
        const evaluationData = evaluations[i];
        
        // Verificar que el evaluador existe
        const evaluador = await User.findById(evaluationData.evaluador);
        if (!evaluador) {
          errors.push(`Fila ${i + 1}: Evaluador no encontrado`);
          continue;
        }

        const evaluation = new Evaluation(evaluationData);
        await evaluation.save();
        importedEvaluations.push(evaluation);
      } catch (error) {
        errors.push(`Fila ${i + 1}: ${error.message}`);
      }
    }

    res.json({
      success: true,
      message: `Importación completada. ${importedEvaluations.length} evaluaciones importadas exitosamente`,
      data: {
        imported: importedEvaluations.length,
        errors: errors.length,
        errorDetails: errors
      }
    });
  } catch (error) {
    console.error('Error importando evaluaciones:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

module.exports = router;


