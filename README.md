# El Templo del Hierro (web)

App web instalable (PWA) con los programas de El Templo del Hierro: los 34 sistemas de la app Android (powerlifting, fuerza general, powerbuilding, culturismo y para mujeres), con kilos calculados desde tus máximos, y dos programas de dominadas (la primera, y el corolario de una a cinco), que se pueden hacer solos o como complemento de cualquier programa. Funciona sin internet una vez abierta.

https://brotoloigos.github.io/primera-dominada/

Formato de los programas: `FORMATO.md`.

Hecho por Carlos.

Pruebas: `python pruebas/correr.py` (también corren solas en GitHub en cada cambio).

## Dos sabores, un código
- **Fernanda** (esta carpeta tal cual, `sabor.js` con `mate: true`): la primera dominada con matemática, Cuaderno, Aprende y Estudio. https://brotoloigos.github.io/primera-dominada/
- **Templo** (`sabores/templo.json`): todos los sistemas de la app Android, tema Tiza, sin la capa de matemática. Lo arma `herramientas/armar_sabor.py templo <carpeta>` y el flujo `.github/workflows/templo.yml` lo publica en Brotoloigos/templo en cada cambio: https://brotoloigos.github.io/templo/
- Lo que cambia entre sabores va en `sabores/<id>.json` (textos, íconos, manifiesto, archivos que no van) o detrás de `MATE` en `app.js`. Cada sabor guarda sus datos con su propio prefijo (`tdh-` y `tdt-`) y su propio caché, porque los dos viven en brotoloigos.github.io.
- `pruebas/p14_templo.py` arma el Templo y revisa que no traiga matemática, que use Tiza y que no mezcle datos.
