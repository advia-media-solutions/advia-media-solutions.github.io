/**
 * Exclusión publicitaria: el cuerpo explicativo, en español y en inglés.
 *
 * Vive en markdown porque es un documento —párrafos,
 * epígrafes numerados y tablas—, y así se revisa y se actualiza sin tocar JSX.
 * Lo pinta .v4-prosa, el mismo tratamiento de cuerpo largo que el blog.
 */

export const ES = `## 1. Qué hace esta exclusión

Advia tiene dos servicios publicitarios que funcionan en las páginas de otros editores, no en este sitio: un **ad server**, que entrega los anuncios, y una **SSP**, que pide anuncios a los exchanges publicitarios (las plataformas por las que los anunciantes pujan para mostrar sus anuncios). Su elección aquí se aplica a los dos, **en cualquier sitio web** donde su navegador nos envíe la cookie de exclusión (véase el apartado 4).

Cubre cuatro cosas:

- **El ad server de Advia.** Deja de registrar los eventos de este navegador, tanto las impresiones como los clics. La comprobación se realiza en el servidor y no se almacena nada del evento. El anuncio se sigue mostrando y sigue funcionando al hacer clic (véase el apartado 2).

- **La SSP de Advia.** Pide anuncios a los exchanges sin datos personales: sin identificadores, sin dirección IP y sin intereses. Tampoco sincroniza identificadores con ellos, y borra la cookie \`uids\`, donde se guardan, en la siguiente sincronización. Hasta entonces no la usa.

- **La medición de tráfico de advia.tech**, descrita en el apartado 15 de la [Política de Privacidad](/privacy-policy#15-visitantes-de-este-sitio-web-advia-tech). Es el ejercicio del derecho de oposición del Art. 21 RGPD: la llamada de medición no llega a enviarse.

- **Las cookies analíticas y publicitarias de este sitio web**, cuyo consentimiento se revoca automáticamente.

## 2. Qué NO hace

- **No elimina la publicidad.** Seguirá viendo anuncios y los enlaces seguirán funcionando con normalidad. Lo que cambia es lo que Advia registra y envía, no el anuncio.

- **No detiene todos los recuentos.** La SSP de Advia sigue registrando las subastas, las victorias (las subastas que gana un anuncio) y las impresiones, siempre sin datos personales: sin dirección IP, sin identificadores, sin la dirección de la página y sin la TC String (la cadena que resume sus elecciones de consentimiento).

- **No sustituye al CMP del publisher.** Sus elecciones de consentimiento en el marco del IAB Europe TCF se gestionan en el sitio web donde se muestra el anuncio. Esta exclusión es un mecanismo adicional y propio de Advia, ajeno al TCF, que no modifica su TC String.

- **Volver a permitir no equivale a consentir.** Retirar la exclusión solo elimina la cookie; no genera ningún identificador ni constituye consentimiento por sí mismo.

- **No requiere que nos facilite ningún dato.** No registramos quién se ha excluido: por eso no podemos restaurar su elección ni confirmársela por correo.

## 3. Alcance técnico

La exclusión se registra en una cookie llamada \`advia_optout\`, establecida en el dominio \`.advia.tech\` con una duración de 1 año. Se renueva cada vez que el ad server de Advia recibe un evento de su navegador mientras siga excluido.

Su contenido íntegro es el carácter \`1\`. No contiene ningún identificador: ni ID de usuario, ni ID de visitante, ni ID de sesión, ni hash, ni marca de tiempo. Registra un único bit: que este navegador se ha excluido.

Puede comprobar el estado que reconoce nuestro servidor, de forma independiente a esta página, en [events.advia.tech/v1/optout/status](https://events.advia.tech/v1/optout/status).

## 4. Límites que debe conocer

- **Es específica de este navegador y dispositivo.** Excluirse en el ordenador no le excluye en el móvil, ni en otro navegador, ni en modo incógnito.

- **Se guarda en una cookie.** Si borra las cookies, o si su navegador las elimina automáticamente, la exclusión se pierde y debe repetirla. Por eso decimos que dura *hasta que borre las cookies de su navegador*, y no una cifra concreta de años.

- **No funciona en los navegadores que bloquean las cookies de terceros.** Safari y Firefox lo hacen por defecto, y Chrome en modo incógnito o si usted lo configura así. En las webs de otros editores, esos navegadores no nos envían la cookie de exclusión, así que nuestros servidores no saben que usted se ha excluido. Allí solo se aplican las elecciones que haga en la ventana de consentimiento de cada web. Es una limitación de todo mecanismo de exclusión basado en cookies, incluidos los del sector (NAI, DAA). En advia.tech, la exclusión de la medición de tráfico sí funciona en esos navegadores.

## 5. Base legal de esta cookie

\`advia_optout\` es una cookie técnica: su única función es recordar la negativa que usted mismo ha expresado. Por ello está exenta del requisito de consentimiento previo conforme al Art. 22.2 de la Ley 34/2002 (LSSI-CE) y al Art. 5(3) de la Directiva 2002/58/CE (ePrivacy). Sin ella no habría forma de recordar su elección.

## 6. Otros derechos y contacto

Esta página cubre el derecho de oposición (Art. 21 RGPD) y la retirada del consentimiento. Para el resto de derechos —acceso, rectificación, supresión, limitación y portabilidad— y para conocer el detalle de los tratamientos, consulte la [Política de Privacidad](/privacy-policy) o escriba a [privacy@advia.tech](mailto:privacy@advia.tech).

Puede presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD) en [www.aepd.es](https://www.aepd.es).`;

export const EN = `## 1. What opting out does

Advia has two advertising services that run on other publishers' pages, not on this site: an **ad server**, which delivers ads, and an **SSP**, which requests ads from ad exchanges (the platforms through which advertisers bid to show their ads). Your choice here applies to both, **on any website** where your browser sends us the opt-out cookie (see section 4).

It covers four things:

- **Advia's ad server.** It stops recording this browser's events, both impressions and clicks. The check runs on the server and nothing about the event is stored. The ad still renders and still clicks through (see section 2).

- **Advia's SSP.** It requests ads from the exchanges without personal data: no identifiers, no IP address and no interests. It does not synchronise identifiers with them either, and it deletes the \`uids\` cookie, where they are stored, at the next sync. Until then it does not use it.

- **The advia.tech traffic measurement**, described in section 15 of the [Privacy Policy](/privacy-policy#15-visitors-to-this-website-advia-tech). This is the right to object under Art. 21 GDPR in practice: the measurement call is never sent.

- **This website's own analytics and advertising cookies**, whose consent is withdrawn automatically.

## 2. What it does NOT do

- **It does not remove advertising.** You will still see ads and links will still work normally. What changes is what Advia records and sends, not the ad.

- **It does not stop every count.** Advia's SSP still records auctions, wins (the auctions that an ad wins) and impressions, always without personal data: no IP address, no identifiers, no page address and no TC String (the string that summarises your consent choices).

- **It does not replace the publisher's CMP.** Your consent choices under the IAB Europe TCF are managed on the website where the ad is shown. This opt-out is an additional, Advia-specific mechanism outside the TCF, and it does not alter your TC String.

- **Opting back in is not consent.** Withdrawing the opt-out only deletes the cookie; it mints no identifier and does not by itself constitute consent.

- **It requires no personal details from you.** We do not record who has opted out, which is why we cannot restore your choice for you or confirm it by email.

## 3. Technical scope

The opt-out is recorded in a cookie named \`advia_optout\`, set on the \`.advia.tech\` domain with a 1-year lifetime. It is renewed every time Advia's ad server receives an event from your browser while you remain opted out.

Its entire contents are the character \`1\`. It carries no identifier: no user ID, no visitor ID, no session ID, no hash, no timestamp. It records one bit — that this browser has opted out.

You can verify the state our server recognises, independently of this page, at [events.advia.tech/v1/optout/status](https://events.advia.tech/v1/optout/status).

## 4. Limits you should know about

- **It is per browser and per device.** Opting out on your laptop does not opt you out on your phone, in another browser, or in private browsing.

- **It is stored in a cookie.** If you clear your cookies, or your browser clears them automatically, the opt-out is lost and you need to set it again. That is why we say it lasts *until you clear your browser cookies* rather than promising a number of years.

- **It does not work in browsers that block third-party cookies.** Safari and Firefox do so by default, and Chrome does in incognito mode or if you set it that way. On other publishers' websites, those browsers do not send us the opt-out cookie, so our servers do not know that you have opted out. There, only the choices you make in each website's consent window apply. This is a limitation of every cookie-based opt-out, including the industry ones (NAI, DAA). On advia.tech, opting out of the traffic measurement does work in those browsers.

## 5. Legal basis for this cookie

\`advia_optout\` is a technical cookie: its only function is to remember the refusal you expressed yourself. It is therefore exempt from the prior-consent requirement under Art. 22.2 of Spanish Law 34/2002 (LSSI-CE) and Art. 5(3) of Directive 2002/58/EC (ePrivacy). Without it there would be no way to remember your choice.

## 6. Other rights and contact

This page covers the right to object (Art. 21 GDPR) and withdrawal of consent. For all other rights — access, rectification, erasure, restriction and portability — and for the detail of each processing activity, see the [Privacy Policy](/privacy-policy) or write to [privacy@advia.tech](mailto:privacy@advia.tech).

You may lodge a complaint with the Spanish Data Protection Agency (AEPD) at [www.aepd.es](https://www.aepd.es).`;
