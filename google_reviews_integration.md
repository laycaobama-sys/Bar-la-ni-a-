# Reseñas de Google — alcance de integración

La documentación oficial de Google Business Profile indica que su API permite listar, obtener y responder reseñas asociadas a ubicaciones gestionadas, tras registrar una aplicación y completar OAuth 2.0 con acceso autorizado del propietario o gestor del perfil. No permite publicar una reseña de un cliente en Google desde una web de terceros: la persona debe hacerlo mediante la interfaz de Google.

La implementación web actual incorpora una acción visible que abre la ficha pública oficial de Google Maps para que el cliente pueda escribir la reseña allí. La sincronización automática de las reseñas publicadas hacia la web requerirá una integración de backend, una aplicación OAuth y consentimiento de una cuenta propietaria/gestora de la ficha de Google Business Profile. No hay un conector de Google Business Profile disponible en la configuración actual.

Fuente: https://developers.google.com/my-business/content/review-data
