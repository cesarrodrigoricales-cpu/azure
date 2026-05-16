require('dotenv').config()
const express = require('express')
const multer = require('multer')
const app = express()

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')          
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname)  
  }
})

const upload = multer({ storage })

app.use(express.json())
app.use(express.static('public'))
app.use('/uploads', express.static('uploads'))  




app.use('/api/ocr',    require('./routes/ocr'))
app.use('/api/imagen', require('./routes/imagen'))

    app.post('/api/subir', upload.single('imagen'), (req, res) => {
    const imageURL = `http://localhost:3000/uploads/${req.file.filename}`
    res.json({ imageURL })
    })

app.listen(3000, () => console.log('Servidor en http://localhost:3000'))