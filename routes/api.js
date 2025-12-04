const express = require('express');
const router = express.Router();
const { suscriptores, intereses, suscriptor_inter } = require('../models');
const { Op } = require('sequelize');

router.get('/suscriptores', async (req, res) => {
  try {
    const data = await suscriptores.findAll({
      include: [{ model: intereses, as: 'intereses' }]
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/suscriptores/:id', async (req, res) => {
  try {
    const data = await suscriptores.findByPk(req.params.id, {
      include: [{ model: intereses, as: 'intereses' }]
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/suscriptores/fechas/:inicio/:fin', async (req, res) => {
  try {
    const data = await suscriptores.findAll({
      where: {
        fecha_registro: {
          [Op.between]: [req.params.inicio, req.params.fin]
        }
      },
      include: [{ model: intereses, as: 'intereses' }]
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/suscriptores', async (req, res) => {
  try {
    const { nombre, email, intereses_ids } = req.body;
    
    const nuevoSuscriptor = await suscriptores.create({
      nombre,
      email,
      fecha_registro: new Date()
    });

    if (intereses_ids && intereses_ids.length > 0) {
      const db = require('../models');
      const queryInterface = db.sequelize.getQueryInterface();
      
      const relaciones = intereses_ids.map(id => ({
        suscriptores_id: nuevoSuscriptor.id,
        intereses_id: id,
        createdAt: new Date(),
        updatedAt: new Date()
      }));
      
      await queryInterface.bulkInsert('suscriptor_inters', relaciones);
    }

    const result = await suscriptores.findByPk(nuevoSuscriptor.id, {
      include: [{ model: intereses, as: 'intereses' }]
    });

    res.json(result);
  } catch (error) {
    console.error('Error completo:', error);
    res.status(500).json({ error: error.message });
  }
});

router.get('/intereses', async (req, res) => {
  try {
    const data = await intereses.findAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;