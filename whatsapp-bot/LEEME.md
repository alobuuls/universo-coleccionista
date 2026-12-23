# Bot de WhatsApp de Uc Shop

Responde dudas, dice disponibilidad y precios (con descuento), separa productos y te avisa de cada pedido.
Usa IA gratuita de Cloudflare (Workers AI). El catálogo y las políticas los lee de tu tienda
(`data/db.json` y `data/chatbot.json`), así que lo que publiques llega solo al bot (se refresca cada 5 minutos).

## Cómo trabaja
- **Dudas / productos / pagos / envíos:** responde la IA, pero solo con los productos relacionados y tus políticas.
- **"Quiero separar X":** NO usa IA. Muestra el total, avisa que no hay devoluciones y los medios de pago, y pide SÍ/NO.
  Con SÍ guarda el pedido ("separado, pendiente de pago"), te avisa a ti y le pide al cliente barrio y forma de pago.
- **Nunca confirma pagos ni descuenta stock:** tú confirmas el pago y marcas vendido en el admin.
- **"Asesor / persona":** te avisa por WhatsApp.
- Pedidos fuera de 8:00 a. m.–7:30 p. m. (hora Colombia) se marcan y se le avisa al cliente.

## Despliegue (una sola vez)
Necesitas Node 18+ y cuenta gratis de Cloudflare. Todo se hace dentro de la carpeta `whatsapp-bot`.

1. `npx wrangler login` (abre el navegador).
2. `npx wrangler kv namespace create BOT` → copia el `id` que muestra y pégalo en `wrangler.toml` (`PEGA_AQUI_EL_ID_DE_KV`).
3. Secretos (cada comando te pide el valor; pégalo ahí, no en el chat):
   - `npx wrangler secret put VERIFY_TOKEN` → inventa una frase larga cualquiera y guárdala, la usarás en Meta.
   - `npx wrangler secret put APP_SECRET` → Meta, tu app → Configuración → Básica → "Clave secreta de la app".
   - `npx wrangler secret put WHATSAPP_TOKEN` → token **permanente** (ver abajo).
   - `npx wrangler secret put ADMIN_KEY` → una clave tuya para ver los pedidos.
4. `npx wrangler deploy` → te da una URL tipo `https://uc-shop-whatsapp.TU-USUARIO.workers.dev`.
5. En Meta: tu app → WhatsApp → Configuración → **Webhook**:
   - URL de devolución de llamada: `https://uc-shop-whatsapp.TU-USUARIO.workers.dev/webhook`
   - Token de verificación: el `VERIFY_TOKEN` del paso 3.
   - Verifica y guarda; luego suscribe el campo **messages**.
6. Escribe desde tu celular al número de prueba. Debe responderte la IA.

### Token permanente (el temporal dura ~24 h)
business.facebook.com → Configuración del negocio → Usuarios → **Usuarios del sistema** → crea uno (Admin) →
asígnale tu app con control total → **Generar token** con permisos `whatsapp_business_messaging` y
`whatsapp_business_management`. Pégalo solo con `wrangler secret put WHATSAPP_TOKEN`.

## Ver pedidos
`https://uc-shop-whatsapp.TU-USUARIO.workers.dev/pedidos?clave=TU_ADMIN_KEY`

## Importante
- **Avisos al dueño:** WhatsApp solo deja escribirte si tú le escribiste al número del bot en las últimas 24 h.
  Si no, el aviso falla. Escríbele "hola" al bot una vez al día, o mira `/pedidos`.
- **Número de prueba:** solo escribe a los números que agregaste como destinatarios (máx. 5). Para atender clientes
  reales hay que usar un número propio verificado y completar la verificación del negocio en Meta.
- **Límites gratis:** KV gratis permite unas 1.000 escrituras al día (cada mensaje usa varias) y Workers AI tiene una
  cuota diaria. Sirve para empezar; si crece, revisa los límites en Cloudflare.
- **Modelo de IA:** `AI_MODEL` en `wrangler.toml` (varios separados por coma; usa el siguiente si uno falla). Cloudflare retira modelos de vez en cuando: si te llega el aviso "La IA no pudo responder", mira el *Motivo* y cambia el modelo por uno vigente de https://developers.cloudflare.com/workers-ai/models/
- **Seguridad:** nunca pegues tokens en el chat ni en archivos del proyecto.
- **Pruebas:** `npm test` (9 pruebas con mensajes simulados; no prueban WhatsApp real).

## Códigos de descuento (sorteos)
Cada código sirve **una sola vez en el mundo**: el bot los guarda en una base de datos de Cloudflare
(Durable Object) y los gasta de forma atómica, así que dos personas no pueden canjear el mismo a la vez.
Los códigos se guardan como huella (SHA-256), no en texto: nadie puede leerlos desde la base de datos.

**Cómo lo vive el cliente:** en el detalle de un producto escribe su código y toca *Aplicar* (se comprueba sin gastarlo).
Ve el precio con descuento y al tocar *Comprar por WhatsApp* el código se gasta y el mensaje te llega con el código y el precio rebajado.
El descuento se suma sobre el precio final (si el producto ya tiene oferta, se aplica encima).

**Preparar un sorteo:**
1. Antes que nada, cambia `ADMIN_KEY` por una clave larga (con `123456` cualquiera podría cargar códigos propios):
   `npx wrangler secret put ADMIN_KEY`
2. `npx wrangler deploy` (crea la base de datos de códigos la primera vez).
3. Generar códigos nuevos (opcional; ya te entregué 100 de 10%): `node scripts/generar-codigos.mjs --cantidad 100 --descuento 10`
   Crea la carpeta `codigos-generados` con `codigos-sorteo.csv` (los códigos, para repartir) y `codigos-cargar.json` (solo huellas).
4. Cargarlos (copia `codigos-cargar.json` a esta carpeta; en Git Bash):
   ```
   read -s ADMIN        # pega tu ADMIN_KEY (no se ve) y Enter
   curl -X POST https://uc-shop-whatsapp.ucshop.workers.dev/codigos/cargar \
     -H "x-admin-key: $ADMIN" -H "Content-Type: application/json" -d @codigos-cargar.json
   ```
   Debe responder `{"added":100,"total":100}`. Volver a cargar el mismo archivo no revive códigos ya usados.

**Controlar el sorteo:**
- Resumen (cuántos hay, cuántos usados y en qué producto): `https://uc-shop-whatsapp.ucshop.workers.dev/codigos?clave=TU_ADMIN_KEY`
- Comprobar un código que te llegó por WhatsApp: `.../codigos/verificar?clave=TU_ADMIN_KEY&code=UC-XXXX-XXXX`
  (dice si existe, si se usó, cuándo y en qué producto).

**Cuidado:** no subas `codigos-sorteo.csv` a GitHub. Quien tenga el archivo tiene todos los códigos.
Bloqueo: una misma conexión que falle 30 veces en una hora queda bloqueada esa hora (evita adivinar códigos).
Los códigos no vencen; si quieres una fecha límite, dímelo.
