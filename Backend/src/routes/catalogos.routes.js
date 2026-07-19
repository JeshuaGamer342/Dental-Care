const express = require('express');
const { MOTIVOS_CITA, OPCIONES_DENTISTA } = require('../constants/citasCatalog');

const router = express.Router();

router.get('/citas-options', (_req, res) => {
  return res.json({
    motivos: MOTIVOS_CITA,
    opcionesDentista: OPCIONES_DENTISTA
  });
});

router.get('/motivos', (_req, res) => {
  return res.json({ motivos: MOTIVOS_CITA });
});

module.exports = router;
