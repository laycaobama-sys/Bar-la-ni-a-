# La Niña Bar · Tapas

Respaldo completo del sitio web editorial de **La Niña Bar de Tapas** en Alcalá de Henares, junto con la carta impresa y los códigos QR de mesa y de sitio web.

## Estructura del repositorio

| Ruta | Contenido |
|---|---|
| `client/` | Aplicación React, TypeScript y Vite que compone el sitio público. |
| `client/src/data/menu.ts` | Datos editables de carta, horarios, perfiles y otras referencias operativas. |
| `print/` | Fuentes Typst, PDFs listos para imprimir, logo y QR de carta/web. |
| `assets/originales-usuario/` | Fotografías y vídeos originales aportados para el proyecto. |
| `research/` | Informe de investigación pública utilizado para la propuesta. |
| `skills/restaurant-digital-proposal/` | Habilidad reutilizable para proyectos digitales responsables de restauración. |

## Desarrollo local

Se recomienda Node.js 22 y pnpm 10.

```bash
pnpm install
pnpm dev
```

Para validar el proyecto antes de desplegarlo:

```bash
pnpm check
pnpm build
```

## Contenido operativo

La carta y los horarios se gestionan desde archivos de datos de la aplicación. Antes de publicación comercial, el restaurante debe validar **precios, disponibilidad, alérgenos y horarios especiales**. La reserva abre una solicitud estructurada en WhatsApp; no confirma automáticamente una mesa.

## Documentos imprimibles

Dentro de `print/` se encuentran la carta A4, la tarjeta QR para la carta y la tarjeta QR para la web, tanto en PDF como en fuente Typst. Antes de una impresión comercial debe confirmarse que los enlaces QR corresponden al dominio definitivo.

## Seguridad

No se incluyen dependencias instaladas, registros de desarrollo, claves ni archivos de configuración privada. Las referencias de medios publicadas por la web se alojan mediante rutas gestionadas para el proyecto; los originales se conservan en `assets/originales-usuario/`.
