# Universo Coleccionista

Catálogo de productos (solo para ver) en Angular 22 + Angular Material.

## Ejecutar

Necesitas Node 22.22.3+, 24.15+ o 26+.

```bash
npm install
npm start        # http://localhost:4200
npm test         # pruebas
npm run build    # versión de producción en dist/vitrina/browser
```

## Cambiar productos e imágenes

Todo sale de `public/data/db.json`. Cada producto lleva de 1 a 15 imágenes:

```json
"images": [
  "https://tu-sitio.com/foto-1.jpg",
  "img/mi-foto-local.jpg"
]
```

- Las imágenes locales van en `public/img/`.
- `"referenceImage": true` muestra el aviso "Foto de referencia". Quítalo al poner tu foto.
- Las fotos actuales están enlazadas desde tiendas de terceros: pueden dejar de cargar. Para publicar, usa las tuyas.
- Con más de 3, solo se muestran las 3 primeras. Si una URL falla, sale el logo.
- Se ven mejor en formato cuadrado.
- Los registros con igual nombre y precio se muestran como un solo producto.
- `person` y `date` no se muestran (`date` solo ordena por recientes). Ojo: el archivo
  `db.json` es público para quien visite el sitio; si no quieres exponer esos datos, bórralos.

## Ofertas y contacto

- Cada producto en oferta lleva `"sale": 50` en `db.json` (también vale `"discount"`). El cliente paga `price` menos ese porcentaje.
  Cambia el número o bórralo para quitar la oferta. Los productos con descuento llevan un pin rojo "Oferta -50%" y aparecen en el atajo "Descuentos" de las colecciones.
- WhatsApp y redes: `src/app/core/contact.ts`.
- El mensaje de compra incluye el enlace del producto. En `localhost` ese enlace solo te sirve a ti.

## Compartir y tienda original

- El botón "Ir al sitio oficial" del detalle usa `src/app/core/source-links.ts`.
  Para agregar o corregir uno, escribe `"sourceUrl": "https://..."` en el producto de `db.json`.
- Para que WhatsApp y Facebook muestren nombre e imagen: escribe la dirección de tu tienda en
  `sitio.config.json`, ejecuta `npm run build` y publica `dist/vitrina/browser`.
  En `localhost` no hay vista previa. Repite la compilación cada vez que cambies productos.
- Instagram no permite compartir por enlace desde una web: en celular se abre el menú de compartir
  y en computador se copia el enlace.

## Imágenes de colecciones y categorías

En `public/data/portadas.json` pon una URL (o una ruta como `img/portadas/naruto.jpg`, guardando el
archivo en `public/`) junto a cada nombre. Vacío = imagen precargada. Puedes agregar nombres nuevos.

## Panel de administración (`/admin`)

- Contraseña en `src/app/features/admin/password.ts`. Solo oculta el panel: no es seguridad real.
- Los cambios quedan como borrador en ese navegador. Para publicarlos: **Descargar db.json**,
  reemplazar `public/data/db.json`, `npm run build` y volver a subir la tienda.
- Visitas: crea un sitio en goatcounter.com y escribe el código en `public/data/estadisticas.json`
  (`{ "goatcounter": "micodigo" }`). Para ver el total en el panel, activa en GoatCounter
  "Allow adding visitor counts on your website". En `localhost` no se cuentan visitas.

## Dónde tocar

| Qué | Archivo |
| --- | --- |
| Colores, bordes, tipografías | `src/styles.scss` (variables en `:root`) |
| Búsqueda, filtros, orden | `src/app/core/catalog.utils.ts` |
| Página principal | `src/app/features/catalog/` |
| Detalle | `src/app/features/detail/` |
| Tarjeta y carrusel | `src/app/shared/` |

Al publicarlo, configura tu hosting para que las rutas desconocidas sirvan `index.html`.
En modo desarrollo, la consola puede mostrar "Transition was skipped" al filtrar; es inofensivo.

## Destacados

Agrega `"featured": true` al producto en `db.json`, o usa la estrella en `/admin`.  Solo llevan la etiqueta; no se adelantan en la lista.

## Nuevos

Agrega `"new": true` al producto en `db.json` (o marca "Nuevo" al editarlo en `/admin`). Solo esos llevan la etiqueta; la fecha no cuenta.

## Orden

Por defecto el home se ordena al azar (cambia cada vez que se recarga). También se puede ordenar por más recientes, precio o nombre; con precio y nombre se respeta ese orden estricto.

## Nombres con paréntesis

La tienda oculta lo que va entre paréntesis en todos los productos y junta los que quedan con el mismo nombre y precio. En `/admin` se ve el nombre completo.
