# La Ruleta de las Ideas — Consorcioweb

Aplicación web de una sola página, hecha con HTML, CSS y JavaScript vanilla.
No usa frameworks, CDN ni instalaciones externas.

## Publicación

- Sitio: https://portafolio.tu.ia.ve/
- Repositorio: https://github.com/Consorcioweb/Ruleta-de-las-Ideas
- Respaldo directo en el VPS: http://173.212.233.217:8095/

El dominio se sirve desde el VPS (nginx en el puerto 8095, detrás de Traefik)
a través de Cloudflare, con certificado Let's Encrypt en el origen. El
repositorio de GitHub conserva el código fuente; GitHub Pages ya no alimenta el
dominio público. El archivo `CNAME` se mantiene por compatibilidad con la
configuración anterior.

## Cómo abrirla

1. Abre la carpeta **Directorio App**.
2. Haz doble clic en `index.html` (o ábrelo con Chrome, Edge, Firefox o Safari).
3. Si el navegador restringe alguna función local, puedes servir la carpeta con
   cualquier servidor estático. Por ejemplo, con Node.js:

   ```bash
   npx serve .
   ```

   Y visita la dirección que indique la terminal.

## Archivos

- `index.html`: estructura de la página, logo, resultado y pie.
- `styles.css`: diseño completo, responsive y efecto de agua del pie.
- `script.js`: configuración, dibujo de la ruleta, animación, sonido y selección.
- `LogoCW.png`: logo oficial. Debe permanecer junto a `index.html`.
- `CNAME`: dominio personalizado de GitHub Pages (`portafolio.tu.ia.ve`).

## Acceso directo horizontal

Debajo de la ruleta hay una lista horizontal con las 26 páginas de los
proyectos públicos de Consorcioweb. Las flechas laterales desplazan el
carrusel y, al pulsar una tarjeta, esa página se selecciona directamente (sin
girar). La ruleta se alinea con el sector elegido y aparece el botón para abrir
la página.

## Personalización

Al inicio de `script.js` está el objeto `CONFIGURACION`:

- `sectores`: nombres, etiquetas cortas y URLs que aparecen en la ruleta.
- `archivoAudio`: ruta opcional de un audio propio. Si se deja vacía, el sonido
  se genera con Web Audio API.
- `duracionGiroMs` y `vueltasMin` / `vueltasMax`: duración e intensidad del giro.

### Usar un audio propio

Coloca el archivo, por ejemplo `ruleta.mp3`, en esta misma carpeta y cambia:

```js
archivoAudio: "ruleta.mp3",
```

Si el archivo no existe o no se puede reproducir, la aplicación vuelve
automáticamente al sonido generado con Web Audio API.

## Navegación

El botón de resultado abre la página del proyecto en una pestaña nueva.
El comportamiento está indicado con un comentario dentro de `index.html`
(`target="_blank"`). Para abrir en la misma pestaña, cámbialo por `target="_self"`.

## Nota sobre el pie de página

El encargo menciona 15 cm de ancho, pero también indica expresamente el valor CSS
`width: 8cm; height: 1cm;`. Se ha respetado ese valor literal en `styles.css`.
