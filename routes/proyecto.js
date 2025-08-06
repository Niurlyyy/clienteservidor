var express = require('express');
var router = express.Router();
const { Proyecto } = require('../models');

// Mostrar formulario para agregar proyecto
router.get('/nuevo', (req, res) => {
  res.render('nuevoProyecto'); // crea esta vista
});

// Recibir datos del formulario y guardar proyecto
router.post('/nuevo', async (req, res) => {
  const { grupo, titulo, calificacion } = req.body;
  await Proyecto.create({ grupo, titulo, calificacion });
  res.redirect('/proyectos'); // después de grabar redirige a la lista
});

// Mostrar lista de proyectos
router.get('/', async (req, res) => {
  const proyectos = await Proyecto.findAll();
  res.render('listaProyectos', { proyectos }); // crea esta vista también
});

module.exports = router;
