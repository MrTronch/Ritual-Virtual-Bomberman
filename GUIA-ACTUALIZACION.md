# Actualización del juego

Todos los cambios y la vista previa se encuentran en esta carpeta `bomberman-clone-main`.

- Abre `index.html` para jugar y recarga con Ctrl + Shift + R.
- Abre `ver-celebraciones.html` para ver animaciones, pausar, cambiar velocidad y consultar cada frame.
- Tus sprites originales se conservan en `assets/personajes/celebraciones/original-editado-usuario.png`.
- La versión limpia usada por el juego está en `assets/celebrations/celebraciones-editadas.png`.
- Los recortes y el alineado de cada frame están en `js/celebration-frames.js`.

## Movimiento durante el cierre

La causa reproducida era una intersección parcial entre el cuerpo del jugador y una casilla que acababa de convertirse en muro. La lógica de movimiento rechazaba todos los pasos, incluso los que reducían esa intersección. Ahora permite alejarse de esa casilla, pero rechaza entrar más o atravesarla. Si el bloque cae sobre el centro del jugador, sigue eliminándolo.

## Guante

N para J1, O para J2 o cuadrado del mando: levanta enemigos en campaña y rivales en batalla. Pulsa de nuevo para lanzarlos. No levanta compañeros de equipo. Durante el vuelo y al cargar no se aplican contactos de suelo; el aterrizaje busca una casilla libre. Si muere el portador se libera al personaje cargado.

## Pantallas

Resumen de campaña en dos columnas: bonificaciones y puntos a un lado, celebración al otro. Los menús se ajustan al espacio disponible, conservando visibles sus botones. Los portales de campaña tienen marco luminoso y señales de entrada.

## Arte

La limpieza del fondo del archivo editado se hizo con la herramienta integrada ImageGen. Se conservaron las expresiones y poses del archivo aportado. El espaciado se calcula por recortes individuales, sin regenerar los personajes.

Prompt utilizado:

BACKGROUND CLEANUP ONLY. This is the user's manually edited sprite atlas; preserve EVERY face, outfit, limb, pose and exact pixel placement. Remove only the white paper border and white leftover background outside character silhouettes, particularly around the beige mop character in column5 all three rows. Preserve opaque white fur, white gloves, shoes and eyes INSIDE dark character outlines. Keep black outside areas transparent too if black was the background. Exactly same 1774x887 dimensions, 6 columns x 3 rows, no repositioning, no redesign, no added details. User edits to cat eyes, noses and pink lips MUST remain exactly as supplied. Output actual transparent alpha0 outside the 18 characters. No text.

## Pruebas

Ejecuta `node tests/current-regression.cjs`. Incluye una reproducción del bloqueo de movimiento y pruebas de recoger, lanzar y liberar enemigos y rivales, recortes y archivos de la vista previa.

La comprobación visual del juego en Chrome está limitada por el entorno de ejecución. El arte sí se inspeccionó visualmente.

## Tamaño de personajes y modo extremo

El dibujo de juego ocupa hasta 72 px de alto y 60 px de ancho, manteniendo los pies y la colisión anteriores. Los objetos levantados se dibujan por encima de la nueva altura.

En Batalla aparece **MODO EXTREMO**, desactivado por defecto. Al activarlo, cada humano y CPU empieza cada ronda con capacidad para tres bombas simultáneas. La cuarta requiere recoger una mejora. Las dos bombas adicionales de inicio no se reparten al morir como si fueran objetos recogidos.

Se corrigieron los recortes de celebración de Bunnylicious (orejas completas) y Perrotech (sin fragmentos de Bunnylicious). La hoja de dibujos no fue alterada; el juego y `ver-celebraciones.html` comparten los recortes corregidos.

## Capas y selección de campaña

Los personajes se dibujan después del terreno y se ordenan por la posición de sus pies. Se retiró la máscara de suelo que cortaba las cabezas y la segunda pasada de bloques encima de los personajes. Las colisiones conservan su tamaño anterior.

En escritorio, la selección de campaña muestra la vista previa grande a la izquierda, el elenco en dos filas a la derecha y los botones debajo. Se mantiene el ajuste automático al espacio disponible.

## Mapa Poder máximo

Disponible en Batalla junto a Ritual Virtual y Jurásico. Arena abierta de suelo dorado y pilares indestructibles, sin ladrillos ni peligros de portales o volcán. Todos comienzan con 8 bombas simultáneas y fuego 8, independientemente de Modo extremo. Las revanchas y siguientes rondas conservan esta regla; volver desde una nave también restaura los máximos. Las naves de los cuatro participantes tienen tintes verde, violeta, naranja y celeste, pilotos ampliados y borde de cabina por delante de sus pies, sin aro ni etiquetas. Los pilares dejan una sola casilla de pasillo entre ellos, como en la disposición clásica.

## Correcciones de visibilidad
Se eliminó la llamada obsoleta a `clipFloor` del dibujado de enemigos de campaña: causaba un error y los dejaba invisibles. Los actores se dibujan después del terreno. La derrota usa el sprite de cada personaje con reacción de impacto y dispersión de chispas pixeladas.

## Ajustes de escala y ritmo
Naves y pilotos ampliados un 20 %. Poder máximo descarta los ítems de muerte, incluidos los pendientes. Sr. Mr. aparece al 76 % en la vista previa grande, manteniendo el tamaño de su miniatura. La campaña empieza con al menos ocho enemigos en el mapa base y escala hasta 24; los jefes tienen cuatro acompañantes. Las apariciones priorizan separación y respetan la zona segura inicial. Puerta de salida con marco cian-blanco y energía animada al abrirse.

## Deathmatch
En Batalla, cambia COMBATE de BOMBAS a DEATHMATCH. Disponible en Ritual Virtual y Jurásico; Poder máximo y Modo extremo quedan desactivados mientras se selecciona Deathmatch.

- Humanos y CPU: 10 PV, velocidad inicial 4, disparo normal cada 0,5 s (al soltar el botón); mantener 1,5 s prepara un disparo de daño 4. J1: M; J2: Enter; mandos y táctil usan su botón de bomba como disparo.
- Bloques destructibles: 3 impactos, con indicador de resistencia. Los indestructibles conservan su función.
- Láser: 1 de daño; Napalm: proyectil de fuego, 2; Púas: proyectil de bomba, 4; TNT: impacto cuadrado 3×3 con daño 1, sin repetir daño por fotograma.
- Corazón: suma 5 PV (puede superar los 10 iniciales). No hay ítem de fuego; Azar tampoco lo entrega. El guante conserva recogida/lanzamiento de rivales, NPC e ítems.
- Seis NPC con 2 PV, fuera de las zonas iniciales. Su contacto quita 1 PV y deja una breve protección para poder escapar.
- No se colocan bombas estando vivo. Una bomba de nave quita 3 PV. Regresar desde la nave restablece 10 PV y velocidad 4.
- La partida conserva Single/Copa y equipos. La victoria depende de los participantes, no de eliminar a todos los NPC.

## Naves: última regla
Todas las naves se mueven a 6,5 casillas/s (antes 4). Carga completa en 1,8 s (antes 1,2), proporcional a la distancia. Máximo dos bombas simultáneas por jugador, fuego 2 en todos los modos, incluido Deathmatch. Esta regla sustituye la solicitud inicial de fuego 3.

## Arte y visores
Armas: `assets/personajes/deathmatch/laser-characters-v3.png` (28 poses: siete personajes, cuatro direcciones), con pistola en la mano izquierda y sin arma visible de espalda. Se revisaron los renders 3D de las carpetas originales. En Deathmatch, las naves y el guante también usan estas poses para los pasajeros transportados.
Derrotas: `assets/defeat/reactions.png` (49 reacciones) + `assets/personajes/derrotas/bursts.png` (5 fases de explosión), siguiendo la secuencia de Max. Michia tiene su propia fila de robot violeta. Los recortes y anclajes son compartidos por el juego y el visor.

Abre `ver-explosiones.html`: los siete personajes, pausa, avance/retroceso por cuadro, selección de las 12 fases y duración (0,96 s por defecto, igual al juego). `ver-deathmatch.html` permite revisar las cuatro direcciones de las armas. Ambos funcionan sin servidor ni conexión. Los prompts y la procedencia están en los archivos ARTE.md de cada carpeta; generación con la herramienta integrada imagegen.

Validación: `node tests/current-regression.cjs`, `node tests/deathmatch.cjs`, `node tests/integration-deathmatch.cjs`. La integración carga los scripts reales, configura los dos mapas, simula NPC/CPU, verifica daño/vida/controles y comprueba los recortes de 84 fases de derrota y 28 poses armadas. La comprobación de canvas usa un contexto simulado; no sustituye una revisión visual en Chrome.

## Revisión de mandos, campaña y carga
Pausa: Continuar / Ajustes / Menú principal en una lista vertical. Batalla: reglas a la izquierda y escenarios a la derecha; foco blanco con flecha cian. Arriba/abajo recorre opciones y omite las desactivadas, izquierda/derecha decrementa/incrementa el valor. El mando repite navegación tras 360 ms y luego cada 180 ms; confirmar no se repite. B/círculo vuelve desde pausa.

Campaña incluye COMBATE: BOMBAS / DEATHMATCH en la selección de dificultad. Conserva vidas, mundos, jefes y salida; los NPC normales tienen 2 PV, los jefes conservan sus PV propios. Reaparecer restaura 10 PV y velocidad 4. En ambos modos Deathmatch: tocar y soltar dispara (mínimo 0,5 s entre disparos); mantener 1,5 s llena la barra y al soltar lanza un disparo de daño 4. Pausar cancela una carga pendiente.

Correcciones artísticas selectivas: `assets/personajes/deathmatch/laser-fixes-v4.png` aporta Bunnylicious y Sazonix en las cuatro direcciones, y solo los perfiles de Perrotech. Las demás poses siguen usando v3. `assets/naves/expiry-explosion.png` contiene ocho fases; al comenzar la caída de bloques, las naves desaparecen con una explosión de 0,9 s, una sola vez por nave. La animación también está en `ver-explosiones.html`.

## Cañón, caminata, resistencia y cadencia
Los proyectiles parten de la posición del cañón del cuadro de animación activo, con destello en la boca. Las coordenadas de dibujo y colisión comparten el origen, incluyendo el desplazamiento lateral de la mano izquierda. Se validaron 112 poses contra jugadores y NPC.

Hay cuatro PNG de caminata (walk-down/up/left/right.png) en assets/deathmatch: 112 cuadros, con piernas alternadas. Pararse vuelve a la pose de reposo; ya no se simula caminar con una ilustración estática que rebota. ver-deathmatch.html incluye controles Caminar, cuadro manual/animado y Marcar cañón.

La selección de dificultad y combate de campaña es vertical y muestra rótulos en español. Cada bloque destructible de Deathmatch tiene 3 PV, representados por tres marcas; los disparos aplican su daño real: láser 1, napalm 2, cargado o púas 4. Un cargado rompe un bloque de un impacto. Los indestructibles no reciben daño.

En Deathmatch, recoger Bomba mejora la cadencia: 0,50 → 0,40 → 0,30 → 0,20 s, máximo tres mejoras. La cifra se muestra junto al icono de bomba en el HUD. La carga especial sigue tardando 1,5 s. La muerte redistribuye solo las mejoras de cadencia recogidas; no inventa patines por la velocidad inicial 4. En campaña, la pérdida de mejoras sigue las reglas de dificultad.

Referencias de juego con cámara superior similar, verificadas el 15/11/2026: Brawl Stars (https://supercell.com/brawlstars/en/), Boomerang Fu (https://store.steampowered.com/app/965680/Boomerang_Fu/), Enter the Gungeon (https://store.steampowered.com/app/311690/Enter_the_Gungeon/) y HELLDIVERS original (https://store.steampowered.com/app/394510/HELLDIVERS_Dive_Harder_Edition/). Los dos primeros sirven como referencia de PvP; Gungeon y Helldivers son cooperativos.
