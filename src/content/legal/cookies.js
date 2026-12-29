/**
 * Política de Cookies.
 *
 * Vive en markdown porque es un documento —párrafos,
 * epígrafes numerados y tablas—, y así se revisa y se actualiza sin tocar JSX.
 * Lo pinta .v4-prosa, el mismo tratamiento de cuerpo largo que el blog.
 */

export default `Esta Política es de aplicación a los usuarios de la página web de Advia Media Solutions ubicada en la siguiente dirección URL: [www.advia.tech](https://www.advia.tech), incluida su versión móvil.

## ¿Qué son las Cookies?

Las cookies son pequeños dispositivos de almacenamiento y recuperación de información que se descargan en el ordenador, tablet o teléfono del usuario y que archivan información acerca del uso que se realiza de una página de internet o app.

## Tipos de Cookies

### Cookies propias

Son aquellas que se envían al ordenador o dispositivo del usuario desde un equipo o dominio gestionado por el propio editor.

### Cookies de tercero

Son aquellas que se envían desde un equipo o dominio gestionado por otra entidad.

### Cookies de sesión

Diseñadas para recabar y almacenar datos mientras el usuario accede a una página web.

### Cookies persistentes

Almacenan datos durante un periodo definido por el responsable de la cookie.

## Cookies utilizadas en este sitio

| Tipo | Cookie | Descripción | Duración |
| --- | --- | --- | --- |
| Técnica | \`cookieConsent\` (localStorage) | Almacena sus preferencias de consentimiento para que no se le vuelva a preguntar. No es una cookie: se guarda en el almacenamiento local del navegador. | Hasta que borre los datos del navegador |
| Técnica | \`advia_optout\` | Registra que este navegador se ha excluido. El ad server de Advia deja entonces de registrar los eventos de este navegador, y la SSP de Advia pide anuncios sin datos personales y no sincroniza la cookie \`uids\`. Su contenido íntegro es el valor \`1\`: no contiene ningún identificador. Solo se establece si usted lo solicita. | 1 año, renovada mientras siga excluido |
| Técnica | \`NEXT_LOCALE\` | Recuerda el idioma que usted ha elegido en el selector de idioma (\`es\` o \`en\`), para mostrarle la web en ese idioma en sus próximas visitas. No contiene ningún identificador. Solo se establece si usted cambia de idioma. | 1 año |
| Analítica (previo consentimiento) | \`_ga\`, \`_ga_*\` | Google Analytics, cargado a través de Google Tag Manager. Análisis de patrones de tráfico del sitio. Solo se establecen si acepta las cookies de análisis. | 2 años |
| Técnica (de tercero) | \`_GRECAPTCHA\` | Google reCAPTCHA. Solo en las páginas de las ofertas de empleo: protege el formulario de candidatura distinguiendo personas de programas automáticos. La establece Google (\`google.com\`). | 6 meses |
| Publicitaria (previo consentimiento) | \`advia_uid\` | **Todavía no activa:** Advia la declara, pero no la escribe hoy. Será un identificador pseudónimo del ad server de Advia, empleado para deduplicar impresiones, y solo se usará con su consentimiento para el Purpose 1 del TCF. Se establecerá en \`*.advia.tech\`. | 1 año, renovada en cada interacción con los dominios de Advia |
| Publicitaria (previo consentimiento) | \`uids\` | Cookie de la SSP de Advia (Prebid Server), en \`ssp.advia.tech\`. Guarda los identificadores que los exchanges publicitarios asignan a este navegador, para que ellos y los DSPs con los que trabajan lo reconozcan y elijan el anuncio, y para medir el rendimiento. Solo se escribe con su consentimiento para el Purpose 1 del TCF. | 90 días, renovada en cada sincronización |

Las cookies \`advia_uid\` y \`uids\` no son de este sitio web: pertenecen a los servicios publicitarios de Advia en las webs de otros editores, y su consentimiento se pide en la ventana de consentimiento de cada una de esas webs. Se describen en detalle en la [Política de Privacidad](/privacy-policy).

## Cómo excluirse

Puede excluirse de forma inmediata y sin facilitar ningún dato en [advia.tech/opt-out](/opt-out). El ad server de Advia deja de registrar los eventos de este navegador, la SSP de Advia pide anuncios sin datos personales y se detiene la medición de tráfico de este sitio. La misma página explica qué se sigue contando y en qué navegadores no funciona, y permite revertir la exclusión.

Además, puede configurar su navegador para bloquear o eliminar cookies, y gestionar la publicidad basada en intereses del sector en [www.youronlinechoices.eu](https://www.youronlinechoices.eu).


## Información adicional

Para más información sobre cookies puede visitar [www.allaboutcookies.org](https://www.allaboutcookies.org) y [www.youronlinechoices.eu](https://www.youronlinechoices.eu).`;
