# Cómo editar las páginas de HazTuQR

Las páginas `.html` de la raíz se generan a partir de los archivos de esta carpeta.
Para cambiar un texto:

1. Edita el archivo correspondiente en `content/` (por ejemplo, `content/qr-wifi.html`).
2. Desde la raíz del repositorio, ejecuta `python3 tools/build.py`.
3. Sube los cambios (los de `content/` y las páginas regeneradas).

- La primera línea de cada archivo (`<!--{ ... }-->`) tiene el título, la descripción para Google y el tipo de página.
- `<!--AD-->` coloca un anuncio dentro del texto.
- Para añadir una guía nueva: crea el archivo en `content/`, añádela a la lista `GUIDES` de `tools/build.py` y vuelve a generar. El `sitemap.xml` se actualiza solo.
- `_tool.html` es el generador de QR que se repite en la portada y en las páginas de cada tipo.
