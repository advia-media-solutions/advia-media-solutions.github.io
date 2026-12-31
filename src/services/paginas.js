/**
 * Páginas sueltas que no forman parte de la web: HTML autónomo y sus ficheros,
 * guardados en un almacén aparte bajo una clave. Se sirven en /p/<clave> y
 * /p/<clave>/<fichero>. Publicar o retirar una es subir o borrar su carpeta;
 * aquí no hay ninguna lista.
 *
 * La clave va en la URL y es lo único que da acceso: nunca se escribe en los
 * registros.
 */

const ALMACEN = "https://storage.googleapis.com/advia-web-paginas";
const PORTADA = "index.html";

const FORMATO_CLAVE = /^[0-9a-f]{32}$/;
const FORMATO_FICHERO = /^\d{1,2}\.(mp4|jpg)$/;
const TIPOS = { html: "text/html; charset=utf-8", mp4: "video/mp4", jpg: "image/jpeg" };

/* Cloud Run corta las respuestas de más de 32 MiB que declaran su tamaño. Un
   vídeo se entrega por tramos: el navegador pide el siguiente cuando le hace falta. */
const TRAMO_MAXIMO_BYTES = 8 * 1024 * 1024;

/** El objeto que corresponde a los segmentos de la URL, o null si no son válidos. */
export function objetoDe(segmentos) {
  const [clave, fichero, ...resto] = segmentos;
  if (!FORMATO_CLAVE.test(clave) || resto.length > 0) return null;
  if (fichero === undefined) return { ruta: `${clave}/${PORTADA}`, tipo: TIPOS.html, esPagina: true };
  const formato = FORMATO_FICHERO.exec(fichero);
  if (!formato) return null;
  return { ruta: `${clave}/${fichero}`, tipo: TIPOS[formato[1]], esPagina: false };
}

/**
 * El rango que se pide al almacén, recortado al tramo máximo. Null si no hay
 * cabecera o no es un rango simple con inicio: entonces va el fichero entero.
 */
export function rangoAcotado(cabecera) {
  const partes = /^bytes=(\d{1,15})-(\d{0,15})$/.exec(cabecera || "");
  if (!partes) return null;
  const inicio = Number(partes[1]);
  const tope = inicio + TRAMO_MAXIMO_BYTES - 1;
  const fin = partes[2] ? Math.min(Number(partes[2]), tope) : tope;
  return fin < inicio ? null : `bytes=${inicio}-${fin}`;
}

/** La respuesta del almacén para un objeto, sin caché intermedia. */
export function pedirObjeto(ruta, { metodo, rango }) {
  return fetch(`${ALMACEN}/${ruta}`, {
    method: metodo,
    headers: { "Accept-Encoding": "identity", ...(rango ? { Range: rango } : {}) },
  });
}
