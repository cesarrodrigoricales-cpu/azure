const express = require('express')
const router = express.Router()
const { analizarImagen } = require('../services/imagen')

router.post('/analizar', async (req, res) => {
  try {
    const { imageURL } = req.body
    const resultado = await analizarImagen(imageURL)
    res.json(resultado)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router