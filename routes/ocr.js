const express = require('express')
const router = express.Router()
const  leerTexto  = require('../services/ocr')

router.post('/leer', async (req, res) => {
  try {
    const { imageURL } = req.body
    const texto = await leerTexto(imageURL)
    res.json({ texto })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router