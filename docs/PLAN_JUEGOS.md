# Plan de los juegos de matemática (15-12-2026)

Revisión completa del escape room, el detective de errores, los problemas de olimpiada y las
demostraciones para ordenar, con lo que se hizo esta noche y lo que queda.

## 1. Diagnóstico

### Usabilidad
- **Estudia** abría con un escape room cuya imagen (dibujo vectorial antiguo) no se leía como
  «sala cerrada»: no se entendía qué se ofrecía ni cómo se juega.
- **Elegir historia** eran 23 tarjetas de puro texto, una debajo de otra; el botón «Jugar»
  quedaba al final, a varias pantallas de distancia.
- Las etiquetas chicas en letra pixelada (Pixelify) se leían mal: la «C» parecía otra letra.
- En el juego, el letrero «Ahora: la puerta final» seguía puesto después de escapar.
- Los exponentes se mostraban como `3^(−3)` en el detective y en los problemas.

### Estética
- Clara y los personajes en estilo chibi (cabeza enorme) no convencían: Carlos pidió figuras
  adultas, lindas, al estilo del pixel art de referencia (proporciones reales, cara sencilla).
- La pantalla del detective no tenía ninguna imagen propia; quedaba como un formulario.

### Entretenimiento y enseñanza
- En el escape room, quien se trababa solo tenía una pista; no había forma de ver cómo se
  resolvía ni de repasar lo hecho al terminar. Un juego que no enseña lo que costó se olvida.
- En el detective, al encontrar el error se mostraba la explicación al tiro: no había un
  momento para pensar «¿qué regla se rompió?», que es justo lo que se quiere entrenar.

## 2. Lo que se hizo (versión de esta noche)

| Área | Cambio |
|---|---|
| Estilo | Personajes adultos (unas 5 cabezas de alto), cara de pocos píxeles, sombreado en tres tonos y contorno teñido del color vecino. Clara con abrigo rosa viejo, cola de caballo con cinta y bolso cruzado. |
| Portada de Estudia | Escena nueva en pixel art: una sala con estante, pizarra con `2x+3=11 · x=?`, reloj que avanza, puerta con cadenas, candado que tiembla y teclado que parpadea. Debajo, tres pasos numerados que explican el juego. |
| Elegir historia | Miniatura dibujada de cada una de las 23 historias (su cielo, su decorado, Clara y quien la espera), en grilla; pasos 1–2–3 (historia, temas, dificultad) y barra fija abajo con la historia elegida y «Jugar» / «Imprimir». |
| Juego | Tras 2 intentos fallidos se destaca la pista; tras 3 aparece «Ver cómo se resuelve» (+2 min). Al escapar, «Repasar los problemas» con respuesta, pasos e intentos fallidos de cada candado. El letrero dice «¡Puerta abierta!». |
| Detective | Oficina en pixel art (Clara con sombrero y lupa sobre la hoja) con el contador de casos. Al encontrar el error, primero «¿qué regla se rompió?» y después la explicación. |
| Letra | Pixelify solo en títulos grandes; letreros, globos y etiquetas en Nunito. Exponentes con superíndice en todo el texto de los ejercicios. |
| Pruebas | `p16_clase.py`: miniaturas dibujadas, barra fija, pista destacada, solución tras 3 intentos, repaso final y el paso «piénsalo» del detective. |

## 3. Segunda tanda (Carlos aprobó el estilo, 01:30)

Hecho:
- **Final sin choques**: en el final animado el personaje se queda a la izquierda, mirando a
  Clara, y ella sale hacia la puerta sin pasarle por encima; el globo apunta al personaje.
- **Modo clase**: «Reloj» en el paso 3 (sin límite, 15, 20, 30 o 45 min). El tiempo corre hacia
  atrás, se pone naranjo en los últimos 2 minutos y rojo con «+» si se pasan; pasarse resta
  una estrella y el resultado dice «de 20 min (se pasaron)».
- **Olimpiada y demostraciones con la misma piel**: cabecera en pixel art con Clara en la
  pizarra y el contador de resueltos.
- Letras nuevas para las pizarras: `! / a b n √ ( ) .`.

Descartado por ahora:
- **Elegir la explicación en el detective**: cada explicación nombra los números de su caso,
  así que la correcta se reconoce sin pensar. Queda el paso «¿qué regla se rompió?».
- **Agrandar los objetos de la escena**: con píxeles del mismo tamaño no caben seis objetos
  más grandes; a la escala de Clara se ven como muebles reales.

Pendiente:
1. Pantalla para proyectar el escape room en la sala con el código final tapado.
2. Galería de diseño (`#/estudio/estilo`, oculta) con todos los personajes y escenas.

## 3c. Tercera y cuarta tanda (15-12-2026, madrugada)

- **Objetos a escala**: íconos redibujados a 1,7× con la misma rejilla (`rejillaK`), puerta final
  más alta que Clara, cofres y candados nuevos; el objeto que toca brilla con un halo.
- **Estilo «Pixel» para toda la app de la Fernanda** (Cuaderno, Aprende, Estudia y la dominada):
  quinto estilo y el principal (paso único `R.pixel1`); franja de arriba con un paisaje pixelado
  de cerros y nubes (de noche, luna y estrellas), títulos en Pixelify Sans 500 (la 700 deforma la
  «C»), tarjetas con borde y sombra recta. Los otros cuatro estilos siguen a elección.
- **Sonidos suaves** sintetizados (sin archivos): abrir candado, error, pista, escapar, logro.
  Botón de parlante en la barra del juego y en Logros; queda guardado.
- **Logros**: 12 medallas pixeladas (historias, estrellas, reloj, detective, olimpiada,
  demostraciones), aviso al ganarlas, página `#/estudio/logros` y fila en Estudia. Cada
  historia ganada muestra sus estrellas en la lista.

## 3d. Quinta tanda: lo que quedaba del plan

- **Proyectar en la sala**: botón «Proyectar» al elegir la historia (pide pantalla completa).
  Letra grande, en pantalla ancha la escena a la izquierda y el candado a la derecha, reloj
  grande, códigos del candado final tapados (la profesora puede mostrarlos) y equipos
  opcionales («Rojo, Azul, Verde»): tras cada candado se toca qué equipo lo abrió primero, se
  ve el marcador bajo la escena y al final el ranking.
- **Galería de diseño** (`#/estudio/estilo`, enlace al pie de Logros): Clara en sus cinco
  cuadros, los personajes de cada historia, los 22 objetos, las 23 escenas, las portadas y las
  medallas.
- **Animales (gato, loro, fantasma)** agrandados con Scale2x en vez de duplicar píxeles: quedan
  con el mismo tamaño de píxel que los personajes.

Con esto el plan queda completo; lo siguiente sale de probarlo con la Fernanda en clase.

## 4. Cómo se mide que funcionó
- En la primera pantalla de Estudia se entiende qué es y cómo se juega (prueba con Fernanda).
- Elegir y empezar una historia: tres toques, sin bajar hasta el final.
- Al terminar, quien jugó puede decir qué problema le costó y por qué (repaso final).
- `python3 pruebas/correr.py` en verde.

## 3e. Títulos serios (16-12-2026)

- Se retiró la letra pixelada (Pixelify Sans y Press Start 2P) de toda la app y los juegos. Los
  títulos van en Fraunces 600; reemplaza lo dicho sobre Pixelify en las tandas anteriores.
