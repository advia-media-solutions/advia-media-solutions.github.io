/**
 * Política de Privacidad, en español y en inglés.
 *
 * Los dos cuerpos dicen lo mismo, sección por sección: un cambio en uno se
 * lleva al otro. Vive en markdown porque es un documento —párrafos, epígrafes
 * numerados y tablas—, y así se revisa y se actualiza sin tocar JSX.
 * Lo pinta .v4-prosa, el mismo tratamiento de cuerpo largo que el blog.
 */

export const ES = `**Responsable del tratamiento:** ADVIA MEDIA SOLUTIONS, S.L.

**NIF:** B19456417

**Domicilio social:** Calle Naciones, 10 – Local, 28006, Madrid (España)

**Actividad:** Servicios de publicidad, relaciones públicas y similares (CNAE 7311)

**Contacto para privacidad y ejercicio de derechos:** [privacy@advia.tech](mailto:privacy@advia.tech)

**Última actualización:** 2026-12-29 · **Versión:** 2.8

## 1. Introducción

Esta Política de Privacidad describe cómo ADVIA MEDIA SOLUTIONS, S.L. ("Advia", "nosotros") trata datos personales en el marco de sus dos servicios publicitarios: el **ad server**, cuando los navegadores de usuarios finales interactúan con las creatividades publicitarias que Advia aloja y entrega, y la **SSP** (Prebid Server en \`ssp.advia.tech\`), cuando la página de un publisher pide anuncios a Advia a través de Prebid.js.

Advia actúa como **intermediario técnico** entre DSPs (Demand-Side Platforms), SSPs (Supply-Side Platforms) y publishers adheridos al **IAB Europe Transparency & Consent Framework (TCF)**. Advia no mantiene relación directa con el usuario final: el punto de contacto con el usuario para la transparencia y la gestión de consentimiento es el **CMP del publisher** donde se sirve el anuncio.

Las secciones 2 a 14 de esta política están dirigidas al **usuario final** cuya actividad puede generar datos procesados por Advia durante la entrega y medición de anuncios, es decir, al usuario que navega por el sitio de un publisher donde Advia sirve un anuncio o recibe una petición de puja.

La **sección 15** cubre un supuesto distinto: los visitantes de este mismo sitio web, \`advia.tech\`, donde Advia actúa como responsable del tratamiento por derecho propio y no en su calidad de vendor del TCF. La **sección 16** se dirige a quienes envían su candidatura a una posición de empleo de Advia.

## 2. Participación en el IAB Europe TCF

ADVIA MEDIA SOLUTIONS, S.L. participa en el IAB Europe Transparency & Consent Framework y cumple con sus Especificaciones y Políticas. El número de identificación de ADVIA MEDIA SOLUTIONS, S.L. dentro del framework es **1586**.

Con independencia del TCF, Advia ofrece un mecanismo de exclusión propio en [advia.tech/opt-out](/opt-out). No es un CMP y no modifica su TC String: es un canal adicional y directo, descrito en detalle en esa página y en la sección 14.1.

## 3. Qué hace Advia

### El ad server

Advia genera ad tags (VAST/JavaScript) que apuntan a creatividades alojadas en su infraestructura. Cuando un DSP gana una subasta publicitaria, el navegador del usuario ejecuta el script del ad tag correspondiente, que carga el creativo desde los servidores de Advia.

Durante la entrega y ejecución del creativo, Advia puede:

- Recibir y responder a solicitudes técnicas (ad requests).

- Entregar los ficheros del creativo al navegador del usuario.

- Parsear la TC String proporcionada por el CMP del publisher para verificar la base legal aplicable a cada tratamiento.

- Propagar la TC String íntegra y sin modificación a píxeles de terceros que la creatividad active (verificadores tipo Adloox, DoubleVerify, IAS, Moat, y ad servers de retargeting).

- Registrar eventos del ciclo de vida de la creatividad (impresión, click, viewable, reproducción de vídeo y similares) para reportar el rendimiento de la campaña al anunciante.

- En el futuro, escribir y leer una cookie propia (\`advia_uid\`) en el navegador del usuario, para deduplicar impresiones en el reporting de alcance. **Esta cookie todavía no está activa.** Cuando lo esté, solo se usará con el consentimiento del usuario para Advia y para el Purpose 1 del TCF. Ver la sección 9.

### La SSP (Prebid Server)

Advia opera también una SSP sobre Prebid Server en \`ssp.advia.tech\`. Funciona así:

1. **Petición de puja.** Cuando una página de un publisher carga, Prebid.js envía a \`ssp.advia.tech\` una petición de puja. Contiene la dirección IP del usuario, datos del dispositivo (User Agent, tipo de dispositivo, sistema operativo, tamaño de pantalla), la URL de la página, los espacios publicitarios disponibles, la TC String del CMP del publisher y, si el publisher los incluye, identificadores de usuario de terceros (por ejemplo UID2, ID5 o emails hasheados) en \`user.eids\` y datos propios del publisher sobre el usuario (ver "Datos que envía el publisher").

2. **Envío a los exchanges.** Advia reenvía la petición a los **exchanges publicitarios**: las SSPs en las que tiene asiento de vendedor, que la pasan a los DSPs con los que trabajan. Cada exchange es un vendor registrado en el TCF y se comprueba por su propio Vendor ID. Sus nombres se añadirán a esta política cuando cada uno esté conectado. Antes de cada envío, Prebid Server comprueba en la TC String si el usuario ha dado consentimiento para el Purpose 2, para ese exchange y para Advia. **Si no lo ha dado, o si la TC String falta o no es válida, la petición se envía igualmente, pero antes se retiran** todos los identificadores de usuario y de dispositivo, la dirección IP completa, la localización más precisa que la región, los intereses, el año de nacimiento, el género y las palabras clave. En ese caso el exchange recibe la TC String, la página o la app, los espacios publicitarios, datos básicos del dispositivo (navegador, modelo, idioma) y el país y la región si vienen en la petición. Si el publisher prohíbe el Purpose 2 a un exchange en su CMP, no se le envía la petición. Si se lo prohíbe a Advia, o exige para él el interés legítimo, la petición se envía sin esos datos. Lo mismo ocurre si el navegador tiene la exclusión de Advia (ver la sección 14.1). En muchas webs, Prebid.js no llama a Advia cuando el usuario rechaza.

3. **Selección.** Advia elige la puja ganadora con datos limitados de la petición (contexto de la página, tipo de dispositivo, país o región si vienen en la petición), sin perfiles de usuario, y devuelve el anuncio al publisher (Purpose 2 del TCF). Lo hace también cuando la petición se ha enviado sin los datos del punto 2.

4. **Cookie sync.** Para que los exchanges y los DSPs reconozcan el navegador, Prebid Server sincroniza IDs: cada exchange devuelve su ID de usuario y Prebid Server lo guarda en la cookie \`uids\` del propio navegador (ver la sección 9). Advia no guarda esa tabla de IDs en sus servidores. Prebid Server solo sincroniza y escribe \`uids\` si la TC String da a Advia (1586) consentimiento para el Purpose 1 y el usuario no se ha excluido en [advia.tech/opt-out](/opt-out) (ver la sección 14.1).

5. **Registros.** Advia registra pujas, victorias e impresiones para medir el rendimiento y calcular el reparto de ingresos con el publisher (Purpose 7), detectar fraude y corregir errores (Special Purpose 1) y mejorar la subasta (Purpose 10). Estos registros no guardan la dirección IP, identificadores de usuario o de dispositivo, la TC String ni la dirección de la página. El registro de peticiones de los servidores de la SSP y del ad server tampoco guarda la dirección IP del visitante, la dirección de la petición ni la TC String. Ver los plazos en la sección 8. Las subastas, las victorias y las impresiones se registran también cuando el usuario se ha opuesto o no ha dado su consentimiento, siempre sin esos datos.

6. **Filtro de bots.** Si el User Agent es el de un bot conocido, la petición se responde sin anuncios y no se envía a los exchanges, y las impresiones de ese bot se registran como no válidas. El User Agent se comprueba en memoria y no se guarda.

Los DSPs que reciben la petición pueden usarla para sus propias finalidades, incluido el perfilado, bajo su propio Vendor ID y conforme a la TC String. Advia no crea perfiles ni los usa para elegir la puja ganadora.

### Datos que envía el publisher

El publisher puede incluir en la petición de puja sus propios datos sobre el usuario, como intereses, edad, género o palabras clave. Advia los reenvía a los exchanges para que ellos y los DSPs elijan el anuncio. Donde aplica el RGPD, solo lo hace si el usuario ha dado su consentimiento para el Purpose 4 del TCF, para ese exchange y para Advia, y si el publisher no lo restringe en su CMP. Si no, la petición se envía sin esos datos. Advia no crea esos datos, no hace perfiles ni audiencias con ellos y no los usa para elegir la puja ganadora.

El publisher es responsable de cómo obtiene esos datos. El usuario puede retirar su consentimiento en el CMP del publisher.

### Qué NO hace Advia

- No despliega cookies distintas de \`advia_uid\` (ad server, todavía no activa), \`uids\` (SSP) y \`advia_optout\` (recuerda la exclusión) ni almacena otros identificadores en el dispositivo del usuario (ver la sección 9).

- No crea perfiles ni audiencias de usuarios. Cuando esté activo, el identificador \`advia_uid\` se empleará únicamente para deduplicar impresiones y poder reportar el alcance de la campaña (usuarios únicos); no se utilizará para perfilar, personalizar, seleccionar anuncios ni realizar seguimiento entre sitios.

- No utiliza perfiles para seleccionar qué anuncio servir. En el ad server, la decisión la toma el DSP aguas arriba; en la SSP, Advia elige la puja ganadora sin perfiles.

- No personaliza contenido editorial (artículos, vídeos, productos).

- No realiza fingerprinting activo de características del dispositivo.

- No procesa geolocalización precisa (latitud/longitud con más de dos decimales o radio inferior a 500 m). En la SSP solo usa el país o la región que vienen en la petición de puja; si la petición trae coordenadas, las recorta o las retira cuando el usuario no las ha aceptado.

- No cruza datos con fuentes externas (offline, CRM, loyalty, etc.).

- No enlaza dispositivos del mismo usuario (cross-device mapping).

- No genera identificadores de autenticación (emails, teléfonos, hashes derivados). En la SSP solo reenvía a los exchanges los que el publisher incluye en la petición de puja.

## 4. Categorías de datos tratados

| Categoría | Tratamiento |
| --- | --- |
| Dirección IP pública | **Ad server:** recibida por el servidor HTTP para responder a la petición; procesada al vuelo y descartada tras la respuesta. No se guarda en los eventos. **SSP:** recibida en la petición de puja y reenviada a los exchanges solo con el consentimiento del usuario para el Purpose 2, para ese exchange y para Advia. No se guarda en los registros de subastas, victorias e impresiones. El registro de peticiones de los servidores del ad server y de la SSP tampoco la guarda. |
| Datos del dispositivo en la petición de puja (SSP) | User Agent, tipo de dispositivo, sistema operativo y tamaño de pantalla, reenviados a los exchanges. Los registros de subastas solo guardan el tipo de dispositivo. |
| Localización no precisa (SSP) | País o región que vienen en la petición de puja. |
| User Agent (ad server) | Donde aplica el RGPD, registrado solo con el consentimiento del usuario (Purposes 1 y 7) y si no se ha opuesto, para permitir el desglose por dispositivo/navegador en el reporting de rendimiento al anunciante. |
| URL/referer | URL de la página donde se sirve el anuncio (contexto). Si no hay base legal para medir, por ejemplo tras una oposición, el ad server guarda solo el dominio de la web (ver la sección 14.1). |
| Interacciones con el anuncio | Eventos de impresión, click, viewable, reproducción de vídeo y similares. |
| TC String (señal de privacidad del CMP) | Parseada en memoria para verificar la base legal aplicable y propagada íntegra a terceros. No se persiste. |
| Identificador pseudónimo persistente (\`advia_uid\`) | **Todavía no activo.** Valor aleatorio en una cookie propia en \`*.advia.tech\` con una vigencia máxima de 1 año, renovada en cada interacción con los dominios de Advia. Solo se escribirá y se leerá con el consentimiento del usuario para Advia (Purpose 1). Su única finalidad será asociar eventos del mismo navegador para deduplicar impresiones y poder reportar al anunciante usuarios únicos y alcance dentro del Purpose 7. No se vincula a la identidad real del usuario, no se cruza con otras fuentes ni permite identificar al usuario fuera del dominio de Advia. |
| Cookie \`uids\` (SSP) | Cookie de Prebid Server en \`ssp.advia.tech\` con los IDs de usuario que cada exchange devuelve en el cookie sync. Vigencia máxima de 90 días, renovada en cada sincronización. Solo se escribe con el consentimiento del usuario (Purpose 1). |
| Identificadores internos efímeros | Se genera un \`journeyId\` por impresión, dentro del iframe del creativo, para correlacionar eventos de una misma impresión. No persiste entre ejecuciones, no es un identificador de dispositivo y no permite re-identificar al usuario. |
| Datos propios del publisher (SSP) | Datos sobre el usuario que el publisher puede incluir en la petición de puja: intereses, edad, género o palabras clave. En las categorías del TCF, el año de nacimiento y el género son "datos proporcionados por el usuario" (User-provided data), y los intereses y segmentos son "perfiles de los usuarios" (Users' profiles). Advia los reenvía a los exchanges con el consentimiento del usuario para el Purpose 4; no los crea ni hace perfiles propios con ellos. |
| Identificadores derivados de autenticación (SSP) | Identificadores como UID2, ID5 o emails hasheados que el publisher incluye en la petición de puja (\`user.eids\`). Advia los reenvía a los exchanges solo con el consentimiento del usuario para el Purpose 2, para ese exchange y para Advia; no los genera ni los usa para perfiles propios. |
| Datos de puja (SSP) | Espacios publicitarios, pujas recibidas, puja ganadora, precio e impresión. |

## 5. Finalidades y base legal

Advia declara las siguientes finalidades dentro del TCF, con la base legal correspondiente conforme al Art. 6 del Reglamento General de Protección de Datos (RGPD):

### Purpose 1 – Almacenar información en un dispositivo y/o acceder a ella

- **Base legal:** Consentimiento (Art. 6.1.a RGPD), recabado por el CMP del publisher y señalizado en la TC String. Al tratarse de almacenamiento en el equipo terminal del usuario, aplica además el Art. 22.2 de la Ley 34/2002 (LSSI-CE) y el Art. 5(3) de la Directiva 2002/58/CE (ePrivacy).

- **Descripción (ad server):** Escritura y lectura de la cookie propia \`advia_uid\`, un identificador pseudónimo aleatorio que todavía no está activo, para deduplicar impresiones y poder reportar usuarios únicos y alcance dentro del Purpose 7, junto con el acceso técnico al dispositivo inherente a la entrega del creativo (caché HTTP del navegador y almacenamiento web utilizado por las creatividades dentro de su iframe).

- **Descripción (SSP):** Prebid Server escribe y lee la cookie \`uids\` en \`ssp.advia.tech\` para el cookie sync, y solo responde a las peticiones de sincronización si la TC String da a Advia consentimiento para este Purpose.

- **Sin consentimiento no hay cookie:** si la TC String no señaliza consentimiento para el Purpose 1 y para Advia como vendor, \`uids\` no se escribe y \`advia_uid\`, cuando esté activa, no se escribirá ni se leerá. La medición se realiza entonces sin deduplicación.

- **Retención:** la cookie \`advia_uid\` expira como máximo 365 días después de su última renovación; la cookie \`uids\`, como máximo 90 días después de la última sincronización. Los eventos asociados al identificador siguen la retención del Purpose 7 (90 días en bruto).

- **Retirada del consentimiento:** además del CMP del publisher, puede excluirse de forma directa en [advia.tech/opt-out](/opt-out) (ver sus efectos y límites en la sección 14.1).

### Purpose 2 – Utilizar datos limitados para seleccionar la publicidad

- **Base legal:** Consentimiento (Art. 6.1.a RGPD).

- **Descripción:** En la SSP, enviar la petición de puja a los exchanges y elegir la puja ganadora con datos limitados (contexto de la página, tipo de dispositivo, país o región si vienen en la petición), sin perfiles. No se hace control de frecuencia ni secuenciación. Sin consentimiento, la petición se envía sin los datos que se indican en el apartado sobre la SSP de la sección 3.

- **Retención:** 90 días para los datos personales. Los registros de subastas, victorias e impresiones de la SSP, que no guardan la IP ni identificadores, tienen los plazos de la sección 8.

### Purpose 4 – Utilizar perfiles para seleccionar publicidad personalizada

- **Base legal:** Consentimiento (Art. 6.1.a RGPD).

- **Descripción:** En la SSP, reenviar a los exchanges los datos propios que el publisher incluye en la petición de puja (intereses, edad, género, palabras clave) y los IDs de usuario de cada exchange, leídos de la cookie \`uids\`, para que ellos y los DSPs elijan el anuncio, también con sus propios perfiles (ver "Datos que envía el publisher" en la sección 3). Advia no crea perfiles ni los usa para elegir la puja ganadora.

- **Retención:** 90 días.

### Purpose 7 – Medir el rendimiento de la publicidad

- **Base legal:** Interés legítimo (Art. 6.1.f RGPD) por defecto. El TCF clasifica este propósito como *flexible* para Advia, por lo que el publisher puede exigir consentimiento (Art. 6.1.a RGPD) en su CMP; en ese caso Advia aplica el consentimiento. El usuario puede oponerse (ver la sección 14.1). Las cookies requieren siempre consentimiento (Purpose 1).

- **Descripción:** Registrar eventos del ciclo de vida de la creatividad para reportar a los anunciantes el rendimiento agregado de sus campañas. Cuando esté activa y exista consentimiento para el Purpose 1, la cookie \`advia_uid\` permitirá además reportar usuarios únicos y alcance sin contar dos veces el mismo navegador. En la SSP, registrar pujas, victorias e impresiones para reportar rendimiento a los publishers (victorias, impresiones e ingresos por espacio publicitario, dominio, fecha y hora) y calcular su reparto de ingresos. Los recuentos de impresiones y clicks sirven para facturar y calcular el reparto de ingresos con los publishers.

- **Retención:** 90 días (datos en bruto). Transcurrido este plazo, los datos en bruto se eliminan; únicamente se conservan métricas agregadas por campaña sin datos personales. Los registros de la SSP, que no guardan la IP ni identificadores, tienen los plazos de la sección 8.

### Purpose 10 – Desarrollar y mejorar servicios

- **Base legal:** Consentimiento (Art. 6.1.a RGPD).

- **Descripción:** Usar los registros de subastas de la SSP para ajustar la subasta, por ejemplo los tiempos de espera. Esos registros no guardan la IP ni identificadores. Al no tener datos personales, se hacen y se usan también sin ese consentimiento. No se crean perfiles ni se combinan datos con otras fuentes.

- **Retención:** 90 días para los datos personales; los registros de subastas, victorias e impresiones de la SSP tienen los plazos de la sección 8.

### Special Purpose 1 – Garantizar la seguridad, prevenir y detectar el fraude y corregir errores

- **Base legal:** Interés legítimo (Art. 6.1.f RGPD). El TCF clasifica este tratamiento como Special Purpose sin derecho de oposición vía el framework.

- **Descripción:** En la SSP, comprobar que las peticiones vienen de publishers autorizados, filtrar los bots que se identifican en su User Agent, invalidar los enlaces de victoria e impresión falsos o caducados, detectar fraude con los registros de la subasta, asegurar el servicio y depurar errores.

- **Retención:** 90 días para los datos personales; los registros de subastas, victorias e impresiones de la SSP tienen los plazos de la sección 8.

### Special Purpose 2 – Entregar y presentar publicidad y contenido

- **Base legal:** Interés legítimo (Art. 6.1.f RGPD). El TCF clasifica este tratamiento como Special Purpose sin derecho de oposición vía el framework, por ser indispensable para la entrega técnica del contenido.

- **Descripción:** Recibir y responder a ad requests, entregar los ficheros del creativo al navegador, y responder a la interacción del usuario con el anuncio. En la SSP, devolver a Prebid.js la puja ganadora y su creativo.

- **Retención:** 90 días (alineado con Purpose 7; la IP no se guarda).

### Special Purpose 3 – Guardar y comunicar las elecciones de privacidad

- **Base legal:** Interés legítimo (Art. 6.1.f RGPD). El TCF clasifica este tratamiento como Special Purpose sin derecho de oposición vía el framework, ya que su finalidad es precisamente respetar las elecciones de privacidad del usuario.

- **Descripción:** Verificar y propagar las señales TCF (TC String) para que el ecosistema publicitario aplique correctamente las elecciones de privacidad del usuario. En la SSP, Prebid Server lee la TC String de la petición de puja y la reenvía sin modificar a los exchanges.

- **Retención:** 0 días (la TC String se procesa en memoria y se descarta tras la propagación).

### Resto de Purposes del TCF

Advia **no declara** los Purposes 3, 5, 6, 8, 9 y 11, al no realizar ninguno de los tratamientos cubiertos por esos propósitos (creación de perfiles publicitarios, estadísticas de audiencia, personalización de contenido editorial, medición de contenido editorial o selección de contenido). Advia tampoco declara Features ni Special Features: no combina datos con fuentes externas, no enlaza dispositivos, no identifica dispositivos a partir de datos enviados automáticamente, no procesa geolocalización precisa y no escanea características del dispositivo.

## 6. Destinatarios de los datos

Advia no vende datos personales.

**SSP.** Para que los anunciantes pujen por el espacio publicitario, Advia envía la petición de puja (IP, datos del dispositivo, URL de la página, ID de usuario del exchange al que se envía, leído de la cookie \`uids\`, identificadores de usuario que el publisher incluya en \`user.eids\`, datos propios del publisher y TC String) a los **exchanges publicitarios** (ver la sección 3), que la pasan a los **DSPs** con los que trabajan. Si el usuario no ha dado consentimiento para el Purpose 2, para ese exchange y para Advia, o si la TC String falta o no es válida, la petición se envía igualmente, pero antes se retiran todos los identificadores de usuario y de dispositivo, la dirección IP completa, la localización más precisa que la región, los intereses, el año de nacimiento, el género y las palabras clave. Si el publisher prohíbe el Purpose 2 a un exchange, no se le envía. Los exchanges y los DSPs actúan como responsables independientes del tratamiento.

**Ad server.** Durante la ejecución del creativo, Advia propaga la **TC String íntegra y sin modificación** a píxeles de terceros que la creatividad haya activado (verificadores de visibilidad y calidad como Adloox, DoubleVerify, IAS, Moat, y ad servers de retargeting que el anunciante haya integrado), para que cada uno de ellos pueda aplicar sus propias reglas de cumplimiento conforme a la señal de privacidad del usuario.

Cada uno de esos terceros actúa como responsable del tratamiento independiente respecto a los datos que procesa.

## 7. Transferencias internacionales

Advia procesa los datos en infraestructura alojada dentro del Espacio Económico Europeo. Si alguno de los píxeles de terceros que la creatividad active, o alguno de los que reciben la petición de puja de la SSP (los exchanges y los DSPs a través de ellos), realiza transferencias internacionales, cada uno de esos terceros es responsable de declarar y cumplir con las garantías aplicables (Art. 44 y ss. RGPD).

## 8. Plazos de conservación

- **Eventos de rendimiento del ad server (Purpose 7, SP2):** 90 días en bruto, tras los cuales se eliminan; solo se conservan métricas agregadas por campaña sin datos personales ni identificadores asociados al usuario.

- **Registros de subastas, victorias e impresiones de la SSP (Purpose 2, Purpose 7, Purpose 10, SP1):** 90 días para las subastas, 13 meses para las victorias e impresiones, 3 años para una copia diaria de ambas y sin fecha de fin para los totales por hora. No guardan la dirección IP, identificadores de usuario o de dispositivo, la TC String ni la dirección de la página.

- **Datos propios del publisher en la petición de puja (Purpose 4):** máximo 90 días. Los registros de subastas, victorias e impresiones de la SSP no los guardan.

- **Cookie \`advia_uid\` (Purpose 1, ad server, todavía no activa):** vigencia máxima de 365 días desde su última renovación en el navegador del usuario. Conviene distinguir los dos plazos: la cookie podrá persistir en el navegador hasta 1 año, mientras que los registros de evento que ese identificador permite deduplicar se eliminan a los 90 días. El usuario podrá retirar el consentimiento o borrar la cookie en cualquier momento, desde [advia.tech/opt-out](/opt-out), a través del CMP del publisher o desde su navegador.

- **Cookie \`uids\` (Purpose 1, SSP):** vigencia máxima de 90 días desde la última sincronización. El usuario puede eliminarla en cualquier momento desde su navegador.

- **Cookie \`advia_optout\`:** 1 año, renovada mientras la exclusión siga activa.

- **TC String (SP3):** no se persiste — se procesa en memoria y se descarta tras la propagación.

- **Dirección IP:** no se guarda — se procesa al vuelo para responder a la petición y, en la SSP, para reenviarla a un exchange con el consentimiento del usuario. No está en los eventos del ad server, en los registros de subastas, victorias e impresiones de la SSP ni en el registro de peticiones de los servidores de ambos servicios.

## 9. Cookies y almacenamiento en el dispositivo del usuario

En sus servicios publicitarios, Advia declara **dos cookies propias con identificador**, \`advia_uid\` (ad server, **todavía no activa**: Advia no la escribe hoy) y \`uids\` (SSP), y un registro de exclusión estrictamente necesario, \`advia_optout\`, que no contiene ningún identificador.

El sitio web corporativo advia.tech es un contexto distinto y sí utiliza almacenamiento cliente para recordar sus preferencias de cookies; se describe en la [Política de Cookies](/cookies-policy) y en la sección 15.

| Identificador | Tipo | Dominio | Duración máxima | Finalidad |
| --- | --- | --- | --- | --- |
| \`advia_uid\` (todavía no activa) | Cookie | \`*.advia.tech\` | 1 año (31.536.000 s), renovada en cada interacción del navegador con los dominios de Advia | Purposes 1 y 7 — asociar eventos del mismo navegador para deduplicar impresiones y reportar usuarios únicos y alcance de la campaña. |
| \`uids\` | Cookie de Prebid Server | \`ssp.advia.tech\` | 90 días (7.776.000 s), renovada en cada sincronización | Purposes 1, 2, 4 y 7 — guardar los IDs de usuario que cada exchange devuelve en el cookie sync, para incluirlos en la petición de puja, permitir que los exchanges y los DSPs reconozcan el navegador y elijan el anuncio, también con sus perfiles, y medir el rendimiento. |
| \`advia_optout\` | Cookie | \`*.advia.tech\` | 1 año (31.536.000 s), renovada mientras siga excluido | Registrar que este navegador se ha excluido. Su contenido íntegro es el valor \`1\`: no contiene ningún identificador. Cookie técnica, exenta de consentimiento conforme al Art. 22.2 LSSI-CE y al Art. 5(3) ePrivacy. Se establece únicamente si el usuario la solicita en [advia.tech/opt-out](/opt-out). Su efecto se explica en la sección 14.1. |

**Consentimiento:** al tratarse de almacenamiento y acceso a información en el equipo terminal del usuario, las cookies \`advia_uid\` y \`uids\` están sujetas al **Art. 22.2 de la Ley 34/2002 de Servicios de la Sociedad de la Información (LSSI-CE)** y al **Art. 5(3) de la Directiva 2002/58/CE (ePrivacy)**. Advia requiere **consentimiento previo del usuario** para Advia bajo el Purpose 1, recabado por el CMP del publisher y señalizado en la TC String. Sin él, Prebid Server no responde a las peticiones de sincronización ni escribe \`uids\`, y \`advia_uid\`, cuando esté activa, no se escribirá ni se leerá: los eventos se registrarán sin ese identificador.

**Acceso no-cookie:** la entrega del creativo implica el almacenamiento de sus ficheros en la caché HTTP del navegador, y las creatividades rich media pueden usar almacenamiento web (localStorage/sessionStorage) dentro de su iframe durante la ejecución. Advia no almacena identificadores adicionales mediante estos mecanismos y Prebid Server no usa almacenamiento no-cookie. El \`journeyId\` no es almacenamiento en el dispositivo: se genera efímeramente dentro del iframe del creativo, no persiste entre ejecuciones y no se escribe en el navegador.

**Gestión y revocación:** el usuario puede otorgar o retirar su consentimiento en cualquier momento a través del CMP del publisher (gestión granular por Vendor y Purpose), excluirse de forma directa en [advia.tech/opt-out](/opt-out) y eliminar las cookies desde la configuración de su navegador.

**Transparencia técnica:** esta declaración se publica también en formato legible por máquina, conforme a las Especificaciones del TCF, en [advia.tech/.well-known/tcf/vendor-storage-disclosure.json](https://advia.tech/.well-known/tcf/vendor-storage-disclosure.json), la URL registrada por Advia en la Global Vendor List.

## 10. Derechos del usuario

Conforme al RGPD y a la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), el usuario tiene los siguientes derechos respecto a sus datos personales:

- Acceso (Art. 15 RGPD)

- Rectificación (Art. 16 RGPD)

- Supresión ("derecho al olvido", Art. 17 RGPD)

- Limitación del tratamiento (Art. 18 RGPD)

- Portabilidad (Art. 20 RGPD)

- **Oposición (Art. 21 RGPD)** — incluyendo, cuando el tratamiento se basa en interés legítimo, el derecho a oponerse en cualquier momento.

- Retirar el consentimiento en cualquier momento, cuando el tratamiento se base en consentimiento.

**Canal de ejercicio:** puede ejercer estos derechos enviando un correo electrónico a [privacy@advia.tech](mailto:privacy@advia.tech), identificándose debidamente.

**Exclusión inmediata y sin identificación:** en [advia.tech/opt-out](/opt-out) puede oponerse al registro de sus eventos publicitarios en el ad server y retirar el consentimiento para la cookie \`uids\` y, cuando esté activa, para \`advia_uid\`. Es un mecanismo de autoservicio, gratuito, de efecto inmediato y que no requiere que nos facilite ningún dato. La misma página permite revertir la exclusión. La sección 14.1 explica qué se sigue contando sin datos personales y en qué navegadores no funciona.

**Gestión granular vía CMP:** para los tratamientos bajo el TCF, la forma más directa de gestionar sus elecciones (consentimiento u oposición por Vendor y por Purpose) es mediante el **CMP (Consent Management Platform) del publisher** donde se sirve el anuncio. Tras una oposición a la medición (Purpose 7), Advia sigue contando el anuncio, pero sin datos personales (ver la sección 14.1).

**Reclamación ante la autoridad de control:** si considera que el tratamiento de sus datos no es conforme a la normativa, puede presentar una reclamación ante la **Agencia Española de Protección de Datos (AEPD)** — C/ Jorge Juan, 6, 28001 Madrid — [www.aepd.es](https://www.aepd.es).

## 11. Decisiones automatizadas

Advia no toma decisiones automatizadas con efectos jurídicos o significativos sobre el usuario (Art. 22 RGPD). Advia no crea perfiles de usuarios.

## 12. Menores

Advia no dirige su servicio a menores de edad ni trata intencionadamente datos personales de menores. Si se identificara un tratamiento no intencionado de datos de menores, se procederá a su eliminación conforme a los mecanismos previstos en esta política.

## 13. Modificaciones de la política

Esta política puede actualizarse para reflejar cambios en las prácticas de tratamiento, en el marco legal aplicable o en las obligaciones del TCF. La versión vigente será siempre la publicada en esta URL, con indicación de la fecha de última actualización.

## 14. Interés Legítimo

Esta sección describe los intereses legítimos que Advia persigue al amparo del Art. 6.1.f RGPD para los tratamientos declarados en el TCF, junto con el resumen del resultado del Legitimate Interest Assessment (LIA) realizado para cada uno. Los Purposes 1, 2, 4 y 10 quedan fuera del alcance de esta sección: se basan en **consentimiento**, no en interés legítimo — ver la sección 5.

### 14.1 Purpose 7 – Medir el rendimiento de la publicidad

**Interés legítimo perseguido:** reportar a los anunciantes el rendimiento agregado de sus campañas publicitarias (impresiones, clicks, viewability, reproducciones de vídeo), que constituye la prestación principal del servicio de ad server y condición de competitividad en el mercado.

**Por qué es necesario:** sin esta medición Advia no podría reportar rendimiento a los anunciantes ni ofrecer el desglose por dispositivo/navegador que es estándar en el sector. No existen alternativas menos intrusivas compatibles con esta finalidad: la medición sin User Agent impide el desglose; el muestreo estadístico rompe la facturación por impresión entregada; la agregación 100 % anónima imposibilita distinguir impresiones individuales.

**Por qué no prevalecen los derechos del usuario:** el tratamiento se diseña con minimización por defecto (sin IP en los eventos, sin fingerprinting, sin cruce con fuentes externas). En la SSP, los registros de subastas, victorias e impresiones no guardan la IP ni identificadores. El registro de peticiones de los servidores del ad server y de la SSP tampoco guarda la IP. El \`journeyId\` es efímero y se regenera en cada impresión. En el ad server, el User Agent, el referrer y las señales del dispositivo solo se registran con el consentimiento del usuario cuando aplica el RGPD, y sin base legal el evento se cuenta sin datos personales. La retención de los datos personales se limita a 90 días; los registros de subastas, victorias e impresiones de la SSP tienen los plazos de la sección 8. Los identificadores persistentes, \`advia_uid\` (todavía no activo) y \`uids\`, requieren siempre el consentimiento previo del usuario (Purpose 1). \`advia_uid\` será un valor pseudónimo y aleatorio, limitado al dominio de Advia, que no se cruzará con otras fuentes y se empleará exclusivamente para evitar contar dos veces el mismo navegador en las cifras de alcance — no para perfilar, personalizar ni seguir al usuario entre sitios. Si el usuario no consiente, la medición funciona sin esos identificadores. El tratamiento es consistente con las expectativas razonables de cualquier usuario que navega por un publisher adherido al TCF: toda la publicidad digital se mide para contabilizar el número de anuncios servidos y su rendimiento — es una práctica universal y consolidada en el sector, expresamente descrita en el Purpose 7 del TCF. Los recuentos de impresiones y clicks sirven además para facturar y calcular el reparto de ingresos con los publishers.

**Derecho de oposición:** el usuario puede oponerse a este tratamiento en cualquier momento, de tres formas:

- **En el CMP de la web donde ve el anuncio** (gestión granular por Vendor y Purpose). El ad server sigue contando el anuncio, pero sin datos personales. Guarda solo los identificadores del anuncio, el dominio de la web, qué ha pasado (por ejemplo, impresión o click), la hora, la posición del vídeo si el anuncio lo tiene, si parece una persona o un bot, un código aleatorio que solo vale para esa carga del anuncio, los códigos de campaña que el anunciante puede añadir a sus enlaces de seguimiento, que no deben identificar a una persona, y dos marcas: "sin consentimiento" y "se aplica el RGPD". No guarda la dirección completa de la página, el navegador ni datos del dispositivo. Hace lo mismo si el publisher no permite que Advia mida o exige un consentimiento que el usuario no ha dado, y si la TC String falta o no es válida.

- **En [advia.tech/opt-out](/opt-out)**, sin necesidad de identificarse ni de facilitar dato alguno. El ad server deja de registrar los eventos de ese navegador. La SSP pide anuncios sin datos personales y no sincroniza la cookie \`uids\`, que borra en la siguiente sincronización. Esta opción se guarda en una cookie: si el navegador bloquea las cookies de terceros (por ejemplo, Safari y Firefox por defecto), Advia no la recibe y solo se aplican las elecciones hechas en el CMP.

- **Escribiendo a [privacy@advia.tech](mailto:privacy@advia.tech).**

En todos los casos, la SSP sigue registrando las subastas, las victorias y las impresiones, siempre sin la dirección IP, identificadores de usuario o de dispositivo, la TC String ni la dirección de la página.

La existencia de una vía de exclusión gratuita, de un clic y sin identificación se ha tenido en cuenta en la ponderación anterior: reduce el impacto del tratamiento sobre quien no desea ser medido.

### 14.2 Special Purpose 2 – Entregar y presentar publicidad

**Interés legítimo perseguido:** operar técnicamente el ad server — recibir ad requests, entregar creatividades al navegador del usuario y responder a sus interacciones.

**Por qué es necesario:** sin esta entrega técnica el servicio no existe. Es el tratamiento mínimo y universal que realiza cualquier ad server del ecosistema digital: entregar los ficheros del creativo en respuesta a la llamada del navegador. Sus datos (fundamentalmente la IP para enviar la respuesta HTTP) son técnicamente indispensables.

**Por qué no prevalecen los derechos del usuario:** en la entrega del ad server la IP se procesa al vuelo para responder a la petición y no se guarda; en la SSP, la respuesta a la petición de puja no añade datos a los registros descritos en el Purpose 7. En el marco de esta finalidad no se usan cookies ni se crean identificadores: la entrega de la creatividad no depende de la cookie \`advia_uid\` ni de ningún otro identificador, se realiza igual con o sin consentimiento, y las cookies se amparan en su propia base legal (consentimiento, Purpose 1 — ver la sección 5). No se cruzan datos con fuentes externas. El tratamiento es inherente al funcionamiento de internet y consistente con cualquier interacción del navegador con un servidor web. El TCF clasifica este tratamiento como Special Purpose sin derecho de oposición vía el framework, reconociendo su carácter indispensable.

### 14.3 Special Purpose 3 – Guardar y comunicar las elecciones de privacidad

**Interés legítimo perseguido:** verificar y propagar las señales TCF (TC String) a lo largo de la cadena publicitaria para que Advia y el resto del ecosistema respeten las elecciones de privacidad del usuario.

**Por qué es necesario:** sin este procesamiento, Advia no podría verificar su base legal antes de aplicar tratamientos condicionales (p. ej. registro del User Agent bajo Purpose 7) ni garantizar que el resto de vendors del ecosistema reciben la señal de privacidad sin pérdida de información.

**Por qué no prevalecen los derechos del usuario:** el único dato tratado es la propia TC String (que no contiene identificadores del usuario, solo sus preferencias), que se procesa en memoria y se descarta tras la propagación. El tratamiento es directamente favorable al data subject: su finalidad es respetar y propagar sus elecciones de privacidad. El ad server aplica el consentimiento, la oposición expresada en el CMP y las restricciones del publisher para la medición (ver la sección 14.1). El TCF clasifica este tratamiento como Special Purpose sin derecho de oposición vía el framework, ya que no tendría sentido objetar al respeto de las propias preferencias.

### 14.4 Special Purpose 1 – Garantizar la seguridad, prevenir y detectar el fraude y corregir errores

**Interés legítimo perseguido:** proteger a publishers, anunciantes y usuarios del fraude publicitario, y mantener la SSP segura y operativa.

**Por qué es necesario:** sin comprobar el origen de las peticiones y la validez de los enlaces de victoria e impresión, cualquiera podría usar el servicio en nombre de un publisher o inventar impresiones, y Advia no podría corregir errores de la subasta.

**Por qué no prevalecen los derechos del usuario:** los datos solo se usan para seguridad, fraude y errores; no se crean perfiles ni se combinan con otras fuentes; los registros de subastas, victorias e impresiones no guardan la IP ni identificadores, y el registro de peticiones de los servidores de la SSP tampoco guarda la IP. El TCF clasifica este tratamiento como Special Purpose sin derecho de oposición vía el framework, por ser necesario para la seguridad del servicio.

### Documentación interna

Los Legitimate Interest Assessments (LIAs) completos con los tres tests obligatorios (Purpose test, Necessity test, Balancing test) se conservan internamente por Advia como registro de accountability conforme al Art. 5.2 y 24 RGPD, y están disponibles para las autoridades de control que así lo requieran.

## 15. Visitantes de este sitio web (advia.tech)

Esta sección se aplica únicamente a quienes navegan por \`advia.tech\`, el sitio corporativo de Advia. Aquí Advia es responsable del tratamiento por derecho propio; nada de lo descrito en esta sección forma parte de su actividad como vendor 1586 del TCF ni se declara en el framework.

### Medición de tráfico del sitio

En cada petición de página, el servidor de advia.tech envía una llamada de medición a \`events.advia.tech\`. Esta llamada se realiza **de servidor a servidor, no desde su navegador**. Lleva el User Agent de su navegador (tipo de navegador, versión y sistema operativo) y la URL de la página solicitada, pero ninguno de los dos se guarda. Solo se registra:

- La **visita** a advia.tech.

- La **fecha y la hora**.

- Si parece **una persona o un bot**.

No se registran la página visitada, el navegador ni el dispositivo.

**Dirección IP:** la petición llega a \`events.advia.tech\` acompañada de una dirección IP, como ocurre en cualquier comunicación por internet. Advia **no la trata como dato de negocio**: no interviene en la medición, no se asocia a los registros de tráfico ni se conserva junto a ellos. El registro de peticiones de este sitio web tampoco guarda la dirección IP.

**Finalidad:** conocer el volumen de tráfico del sitio corporativo (cuántas visitas recibe, cuándo, y si son de personas o de bots) para mantenerlo y mejorarlo.

**Base legal:** interés legítimo (Art. 6.1.f RGPD). El interés perseguido es conocer el tráfico del propio sitio corporativo. El tratamiento es mínimo: el User Agent y la URL acompañan a la llamada y no se guardan, y solo se registran la visita, su fecha y hora y si parece una persona o un bot, sin identificador de usuario y sin posibilidad de reconstruir una sesión ni de reconocer a un visitante recurrente. La dirección IP, aunque acompaña técnicamente a la petición, no se trata como dato de negocio ni se conserva asociada a la medición. Por ello no prevalecen los derechos y libertades del interesado.

**No implica almacenamiento en su dispositivo:** esta medición no escribe ni lee cookies, localStorage ni ningún otro dato en su equipo, por lo que queda fuera del ámbito del Art. 22.2 de la Ley 34/2002 (LSSI-CE) y del Art. 5(3) de la Directiva 2002/58/CE (ePrivacy). Las cookies que sí utiliza este sitio web se describen en la [Política de Cookies](/cookies-policy), y se gestionan mediante el banner de consentimiento. La excepción es la cookie de exclusión \`advia_optout\`, que solo se establece si usted la solicita en [advia.tech/opt-out](/opt-out) y que, por ser estrictamente necesaria para recordar su negativa, no requiere consentimiento.

**Conservación:** 90 días en bruto. Transcurrido ese plazo los registros se eliminan y solo se conservan recuentos agregados de visitas, sin datos personales.

**Sus derechos:** son los descritos en la sección 10, incluido el derecho de oposición del Art. 21 RGPD. Puede ejercerlo de forma inmediata en [advia.tech/opt-out](/opt-out): si su navegador presenta la cookie de exclusión, esta medición no llega a realizarse — la llamada al servicio de medición se suprime por completo, no se envía y no se registra nada. También puede escribir a [privacy@advia.tech](mailto:privacy@advia.tech).

## 16. Candidatos a posiciones de empleo

Esta sección se dirige a las personas que envían su candidatura a una posición publicada en [advia.tech/careers](/careers), o su CV sin una posición concreta. Aquí Advia también actúa como responsable del tratamiento por derecho propio.

**Datos que tratamos:** los que nos facilita en el formulario: nombre y apellidos, email, teléfono (opcional), perfil de LinkedIn, CV y las respuestas a las preguntas de la posición. Guardamos además el idioma en que rellenó el formulario, la fecha y hora del envío, si marcó la casilla para conservar su candidatura y la versión de este aviso que se le mostró. Le pedimos que no incluya en el CV datos de categorías especiales (salud, ideología, religión…) ni una fotografía, porque no los necesitamos para valorar su candidatura.

**Finalidad:** gestionar el proceso de selección de la posición a la que se presenta: valorar su candidatura, contactarle, confirmarle por email que la hemos recibido y, en su caso, convocarle a las siguientes fases. Si nos envía su CV sin una posición concreta, la finalidad es tenerle en cuenta en los procesos de selección que abramos durante los 24 meses siguientes.

**Base legal:** la aplicación, a petición suya, de medidas precontractuales (Art. 6.1.b RGPD): enviar la candidatura es pedirnos que la valoremos para un posible contrato. Si marca la casilla «Guardad mi candidatura para futuros procesos», conservarla para otras posiciones se basa en su consentimiento (Art. 6.1.a RGPD), que puede retirar en cualquier momento sin que afecte a la licitud del tratamiento anterior. Enviar su CV sin una posición concreta se basa siempre en su consentimiento, que da al marcar la casilla del formulario.

**Quién accede y dónde se guardan:** el CV y las respuestas se guardan en una unidad compartida de Google Drive a la que solo tienen acceso los fundadores de Advia. En nuestra herramienta interna de gestión (Advia OS) guardamos solo su nombre, su email, su perfil de LinkedIn, la fase del proceso en que está su candidatura y el enlace a su carpeta. Google LLC presta estos servicios como encargado del tratamiento de Advia (Google Workspace y Google Cloud).

**Protección contra spam:** el formulario usa Google reCAPTCHA para distinguir personas de programas automáticos. reCAPTCHA recoge datos técnicos del navegador y del dispositivo y los trata conforme a la [Política de privacidad](https://policies.google.com/privacy) y las [Condiciones del servicio](https://policies.google.com/terms) de Google. Su resultado solo sirve para aceptar o rechazar el envío: nunca se usa para valorar a un candidato.

**Destinatarios:** no cedemos sus datos a terceros. Si se incorpora a Advia, los datos necesarios pasarán a su expediente laboral.

**Transferencias internacionales:** su CV y sus respuestas se almacenan en servidores de Google situados en la Unión Europea. La única excepción es reCAPTCHA: Google puede tratar los datos técnicos que recoge fuera del Espacio Económico Europeo, con las garantías del Marco de Privacidad de Datos UE-EE. UU., en el que Google LLC está certificada.

**Conservación:**

- Mientras dure el proceso de selección de la posición.
- Si el proceso termina sin contratarle y **no** marcó la casilla, suprimimos su candidatura (la carpeta de Drive y el registro en Advia OS) cuando se cierra el proceso.
- Si marcó la casilla, o si nos envió su CV sin una posición concreta, la conservamos durante **24 meses** desde el envío para tenerle en cuenta en otras posiciones, salvo que retire antes su consentimiento.
- Tras la supresión, los datos pueden quedar bloqueados durante los plazos legales de prescripción de posibles reclamaciones, solo a disposición de jueces, tribunales y autoridades.

**Decisiones automatizadas:** no tomamos decisiones sobre candidatos basadas únicamente en un tratamiento automatizado. Las candidaturas las valoran personas del equipo.

**Sus derechos:** los descritos en la sección 10. Para ejercerlos, o para retirar el consentimiento de conservar su candidatura, escriba a [privacy@advia.tech](mailto:privacy@advia.tech) o a [careers@advia.tech](mailto:careers@advia.tech).`;

export const EN = `**Data controller:** ADVIA MEDIA SOLUTIONS, S.L.

**Tax ID (NIF):** B19456417

**Registered address:** Calle Naciones, 10 – Local, 28006, Madrid (Spain)

**Activity:** Advertising, public relations and similar services (CNAE 7311)

**Privacy contact and rights exercise:** [privacy@advia.tech](mailto:privacy@advia.tech)

**Last update:** 2026-12-29 · **Version:** 2.8

## 1. Introduction

This Privacy Policy describes how ADVIA MEDIA SOLUTIONS, S.L. ("Advia", "we") processes personal data within its two advertising services: the **ad server**, when end-user browsers interact with the advertising creatives that Advia hosts and serves, and the **SSP** (Prebid Server at \`ssp.advia.tech\`), when a publisher's page requests ads from Advia through Prebid.js.

Advia acts as a **technical intermediary** between DSPs (Demand-Side Platforms), SSPs (Supply-Side Platforms) and publishers participating in the **IAB Europe Transparency & Consent Framework (TCF)**. Advia does not maintain a direct relationship with the end user: the user-facing point of contact for transparency and consent management is the **publisher's CMP** where the ad is served.

Sections 2 to 14 of this policy are addressed to the **end user** whose activity may generate data processed by Advia during ad delivery and measurement — that is, the user browsing a publisher's site where Advia serves an ad or receives a bid request.

**Section 15** covers a different situation: visitors to this website itself, \`advia.tech\`, where Advia acts as a controller in its own right and not in its capacity as a TCF vendor. **Section 16** is addressed to people who apply for a job position at Advia.

## 2. Participation in IAB Europe TCF

ADVIA MEDIA SOLUTIONS, S.L. participates in the IAB Europe Transparency & Consent Framework and complies with its Specifications and Policies. The identification number of ADVIA MEDIA SOLUTIONS, S.L. within the framework is **1586**.

Independently of the TCF, Advia offers its own opt-out mechanism at [advia.tech/opt-out](/opt-out). It is not a CMP and does not alter your TC String: it is an additional, direct channel, described in full on that page and in section 14.1.

## 3. What Advia does

### The ad server

Advia generates ad tags (VAST/JavaScript) pointing to creatives hosted on its infrastructure. When a DSP wins an ad auction, the user's browser executes the corresponding ad tag script, which loads the creative from Advia's servers.

During creative delivery and execution, Advia may:

- Receive and respond to technical requests (ad requests).

- Deliver the creative files to the user's browser.

- Parse the TC String provided by the publisher's CMP to verify the legal basis applicable to each processing activity.

- Propagate the TC String intact and unmodified to third-party pixels activated by the creative (verification vendors such as Adloox, DoubleVerify, IAS, Moat, and retargeting ad servers).

- Log creative lifecycle events (impression, click, viewable, video play and similar) to report campaign performance to the advertiser.

- In the future, write and read a first-party cookie (\`advia_uid\`) in the user's browser, to deduplicate impressions in reach reporting. **This cookie is not active yet.** When it is, it will only be used with the user's consent for Advia and for TCF Purpose 1. See section 9.

### The SSP (Prebid Server)

Advia also operates an SSP on Prebid Server at \`ssp.advia.tech\`. It works as follows:

1. **Bid request.** When a publisher's page loads, Prebid.js sends a bid request to \`ssp.advia.tech\`. It contains the user's IP address, device data (User Agent, device type, operating system, screen size), the page URL, the available ad slots, the TC String from the publisher's CMP and, if the publisher includes them, third-party user identifiers (for example UID2, ID5 or hashed emails) in \`user.eids\` and the publisher's own data about the user (see "Data sent by the publisher").

2. **Sending to exchanges.** Advia forwards the request to **ad exchanges**: the SSPs where it holds a seller seat, which pass it on to the DSPs they work with. Each exchange is a vendor registered in the TCF and is checked by its own Vendor ID. Their names will be added to this policy when each one is connected. Before each request is sent, Prebid Server checks in the TC String whether the user has given consent for Purpose 2, for that exchange and for Advia. **If not, or if the TC String is missing or invalid, the request is still sent, but the following are removed first:** all user and device identifiers, the full IP address, any location more precise than the region, interests, year of birth, gender and keywords. In that case the exchange receives the TC String, the page or app, the ad slots, basic device data (browser, model, language) and the country and region if they come in the request. If the publisher forbids Purpose 2 to an exchange in its CMP, the request is not sent to that exchange. If the publisher forbids it to Advia, or requires legitimate interest for it, the request is sent without that data. The same happens if the browser has Advia's opt-out (see section 14.1). On many websites, Prebid.js does not call Advia when the user refuses.

3. **Selection.** Advia chooses the winning bid using limited data from the request (page context, device type, country or region if they come in the request), without user profiles, and returns the ad to the publisher (TCF Purpose 2). It also does so when the request was sent without the data listed in point 2.

4. **Cookie sync.** So that the exchanges and the DSPs can recognise the browser, Prebid Server synchronises IDs: each exchange returns its user ID and Prebid Server stores it in the \`uids\` cookie in the browser itself (see section 9). Advia does not keep that table of IDs on its servers. Prebid Server only synchronises and writes \`uids\` if the TC String gives Advia (1586) consent for Purpose 1 and the user has not opted out at [advia.tech/opt-out](/opt-out) (see section 14.1).

5. **Records.** Advia records bids, wins and impressions to measure performance and calculate the revenue share with the publisher (Purpose 7), detect fraud and fix errors (Special Purpose 1) and improve the auction (Purpose 10). These records do not store the IP address, user or device identifiers, the TC String or the page address. The request logs of the SSP and ad server servers do not store the visitor's IP address, the request address or the TC String either. See the retention periods in section 8. Auctions, wins and impressions are also recorded when the user has objected or has not given consent, always without that data.

6. **Bot filter.** If the User Agent is that of a known bot, the request is answered without ads and is not sent to exchanges, and that bot's impressions are recorded as invalid. The User Agent is checked in memory and is not stored.

The DSPs that receive the request may use it for their own purposes, including profiling, under their own Vendor ID and in accordance with the TC String. Advia does not create profiles or use them to choose the winning bid.

### Data sent by the publisher

The publisher may include in the bid request its own data about the user, such as interests, age, gender or keywords. Advia forwards it to the exchanges so that they and the DSPs can choose the ad. Where the GDPR applies, it only does so if the user has given consent for TCF Purpose 4, for that exchange and for Advia, and if the publisher does not restrict it in its CMP. Otherwise, the request is sent without that data. Advia does not create that data, does not build profiles or audiences with it and does not use it to choose the winning bid.

The publisher is responsible for how it obtains that data. The user can withdraw consent in the publisher's CMP.

### What Advia does NOT do

- Does not deploy cookies other than \`advia_uid\` (ad server, not active yet), \`uids\` (SSP) and \`advia_optout\` (remembers the opt-out), nor store other identifiers on the user's device (see section 9).

- Does not build user profiles or audiences. Once active, the \`advia_uid\` identifier will be used solely to deduplicate impressions so that campaign reach (unique users) can be reported; it will not be used for profiling, personalisation, ad selection or cross-site tracking.

- Does not use profiles to decide which ad to serve. In the ad server, the decision is made by the DSP upstream; in the SSP, Advia chooses the winning bid without profiles.

- Does not personalise editorial content (articles, videos, products).

- Does not perform active device fingerprinting.

- Does not process precise geolocation (latitude/longitude with more than two decimals or radius below 500 m). In the SSP it only uses the country or region that comes in the bid request; if the request carries coordinates, it truncates or removes them when the user has not accepted them.

- Does not cross-reference data with external sources (offline, CRM, loyalty, etc.).

- Does not link devices of the same user (cross-device mapping).

- Does not generate authentication identifiers (emails, phone numbers, derived hashes). In the SSP it only forwards to exchanges those that the publisher includes in the bid request.

## 4. Categories of data processed

| Category | Processing |
| --- | --- |
| Public IP address | **Ad server:** received by the HTTP server to answer the request; processed on the fly and discarded after the response. It is not stored in the events. **SSP:** received in the bid request and forwarded to the exchanges only with the user's consent for Purpose 2, for that exchange and for Advia. It is not stored in the auction, win and impression records. The request logs of the ad server and SSP servers do not store it either. |
| Device data in the bid request (SSP) | User Agent, device type, operating system and screen size, forwarded to the exchanges. The auction records only store the device type. |
| Non-precise location (SSP) | Country or region that comes in the bid request. |
| User Agent (ad server) | Where the GDPR applies, logged only with the user's consent (Purposes 1 and 7) and if the user has not objected, to enable device/browser breakdown in performance reporting to the advertiser. |
| URL/referer | URL of the page where the ad is served (context). If there is no legal basis for measuring, for example after an objection, the ad server stores only the website's domain (see section 14.1). |
| Ad interactions | Impression, click, viewable, video play and similar events. |
| TC String (CMP privacy signal) | Parsed in memory to verify the applicable legal basis and propagated intact to third parties. Not persisted. |
| Persistent pseudonymous identifier (\`advia_uid\`) | **Not active yet.** Random value in a first-party cookie on \`*.advia.tech\` with a maximum lifetime of 1 year, renewed on each interaction with Advia's domains. It will only be written and read with the user's consent for Advia (Purpose 1). Its sole purpose will be to associate events from the same browser in order to deduplicate impressions and report unique users and reach to the advertiser under Purpose 7. It is not linked to the user's real identity, is not joined with other sources and does not allow identifying the user outside Advia's domain. |
| \`uids\` cookie (SSP) | Prebid Server cookie on \`ssp.advia.tech\` with the user IDs that each exchange returns during cookie sync. Maximum lifetime of 90 days, renewed at each sync. Only written with the user's consent (Purpose 1). |
| Ephemeral internal identifiers | A \`journeyId\` is generated per impression, inside the creative's iframe, to correlate events from the same impression. Does not persist between executions, is not a device identifier and does not allow re-identifying the user. |
| Publisher's own data (SSP) | Data about the user that the publisher may include in the bid request: interests, age, gender or keywords. In the TCF categories, year of birth and gender are "User-provided data", and interests and segments are "Users' profiles". Advia forwards them to the exchanges with the user's consent for Purpose 4; it does not create them or build its own profiles with them. |
| Authentication-derived identifiers (SSP) | Identifiers such as UID2, ID5 or hashed emails that the publisher includes in the bid request (\`user.eids\`). Advia forwards them to the exchanges only with the user's consent for Purpose 2, for that exchange and for Advia; it does not generate them or use them for its own profiles. |
| Bid data (SSP) | Ad slots, bids received, winning bid, price and impression. |

## 5. Purposes and legal basis

Advia declares the following purposes within the TCF, with the corresponding legal basis under Art. 6 of the General Data Protection Regulation (GDPR):

### Purpose 1 – Store and/or access information on a device

- **Legal basis:** Consent (Art. 6(1)(a) GDPR), collected by the publisher's CMP and signalled in the TC String. As this involves storage on the user's terminal equipment, Art. 22.2 of Spanish Law 34/2002 (LSSI-CE) and Art. 5(3) of Directive 2002/58/EC (ePrivacy) also apply.

- **Description (ad server):** Writing and reading the first-party cookie \`advia_uid\`, a random pseudonymous identifier that is not active yet, to deduplicate impressions so that unique users and reach can be reported under Purpose 7, together with the technical access to the device inherent to delivering the creative (the browser's HTTP cache and web storage used by creatives inside their iframe).

- **Description (SSP):** Prebid Server writes and reads the \`uids\` cookie on \`ssp.advia.tech\` for cookie sync, and only answers sync requests if the TC String gives Advia consent for this Purpose.

- **No consent, no cookie:** if the TC String does not signal consent for Purpose 1 and for Advia as a vendor, \`uids\` is not written and \`advia_uid\`, once active, will be neither written nor read. Measurement then runs without deduplication.

- **Retention:** the \`advia_uid\` cookie expires at most 365 days after its last renewal; the \`uids\` cookie, at most 90 days after the last sync. The events associated with the identifier follow the Purpose 7 retention period (90 days raw).

- **Withdrawing consent:** besides the publisher's CMP, you can opt out directly at [advia.tech/opt-out](/opt-out) (see its effects and limits in section 14.1).

### Purpose 2 – Use limited data to select advertising

- **Legal basis:** Consent (Art. 6(1)(a) GDPR).

- **Description:** In the SSP, sending the bid request to the exchanges and choosing the winning bid with limited data (page context, device type, country or region if they come in the request), without profiles. There is no frequency capping or sequencing. Without consent, the request is sent without the data listed in the SSP part of section 3.

- **Retention:** 90 days for personal data. The SSP's auction, win and impression records, which do not store the IP address or identifiers, have the retention periods in section 8.

### Purpose 4 – Use profiles to select personalised advertising

- **Legal basis:** Consent (Art. 6(1)(a) GDPR).

- **Description:** In the SSP, forwarding to the exchanges the publisher's own data included in the bid request (interests, age, gender, keywords) and each exchange's user IDs, read from the \`uids\` cookie, so that they and the DSPs can choose the ad, also with their own profiles (see "Data sent by the publisher" in section 3). Advia does not create profiles or use them to choose the winning bid.

- **Retention:** 90 days.

### Purpose 7 – Measure advertising performance

- **Legal basis:** Legitimate interest (Art. 6(1)(f) GDPR) by default. The TCF classifies this purpose as *flexible* for Advia, so the publisher may require consent (Art. 6(1)(a) GDPR) in its CMP; in that case Advia applies consent. The user can object (see section 14.1). Cookies always require consent (Purpose 1).

- **Description:** Log creative lifecycle events to report aggregated campaign performance to advertisers. Once active, and where consent for Purpose 1 exists, the \`advia_uid\` cookie will additionally allow reporting unique users and reach without counting the same browser twice. In the SSP, record bids, wins and impressions to report performance to publishers (wins, impressions and revenue by ad slot, domain, date and time) and calculate their revenue share. Impression and click counts are used for billing and to calculate the revenue share with publishers.

- **Retention:** 90 days (raw data). After this period, raw data is deleted; only aggregated per-campaign metrics without personal data are kept. The SSP records, which do not store the IP address or identifiers, have the retention periods in section 8.

### Purpose 10 – Develop and improve services

- **Legal basis:** Consent (Art. 6(1)(a) GDPR).

- **Description:** Using the SSP's auction records to tune the auction, for example its timeouts. Those records do not store the IP address or identifiers. As they hold no personal data, they are also made and used without that consent. No profiles are created and no data is combined with other sources.

- **Retention:** 90 days for personal data; the SSP's auction, win and impression records have the retention periods in section 8.

### Special Purpose 1 – Ensure security, prevent and detect fraud, and fix errors

- **Legal basis:** Legitimate interest (Art. 6(1)(f) GDPR). The TCF classifies this as a Special Purpose with no right to object via the framework.

- **Description:** In the SSP, checking that requests come from authorised publishers, filtering bots that identify themselves in their User Agent, invalidating false or expired win and impression links, detecting fraud with the auction records, securing the service and debugging errors.

- **Retention:** 90 days for personal data; the SSP's auction, win and impression records have the retention periods in section 8.

### Special Purpose 2 – Deliver and present advertising and content

- **Legal basis:** Legitimate interest (Art. 6(1)(f) GDPR). The TCF classifies this as a Special Purpose with no right to object via the framework, as it is indispensable for the technical delivery of content.

- **Description:** Receive and respond to ad requests, deliver creative files to the browser, and respond to user interaction with the ad. In the SSP, return the winning bid and its creative to Prebid.js.

- **Retention:** 90 days (aligned with Purpose 7; the IP address is not stored).

### Special Purpose 3 – Save and communicate privacy choices

- **Legal basis:** Legitimate interest (Art. 6(1)(f) GDPR). The TCF classifies this as a Special Purpose with no right to object via the framework, since its purpose is precisely to respect the user's privacy choices.

- **Description:** Verify and propagate TCF signals (TC String) so that the advertising ecosystem correctly applies the user's privacy choices. In the SSP, Prebid Server reads the TC String from the bid request and forwards it unmodified to the exchanges.

- **Retention:** 0 days (the TC String is processed in memory and discarded after propagation).

### Remaining TCF Purposes

Advia **does not declare** Purposes 3, 5, 6, 8, 9 and 11, as it does not carry out any of the processing activities covered by those purposes (creating advertising profiles, audience statistics, personalising editorial content, measuring editorial content or selecting content). Nor does Advia declare Features or Special Features: it does not combine data with external sources, link devices, identify devices from data sent automatically, process precise geolocation or scan device characteristics.

## 6. Data recipients

Advia does not sell personal data.

**SSP.** So that advertisers can bid for the ad space, Advia sends the bid request (IP address, device data, page URL, the user ID of the exchange it is sent to, read from the \`uids\` cookie, user identifiers that the publisher includes in \`user.eids\`, the publisher's own data and the TC String) to the **ad exchanges** (see section 3), which pass it on to the **DSPs** they work with. If the user has not given consent for Purpose 2, for that exchange and for Advia, or if the TC String is missing or invalid, the request is still sent, but the following are removed first: all user and device identifiers, the full IP address, any location more precise than the region, interests, year of birth, gender and keywords. If the publisher forbids Purpose 2 to an exchange, the request is not sent to that exchange. The exchanges and the DSPs act as independent data controllers.

**Ad server.** During creative execution, Advia propagates the **TC String intact and unmodified** to third-party pixels activated by the creative (viewability and quality verification vendors such as Adloox, DoubleVerify, IAS, Moat, and retargeting ad servers integrated by the advertiser), so that each of them can apply their own compliance rules based on the user's privacy signal.

Each of those third parties acts as an independent data controller with respect to the data it processes.

## 7. International transfers

Advia processes data on infrastructure located within the European Economic Area. If any of the third-party pixels activated by the creative, or any of those that receive the SSP's bid request (the exchanges and the DSPs through them), performs international transfers, each of those third parties is responsible for declaring and complying with the applicable safeguards (Art. 44 et seq. GDPR).

## 8. Retention periods

- **Ad server performance events (Purpose 7, SP2):** 90 days raw, then deleted; only aggregated per-campaign metrics without personal data or user-linked identifiers are kept.

- **SSP auction, win and impression records (Purpose 2, Purpose 7, Purpose 10, SP1):** 90 days for auctions, 13 months for wins and impressions, 3 years for a daily copy of both, and no end date for the hourly totals. They do not store the IP address, user or device identifiers, the TC String or the page address.

- **Publisher's own data in the bid request (Purpose 4):** 90 days maximum. The SSP's auction, win and impression records do not store it.

- **\`advia_uid\` cookie (Purpose 1, ad server, not active yet):** maximum lifetime of 365 days from its last renewal in the user's browser. The two periods are distinct: the cookie may persist in the browser for up to 1 year, while the event records it deduplicates are deleted after 90 days. The user will be able to withdraw consent or delete the cookie at any time, at [advia.tech/opt-out](/opt-out), through the publisher's CMP or from their browser.

- **\`uids\` cookie (Purpose 1, SSP):** maximum lifetime of 90 days from the last sync. The user can delete it at any time from their browser.

- **\`advia_optout\` cookie:** 1 year, renewed while the opt-out remains active.

- **TC String (SP3):** not persisted — processed in memory and discarded after propagation.

- **IP address:** not stored — processed on the fly to answer the request and, in the SSP, to forward it to an exchange with the user's consent. It is not in the ad server's events, in the SSP's auction, win and impression records or in the request logs of the servers of either service.

## 9. Cookies and storage on the user's device

In its advertising services, Advia declares **two first-party cookies with an identifier**, \`advia_uid\` (ad server, **not active yet**: Advia does not write it today) and \`uids\` (SSP), and a strictly necessary opt-out record, \`advia_optout\`, which contains no identifier.

The corporate website advia.tech is a separate context and does use client-side storage to remember your cookie preferences; this is described in the [Cookies Policy](/cookies-policy) and in section 15.

| Identifier | Type | Domain | Maximum lifetime | Purpose |
| --- | --- | --- | --- | --- |
| \`advia_uid\` (not active yet) | Cookie | \`*.advia.tech\` | 1 year (31,536,000 s), renewed on each interaction of the browser with Advia's domains | Purposes 1 and 7 — associate events from the same browser to deduplicate impressions and report unique users and campaign reach. |
| \`uids\` | Prebid Server cookie | \`ssp.advia.tech\` | 90 days (7,776,000 s), renewed at each sync | Purposes 1, 2, 4 and 7 — store the user IDs that each exchange returns during cookie sync, to include them in the bid request, allow the exchanges and the DSPs to recognise the browser and choose the ad, also with their profiles, and measure performance. |
| \`advia_optout\` | Cookie | \`*.advia.tech\` | 1 year (31,536,000 s), renewed while you remain opted out | Record that this browser has opted out. Its entire contents are the value \`1\`: it carries no identifier. A technical cookie, exempt from consent under Art. 22.2 LSSI-CE and Art. 5(3) ePrivacy. It is only set if the user requests it at [advia.tech/opt-out](/opt-out). Its effect is explained in section 14.1. |

**Consent:** as they involve storing and accessing information on the user's terminal equipment, the \`advia_uid\` and \`uids\` cookies fall within the scope of **Art. 22.2 of Spanish Law 34/2002 on Information Society Services (LSSI-CE)** and **Art. 5(3) of Directive 2002/58/EC (ePrivacy)**. Advia requires **prior user consent** for Advia under Purpose 1, collected by the publisher's CMP and signalled in the TC String. Without it, Prebid Server does not answer sync requests or write \`uids\`, and \`advia_uid\`, once active, will be neither written nor read: events will be recorded without that identifier.

**Non-cookie access:** delivering the creative involves storing its files in the browser's HTTP cache, and rich media creatives may use web storage (localStorage/sessionStorage) inside their iframe while running. Advia does not store additional identifiers through these mechanisms and Prebid Server does not use non-cookie storage. The \`journeyId\` is not device storage: it is generated ephemerally within the creative's iframe, does not persist between executions and is never written to the browser.

**Management and withdrawal:** the user can give or withdraw consent at any time through the publisher's CMP (granular management per Vendor and Purpose), opt out directly at [advia.tech/opt-out](/opt-out) and delete the cookies from their browser settings.

**Technical transparency:** this disclosure is also published in machine-readable form, as required by the TCF Specifications, at [advia.tech/.well-known/tcf/vendor-storage-disclosure.json](https://advia.tech/.well-known/tcf/vendor-storage-disclosure.json), the URL Advia has registered in the Global Vendor List.

## 10. User rights

Under the GDPR and Spanish Organic Law 3/2018 on Personal Data Protection and guarantee of digital rights (LOPDGDD), the user has the following rights regarding their personal data:

- Access (Art. 15 GDPR)

- Rectification (Art. 16 GDPR)

- Erasure ("right to be forgotten", Art. 17 GDPR)

- Restriction of processing (Art. 18 GDPR)

- Data portability (Art. 20 GDPR)

- **Objection (Art. 21 GDPR)** — including, where processing is based on legitimate interest, the right to object at any time.

- Withdraw consent at any time, where processing is based on consent.

**Exercise channel:** users may exercise these rights by sending an email to [privacy@advia.tech](mailto:privacy@advia.tech), duly identifying themselves.

**Immediate opt-out, no identification required:** at [advia.tech/opt-out](/opt-out) you can object to your ad events being recorded in the ad server and withdraw consent for the \`uids\` cookie and, once active, for \`advia_uid\`. It is a self-service mechanism: free, effective immediately, and requiring no personal details from you. The same page lets you reverse the choice. Section 14.1 explains what is still counted without personal data and in which browsers it does not work.

**Granular management via CMP:** for TCF-based processing, the most direct way to manage your choices (consent or objection per Vendor and per Purpose) is via the **publisher's CMP (Consent Management Platform)** where the ad is served. After an objection to measurement (Purpose 7), Advia still counts the ad, but without personal data (see section 14.1).

**Complaint to the supervisory authority:** if you consider that the processing of your data does not comply with regulations, you may lodge a complaint with the **Spanish Data Protection Agency (AEPD)** — C/ Jorge Juan, 6, 28001 Madrid — [www.aepd.es](https://www.aepd.es).

## 11. Automated decision-making

Advia does not make automated decisions with legal or significant effects on the user (Art. 22 GDPR). Advia does not create user profiles.

## 12. Minors

Advia does not direct its service to minors nor intentionally process personal data of minors. If unintentional processing of minors' data were identified, it would be deleted in accordance with the mechanisms set out in this policy.

## 13. Policy modifications

This policy may be updated to reflect changes in processing practices, in the applicable legal framework or in TCF obligations. The current version will always be the one published at this URL, with the date of the last update indicated.

## 14. Legitimate Interest

This section describes the legitimate interests that Advia pursues under Art. 6(1)(f) GDPR for the processing activities declared in the TCF, along with the summary of the Legitimate Interest Assessment (LIA) outcome for each. Purposes 1, 2, 4 and 10 are outside the scope of this section: they rely on **consent**, not legitimate interest — see section 5.

### 14.1 Purpose 7 – Measure advertising performance

**Legitimate interest pursued:** report aggregated campaign performance (impressions, clicks, viewability, video plays) to advertisers, which constitutes the main service provided by the ad server and a condition of competitiveness in the market.

**Why it is necessary:** without this measurement Advia could not report performance to advertisers nor offer the device/browser breakdown that is standard in the industry. There are no less intrusive alternatives compatible with this purpose: measurement without User Agent prevents breakdown; statistical sampling breaks per-impression billing; 100% anonymous aggregation makes it impossible to distinguish individual impressions.

**Why user rights do not prevail:** processing is designed with minimisation by default (no IP address in the events, no fingerprinting, no joining with external sources). In the SSP, the auction, win and impression records do not store the IP address or identifiers. The request logs of the ad server and SSP servers do not store the IP address either. The \`journeyId\` is ephemeral and regenerated per impression. In the ad server, the User Agent, the referrer and device signals are only logged with the user's consent where the GDPR applies, and without a legal basis the event is counted without personal data. Retention of personal data is limited to 90 days; the SSP's auction, win and impression records have the retention periods in section 8. The persistent identifiers, \`advia_uid\` (not active yet) and \`uids\`, always require the user's prior consent (Purpose 1). \`advia_uid\` will be a pseudonymous, random value confined to Advia's own domain, never joined with other sources and used exclusively to avoid counting the same browser twice in reach figures — not to profile, personalise or track the user across sites. If the user does not consent, measurement works without those identifiers. The processing is consistent with the reasonable expectations of any user browsing a TCF-participating publisher: all digital advertising is measured to count the number of ads served and their performance — a universal and consolidated industry practice, expressly described in TCF Purpose 7. Impression and click counts are also used for billing and to calculate the revenue share with publishers.

**Right to object:** the user may object to this processing at any time, in three ways:

- **In the CMP of the website where they see the ad** (granular management per Vendor and Purpose). The ad server still counts the ad, but without personal data. It stores only the ad's identifiers, the website's domain, what happened (for example, an impression or a click), the time, the position of the video if the ad has one, whether it looks like a person or a bot, a random code that is only valid for that ad load, campaign codes that the advertiser can add to its tracking links, which must not identify a person, and two marks: "no consent" and "the GDPR applies". It does not store the full page address, the browser or device data. It does the same if the publisher does not allow Advia to measure or requires a consent that the user has not given, and if the TC String is missing or invalid.

- **At [advia.tech/opt-out](/opt-out)**, without identifying themselves or providing any data. The ad server stops recording that browser's events. The SSP requests ads without personal data and does not synchronise the \`uids\` cookie, which it deletes at the next sync. This choice is stored in a cookie: if the browser blocks third-party cookies (for example, Safari and Firefox by default), Advia does not receive it and only the choices made in the CMP apply.

- **By writing to [privacy@advia.tech](mailto:privacy@advia.tech).**

In all cases, the SSP still records auctions, wins and impressions, always without the IP address, user or device identifiers, the TC String or the page address.

The availability of a free, one-click, no-identification opt-out has been taken into account in the balancing test above: it reduces the impact of the processing on anyone who does not wish to be measured.

### 14.2 Special Purpose 2 – Deliver and present advertising

**Legitimate interest pursued:** technically operate the ad server — receive ad requests, deliver creatives to the user's browser and respond to their interactions.

**Why it is necessary:** without this technical delivery the service does not exist. It is the minimum and universal processing performed by any ad server in the digital ecosystem: serving the creative files in response to the browser's call. Its data (mainly the IP address, to send the HTTP response) is technically indispensable.

**Why user rights do not prevail:** in ad server delivery, the IP address is processed on the fly to answer the request and is not stored; in the SSP, the response to the bid request adds no data to the records described under Purpose 7. No cookies are used and no identifiers are created for this purpose: creative delivery does not depend on the \`advia_uid\` cookie or on any other identifier, it works the same with or without consent, and cookies rest on their own legal basis (consent, Purpose 1 — see section 5). No data is cross-referenced with external sources. The processing is inherent to the operation of the internet and consistent with any browser interaction with a web server. The TCF classifies this as a Special Purpose with no right to object via the framework, recognising its indispensable nature.

### 14.3 Special Purpose 3 – Save and communicate privacy choices

**Legitimate interest pursued:** verify and propagate TCF signals (TC String) along the advertising chain so that Advia and the rest of the ecosystem respect the user's privacy choices.

**Why it is necessary:** without this processing, Advia could not verify its legal basis before applying conditional processing (e.g. User Agent logging under Purpose 7) nor guarantee that other ecosystem vendors receive the privacy signal without loss of information.

**Why user rights do not prevail:** the only data processed is the TC String itself (which contains no user identifiers, only their preferences), processed in memory and discarded after propagation. The processing is directly favourable to the data subject: its purpose is to respect and propagate their privacy choices. The ad server applies the consent, the objection expressed in the CMP and the publisher's restrictions for measurement (see section 14.1). The TCF classifies this as a Special Purpose with no right to object via the framework, since it would not make sense to object to respecting one's own preferences.

### 14.4 Special Purpose 1 – Ensure security, prevent and detect fraud, and fix errors

**Legitimate interest pursued:** protect publishers, advertisers and users from advertising fraud, and keep the SSP secure and operational.

**Why it is necessary:** without checking the origin of requests and the validity of win and impression links, anyone could use the service in a publisher's name or invent impressions, and Advia could not fix auction errors.

**Why user rights do not prevail:** the data is only used for security, fraud and errors; no profiles are created and it is not combined with other sources; the auction, win and impression records do not store the IP address or identifiers, and the request logs of the SSP servers do not store the IP address either. The TCF classifies this as a Special Purpose with no right to object via the framework, as it is necessary for the security of the service.

### Internal documentation

The full Legitimate Interest Assessments (LIAs) with the three mandatory tests (Purpose test, Necessity test, Balancing test) are kept internally by Advia as an accountability record under Art. 5.2 and 24 GDPR, and are available to supervisory authorities upon request.

## 15. Visitors to this website (advia.tech)

This section applies only to people browsing \`advia.tech\`, Advia's corporate website. Here Advia is a controller in its own right; nothing described in this section forms part of its activity as TCF vendor 1586, nor is it declared in the framework.

### Website traffic measurement

On each page request, the advia.tech server sends a measurement call to \`events.advia.tech\`. This call is made **server to server, not from your browser**. It carries your browser's User Agent (browser type, version and operating system) and the URL of the requested page, but neither is stored. Only the following is recorded:

- The **visit** to advia.tech.

- The **date and time**.

- Whether it looks like **a person or a bot**.

The page visited, the browser and the device are not recorded.

**IP address:** the request reaches \`events.advia.tech\` accompanied by an IP address, as happens in any communication over the internet. Advia **does not process it as business data**: it plays no part in the measurement, is not associated with the traffic records and is not retained alongside them. This website's request logs do not store the IP address either.

**Purpose:** to know the volume of corporate site traffic (how many visits it receives, when, and whether they come from people or bots) in order to maintain and improve it.

**Legal basis:** legitimate interest (Art. 6(1)(f) GDPR). The interest pursued is knowing the traffic of our own corporate site. The processing is minimal: the User Agent and the URL accompany the call and are not stored, and only the visit, its date and time and whether it looks like a person or a bot are recorded, with no user identifier and no ability to reconstruct a session or recognise a returning visitor. The IP address, although it technically accompanies the request, is not processed as business data nor retained in association with the measurement. The data subject's rights and freedoms therefore do not override it.

**No storage on your device:** this measurement neither writes nor reads cookies, localStorage or any other data on your equipment, so it falls outside the scope of Art. 22.2 of Spanish Law 34/2002 (LSSI-CE) and Art. 5(3) of Directive 2002/58/EC (ePrivacy). The cookies this website does use are described in the [Cookies Policy](/cookies-policy), and are managed through the consent banner. The exception is the \`advia_optout\` cookie, which is only set if you request it at [advia.tech/opt-out](/opt-out) and which, being strictly necessary to remember your refusal, requires no consent.

**Retention:** 90 days raw. After that period the records are deleted and only aggregated visit counts, without personal data, are kept.

**Your rights:** those described in section 10, including the right to object under Art. 21 GDPR. You can exercise it immediately at [advia.tech/opt-out](/opt-out): if your browser presents the opt-out cookie this measurement does not take place — the call to the measurement service is suppressed entirely, never sent and nothing recorded. You may also write to [privacy@advia.tech](mailto:privacy@advia.tech).

## 16. Job applicants

This section is addressed to people who apply for a position published at [advia.tech/careers](/careers), or who send us their CV without a specific position. Here too, Advia acts as a controller in its own right.

**Data we process:** the data you give us in the form: full name, email, phone (optional), LinkedIn profile, CV and your answers to the position's questions. We also keep the language in which you filled in the form, the date and time you sent it, whether you ticked the box to keep your application, and the version of this notice you were shown. Please do not include special-category data (health, beliefs, religion…) or a photograph in your CV: we do not need them to assess your application.

**Purpose:** to manage the hiring process for the position you apply for: assess your application, contact you, confirm by email that we have received it and, where relevant, invite you to the next stages. If you send us your CV without a specific position, the purpose is to consider you in the hiring processes we open over the following 24 months.

**Legal basis:** taking steps at your request prior to entering into a contract (Art. 6.1.b GDPR): sending your application is asking us to assess it for a possible contract. If you tick the box "Keep my application for future openings", keeping it for other positions is based on your consent (Art. 6.1.a GDPR), which you can withdraw at any time without affecting the lawfulness of prior processing. Sending your CV without a specific position is always based on your consent, which you give by ticking the box in the form.

**Who has access and where it is stored:** your CV and answers are stored in a Google Drive shared drive that only Advia's founders can access. In our internal management tool (Advia OS) we only keep your name, your email, your LinkedIn profile, the stage your application is at and the link to your folder. Google LLC provides these services as Advia's processor (Google Workspace and Google Cloud).

**Spam protection:** the form uses Google reCAPTCHA to tell people apart from automated programs. reCAPTCHA collects technical browser and device data and processes it under Google's [Privacy Policy](https://policies.google.com/privacy) and [Terms of Service](https://policies.google.com/terms). Its result is only used to accept or reject the submission: it is never used to assess a candidate.

**Recipients:** we do not share your data with third parties. If you join Advia, the necessary data will become part of your employment record.

**International transfers:** your CV and answers are stored on Google servers located in the European Union. The only exception is reCAPTCHA: Google may process the technical data it collects outside the European Economic Area, with the safeguards of the EU-U.S. Data Privacy Framework, under which Google LLC is certified.

**Retention:**

- For as long as the hiring process for the position lasts.
- If the process ends without hiring you and you did **not** tick the box, we delete your application (the Drive folder and the Advia OS record) when the process closes.
- If you ticked the box, or if you sent us your CV without a specific position, we keep it for **24 months** from submission to consider you for other positions, unless you withdraw your consent earlier.
- After deletion, the data may remain blocked for the statutory limitation periods of possible claims, available only to courts and authorities.

**Automated decisions:** we do not make decisions about candidates based solely on automated processing. Applications are assessed by people on the team.

**Your rights:** those described in section 10. To exercise them, or to withdraw your consent to keeping your application, write to [privacy@advia.tech](mailto:privacy@advia.tech) or [careers@advia.tech](mailto:careers@advia.tech).`;
