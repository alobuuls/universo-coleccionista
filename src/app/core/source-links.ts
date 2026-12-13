// Página de donde salió cada foto. Un "sourceUrl" en db.json tiene prioridad sobre esta lista.
// [url, es un producto parecido y no exactamente el mismo]
export const BY_ID: Record<string, [string, boolean?]> = {
  'seed-001': ["https://www.ikea.com/mx/en/p/klockis-clock-thermometer-alarm-timer-white-70590453/"],
  'seed-002': ["https://www.ikea.com/mx/en/p/klockis-clock-thermometer-alarm-timer-white-70590453/"],
  'seed-004': ["https://sipeshop.com/harry-potter/llavero-harry-potter-bufanda-hufflepuff", true],
  'seed-005': ["https://harrypottershop.com/products/ravenclaw-scarf-keyring", true],
  'seed-006': ["https://www.minisouruguay.com.uy/catalogo/llavero-escudo-harry-potter-ravenclaw_6937492492829_6937492492829RV", true],
  'seed-007': ["https://www.minisouruguay.com.uy/catalogo/llavero-harry-potter-casas-hufflepuff_6925912118237_6925912118237HF"],
  'seed-008': ["https://www.minisouruguay.com.uy/catalogo/llavero-harry-potter-casas-gryffindor_6925912118237_6925912118237GR"],
  'seed-017': ["https://www.promart.pe/cuaderno-deluxe-grapados-college-cuadriculado-80hj-naruto--modelos-aleatorios--1000522435/p", true],
  'seed-029': ["https://www.fangamer.com/collections/hollow-knight/products/hollow-knight-critter-cling-knight", true],
  'seed-031': ["https://animehouse.co.nz/products/one-piece-anime-japanese-series-luffy-enamel-pin-brooch", true],
  'seed-032': ["https://cinereplicas.com/products/rons-christmas-sweater-keychain-pouch", true],
  'seed-034': ["https://www.minisouruguay.com.uy/catalogo/llavero-3d-harry-potter-luna_6937492473156_6937492473156"],
  'seed-036': ["https://www.minisouruguay.com.uy/catalogo/llavero-harry-potter-ajedrez-ron_6925912107675_6925912107675RN"],
  'seed-059': ["https://www.miniso.co/llavero-harry-potter-flip-open/p"],
  'seed-107': ["https://www.minisouruguay.com.uy/catalogo/llavero-one-piece-luffy_6942633860931_6942633860931", true],
  'seed-112': ["https://www.miniso.co/llavero-3d-serie-marvel-spider-man/p"],
  'seed-144': ["https://www.minisouruguay.com.uy/catalogo/llavero-estampa-zootopia-judy_6937492461153_6937492461153JU", true],
  'seed-156': ["https://www.minisouruguay.com.uy/catalogo/llavero-estampa-zootopia-flash_6937492461153_6937492461153FL", true],
  'seed-157': ["https://www.miniso.co/llavero-3d-serie-marvel-spider-man/p"],
  'seed-163': ["https://www.miniso.co/llavero-metalico-en-forma-de-abanico-de-la-coleccion-naruto-shippuden/p"],
  'seed-181': ["https://www.minisouruguay.com.uy/catalogo/llavero-estampa-zootopia-nick_6937492461153_6937492461153NK", true],
  'seed-182': ["https://www.minisouruguay.com.uy/catalogo/llavero-estampa-zootopia-finnick_6937492461153_6937492461153FN", true],
  'seed-183': ["https://www.minisouruguay.com.uy/catalogo/llavero-fluffy-zootopia-judy_6937492448291_6937492448291D1", true],
  'seed-191': ["https://www.minisouruguay.com.uy/catalogo/llavero-one-piece-luffy_6942633860931_6942633860931"],
  'seed-193': ["https://www.miniso.co/colgante-para-celular-serie-harry-potter-scarf-hufflepuff/p", true],
  'seed-195': ["https://www.miniso.co/bolso-mini-serie-harry-potter-hagrid-birthday-cake/p", true],
  'seed-209': ["https://www.miniso.co/llavero-serie-harry-potter-insignia-espejo/p", true],
  'seed-217': ["https://www.miniso.co/llavero-3d-cinnamoroll-sweet-factory-serie-sanrio/p", true],
  'seed-219': ["https://www.minisouruguay.com.uy/catalogo/llavero-one-piece-zoro_6942633860931_6942633861020"],
  'seed-232': ["https://www.minisouruguay.com.uy/catalogo/llavero-fluffy-zootopia-nick_6937492448291_6937492448291D2", true],
  'seed-248': ["https://www.miniso.co/cable-de-datos-serie-harry-potter-hufflepuff/p"],
  'seed-257': ["https://www.miniso.co/llavero-guardia-rojo-serie-juego-del-calamar-el-juego-del-calamar-2/p", true],
  'seed-267': ["https://www.miniso.co/esfero-en-gel-serie-jurassic-world-negro/p"],
  'seed-268': ["https://www.ikea.com/co/es/p/blavingad-set-de-5-figuras-peluches-animales-marinos-colores-variados-30522116/"],
  'seed-269': ["https://www.ikea.com/cl/es/p/kalkstuff-organizador-de-cables-set-de-3-blanco-60555704/"],
  'seed-270': ["https://www.miniso.co/llavero-serie-harry-potter-insignia-espejo/p", true],
  'seed-271': ["https://www.miniso.co/llavero-serie-harry-potter-insignia-espejo/p", true],
  'seed-276': ["https://www.miniso.co/marcador-de-base-de-agua-efecto-metalico-azul/p"],
  'seed-277': ["https://www.miniso.co/esfero-10mm-hufflepuff-serie-harry-potter-negro/p"],
  'seed-294': ["https://www.miniso.co/gorra-tipo-beisbol-negra-coleccion-kpop-demon-hunters/p"],
  'seed-295': ["https://www.miniso.co/baraja-de-cartas-coleccion-coca-cola/p"],
  'seed-296': ["https://www.miniso.co/monedero-redondo-snoopy-serie-snoopy-beige/p", true],
  'seed-298': ["https://www.miniso.co/miniso-plum-n-base-agua-doble-punta-fiusha/p", true],
  'seed-323': ["https://www.minisouruguay.com.uy/catalogo/llavero-estampa-zootopia-judy_6937492461153_6937492461153JU", true],
  'seed-333': ["https://www.miniso.co/miniso-paquete-resaltadores/p", true],
  'seed-353': ["https://www.ikea.com/mx/es/p/solfagel-lapiz-de-color-colores-variados-20544232/"],
  'seed-355': ["https://www.miniso.co/esfero-10mm-hufflepuff-serie-harry-potter-negro/p"],
  'seed-395': ["https://www.miniso.co/llavero-3d-pastel-de-fresa-angel-serie-stitch-dinner-party/p"],
  'seed-398': ["https://www.ikea.com/mx/es/p/koppla-multicontacto-con-2-puertos-usb-blanco-60534740/"],
  'seed-399': ["https://www.ikea.com/co/es/p/skadis-clip-blanco-00321614/"],
  'seed-408': ["https://www.miniso.co/labial-01-hello-kitty-strawberry-serie-sanrio/p", true],
  'seed-409': ["https://www.miniso.co/lapiz-labial-hello-kitty-sanrio-03-rojo-clasico/p"],
  'seed-411': ["https://www.miniso.co/calcomanias-luffy-serie-one-piece/p"],
  'seed-412': ["https://www.miniso.co/calcomanias-luffy-serie-one-piece/p", true],
  'seed-413': ["https://www.ikea.com/cl/es/p/manoega-tijeras-acero-inoxidable-negro-00563429/"],
  'seed-415': ["https://www.ikea.com/us/es/p/yuppienalle-soporte-para-celular-gris-20503887/"],
  'seed-443': ["https://www.miniso.co/llavero-3d-serie-chiikawa-blanco/p"],
  'seed-447': ["https://www.miniso.co/botella-de-viaje-locion-10-ml/p"],
  'seed-452': ["https://www.miniso.co/libreta-tapa-dura-luffy-80-hojas-serie-one-piece-variado/p"],
  'seed-453': ["https://www.miniso.co/cable-de-datos-serie-harry-potter-ravenclaw/p"],
  'seed-458': ["https://www.miniso.co/llavero-chopper-serie-one-piece/p"],
  'seed-459': ["https://www.minisouruguay.com.uy/catalogo/ring-para-celular-naruto-itachi_6942764434315_6942764434322"],
  'seed-461': ["https://www.miniso.co/monedero-serie-disney-lilo-stitch/p", true],
  'seed-524': ["https://www.miniso.co/baraja-de-cartas-coleccion-avengers-doomsday/p"],
  'seed-528': ["https://www.miniso.co/aromatizante-colgante-serie-disney-stitch/p", true],
};

/** [parte de la URL de la foto, página] */
export const BY_IMAGE: [string, string][] = [
 [
  "/ids/281816-",
  "https://www.miniso.co/esfero-10mm-hufflepuff-serie-harry-potter-negro/p"
 ],
 [
  "/ids/305294-",
  "https://www.miniso.co/cable-de-datos-serie-harry-potter-hufflepuff/p"
 ],
 [
  "/ids/305293-",
  "https://www.miniso.co/cable-de-datos-serie-harry-potter-ravenclaw/p"
 ],
 [
  "/ids/305738-",
  "https://www.miniso.co/lapiz-labial-hello-kitty-sanrio-03-rojo-clasico/p"
 ],
 [
  "/ids/287049-",
  "https://www.miniso.co/labial-01-hello-kitty-strawberry-serie-sanrio/p"
 ],
 [
  "/ids/307415-",
  "https://www.miniso.co/baraja-de-cartas-coleccion-avengers-doomsday/p"
 ],
 [
  "/ids/256679-",
  "https://www.miniso.co/aromatizante-colgante-serie-disney-stitch/p"
 ],
 [
  "/ids/277248-",
  "https://www.miniso.co/llavero-3d-pastel-de-fresa-angel-serie-stitch-dinner-party/p"
 ],
 [
  "/ids/306566-",
  "https://www.miniso.co/gorra-tipo-beisbol-negra-coleccion-kpop-demon-hunters/p"
 ],
 [
  "/ids/306587-",
  "https://www.miniso.co/baraja-de-cartas-coleccion-coca-cola/p"
 ],
 [
  "/ids/279735-",
  "https://www.miniso.co/esfero-en-gel-serie-jurassic-world-negro/p"
 ],
 [
  "/ids/283252-",
  "https://www.miniso.co/llavero-3d-serie-chiikawa-blanco/p"
 ],
 [
  "/ids/284112-",
  "https://www.miniso.co/llavero-chopper-serie-one-piece/p"
 ],
 [
  "/ids/263036-",
  "https://www.miniso.co/llavero-serie-harry-potter-insignia-espejo/p"
 ],
 [
  "/ids/263060-",
  "https://www.miniso.co/colgante-para-celular-serie-harry-potter-scarf-hufflepuff/p"
 ],
 [
  "/ids/305267-",
  "https://www.miniso.co/llavero-harry-potter-flip-open/p"
 ],
 [
  "/ids/305640-",
  "https://www.miniso.co/llavero-3d-serie-marvel-spider-man/p"
 ],
 [
  "/ids/295691-",
  "https://www.miniso.co/monedero-redondo-snoopy-serie-snoopy-beige/p"
 ],
 [
  "/ids/292484-",
  "https://www.miniso.co/miniso-plum-n-base-agua-doble-punta-fiusha/p"
 ],
 [
  "/ids/169364-",
  "https://www.miniso.co/marcador-de-base-de-agua-efecto-metalico-azul/p"
 ],
 [
  "/ids/292438-",
  "https://www.miniso.co/miniso-paquete-resaltadores/p"
 ],
 [
  "/ids/229657-",
  "https://www.miniso.co/botella-de-viaje-locion-10-ml/p"
 ],
 [
  "/ids/261749-",
  "https://www.miniso.co/libreta-tapa-dura-luffy-80-hojas-serie-one-piece-variado/p"
 ],
 [
  "/ids/291913-",
  "https://www.miniso.co/calcomanias-luffy-serie-one-piece/p"
 ],
 [
  "/ids/263070-",
  "https://www.miniso.co/bolso-mini-serie-harry-potter-hagrid-birthday-cake/p"
 ],
 [
  "/ids/280623-",
  "https://www.miniso.co/llavero-guardia-rojo-serie-juego-del-calamar-el-juego-del-calamar-2/p"
 ],
 [
  "/ids/277983-",
  "https://www.miniso.co/monedero-serie-disney-lilo-stitch/p"
 ],
 [
  "/ids/286038-",
  "https://www.miniso.co/llavero-3d-cinnamoroll-sweet-factory-serie-sanrio/p"
 ],
 [
  "/ids/305964-",
  "https://www.miniso.co/llavero-metalico-en-forma-de-abanico-de-la-coleccion-naruto-shippuden/p"
 ],
 [
  "llavero-escudo-harry-potter-ravenclaw",
  "https://www.minisouruguay.com.uy/catalogo/llavero-escudo-harry-potter-ravenclaw_6937492492829_6937492492829RV"
 ],
 [
  "casas-hufflepuff",
  "https://www.minisouruguay.com.uy/catalogo/llavero-harry-potter-casas-hufflepuff_6925912118237_6925912118237HF"
 ],
 [
  "casas-gryffindor",
  "https://www.minisouruguay.com.uy/catalogo/llavero-harry-potter-casas-gryffindor_6925912118237_6925912118237GR"
 ],
 [
  "llavero-3d-harry-potter-luna",
  "https://www.minisouruguay.com.uy/catalogo/llavero-3d-harry-potter-luna_6937492473156_6937492473156"
 ],
 [
  "llavero-harry-potter-ajedrez-ron",
  "https://www.minisouruguay.com.uy/catalogo/llavero-harry-potter-ajedrez-ron_6925912107675_6925912107675RN"
 ],
 [
  "llavero-one-piece-luffy",
  "https://www.minisouruguay.com.uy/catalogo/llavero-one-piece-luffy_6942633860931_6942633860931"
 ],
 [
  "llavero-one-piece-zoro",
  "https://www.minisouruguay.com.uy/catalogo/llavero-one-piece-zoro_6942633860931_6942633861020"
 ],
 [
  "llavero-estampa-zootopia-nick",
  "https://www.minisouruguay.com.uy/catalogo/llavero-estampa-zootopia-nick_6937492461153_6937492461153NK"
 ],
 [
  "llavero-estampa-zootopia-finnick",
  "https://www.minisouruguay.com.uy/catalogo/llavero-estampa-zootopia-finnick_6937492461153_6937492461153FN"
 ],
 [
  "llavero-estampa-zootopia-flash",
  "https://www.minisouruguay.com.uy/catalogo/llavero-estampa-zootopia-flash_6937492461153_6937492461153FL"
 ],
 [
  "llavero-estampa-zootopia-judy",
  "https://www.minisouruguay.com.uy/catalogo/llavero-estampa-zootopia-judy_6937492461153_6937492461153JU"
 ],
 [
  "llavero-fluffy-zootopia-judy",
  "https://www.minisouruguay.com.uy/catalogo/llavero-fluffy-zootopia-judy_6937492448291_6937492448291D1"
 ],
 [
  "llavero-fluffy-zootopia-nick",
  "https://www.minisouruguay.com.uy/catalogo/llavero-fluffy-zootopia-nick_6937492448291_6937492448291D2"
 ],
 [
  "ring-para-celular-naruto-itachi",
  "https://www.minisouruguay.com.uy/catalogo/ring-para-celular-naruto-itachi_6942764434315_6942764434322"
 ],
 [
  "0637382_pe698266",
  "https://www.ikea.com/mx/en/p/klockis-clock-thermometer-alarm-timer-white-70590453/"
 ],
 [
  "1094204_pe863332",
  "https://www.ikea.com/co/es/p/blavingad-set-de-5-figuras-peluches-animales-marinos-colores-variados-30522116/"
 ],
 [
  "1180202_pe896338",
  "https://www.ikea.com/cl/es/p/kalkstuff-organizador-de-cables-set-de-3-blanco-60555704/"
 ],
 [
  "1163412_pe890172",
  "https://www.ikea.com/mx/es/p/solfagel-lapiz-de-color-colores-variados-20544232/"
 ],
 [
  "0605950_pe681919",
  "https://www.ikea.com/mx/es/p/koppla-multicontacto-con-2-puertos-usb-blanco-60534740/"
 ],
 [
  "0710524_pe727602",
  "https://www.ikea.com/co/es/p/skadis-clip-blanco-00321614/"
 ],
 [
  "1215197_pe911911",
  "https://www.ikea.com/cl/es/p/manoega-tijeras-acero-inoxidable-negro-00563429/"
 ],
 [
  "1020769_pe831987",
  "https://www.ikea.com/us/es/p/yuppienalle-soporte-para-celular-gris-20503887/"
 ],
 [
  "20923-large_default",
  "https://sipeshop.com/harry-potter/llavero-harry-potter-bufanda-hufflepuff"
 ],
 [
  "RavenclawKnitScarfKeyring",
  "https://harrypottershop.com/products/ravenclaw-scarf-keyring"
 ],
 [
  "Ron-Christmas-Sweater",
  "https://cinereplicas.com/products/rons-christmas-sweater-keychain-pouch"
 ],
 [
  "image-23e34335ab29458983171bdab934f5cf",
  "https://www.promart.pe/cuaderno-deluxe-grapados-college-cuadriculado-80hj-naruto--modelos-aleatorios--1000522435/p"
 ],
 [
  "product_HK_critter_clings_knight",
  "https://www.fangamer.com/collections/hollow-knight/products/hollow-knight-critter-cling-knight"
 ],
 [
  "O1CN01mHKifb1yypik71b6x",
  "https://animehouse.co.nz/products/one-piece-anime-japanese-series-luffy-enamel-pin-brooch"
 ]
];
