require('dotenv').config()

const suscriptionKey = process.env.AZURE_KEY
const endpoint = process.env.AZURE_ENDPOINT
const url = `${endpoint}/vision/v3.2/analyze?visualFeatures=Categories,Description,Color`

async function analizarImagen(imageURL) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      "Ocp-Apim-Subscription-Key": suscriptionKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ url: imageURL })
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(`Error en: ${errorData.error.message}`)
  }

  const data = await response.json()

  return {
    descripcion: data.description.captions[0].text,
    confianza: `${(data.description.captions[0].confidence * 100).toFixed(2)}%`,
    etiquetas: data.description.tags
  }
}

module.exports = { analizarImagen }