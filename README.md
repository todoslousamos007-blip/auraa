# Aura

App de streaming (Android) hecha con web + Capacitor. Lee `www/catalog.json`.

## Compilar el APK en GitHub
1. Subí todo este contenido a un repositorio nuevo.
2. Entrá a **Actions**, elegí **Compilar APK** y tocá **Run workflow** (también corre solo con cada cambio).
3. Cuando termine, abrí la ejecución y descargá `aura-apk` desde **Artifacts**.
4. Descomprimí e instalá `app-debug.apk` en el celu (hay que permitir "instalar apps desconocidas").

## Agregar contenido (solo con derechos)
Editá `www/catalog.json`:
- **Película:** `type: "p"` y `video` con el link al archivo `.mp4` o `.m3u8`.
- **Serie:** `type: "s"` y una lista `episodes` con `title` y `video`.
- **Canal en vivo:** en `channels`, con `stream` apuntando a un `.m3u8`.
- `genre` debe ser: dra, com, acc, sus, cif, doc o inf.

Los videos no pueden vivir en GitHub (límite de 100 MB y no sirve para streaming). Subilos a un servicio de video o almacenamiento, por ejemplo Cloudflare R2, Bunny Stream, Mux o tu propio servidor, y pegá el link.

## Portadas
Sin portada, la app genera una ilustración. Para portadas reales:
1. Creá una cuenta gratis en themoviedb.org y pedí una API key.
2. Corré `TMDB_API_KEY=tu_clave npm run posters` y se completan `poster` y `backdrops`.
3. Si el título no coincide, agregá `tmdbTitle` con el nombre original.
Para tus propias producciones, poné la URL de tu imagen en `poster` y `backdrops`.

Atribución requerida por TMDB: "Este producto usa la API de TMDB pero no está respaldado ni certificado por TMDB."

## Contenido de ejemplo
Las películas del catálogo son cortos abiertos de la Blender Foundation (licencia Creative Commons) y los canales son señales de prueba. Verificá que los links sigan activos.
