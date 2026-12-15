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

## 3. Lo que queda (en orden)

1. **Paso de los personajes al resto de las historias**: revisar una por una que el villano
   adulto quede bien parado junto a la puerta (ahora miden ~46 px de alto) y que en el final
   Clara no pase «a través» del personaje.
2. **Objetos de la escena del juego más grandes**: con figuras adultas los objetos quedan
   chicos; subirlos a ~20 px y usar dos repisas.
3. **Modo clase en el escape room**: cuenta regresiva opcional (20, 30, 45 min) y pantalla
   para proyectar con el código final tapado.
4. **Detective con explicación elegida**: tres razones para escoger (una correcta y dos del
   mismo tema), para que «piénsalo» también se corrija.
5. **Olimpiada y demostraciones con la misma piel**: una cabecera pixelada por sección,
   como la del detective.
6. **Galería de diseño** (`#/estudio/estilo`, oculta): todos los personajes y escenas en una
   hoja para revisar el estilo de un vistazo antes de agregar historias.

## 4. Cómo se mide que funcionó
- En la primera pantalla de Estudia se entiende qué es y cómo se juega (prueba con Fernanda).
- Elegir y empezar una historia: tres toques, sin bajar hasta el final.
- Al terminar, quien jugó puede decir qué problema le costó y por qué (repaso final).
- `python3 pruebas/correr.py` en verde.
