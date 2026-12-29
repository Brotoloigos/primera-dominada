# Formato de programas del Templo del Hierro

Un programa de entrenamiento se escribe una sola vez como archivo JSON (`templo-programa/1`) y lo leen igual la app web y la app Android. La apariencia y los textos de ambientación van aparte, en un tema (`templo-tema/1`), para que un mismo programa pueda verse distinto según la persona.

```
programas/<id>.json   ← qué se entrena y cómo progresa
temas/<id>.json       ← frases, colores y celebración
```

La app web abre un programa con `?p=<id>`; sin parámetro abre `primera-dominada`.

## Programa

| Campo | Tipo | Qué es |
|---|---|---|
| `formato` | `"templo-programa/1"` | Versión del formato. |
| `id` | texto | Nombre de archivo, minúsculas y guiones. |
| `version` | entero | Sube cada vez que cambia el programa. |
| `nombre`, `descripcion`, `autor` | texto | |
| `objetivo` | `{tipo:"logro", texto}` | Lo que se marca en la prueba final para celebrar. |
| `ejercicios` | mapa `id → Ejercicio` | Catálogo del programa. |
| `evaluacion.preguntas` | lista de `Pregunta` | Define desde qué fase se parte y opciones del plan. |
| `calentamiento` | lista de texto | Se muestra al inicio de cada sesión. |
| `sesionLiviana` | `{dia, nota}` | Opcional: ese día de la semana lleva una nota de carga menor. |
| `fases` | lista de `Fase` | En orden. |
| `prueba` | `Prueba` | Semana final con el intento de logro. |

### Ejercicio

| Campo | Qué es |
|---|---|
| `nombre` | Lo que ve la persona. |
| `tecnica`, `alternativa` | Explicación y variante. |
| `figura` | Dibujo a usar (por defecto, el id). |
| `pasos`, `errores`, `diagrama` | Opcionales. Paso a paso numerado, errores comunes y dibujo grande por posiciones (`remo`). |
| `accesorio` | `true` si se quita cuando la persona lo hace como complemento de otra rutina. |
| `metrica` | Opcional. `{unidad: "s"\|"kg"\|"n", etiqueta, grafico?, principal?}`. Con `grafico` aparece en el gráfico de progreso; `principal` la usa la fase para el chequeo y el encabezado. |
| `sustituto` | Opcional. `{si: {pregunta: valor}, nombre}`: otro nombre cuando se cumple la condición (p. ej., sin banda). |

### Pregunta

`{id, texto, defecto, rol?, opciones: [{valor, texto, faseMax?, quitaAccesorios?, nota?}]}`

- **Fase inicial** = el menor `faseMax` entre las opciones elegidas (1 = primera fase). Si ninguna opción trae `faseMax`, se parte en la fase 1.
- `rol: "diasPorSemana"`: el `valor` elegido es el número de sesiones semanales.
- `rol: "modo"`: la `nota` de la opción elegida se muestra en el resumen del plan.
- `quitaAccesorios: true`: el plan omite los ejercicios con `accesorio`.

### Fase

`{id, nombre, descripcion, chequeo?, semanas: [[Item]]}`

Cada fase tiene una o más semanas; todas las sesiones de una semana repiten la misma lista de ejercicios.

`chequeo` (opcional), al terminar la última semana de la fase: `{metrica, saltarSiAlMenos?}`. La persona puede seguir, repetir la última semana o, si su métrica principal llega a `saltarSiAlMenos`, saltarse la fase siguiente.

### Item y dosis

`{ejercicio, dosis, descansoSeg}`

| Dosis | Se muestra como |
|---|---|
| `{series:3, reps:8}` | 3 × 8 |
| `{series:3, reps:[8,10]}` | 3 × 8–10 |
| `{series:3, seg:20}` | 3 × 20 s |
| `{series:3, reps:3, bajadaSeg:4}` | 3 × 3 de 4 s |
| `{series:4, reps:8, nota:"más peso"}` | 4 × 8, más peso |
| `{texto:"3 intentos máximos"}` | tal cual |
| `{series:2, texto:"2 × 3 pausas", detalle:"…"}` | 2 × 3 pausas, con el detalle en letra chica debajo |

Una dosis de más de 16 caracteres se muestra en su propia línea, bajo el nombre del ejercicio.

Reservado para programas de fuerza (aún sin uso en la web): `pct1RM` (porcentaje del máximo) y `rpe`.

### Prueba

`{nombre, ejercicios: [Item], dias: [{nota}], siNoSale: {repetirFase, texto}}`

Si la persona termina la prueba sin marcar el objetivo, se le ofrece repetir la fase `repetirFase` y otra prueba.

### Campos de los programas de logro (dominadas)

| Campo | Qué es |
|---|---|
| `titulo`, `lead` | Título y bajada de la cabecera. |
| `metaCurva` | Texto de la meta en la curva («1 dominada», «5 dominadas»). |
| `proyeccion` | `{metrica, meta, texto}`: recta de mínimos cuadrados sobre esa métrica y estimación de cuándo llega a la meta. |
| `teorema` | `{nombre, enunciado}` para el certificado; `{quien}` se reemplaza por el nombre. |
| `celebracion` | Reemplaza `texto` y `subtexto` de la celebración del tema. |
| `siguiente` | `{id, texto}`: programa que se ofrece tras lograrlo (la Primera dominada ofrece `de-1-a-5`). |
| `chequeo.texto`, `chequeo.etiqueta` | Textos del chequeo de fin de fase; la unidad sale de la métrica principal (`s`, `kg` o `n` = dominadas). |
| `objetivo.metrica` | `{ejercicio, alMenos, pregunta}`: si se anota ese número en cualquier sesión, se pregunta si se logró y se celebra ahí mismo. |
| `sesionLiviana.quita` | Ejercicios que ese día no se hacen; a los demás se les descuenta una serie. |
| `cuidado` | `{quita, nota}`: versión suave de la sesión cuando el codo o el hombro vienen cargados. |
| `agarre` | `{defecto, opciones:[{valor,texto,nota}], ejercicios}`: agarre elegido y ejercicios donde se recuerda. |
| `agarre.camino` | `{titulo, texto, pasos, cierre, recomendado}`: por qué conviene partir con el agarre más fácil. |
| `novedad` | `{id, titulo, texto, puntos:[{titulo, texto, complemento?, agarre?}], tecnica?}`: aviso que se muestra una vez a quien ya tenía el plan en marcha; `complemento` reemplaza el texto si lo hace junto a otra rutina. Al cambiar el programa, usar un `id` nuevo. |
| `ejercicios.<id>.bandas` | Grosores de banda para anotar, de más a menos ayuda. |

Cada programa de logro guarda su progreso aparte (`tdh-primera-dominada-v2`, `tdh-logro-<id>`).

## Programas de fuerza (`tipo: "fuerza"`)

Los 34 sistemas de la app Android se exportan con `ExportarWebTest` (rama `exportar-web` del repositorio `el-templo-del-hierro`): la prueba corre el código real de cada sistema y escribe `programas/<id>.json` y `programas/indice.json`. Para volver a exportar después de cambiar un sistema:

```
.\gradlew.bat testHierroReleaseUnitTest --tests "cl.hidalgo.hierro.ExportarWebTest"
```

y copiar `app/build/exportacion-web/programas/*.json` a la carpeta `programas/` de este repositorio.

| Campo | Qué es |
|---|---|
| `tipo` | `"fuerza"` |
| `lema`, `categoria` | Como en la app (la categoría agrupa la biblioteca). |
| `semanas`, `etiquetasSemana` | Largo del bloque y nombre de cada semana (Media, Alta, Intensa…). |
| `diasPorSemana` | Días con que fue diseñado. |
| `maximos` | Básicos que necesitan 1RM: `sentadilla`, `banca`, `peso_muerto`, `press_militar`. |
| `variantes` | Mapa `"2"…"6"` → días del programa para esa cantidad de días por semana (armados con `Adapt`, igual que en la app). |
| `fichas` | Mapa nombre de ejercicio → `{titulo, musculos, pasos, errores, claves?, variante?}`. |

Cada día: `{semana, dia, titulo, ejercicios: [{nombre, base?, nota?, grupo?, series: [{pct?, reps, series, rpe?, nota?, amrap?, kg?, tope?}]}]}`. Los kilos se calculan como `pct × máximo de base`, redondeados al paso elegido (1,25, 2,5 o 5 kg). Sin `pct`, la carga se elige por `rpe`. `tope` (0,85 = 85 %) marca una serie de respaldo: sus kilos son esa parte del máximo del día, que la persona anota en el ejercicio.

La Primera dominada se puede sumar a un programa de fuerza como complemento en 2 o 3 de sus días: se muestra al inicio de esos días su siguiente sesión pendiente, en modo complemento (sin accesorios).

## Tema

`{formato:"templo-tema/1", id, nombre, colores:{fondo,tiza,acento}, secciones:{evaluacion,plan,tecnica}, frases:[{quien,frase,dato}], fraseFinal:{quien,frase,dato}, celebracion:{titulo, texto (con {fecha}), subtexto, simbolos:[]}}`

## Registro guardado en el teléfono

`{v:2, prog, a:{pregunta:valor}, weeks:[{p,k,l?,n?}], started, done:{"semana-dia":true}, notes:{}, log:{"semana-dia":{ejercicio:valor}}, checks:{fase:{c,neg,date}}, qed}`

`weeks` es el plan real de la persona (con fases repetidas o saltadas); `p = fases.length` marca la semana de prueba; `l:1` es una semana suave tras una pausa y `n`, los días de una semana hecha antes de cambiar la frecuencia. Además: `last`, `ret`, `care`, `bnd`, `grip`, `nov` (último aviso visto). El código de respaldo es este mismo objeto en base64 con el prefijo `TDH1.`.

## Clases para Kotlin (kotlinx.serialization)

```kotlin
@Serializable data class Programa(
    val formato: String, val id: String, val version: Int, val nombre: String,
    val descripcion: String? = null, val autor: String? = null,
    val objetivo: Objetivo,
    val ejercicios: Map<String, Ejercicio>,
    val evaluacion: Evaluacion,
    val calentamiento: List<String> = emptyList(),
    val sesionLiviana: SesionLiviana? = null,
    val fases: List<Fase>,
    val prueba: Prueba,
)
@Serializable data class Objetivo(val tipo: String, val texto: String)
@Serializable data class Ejercicio(
    val nombre: String, val tecnica: String? = null, val alternativa: String? = null,
    val figura: String? = null, val accesorio: Boolean = false,
    val metrica: Metrica? = null, val sustituto: Sustituto? = null,
)
@Serializable data class Metrica(val unidad: String, val etiqueta: String,
    val grafico: String? = null, val principal: Boolean = false)
@Serializable data class Sustituto(val si: Map<String, String>, val nombre: String)
@Serializable data class Evaluacion(val preguntas: List<Pregunta>)
@Serializable data class Pregunta(val id: String, val texto: String, val defecto: String? = null,
    val rol: String? = null, val opciones: List<Opcion>)
@Serializable data class Opcion(val valor: String, val texto: String, val faseMax: Int? = null,
    val quitaAccesorios: Boolean = false, val nota: String? = null)
@Serializable data class SesionLiviana(val dia: Int, val nota: String)
@Serializable data class Fase(val id: String, val nombre: String, val descripcion: String? = null,
    val chequeo: Chequeo? = null, val semanas: List<List<Item>>)
@Serializable data class Chequeo(val metrica: String, val saltarSiAlMenos: Double? = null)
@Serializable data class Item(val ejercicio: String, val dosis: Dosis, val descansoSeg: Int)
@Serializable data class Dosis(
    val series: Int? = null,
    val reps: JsonElement? = null,   // número o [mín, máx]
    val seg: JsonElement? = null,    // número o [mín, máx]
    val bajadaSeg: Int? = null, val nota: String? = null, val texto: String? = null,
    val detalle: String? = null,
    val pct1RM: Double? = null, val rpe: Double? = null,
)
@Serializable data class Prueba(val nombre: String, val ejercicios: List<Item>,
    val dias: List<DiaPrueba>, val siNoSale: SiNoSale)
@Serializable data class DiaPrueba(val nota: String = "")
@Serializable data class SiNoSale(val repetirFase: String, val texto: String)
```

Para leer: `Json { ignoreUnknownKeys = true }.decodeFromString<Programa>(texto)`. Ignorar campos desconocidos permite agregar campos nuevos al formato sin romper versiones antiguas de la app.

## Pruebas automáticas

`python pruebas/correr.py` levanta un servidor local y corre todas las pruebas (`pruebas/p*_*.py`) en Chromium con pantalla de teléfono; con una URL como argumento prueba el sitio publicado. GitHub las corre solo en cada cambio (`.github/workflows/pruebas.yml`) y guarda las capturas como artefacto. Requiere `pip install playwright` y `python -m playwright install chromium`.

## Campos agregados en diciembre de 2026 (dominadas)

- `evaluacion.preguntas[].opciones[].marca`: lo que la persona ya puede hacer (`{"neg":5}` o `{"colgada":8}`, en segundos). Las bajadas con `bajadaSeg` se piden al 70 % de la mejor marca anotada o, si no hay, de esta; nunca por sobre lo que dice el plan.
- `prueba.dias[].dosis`: dosis propia de un ejercicio en ese día de prueba (`{"single":{"texto":"1 intento máximo"}}`).
- `novedad.idComplemento`: identificador del aviso para quien usa el modo complemento.
