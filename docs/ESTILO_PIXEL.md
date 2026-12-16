# Estilo de los juegos: pixel art adulto, claro y tierno

Guía para dibujar y agregar cosas sin salirse del estilo. Todo se genera con código en
`app.js`: no hay imágenes sueltas, así que cualquiera puede cambiar un personaje o una escena
editando un objeto de configuración.

## Principios
1. **Se entiende primero.** La imagen explica el juego (una puerta con cadenas es un escape
   room). Si un dibujo necesita leyenda, se simplifica.
2. **Adultos lindos, no chibi.** Unas 5 cabezas de alto, hombros y cintura, piernas largas.
   Cara de pocos píxeles: ojos de 1 × 2, cejas solo en mujeres (pestaña de 1 px), rubor muy
   suave, boca de 2 px.
3. **Colores apagados y cálidos.** Rosas viejos, ciruela, mostaza, azul acero. Nada saturado
   salvo lo que toca ahora (amarillo `#f2c14e` para flechas y candados).
4. **Luz desde la izquierda.** Borde izquierdo un poco más claro, borde derecho y uniones más
   oscuros. Contorno = color vecino mezclado 72 % con `#2a1d2a` (no negro).
5. **Letra.** Nunca pixelada: los títulos van en Fraunces 600 (serios, decisión de Carlos del
   16-12-2026) y todo lo demás en Nunito. El pixel art queda solo en los dibujos.
6. **Lienzo fijo de 160 × 100** escalado sin suavizar (`image-rendering: pixelated`). Suelo en
   `SUELO = 86`.

## Piezas
| Pieza | Dónde | Cómo se usa |
|---|---|---|
| Personaje | `persona(o, cuadro)` | `o` = `{figura:'f', piel, pelo, peloL, peinado:'cola'|'largo'|'corto'|'calvo', cinta, ropa, interior, pantalon, zapatos, ojos, abrigo, capa, falda, barba, sombrero, bolso, grande}`. Cuadros: `quieta`, `paso1`, `paso2`, `alegre`, `parpadeo`. |
| Clara | `CLARA` | La protagonista. Cambiar aquí su ropa la cambia en todas partes. |
| Villanos con receta propia | `PJX` | `conde`, `criatura` (con `grande:true`). |
| Personaje de una historia | `esc.pj` en `estudio-datos.js` | Ej.: `{figura:'f', sombrero:'nemes', ropa:'#f2c14e'}`. Sombreros: copa, cazador, yelmo, bacia, corona, cuernos, capitan, nemes, turbante, pirata. Animales: `{tipo:'gato'|'loro'|'fantasma'}`. |
| Decorados | `PDECO` | Funciones `(x, tt)` que dibujan estrellas, castillo, mar, bosque… Se combinan en `esc.deco`. |
| Cielo | `esc.cielo` | Dos colores; se pasan por `PASTEL()` y se tramán con Bayer. |
| Objetos | `iconoPx(tipo)` / `ICPX` | 18 objetos con candado (armario, reloj, mapa, farol…). |
| Texto en el lienzo | `pxTexto(x, '2x+3=11', a, b, color)` | Letras de 3 × 5: dígitos, x, +, −, =, ?. |
| Escenas fijas | `salaPx`, `miniPx`, `detectivePx` | Portada, miniaturas de historias y oficina del detective. |

## Agregar una historia
1. En `estudio-datos.js`, sumar un objeto a `escapes` con `t`, `lema`, `intro`, `caps` (6),
   `final`, `fin` y `esc` (`cielo`, `deco`, `suelo`, `fx`, `pj`, `obj` de 6 y `subs` de 4).
2. Abrir `#/estudio/escape`: la miniatura sale sola. Revisar que el personaje se lea.
3. Correr `python3 pruebas/correr.py` (p16 revisa escena, presentación ≤ 10 s y miniatura).
