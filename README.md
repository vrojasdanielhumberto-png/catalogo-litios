# Catálogo Litios

Página del catálogo: https://vrojasdanielhumberto-png.github.io/catalogo-litios/

- `datos.js`: productos, colores, códigos, precios y número de WhatsApp. Es lo único que hay que tocar para actualizar precios.
- Dólares: salen solos con la TRM oficial del día más el ajuste de `datos.js` (`AJUSTE_DOLAR`).
- Pedido: el cliente suma piezas y al final se abre WhatsApp con la lista escrita (número en `datos.js`).
- `app.js`, `estilo.css`, `index.html`: la página.
- `img/`: fotos completas de cada colección (`g-*`) y video de portada.
- `video/`: proyecto HyperFrames del video. `py generar.py` escribe las dos versiones; se renderiza con `npx hyperframes render` dentro de cada carpeta.

Al publicar un cambio, sube el número de versión en `version.txt` y en `index.html` (`data-v` y `?v=`): así los celulares que tenían la página guardada cargan la nueva.
