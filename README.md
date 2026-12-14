# CocinasCanarias

Sitio web estático en español para **CocinasCanarias**, plataforma digital especializada en instalación de cocinas en las Islas Canarias, preparada para desplegarse directamente en **GitHub Pages**.

## Líneas de negocio cubiertas

1. **Marketplace de instalaciones de cocina**: conexión entre tiendas/empresas y autónomos instaladores verificados, con tablón interactivo de encargos por isla y especialidad.
2. **Formación profesional especializada**: módulos técnicos orientados al montaje modular, sistemas sin tirador, encimeras, electrodomésticos integrados y certificación interna.
3. **Asesoramiento y seguimiento técnico de instalaciones**: auditoría previa de planos y obra, soporte durante el montaje y acta digital de entrega.

## Estructura del proyecto

- `index.html`: página principal semántica en español con diseño responsive.
- `css/styles.css`: sistema de diseño limpio inspirado en `maspalomaslimpieza.com` (`#FFFFFF`, `#F5F5F7`, `#1D1D1F`, `#007AFF`).
- `js/main.js`: filtros interactivos del tablón de encargos, modal de ficha técnica, pestañas de formación/seguimiento y formulario estático con exportación a WhatsApp y correo (`mailto:`).
- `assets/`: logotipo SVG (`favicon.svg`) e ilustraciones vectoriales para las 3 líneas de negocio.
- `404.html`, `robots.txt` y `.nojekyll`: soporte directo para GitHub Pages.

## Personalización rápida antes de publicar

1. Edita `CONTACT_CONFIG` al inicio de `js/main.js` para configurar el teléfono real de WhatsApp (`whatsappNumber`) y el correo (`email`).
2. Actualiza también el correo `contacto@cocinascanarias.es` en `index.html` (pie de página y bloque JSON-LD).

## Despliegue en GitHub Pages

1. Sube este repositorio a GitHub (`main`).
2. Ve a **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guarda los cambios: GitHub Pages publicará el sitio automáticamente sin necesidad de paso de compilación.
