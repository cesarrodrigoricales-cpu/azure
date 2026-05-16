  const previewBox  = document.getElementById('previewBox')
        const preview     = document.getElementById('preview')
        const resultadoBox = document.getElementById('resultado')

        // Previsualizar imagen al escribir la URL
        function previsualizarImagen() {
            const url = document.getElementById('imageURL').value.trim()

            if (url) {
                preview.src = url
                previewBox.style.display = 'block'
                resultadoBox.style.display = 'none'  // oculta resultado al cambiar URL
            } else {
                previewBox.style.display = 'none'
            }
        }

        async function analizarImagen() {
            const imageURL = document.getElementById('imageURL').value.trim()
            mostrarResultado('Analizando...')

            const res = await fetch('/api/imagen/analizar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ imageURL })
            })

            const data = await res.json()
            mostrarResultado(
                `📝 Descripción: ${data.descripcion}\n\n` +
                `✅ Confianza: ${data.confianza}\n\n` +
                `🏷️ Etiquetas: ${data.etiquetas.join(', ')}`
            )
        }

        async function leerTexto() {
            const imageURL = document.getElementById('imageURL').value.trim()
            mostrarResultado('Leyendo texto...')

            const res = await fetch('/api/ocr/leer', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ imageURL })
            })

            const data = await res.json()
            mostrarResultado(data.texto.join('\n'))
        }

        function mostrarResultado(texto) {
            resultadoBox.style.display = 'block'
            resultadoBox.textContent = texto
        }