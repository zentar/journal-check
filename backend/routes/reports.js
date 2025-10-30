const express = require('express');
const { auth, adminAuth } = require('../middleware/auth');
const Evaluation = require('../models/Evaluation');
const User = require('../models/User');
const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');
const router = express.Router();

// Generar reporte PDF de evaluación individual
router.get('/pdf/:id', auth, async (req, res) => {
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

    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="evaluacion-${evaluation.revista.nombre.replace(/\s+/g, '-')}.pdf"`);
    
    doc.pipe(res);

    // Encabezado
    doc.fontSize(20).text('Reporte de Evaluación de Revista Científica', 50, 50);
    doc.fontSize(12).text(`Generado el: ${new Date().toLocaleDateString('es-ES')}`, 50, 80);
    doc.text(`Evaluador: ${evaluation.evaluador.nombre}`, 50, 100);

    // Información de la revista
    doc.fontSize(16).text('Información de la Revista', 50, 130);
    doc.fontSize(10);
    doc.text(`Nombre: ${evaluation.revista.nombre}`, 50, 160);
    doc.text(`ISSN: ${evaluation.revista.issn || 'No especificado'}`, 50, 180);
    doc.text(`URL: ${evaluation.revista.url || 'No especificado'}`, 50, 200);
    doc.text(`Editor: ${evaluation.revista.editor || 'No especificado'}`, 50, 220);
    doc.text(`País: ${evaluation.revista.pais || 'No especificado'}`, 50, 240);
    doc.text(`Área: ${evaluation.revista.area || 'No especificado'}`, 50, 260);

    // Puntuación general
    doc.fontSize(14).text('Puntuación General', 50, 300);
    doc.fontSize(12).text(`Puntuación Total: ${evaluation.puntuacion.total}%`, 50, 320);
    
    // Puntuación por organización
    doc.text('Puntuación por Organización:', 50, 350);
    const organizaciones = evaluation.puntuacion.porOrganizacion;
    let yPos = 380;
    
    Object.entries(organizaciones).forEach(([org, score]) => {
      doc.text(`• ${org.toUpperCase()}: ${Math.round(score)}%`, 70, yPos);
      yPos += 20;
    });
    
    // Puntuación por categorías
    doc.text('Puntuación por Categorías:', 50, yPos + 20);
    yPos += 50;
    
    const categorias = Object.keys(evaluation.puntuacion.porCategoria);
    categorias.forEach(categoria => {
      const score = evaluation.puntuacion.porCategoria[categoria];
      doc.text(`• ${categoria.replace(/_/g, ' ')}: ${Math.round(score)}%`, 70, yPos);
      yPos += 20;
    });


    // Criterios detallados
    doc.addPage();
    doc.fontSize(16).text('Criterios de Evaluación Detallados', 50, 50);
    
    // Generar criterios dinámicamente basados en los datos de la evaluación
    const criterios = [];
    
    // Agrupar criterios por organización
    const criteriosPorOrg = {
      'LATINDEX': [],
      'DOAJ': [],
      'SCIELO': []
    };
    
    Object.keys(evaluation.criterios).forEach(key => {
      const criterio = evaluation.criterios[key];
      if (criterio && criterio.respuesta) {
        if (key.startsWith('latindex_')) {
          criteriosPorOrg.LATINDEX.push({
            nombre: criterio.descripcion || key,
            campo: key,
            respuesta: criterio.respuesta,
            comentarios: criterio.comentarios
          });
        } else if (key.startsWith('doaj_')) {
          criteriosPorOrg.DOAJ.push({
            nombre: criterio.descripcion || key,
            campo: key,
            respuesta: criterio.respuesta,
            comentarios: criterio.comentarios
          });
        } else if (key.startsWith('scielo_')) {
          criteriosPorOrg.SCIELO.push({
            nombre: criterio.descripcion || key,
            campo: key,
            respuesta: criterio.respuesta,
            comentarios: criterio.comentarios
          });
        }
      }
    });
    
    // Convertir a formato de criterios
    Object.entries(criteriosPorOrg).forEach(([org, items]) => {
      if (items.length > 0) {
        criterios.push({
          categoria: org,
          items: items
        });
      }
    });

    yPos = 80;
    criterios.forEach(categoria => {
      doc.fontSize(12).text(categoria.categoria, 50, yPos, { underline: true });
      yPos += 20;
      
      categoria.items.forEach(item => {
        const criterio = evaluation.criterios[item.campo];
        if (criterio) {
          doc.fontSize(10).text(`• ${item.nombre}: ${criterio.respuesta}`, 70, yPos);
          if (criterio.comentarios) {
            doc.text(`  Comentarios: ${criterio.comentarios}`, 90, yPos + 15);
            yPos += 15;
          }
          yPos += 20;
        }
      });
      yPos += 10;
    });

    // Comentarios generales
    if (evaluation.comentariosGenerales) {
      doc.addPage();
      doc.fontSize(14).text('Comentarios Generales', 50, 50);
      doc.fontSize(10).text(evaluation.comentariosGenerales, 50, 80, { width: 500 });
    }

    doc.end();
  } catch (error) {
    console.error('Error generando PDF:', error);
    res.status(500).json({
      success: false,
      message: 'Error generando reporte PDF'
    });
  }
});

// Generar reporte Excel de múltiples evaluaciones
router.get('/excel', auth, async (req, res) => {
  try {
    const { evaluacionIds } = req.query;
    let query = { evaluador: req.user._id };
    
    if (evaluacionIds) {
      query._id = { $in: evaluacionIds.split(',') };
    }

    const evaluations = await Evaluation.find(query)
      .populate('evaluador', 'nombre email')
      .sort({ fechaActualizacion: -1 });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Evaluaciones');

    // Encabezados dinámicos
    const headers = [
      { header: 'Revista', key: 'revista', width: 30 },
      { header: 'ISSN', key: 'issn', width: 15 },
      { header: 'Evaluador', key: 'evaluador', width: 25 },
      { header: 'Estado', key: 'estado', width: 15 },
      { header: 'Puntuación Total', key: 'puntuacionTotal', width: 15 },
      { header: 'LATINDEX', key: 'latindex', width: 15 },
      { header: 'DOAJ', key: 'doaj', width: 15 },
      { header: 'SCIELO', key: 'scielo', width: 15 },
      { header: 'Fecha Creación', key: 'fechaCreacion', width: 15 }
    ];
    
    // Agregar columnas dinámicas para categorías
    const categorias = Object.keys(evaluations[0]?.puntuacion?.porCategoria || {});
    categorias.forEach(categoria => {
      headers.push({
        header: categoria.replace(/_/g, ' ').toUpperCase(),
        key: categoria,
        width: 15
      });
    });
    
    worksheet.columns = headers;

    // Datos
    evaluations.forEach(evaluation => {
      const rowData = {
        revista: evaluation.revista.nombre,
        issn: evaluation.revista.issn || '',
        evaluador: evaluation.evaluador.nombre,
        estado: evaluation.estado,
        puntuacionTotal: evaluation.puntuacion.total,
        latindex: evaluation.puntuacion.porOrganizacion.latindex,
        doaj: evaluation.puntuacion.porOrganizacion.doaj,
        scielo: evaluation.puntuacion.porOrganizacion.scielo,
        fechaCreacion: evaluation.fechaCreacion.toLocaleDateString('es-ES')
      };
      
      // Agregar datos de categorías dinámicamente
      categorias.forEach(categoria => {
        rowData[categoria] = evaluation.puntuacion.porCategoria[categoria] || 0;
      });
      
      worksheet.addRow(rowData);
    });

    // Estilos
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE0E0E0' }
    };

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="evaluaciones-revistas.xlsx"');
    
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error('Error generando Excel:', error);
    res.status(500).json({
      success: false,
      message: 'Error generando reporte Excel'
    });
  }
});

// Generar reporte estadístico general (solo administradores)
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const stats = await Evaluation.aggregate([
      {
        $group: {
          _id: null,
          totalEvaluaciones: { $sum: 1 },
          evaluacionesCompletadas: {
            $sum: { $cond: [{ $eq: ['$estado', 'completada'] }, 1, 0] }
          },
          promedioPuntuacion: { $avg: '$puntuacion.total' },
          puntuacionMaxima: { $max: '$puntuacion.total' },
          puntuacionMinima: { $min: '$puntuacion.total' }
        }
      }
    ]);

    const categoriaStats = await Evaluation.aggregate([
      {
        $group: {
          _id: null,
          latindex: { $avg: '$puntuacion.porOrganizacion.latindex' },
          doaj: { $avg: '$puntuacion.porOrganizacion.doaj' },
          scielo: { $avg: '$puntuacion.porOrganizacion.scielo' }
        }
      }
    ]);

    const evaluadoresStats = await Evaluation.aggregate([
      {
        $group: {
          _id: '$evaluador',
          totalEvaluaciones: { $sum: 1 },
          promedioPuntuacion: { $avg: '$puntuacion.total' }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'evaluador'
        }
      },
      {
        $unwind: '$evaluador'
      },
      {
        $project: {
          nombre: '$evaluador.nombre',
          email: '$evaluador.email',
          totalEvaluaciones: 1,
          promedioPuntuacion: 1
        }
      },
      { $sort: { totalEvaluaciones: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        general: stats[0] || {
          totalEvaluaciones: 0,
          evaluacionesCompletadas: 0,
          promedioPuntuacion: 0,
          puntuacionMaxima: 0,
          puntuacionMinima: 0
        },
        porOrganizacion: categoriaStats[0] || {
          latindex: 0,
          doaj: 0,
          scielo: 0
        },
        porEvaluador: evaluadoresStats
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
