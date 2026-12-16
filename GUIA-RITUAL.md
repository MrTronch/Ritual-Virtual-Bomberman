# Ritual Virtual · guía de la aplicación web

## Abrir y jugar
Abre bomberman-clone-main/index.html en Chrome o Edge. Para instalarla como aplicación web y usar su caché sin conexión, sirve la carpeta mediante localhost o HTTPS; por ejemplo, desde ella: `python -m http.server 8000`, y entra a http://localhost:8000. No se publicó en un dominio externo.

Plantel de siete: Psicogato, Bunnylicious, Perrotech, Sazonix, Sr. Mr., Michia y Max. El selector dispone tres retratos arriba y cuatro abajo en una sala compartida, con los participantes elegidos encima del plantel. J1 elige; J2 se incorpora con Start en el segundo mando y ambos pueden elegir a la vez. Se puede cambiar el participante activo con su tarjeta. Enter o Continuar empieza con las elecciones visibles; las CPU reciben personajes aleatorios sin repetir. Los participantes humanos y CPU reciben personajes distintos. Campaña, colisiones, IA y efectos conservan el demo como base. Las referencias originales y los respaldos demo-original-backup y backup-antes-ajustes-web se conservan.

## Controles
- J1: flechas o WASD; M coloca bomba.
- J2: I/J/K/L; Enter coloca bomba.
- Guante: N recoge una bomba o ítem de la casilla actual o de delante; otra pulsación lo lanza. J2 usa O. La bomba conserva su mecha mientras se lleva y durante el vuelo. M/Enter siguen colocando bombas.
- Espacio pausa/reanuda. P/Esc también pausan. V silencia efectos.
- Mando: Start incorpora J1; Start en otro mando incorpora J2 en batalla. Cruceta/stick mueve; cruz/X pone bomba y cuadrado recoge/lanza con Guante (A/X en Xbox). Start pausa tras incorporarse.
- Si todos los humanos quedan eliminados y sobreviven al menos dos CPU, aparece Acelerar ×4. Se alterna también con F/M/Enter. Cada ronda vuelve a velocidad normal.
- No hay música automática; se conservaron los efectos. Hay controles táctiles y botón Maximizar.

## Batalla: primero en conseguir tres victorias
La partida continúa hasta que un participante consiga tres victorias de ronda. Una ronda empatada no suma victoria a nadie y la partida sigue. La tercera ronda no termina la partida si todavía nadie ha ganado tres. Antes de jugar se elige el mundo mediante dos tarjetas con vista previa: Ritual Virtual o Jurásico.

Todos los mapas de campaña y batalla son Chico (16×12 casillas), con proporción 4:3. Se retiró la sección de tamaños; las preferencias antiguas se convierten a Chico.

Todos comienzan cada ronda con una bomba simultánea y alcance uno. Bomba extra y Más fuego aumentan esas capacidades durante la ronda. Las zonas de aparición conservan refugios seguros; para encontrarse hay que destruir ladrillos. Los portales también tienen accesos separados por ladrillos al inicio.

### Ritual Virtual
Usa las baldosas azules, soportes, máquinas, depósitos y cristales del tileset aportado. Hay cuatro portales en los bordes, emparejados izquierda/derecha y arriba/abajo. Para usarlos camina hacia el portal desde la casilla interior de entrada; no es necesario introducir todo el cuerpo en la casilla del borde. La salida conserva la dirección, de modo que se camina hacia el interior del borde opuesto.

El cruce dura 0,6 s: el personaje se contrae al entrar y reaparece gradualmente al otro lado. Durante ese tiempo no recibe movimiento. Hay protección breve al salir y una espera de 0,65 s para evitar rebotes. No puede quedarse dentro del hueco. Una bomba en el umbral receptor bloquea la entrada; si aparece una bomba o fuego durante el cruce, se cancela la llegada. También se comprueba de nuevo que la salida sea transitable.

Los enemigos y las CPU no pueden entrar en los portales ni en sus casillas interiores, por lo que no se ocultan allí. Los portales tienen una capa de fondo y otra que solo dibuja el marco exterior por delante, con un breve destello al cruzar. Si la salida está bloqueada, el jugador permanece fuera de la boca del portal y puede retroceder.

### Jurásico
Usa el suelo, rocas, fósiles, huevos, troncos y volcán aportados. El volcán ocupa una zona sólida de 3×3 en el centro. Cada 12 segundos escoge tres puntos transitables al azar a distancia de dos y tres casillas. Los últimos 1,5 segundos se avisan solo esos destinos con recuadros naranjas opacos, borde claro y signo de peligro; siguen visibles durante el vuelo. No hay contador: la punta se contrae y el cráter se vuelve rojo antes de lanzar los fuegos.

Tres proyectiles salen de la cima y siguen arcos visibles. Cada uno tarda entre 0,9 y 1,26 s en aterrizar. Solo al impactar se enciende su casilla, durante dos segundos. No hay daño anticipado debajo de un proyectil en vuelo ni se quema todo el anillo. Se respetan las zonas iniciales y las rocas permanentes. La IA conoce los destinos y tiempos previstos de los impactos.

Los primeros mundos de campaña usan también Ritual Virtual y Jurásico, respectivamente; los posteriores conservan sus temas originales.

## Los doce ítems
Se usan los cuadros de la hoja items.png.png aportada. Todos conservan un rebote suave. Los pesos de aparición son relativos: la probabilidad de un tipo es su peso dividido entre la suma de pesos, una vez decidido que el ladrillo suelta un ítem.

| Ítem | Función y duración | Peso |
|---|---|---:|
| Bomba extra | Aumenta en una las bombas simultáneas; máximo ocho. Empieza en una cada ronda. | 30 |
| Más fuego | Aumenta una casilla de alcance; máximo ocho. | 30 |
| Patín | Incrementos graduales de velocidad: 132 → 144 → 156 → 168 px/s. Máximo cuatro niveles. | 6 |
| Patada | Permite empujar bombas caminando contra ellas. Mantienen su mecha y se detienen ante obstáculos. | 10 |
| Fantasma | Permite atravesar ladrillos, sin atravesar muros ni bombas. Se ve encima de los ladrillos, con opacidad del 72% al estar dentro de uno. El fuego sigue causando daño. | 4 |
| Corazón / Protección | Una esfera transparente absorbe un golpe. No se acumula: varios corazones siguen dando una sola carga. No añade vidas, conforme a la regla anterior del proyecto. | 2 |
| Calavera | Maldición aleatoria durante 10 s: controles invertidos, bombas involuntarias, imposibilidad de colocar bombas o lentitud. | 1 |
| Guante | N (J2: O; mando: cuadrado) recoge una bomba o ítem del suelo y otra pulsación lo lanza hasta tres casillas en la dirección de mirada. El objeto se muestra en la mano y vuela en arco; puede pasar por encima de obstáculos y aterriza en una casilla libre. Una bomba sigue consumiendo su mecha y puede explotar en la mano. No duplica bombas ni reinicia su temporizador. | 10 |
| Azar | Entrega uno de los otros once ítems, incluyendo efectos perjudiciales. No genera otro Azar. | 2 |
| TNT | Las siguientes bombas colocadas son cargas TNT. Cubren un cuadrado completo: con alcance inicial uno, el área es de 3×3. Al mejorar el alcance puede llegar a 5×5, que es su máximo. Los muros permanentes quedan como huecos protegidos; los ladrillos de toda el área se destruyen, sin detener la onda ante el primero. La llama permanece 1,5 segundos y puede encadenar bombas. | 2 |
| Napalm | Las siguientes bombas colocadas son cargas de napalm. Conservan alcance en cruz, pero el fuego permanece peligroso durante cuatro segundos desde la detonación. | 2 |
| Caracol | Fija la velocidad en 79,2 px/s durante cinco segundos. Conserva los niveles de patín y recupera su velocidad anterior al terminar. Otro caracol reinicia esos cinco segundos. | 1 |

TNT y Napalm son tipos de bomba alternativos: recoger uno sustituye al otro. Se mantienen hasta reiniciar poderes (por ejemplo, nueva ronda); una bomba ya colocada conserva el tipo que tenía al colocarla. Ambos consumen la misma capacidad de bombas simultáneas. Los poderes de campaña se conservan según las reglas de dificultad originales.

El corazón concede 0,9 s de invulnerabilidad al consumir su protección, para evitar dos golpes inmediatos de la misma llama. No bloquea aplastamientos forzados. La bomba remota sigue retirada.

## Movimiento, bombas y daño
El movimiento humano es continuo: puede detenerse entre casillas e invertir la dirección inmediatamente. Hay ayuda suave al girar, pasos pequeños de colisión y un límite de velocidad de 168 px/s. Las CPU conservan planificación por casillas.

Al colocar una bomba se puede salir de su casilla. En cuanto el centro abandona esa casilla, se pierde el permiso de entrada; el borde trasero puede terminar de salir, pero no permite invertir la marcha ni regresar atravesando la bomba. Otros participantes quedan bloqueados desde el principio.

El daño de llama no utiliza toda la caja de movimiento de 45×45. Comprueba un núcleo circular de radio siete píxeles contra una llama con diez píxeles de separación respecto al borde de la casilla; deja un pequeño margen de tres píxeles en las fronteras. Rozar con la cabeza o las botas desde una casilla segura no causa daño. Estar en el centro del fuego sí.

## Personajes y animaciones
Max usa los sprites de caminar y morir aportados, sin regenerar su diseño. Sus 16 poses y 12 fases se recortan individualmente. Hay copias en 08 max/sprites-2d. Los seis personajes anteriores mantienen sus diseños compactos y mates, con vistas laterales independientes para respetar antena, pendiente y orejas asimétricas.

Los nueve tipos de enemigos y jefes tienen ocho fases de explosión: reacción, compresión, expansión, destello, explosión, anillo, humo y brasas. Duran 600 ms; los jefes 1200 ms. Las exportaciones están en 07 enemigos/sprites-2d. No se sustituyeron los originales de personajes ni los respaldos del demo.

## Dónde editar
| Cambio | Archivo / sección |
|---|---|
| Reglas y pesos de los doce ítems | js/update-content.js: itemDetails, POWERUP_TABLE, collectPowerUp |
| Caracol y recuperación de velocidad | js/update-content.js: Player.speed y Player.update |
| TNT, alcance cuadrado y cadenas | js/update-content.js: blastCells y explodeBomb |
| Napalm y duración | js/update-content.js: explodeBomb, SPECIAL_FLAME_MS.napalm=4000 |
| Guante, recogida, vuelo y mecha | js/update-content.js: useGlove y updateBombs |
| Portales y salida bloqueada | js/update-content.js: configureArenaContent y tryPortal |
| Volcán, aviso, frecuencia y fuego | js/update-content.js: volcanoCells, lavaThreats y updateArenaHazards |
| Primero en tres victorias y menú de mundos/tamaños | js/update-content.js: showBattleSetup y roundOver |
| Recortes y presentación de los mapas | js/arena-art.js: ArenaArt.floor, solid y overlays |
| Bomba TNT/Napalm y llamas | js/arena-art.js: PixelFX.bomb / explosion |
| Recortes de los ítems | js/update-content.js: itemRects; copia de metadatos en assets/update-v10/frames.json |
| Registro de personajes | js/characters.js |
| Sprites de Max y recortes | js/character-sprites.js: maxDeathRects, walkRects.max y bodyMetrics.max |
| Diseño del selector 3 + 4 | css/style.css: Seven-character roster |
| Inteligencia artificial y peligro | js/bot.js; reglas compartidas de blastCells y buildDangerMap |
| Margen del daño | js/game.js: flameHitsPlayer |
| Corazón y daño original | js/game.js: killPlayer; js/update-content.js conserva esa regla |
| Tamaños internos, tiempos y límites base | js/constants.js |
| Guardado, claves de teclado y mandos | js/storage.js, js/input.js, js/gamepad.js |
| Caché de la aplicación | sw.js, versión ritual-bomberman-v12 |

Las reglas de update-content.js amplían el demo después de cargar game.js. Por eso, para los ítems/mapas nuevos, cambia esas funciones activas y no solo las versiones anteriores que permanecen en game.js como base.

Los recursos activos copiados desde Desktop/bomberman están en assets/update-v10. Las referencias completas de ambos mapas se conservan allí como guía; la arena jugable se dibuja por casillas, con colisiones reales, no como una imagen de fondo sin interacción.

## Validación y límites
La prueba de navegador comprueba 110 condiciones: reglas previas, teclado/táctil, sprites, selector 3 + 4 en escritorio/móvil, nuevos ítems, temporizadores exactos, TNT cuadrado, Guante, Azar, portales bloqueados y antirrebote, volcán y victoria al llegar a tres rondas ganadas. Incluye 192 comprobaciones de escape inicial, separación entre zonas incluso usando portales y conectividad tras romper ladrillos, en los dos escenarios pequeños. También simula partidas con CPU en ambos mapas.

Resultados en tests/ritual-resultados.json y capturas en tests/artifacts. Ejecuta `node tests/ritual-browser.cjs` con Chrome de pruebas en el puerto 9222. La prueba histórica `node tests/spawn-safety.cjs` comprueba otras 1.800 salidas del generador original.

Los mandos se verificaron por simulación de dos dispositivos, no con hardware físico. Tampoco se probó un teléfono físico ni se recorrió manualmente toda la campaña. La pantalla completa nativa depende del navegador; existe una vista ampliada alternativa.

## Cargas transparentes y animación
Las cargas colocadas de TNT y Napalm usan assets/objetos/charges-transparent.png: solo el objeto recortado, sin marco ni fondo rectangular del ítem. Los ítems recogibles siguen mostrando su caja original. Todas las bombas tienen rebote suave y una pequeña compresión/expansión antes de explotar. Se dibujan en PixelFX.bomb de js/arena-art.js.

La explosión TNT usa un cuadrado de fuego completo, con bordes naranja, núcleo claro y variación de cuadros durante sus 1,5 segundos de peligro. Esa duración corresponde a la llama después de detonar; la mecha previa conserva los tiempos normales de bomba según el modo/dificultad. La IA usa las mismas celdas y duraciones de peligro.

Los objetos llevados, los lanzamientos y los proyectiles volcánicos se dibujan en ArenaArt.airObjects. Las capas de los portales están en portalBack/portalFront (js/arena-art.js). portalZone/isSolidFor/canStand impiden el acceso de NPC y que el cuerpo humano se esconda en la boca.

## Continuar la campaña
Al perder todas las vidas, Continuar nivel reinicia exactamente la etapa alcanzada y restaura las vidas de la dificultad elegida. Se conservan el personaje y la puntuación; todas las mejoras, guante, fantasma, escudo, efectos y bombas especiales se reinician. La puerta de salida utiliza un marco violeta con luz verde, partículas y flecha al abrirse.

## Ajustes V14
La tarjeta del participante muestra el sprite completo y su frase del archivo PERSONAJES TEXTOS SELECCION.txt. Todas las dificultades de campaña empiezan y continúan con cinco vidas. Al romper bloques, la probabilidad de ítem pasa a 55% en fácil, 45% en normal, 35% en difícil y 42% en batalla. Las llamas de cualquier bomba se detienen antes del borde y no alcanzan la boca de los portales. La salida se valida después de montar el mapa y se revela automáticamente al eliminar a todos los enemigos; no queda escondida ni atrapada bajo el volcán.

## Ajustes V15
Bomba y fuego tienen un peso del 30% cada uno; patada y guante, 10% cada uno; caracol y calavera, 1% cada uno. Napalm dura 4 s y la llama TNT 1,5 s; los cálculos de peligro de las CPU usan las mismas duraciones. Mossback tiene la mitad de vida, redondeada hacia arriba (4 impactos en el primer mundo). Los enemigos y jefes se mueven un 10% más despacio y se reduce la probabilidad de persecución adicional. La elección del participante está arriba tanto en campaña como en batalla. Batalla agrupa Humanos/CPU/Dificultad en una barra, muestra dos mapas y dos espacios Próximamente, y destaca Jugar debajo de los mapas.

## Ajustes V16
Selección e idle frontal usan sprites nuevos de mayor definición; la marcha usa los recortes originales directamente para conservar detalle. Hay 28 poses direccionales para cargar con los brazos alzados; Max conserva el trago y alza solo su mano libre. Los sprites se aíslan con límites medidos para evitar partes de cuadros vecinos. Assets en assets/personajes/guante/selection-carry-v2.png y frames.json.

Batalla tiene como máximo dos monstruitos NPC, aparte de los personajes humanos o CPU. El botón Sonido muestra ON/OFF y recupera sesiones con volumen cero. Esta actualización reactiva los efectos una vez si había preferencias antiguas de silencio; después vuelve a respetar la elección del usuario. Sigue sin haber música automática. La pantalla completa calcula el espacio disponible a partir de la altura real del marcador, manteniendo casillas cuadradas.

La propuesta-batalla.html es un prototipo aparte: vista grande del mapa, participantes a la derecha, barra de ajustes, cuatro espacios de mapas y botón de inicio destacado. No reemplaza todavía la pantalla actual.

## Ajustes V17 — selección fiel a las referencias
El arte de selección se carga por separado desde js/selection-art.js y assets/selection-v17. Se revisaron los modelos originales: Psicogato conserva el ojo rosa con estrella, el azul con luna y la onda de audio del pecho; Bunnylicious, vestido de llamas y accesorios con púas; Perrotech, orejas de distinto color, ojos ovalados y mangas estampadas; Sr. Mr., tentáculos naranjas sin brazos ni manos; Sazonix, estrella, orejas, visor y falda de cuadros; Michia, halo binario y pecho con forma de corazón; Max, su vestuario y trago.

Los sprites, animaciones y dibujos del juego no se modificaron en V17; una comprobación de huellas SHA-256 confirma que permanecen idénticos a V16. El diseño de selección utiliza el fondo negro y los paneles/botones verdes aportados, con un panel de campaña o cuatro paneles de batalla arriba y el plantel debajo.

Batalla ya no genera monstruos enemigos NPC: solo compiten los personajes humanos y CPU. Los enemigos de campaña tienen un multiplicador de velocidad un 10% menor que en V16 (fácil 0,765, normal 0,9, difícil 1,08).
