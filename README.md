# Ritual Virtual · Bomberman web

🎮 **[Jugar Ritual Virtual · Bomberman](https://mrtronch.github.io/Ritual-Virtual-Bomberman/)**

Abre index.html en un navegador moderno. En iPhone/iPad usa la versión publicada por HTTPS en Safari. Para caché sin conexión e instalación como aplicación web, sirve esta carpeta con un servidor estático (por ejemplo `python -m http.server 8000`).

Siete personajes, incluidos Michia y Max, campaña, batalla local para hasta cuatro humanos y bots, selección compartida 3 + 4, teclado, mando y táctil.

- Un jugador humano: flechas/WASD, M bomba, N guante; también mando o táctil.
- Dos humanos: J1 con mando; J2 con flechas/WASD, M bomba y N guante (o un segundo mando). Con 3–4 humanos: todos usan mandos.
- Espacio: pausa; V: silenciar efectos. N: recoger y lanzar con guante en una partida de un humano.
- Mandos: Start incorpora J1–J4; cruceta o stick mueve; cruz/X coloca bomba; cuadrado usa guante (A/X en Xbox).
- Batalla: primero en ganar tres rondas; todos los mapas en tamaño chico; mapas Ritual Virtual/Jurásico.
- Ritual: portales opuestos. Jurásico: tres proyectiles aleatorios desde el volcán cada 12 s.
- TNT: área compacta 3×3, máximo 5×5. Napalm: fuego 5 s. Caracol: lentitud 5 s.
- Tras caer todos los humanos: Acelerar ×4 para las CPU restantes.

Consulta GUIA-RITUAL.md para los doce objetos, sus probabilidades y dónde editar las reglas.

La aplicación conserva la base del demo local. El original íntegro permanece en la carpeta hermana demo-original-backup. Las referencias originales de personajes están fuera de esta carpeta y no se modifican ni eliminan.

Pruebas: `node tests/spawn-safety.cjs`. La prueba de navegador `node tests/ritual-browser.cjs` requiere Chrome de pruebas con depuración local en el puerto 9222; abre un servidor temporal y guarda las capturas en tests/artifacts.

V13: sala compartida con J2 por Start y CPU aleatorias sin repetir; portales con transición de 0,6 s y protección al salir; continuar la etapa sin ítems; puerta de salida renovada; volcán con señales más visibles, contracción y tono rojo, sin contador.

V14: sprite completo y frase de cada personaje en la selección; campaña con cinco vidas; ítems más frecuentes; llamas limitadas al interior; salida garantizada y visible al completar el nivel.

V15: selección elegida arriba, barra de ajustes de batalla y cuatro espacios de mapa (dos reservados); Jugar destacado. Bomba/fuego más comunes, caracol/calavera raros. Napalm 4 s; TNT 1,5 s. Mossback con mitad de vida y enemigos un 10% más lentos.

V16: sprites detallados y 28 poses de carga direccionales; sonido recuperable con botón visible; máximo dos NPC en batalla; pantalla completa ajustada a la altura real del HUD. Propuesta visual aparte en propuesta-batalla.html.

V17: ilustraciones de selección fieles a los modelos originales, separadas de los sprites de juego. Selección con fondo negro y paneles verdes según referencias. Batalla sin monstruos NPC; enemigos de campaña otro 10% más lentos. Los sprites de juego se conservan sin modificaciones.


## Publicación actualizada · 16/11/2026

La carpeta `github/` contiene la versión optimizada lista para GitHub Pages. Consulta `github/README.md` para publicar y ver los controles de los cuatro jugadores. Las nuevas celebraciones y poses usan tus hojas editadas; los visores locales permiten revisarlas.


## Organización de los archivos

- `assets/mapas/`: Santuario del Inti, Uku Pacha, Ritual, Jurásico y efectos compartidos.
- `assets/personajes/`: caminata, selección, celebraciones, derrotas, Deathmatch y guante.
- `assets/objetos/`: ítems y cargas.
- `assets/naves/`: naves y sus efectos.
- `assets/interfaz/` y `assets/fonts/`: logo y tipografía.
- `audio/`: música de menús y mapas.
- `js/`, `css/` e `icons/`: código, estilos e iconos.

Para publicar, sube todo el contenido de la carpeta `github` conservando estas rutas e incluyendo `.github` y `.nojekyll`.


## Necrópolis de Paracas

Quinto escenario de batalla, disponible con bombas y en Deathmatch. Las momias son indestructibles; las piedras agrietadas sueltan ítems mediante las reglas normales. Las púas pasan 2,5 segundos retraídas (con aviso turquesa en los últimos 0,6) y 2,5 segundos extendidas. Dañan a los personajes y detonan bombas sobre ellas. Su ciclo se pausa con la partida. Los CPU consideran sus tiempos al buscar rutas.

En los menús, las flechas y la cruceta mueven el foco; clic, Enter, X o círculo confirman o cambian el valor seleccionado. Triángulo permite volver. Elegir un mapa inicia directamente la partida.


## Regla visual para nuevos mapas

El suelo, trampas y dibujos planos se pintan en los hooks de terreno. Los obstáculos altos se dibujan exclusivamente en `ArenaArt.solid`; no deben repetirse en `currents`, `overlays` ni en la pasada final. El renderizador ordena obstáculos, bombas, ítems, personajes y enemigos por su punto de apoyo en el suelo (base para bloques, pies para personajes). Un elemento detrás se dibuja primero y uno delante después. Las bombas en vuelo y objetos del guante se reservan a la capa aérea. El Inti conserva su excepción explícita de primer plano. Los obstáculos de muerte súbita reutilizan el indestructible del mapa, tanto en vuelo como al aterrizar, mediante `ArenaArt.solid`.
