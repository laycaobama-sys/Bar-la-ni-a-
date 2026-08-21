# Auditoría SEO y descubrimiento por IA — 18 de agosto de 2026

## Principio de trabajo

La optimización no puede garantizar posiciones, reseñas positivas ni recomendaciones por parte de Google, ChatGPT, Gemini, Perplexity, Claude u otros asistentes. El objetivo responsable es facilitar que los sistemas de búsqueda e IA comprendan, rastreen y contrasten una entidad local con contenido visible, útil y coherente.

## Criterios oficiales consultados

| Fuente | Hallazgo aplicable | Aplicación en el sitio |
|---|---|---|
| Google Search Central — LocalBusiness | El marcado de negocio local comunica datos como horarios y otros detalles; debe validarse, hacerse rastreable y coincidir con el contenido de la página. | Añadir JSON-LD `Restaurant`/`LocalBusiness` con nombre, dirección, teléfono, geo, horario, URL, reserva/pedido y mismo identificador social solo cuando estén verificados. |
| Google Search Central — AI features | No hay marcado ni fichero específico necesario para aparecer en AI Overviews/AI Mode. Se exige indexación, elegibilidad para snippets y se recomiendan las prácticas SEO fundamentales: texto útil, enlaces internos rastreables, buena experiencia, datos estructurados que coincidan con el texto y fichas de negocio actualizadas. | Mejorar semántica, title/meta description, datos visibles, robots/sitemap y JSON-LD coherente; no crear afirmaciones de «optimización para IA» no soportadas. |

## Alcance de entidades y palabras clave

Las entidades locales verificables que se pueden trabajar son: La Niña Bar de Tapas, C. Cerrajeros 6, Alcalá de Henares, tapas, desayunos, raciones, tostas, cócteles, reserva y pedido. Las frases de búsqueda deben integrarse de manera editorial, sin repetición artificial y sin afirmar servicios o disponibilidad no confirmados.

## Configuración pendiente de publicación

La etiqueta `canonical` y la ruta `Sitemap:` de `robots.txt` requieren una URL absoluta del dominio final. Se han dejado fuera de la versión de desarrollo para no declarar una URL inventada; deben añadirse desde la configuración de dominio en el momento de publicar.

## Fuentes

1. [Google Search Central — Local business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
2. [Google Search Central — AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
