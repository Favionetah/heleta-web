# HELETA — web de presentación

Sitio one-page para HELETA, franquicia boliviana de galletas estilo New York.

**Demo en vivo:** https://favionetah.github.io/heleta-web/

## Qué incluye

- Inicio, Menú (Heletas Clásicas y Premium + packs), Nosotros y Ubicaciones.
- Cambio de idioma ES/EN con preferencia guardada en `localStorage`.
- Animaciones con GSAP vía CDN y respeto a `prefers-reduced-motion`.
- Diseño adaptable con menú móvil de pantalla completa (hamburguesa).
- Despliegue estático en Cloudflare Pages / GitHub Pages.

## Ejecutar en local

Es un sitio estático: no requiere instalación ni build.

Abre `index.html` en el navegador, o levanta un servidor local:

```powershell
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Estructura

```
index.html   Estructura y textos del sitio
styles.css   Estilos, paleta y media queries
app.js       Productos, sucursales, i18n, pestañas y animaciones
imagenes/    Logo y placeholder de galleta
```
