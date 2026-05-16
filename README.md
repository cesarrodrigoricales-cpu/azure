# Azureia 🔍

Aplicación web para analizar imágenes usando **Azure Computer Vision**. Permite describir imágenes, detectar objetos y leer texto (OCR) a través de una interfaz sencilla.

---

## Estructura del proyecto

```
azureia/
├── public/
│   ├── index.html       # Interfaz de usuario
│   ├── script.js        # Lógica del frontend
│   └── styles.css       # Estilos
├── routes/
│   ├── imagen.js        # Ruta POST /api/imagen/analizar
│   └── ocr.js           # Ruta POST /api/ocr/leer
├── services/
│   ├── imagen.js        # Llama a Azure para describir imágenes
│   └── ocr.js           # Llama a Azure para leer texto (OCR)
├── .env                 # Variables de entorno (no subir a git)
├── .env.example         # Plantilla de variables de entorno
├── server.js            # Servidor Express
└── package.json
```

---

## Requisitos

- Node.js 18+
- Cuenta de Azure con el servicio **Computer Vision** activo

---

## Instalación

```bash
# 1. Clona el repositorio
git clone https://github.com/tu-usuario/azureia.git
cd azureia

# 2. Instala las dependencias
npm install

# 3. Configura las variables de entorno
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de Azure:

```env
AZURE_KEY=tu_clave_aqui
AZURE_ENDPOINT=https://tu-recurso.cognitiveservices.azure.com
```

---

## Uso

```bash
node server.js
```

Abre tu navegador en [http://localhost:3000](http://localhost:3000).

---

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/imagen/analizar` | Describe una imagen y devuelve etiquetas |
| `POST` | `/api/ocr/leer` | Extrae el texto visible en una imagen |
| `POST` | `/api/subir` | Sube una imagen local al servidor |

Todos los endpoints reciben un JSON con `{ "imageURL": "https://..." }`.

### Ejemplo de respuesta — Analizar imagen

```json
{
  "descripcion": "a man sitting at a desk using a computer",
  "confianza": "97.43%",
  "etiquetas": ["person", "computer", "desk", "office"]
}
```

### Ejemplo de respuesta — OCR

```json
{
  "texto": ["Bienvenido", "Ingrese su usuario", "Contraseña"]
}
```

---

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `AZURE_KEY` | Clave de suscripción de Azure Computer Vision |
| `AZURE_ENDPOINT` | URL base del recurso de Azure |

> ⚠️ Nunca subas el archivo `.env` a GitHub. Ya está incluido en `.gitignore`.

---

## Tecnologías

- [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/)
- [Azure Computer Vision v3.2](https://learn.microsoft.com/azure/cognitive-services/computer-vision/)
- [Multer](https://github.com/expressjs/multer) — subida de archivos
- HTML / CSS / JavaScript vanilla