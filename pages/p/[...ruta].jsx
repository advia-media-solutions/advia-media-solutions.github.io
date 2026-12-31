import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { objetoDe, pedirObjeto, rangoAcotado } from "../../src/services/paginas";

/* El HTML es autónomo: sin scripts, y solo carga ficheros de su misma carpeta. */
const POLITICA_CONTENIDO = [
  "default-src 'none'",
  "style-src 'unsafe-inline'",
  "font-src data:",
  "img-src 'self' data:",
  "media-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

/* Sin permiso para listar, el almacén puede contestar 403 en vez de 404 a lo que no existe. */
const NO_EXISTE = new Set([403, 404]);
const SERVIBLES = new Set([200, 206, 416]);

function ponerCabeceras(res, objeto, origen) {
  res.statusCode = origen.status;
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Type", objeto.tipo);
  if (objeto.esPagina) {
    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("Content-Security-Policy", POLITICA_CONTENIDO);
    return;
  }
  res.setHeader("Cache-Control", "private, max-age=3600");
  res.setHeader("Accept-Ranges", "bytes");
  for (const nombre of ["etag", "last-modified", "content-range"]) {
    const valor = origen.headers.get(nombre);
    if (valor) res.setHeader(nombre, valor);
  }
  /* Entero va sin tamaño declarado, por el límite de Cloud Run. */
  if (origen.status === 206) res.setHeader("Content-Length", origen.headers.get("content-length"));
}

/** Escribe la respuesta del almacén. Los registros no llevan nunca la ruta. */
async function servir(req, res, objeto, origen) {
  ponerCabeceras(res, objeto, origen);
  if (req.method === "HEAD" || origen.status === 416 || !origen.body) {
    await origen.body?.cancel();
    res.end();
    return;
  }
  try {
    await pipeline(Readable.fromWeb(origen.body), res);
  } catch (error) {
    /* Quien ve un vídeo corta la descarga al avanzar o al irse: no es un fallo. */
    if (error.code !== "ERR_STREAM_PREMATURE_CLOSE") {
      console.error("Páginas: descarga interrumpida:", error.code || error.name);
    }
  }
}

export async function getServerSideProps({ req, res, params }) {
  const objeto = objetoDe(params.ruta);
  if (!objeto) return { notFound: true };

  let origen;
  try {
    origen = await pedirObjeto(objeto.ruta, {
      metodo: req.method === "HEAD" ? "HEAD" : "GET",
      rango: objeto.esPagina ? null : rangoAcotado(req.headers.range),
    });
  } catch (error) {
    console.error("Páginas: el almacén no responde:", error.cause?.code || error.name);
  }
  if (origen && NO_EXISTE.has(origen.status)) {
    await origen.body?.cancel();
    return { notFound: true };
  }
  if (!origen || !SERVIBLES.has(origen.status)) {
    if (origen) console.error("Páginas: el almacén contesta", origen.status);
    await origen?.body?.cancel();
    res.statusCode = 502;
    res.end();
    return { props: {} };
  }

  await servir(req, res, objeto, origen);
  return { props: {} };
}

/* La respuesta ya se ha escrito en getServerSideProps; no hay nada que pintar. */
export default function PaginaPorClave() {
  return null;
}
