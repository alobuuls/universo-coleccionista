# Servidor de la tienda (Cloudflare Worker)

Ya no hay bot de WhatsApp. Este servidor solo guarda dos cosas que una página estática no puede guardar sola:

1. **Códigos de descuento de un solo uso** (sorteo de Instagram).
2. **Programa de sellos** (clientes, sellos y premios).

La carpeta se sigue llamando `whatsapp-bot` y el servidor `uc-shop-whatsapp` para no cambiar su dirección
(`https://uc-shop-whatsapp.ucshop.workers.dev`). Puedes renombrar la carpeta cuando quieras; la dirección no depende de ella.

## Publicar cambios
```
cd whatsapp-bot
npx wrangler deploy
```
Necesita un solo secreto: `npx wrangler secret put ADMIN_KEY` (una clave larga tuya; con `123456` cualquiera podría cargar códigos).

## Códigos de descuento
1. `node scripts/generar-codigos.mjs` crea los códigos y el archivo `codigos-cargar.json` (solo huellas, no los códigos).
2. Cargarlos:
   ```
   read -s ADMIN
   curl -X POST https://uc-shop-whatsapp.ucshop.workers.dev/codigos/cargar -H "x-admin-key: $ADMIN" -H "content-type: application/json" -d @codigos-cargar.json
   ```
3. Ver cuántos se usaron: `/codigos?clave=TU_ADMIN_KEY` · comprobar uno: `/codigos/verificar?clave=TU_ADMIN_KEY&code=UC-XXXX-XXXX`.
Nunca subas a GitHub la lista de códigos (`codigos-sorteo.csv`).

## Códigos de descuento desde el panel
Menú ⋮ → **Códigos de descuento**: ves todos los códigos (disponibles y usados, con fecha y producto), los buscas, creas lotes o un código propio, cambias el % o los productos de los que no se han usado, y borras los que no.
- Los códigos creados desde el panel se guardan visibles para que puedas verlos siempre.
- Los 100 códigos antiguos del sorteo solo tienen huella. Para verlos, pega tu lista original en "¿Quieres verlos?" y se recuperan.
- Un código ya usado no se puede editar ni borrar (queda como historial).
Después de actualizar: `npx wrangler deploy` (la base se actualiza sola).

## Programa de sellos
- **Los clientes se registran solos** en `/sellos` (usuario, nombre, WhatsApp opcional y una clave propia de 6+ caracteres). La clave se guarda con hash en el Worker (KV); en el navegador solo queda un token de sesión. Ya no existe la clave compartida `LOYALTY_PASSWORD`.
- Tú ves a todos los registrados en ⋮ → **Clientes y sellos** (con su WhatsApp). Si alguien olvida su clave: **Reiniciar clave** te da una temporal para pasársela. Los clientes que creaste antes sin clave propia: reiníciales la clave.
- **Solo tú sumas sellos**: ⋮ → **Clientes y sellos**. Cada **$25.000** de compra es 1 sello (escribe el valor de la compra y el panel calcula los sellos; también hay +1 / −1).
- Con `LOYALTY_GOAL` sellos (7) el cliente toca **Abrir mi regalo**: ve la animación y recibe un **código de un solo uso**.
- El código da `PRIZE_PERCENT` % (50) en productos que cuesten menos de `PRIZE_MAX_PRICE` (50.000) ya con su descuento. Se aplica en la página del producto.
- Verás los códigos de cada cliente en su tarjeta (lote `Sellos · usuario`). **Editar** abre **Códigos de descuento**, donde cambias porcentaje, tope de precio y productos.
- Tras editar `wrangler.toml` o el código: `npx wrangler deploy`.

## Limpieza opcional (ya no se usan)
En Cloudflare puedes borrar los secretos del bot: `npx wrangler secret delete WHATSAPP_TOKEN`, `VERIFY_TOKEN` y `APP_SECRET`.
En Meta for Developers puedes eliminar la app del bot de WhatsApp. Si pegaste tokens en algún chat, revócalos.
