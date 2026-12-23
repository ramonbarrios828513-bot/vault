# 🗺️ Mapa del Baúl — la varilla principal

> «Todas las calles conducen a Roma.» Todo lo que forma parte del Baúl cuelga de este mapa.
> Lo que no está en el mapa **no es parte del sistema**: está aislado o hay que colgarlo.
> Este archivo lo revisa solo `tools/mapa/revisar.js` antes de cada publicación.

## 1. Criterios principales (los decidió el dueño)

1. **Todo debe ser aprobado por el dueño.** Nada fijo, todo editable. No se aplican reglas que él no pidió.
2. **Excel = solo de ejemplo y de una vez.** Del Excel se sacaron una sola vez los **datos fijos** (código, nombre, cédula, sucursal, cargo, ingreso). El Baúl **ya no se alimenta de Excel** y **ningún dato de Excel tiene poder de regla**.
3. **Datos fijos vs datos del mes.**
   - Fijos: los que necesita un funcionario (o un proveedor) para operar: código, nombre, cédula, sucursal, cargo, ingreso, código de vendedor, cuenta.
   - Del mes: sueldo del mes, horas, adelantos, conceptos, montos de cheques y gastos → **se cargan a mano** en el Baúl.
4. **Las reglas las decide el Baúl**, con lo aprobado por el dueño (cómo se calcula, qué se descuenta, cómo se paga la hora).
5. **Un solo lugar por cosa** («no duplicar herramientas ni módulos»).
6. **Nunca se borra solo** un dato guardado. Para borrar, decide el dueño.
7. **Privacidad:** en este repositorio no van nombres de la familia, RUC, cédulas, cuentas, claves ni fotos de tickets.

## 1b. Reglas vigentes de la planilla (decididas por el dueño · NO volver a preguntar)

- **Hora extra diurna: sin recargo.** Se paga la hora normal. Es una consideración del dueño, no una obligación. (Confirmado varias veces; el 5-dic-2026: «deja así como está programado».)
- **Turnos (nombres y horarios del dueño):** mañana-tarde 06:30–15:30 · tarde-noche 15:00–23:00 (configurable: ej. Celia 16:00–00:00) · noche-madrugada 23:00–06:30.
- **Tarde-noche = 8 h sin corte, configurable (v1570, corrige v1565):** las horas programadas mandan. Si su horario tiene más de 8 h, el sueldo base cubre las ÚLTIMAS 8 h (13–23 → base 15–23; 13–00 → base 16–00; 16–00 → base 16–00) y lo de antes es hora extra diurna (valor base, sin recargo); lo trabajado después de su salida, extra nocturna +30 %. (Prueba t762.)
- **Tarde-noche:** cobra **solo la diferencia nocturna** (las 3 h nocturnas ya están en su sueldo base).
- **Noche-madrugada:** horas **más 30 %**.
- **Mañana-tarde:** no tiene nocturnas ni diferencia en su turno. Si se queda en horario nocturno, cobra horas extra diurnas y, **desde las 20:00, horas nocturnas** (no diferencia nocturna). Así calcula hoy la planilla (probado 5-dic: 06:30–23:00 → 3:30 h diurnas + 3 h nocturnas con 30 %).
- **Horario propio de cada funcionario:** se programa en la planilla según lo que negoció con el patrón (ej. 08:00–17:00, o 13:00–23:00 como tarde-noche). Ya funciona y se probó el 4-dic-2026.
- **Descanso (mañana-tarde):** el turno mañana-tarde son 9 h de presencia con **1 h de descanso que se descuenta sola** (ej. 08:00–17:00). Si se cargó el descanso real, se respeta lo cargado. Tarde-noche y noche-madrugada no llevan corte. (Prueba t449.)
- **Fila incompleta (v1546):** si se cargó la entrada, sí o sí tiene que haber salida (y al revés). No deja pasar a otra fecha: avisa y vuelve al casillero que falta. Solo entrada y salida = no tuvo corte. (Prueba t750.)
- **Estado en la lista (v1547):** si un funcionario procesado se edita, dice «✏️ Editado · falta guardar firme»; al guardar firme de nuevo dice «✅ Procesado · ✏️ editado» (verde). Guardar o procesar no cuenta como edición. (Prueba t751.)
- **Lista de todos (v1548):** un clic en el nombre cierra la lista y lleva directo a las fechas de ese funcionario para cargar. (Prueba t752.)
- **Avisos del Control (v1549):** van ocultos para no ocupar lugar; botón «👁 Visualizar todo» / «🙈 Ocultar», igual que el resumen. (Prueba t753.)
- **Botón «📅 Ir a las fechas para cargar» (v1550):** fijo abajo a la derecha; lleva al botón «Modo sin cargar fechas» (encender/apagar) y a la tabla de fechas. Se esconde cuando ya estás ahí. Si la planilla está «por pasos» abre el paso ③, y si había un filtro de días lo saca (v1551). (Prueba t754.)
- **ENCENDIDO / APAGADO (v1551):** en la tarjeta del funcionario, arriba: «🟢 ENCENDIDO · carga automática» (filas vacías = vino completo, se cargan solo novedades) / «⚪ APAGADO · carga manual» (se carga cada fecha). Es por funcionario. (Prueba t755.)
- **Enter a la fecha siguiente (v1552):** el casillero al que pasa el cursor queda a la vista (si quedaba tapado abajo, la pantalla se acomoda). (Prueba t756.)
- **Domingo:** marcado «Asistió» **sin cargar horas** = cumplió las 15 h → ₲ 200.000. **Con horas cargadas** = no cumplió las 15 h → proporcional a los minutos trabajados. (Prueba t696.)
- **Feriado: decide el dueño en cada caso.** **Sin tocar = día normal**: no se descuenta y no se paga aparte (v1545). Si se toca: «trabajó · cobra aparte» paga; «trabajó · no cobra» día normal; «no vino» se descuenta (o «con permiso» no). Probado 5-dic con el 28-sep (Boquerón), prueba t749.
- **Modo «sin cargar fechas»:** la fecha en blanco cuenta como que vino; la falta se marca a mano.
- **Híbrido y extendido: no existen más** (v1383).
- **Las configuraciones de la planilla quedan como están programadas.** Ante una duda, primero se busca acá y en las notas `/* vNNNN */`; recién si no está, se pregunta.

## 2. Indispensables (no se pueden romper)

Antes de publicar se prueban siempre:
- Carga de **cierres de caja**, **cheques**, **gastos**, **programar pagos** y **extracto**.
- **Planilla de sueldos**: cargar horas, guardar firme, procesados, lista de todos.
- **Central** (`functions/api/db.js`): que los aparatos guarden y traigan datos sin pisar días.

## 3. Módulos integrados

La lista viva está en `mapa.json` → `modulos`. El revisor compara esa lista con los módulos que existen en la app:
si aparece uno nuevo que no está en el mapa, avisa.

## 4. Herramientas en uso

| Herramienta | Para qué |
|---|---|
| `tools/verify/pc.js` | revisa que el código de la app no tenga errores de escritura |
| `tools/build.py` | arma `index.html` (anonimiza datos) |
| `tools/verify/t*.js` + `rvlib*.js` | pruebas automáticas: cada una vigila una regla vigente |
| `tools/mapa/revisar.js` | este control: que todo cuelgue del mapa |
| GitHub → Cloudflare Pages | publicación |
| `functions/api/db.js` | la central (MIN_APP = versión mínima que puede guardar) |

## 5. Aislado (ya no es parte del sistema)

La lista con fecha y versión está en `mapa.json` → `aislado`. Lo aislado no se vuelve a conectar sin decisión del dueño,
y ninguna prueba vigente puede depender de algo aislado.

## 5b. Ciudad · Ateneo

- **🗳️ Política (v1553):** sala del Ateneo con el «Manual del político paso a paso» y el libro «Cómo estudiar política paso a paso» (12 semanas). Cada capítulo: 🔊 Escuchar y 📖 Estudiar en el Lector. «Mi avance» por semana queda en el aparato. Sin nombres de la familia en el texto. (Prueba t757.)
- **🎓 Mesa de estudio (v1554):** en el Ateneo, sin depender del Lector. 🎧 Escuchar: se encola todo de una vez en frases cortas + audio silencioso + controles de pantalla bloqueada (sigue con la pantalla apagada en Android e iPhone). 🗣️ Voz por personaje y velocidad (quedan guardadas). 🎙️ Panel de tres voces (Lector lee el texto tal cual, Preguntador, Profesor) y 🥊 Debate (Moderador + Palestrante A y B, sin ganador) — hechos por la IA y guardados para no gastar de nuevo. ✋ Preguntar en medio (con 🎙️): el Profesor responde dentro de la charla. 💡 Explicar · 🔍 Analizar · 📝 Resumen · 📖 Glosario · ❓ Repaso con corrección. 📓 Guardar en la Bitácora. Por ahora en Política (cada capítulo + «Escuchar todo el libro»); después Derecho, Psicología y Religiones. (Prueba t758.) v1555: tocar afuera de la tarjeta cierra la Mesa (el Vigilante de botones lo marcaba como «pantalla tapada»).

## 6. Bitácora de decisiones

Cada cambio deja su nota `/* vNNNN (decisión/pedido del dueño) … */` en la app, y las decisiones grandes se anotan acá:

- **v1340** — Cheques y gastos: «cortar de raíz el Excel». Los informes leen solo lo cargado en los módulos.
- **v1383** — Híbrido y extendido eliminados en todos los meses.
- **v1509** — Modo auditoría desconectado.
- **v1545** — Planilla: «sacá nomás el Excel». Fuera el botón Importar Excel de RRHH y la auditoría con Excel. Las pruebas cargan datos en formato propio del Baúl.

- **v1556 · Colores vivos de la planilla (tema oscuro):** día común azul, alterno celeste, sábado dorado, domingo rosa fuerte, «ESTÁS ACÁ» azul brillante con franja naranja; barra del funcionario y «Estás cargando» en rojo vivo. Sin sombras que empañan la letra. Los temas claro y celeste no se tocan. (Pendiente conocido: t587 «4 fechas por pantalla» ya fallaba antes.)
- **v1557 · Semana por semana en la planilla:** sábado y domingo en verde oscuro con relieve (igual que «Cheques a pagar») y un bloque «📅 Semana N · lunes X al domingo Y» encima de cada lunes, para ver el mes en panorama. La fecha donde estás cargando sigue resaltada encima del verde. (Prueba t759.)
- **v1558 · REGLA: lo que se decide a mano SIEMPRE manda.** Si un día tiene un motivo de ausencia elegido a mano (No vino avisó, No vino sin avisar, falta reiterada, permiso con/sin goce, vacaciones, reposo), las horas de esa fila NO cuentan en el cálculo (automáticas, viejas o «Trabajó» marcado). Al elegir el motivo: se quita «Trabajó», las horas automáticas se sacan de la fila, y las horas guardadas las borra la pregunta «¿Seguimos?» que ya existía. Antes, un sábado con «Trabajó» o con horas y «No vino» no se descontaba. (Prueba t760.) Pendientes conocidos que ya fallaban antes: t708 (ancla en feriado 8/12), t704.
- **v1559 · «📊 Cómo fueron los días» con fin de semana en rojo:** sábados y domingos en rojo; los que no trabajó también aparecen, en su lugar, con el motivo (No vino · se descuenta, Domingo libre, Sin horas cargadas). (Prueba t761.)
- **v1560 · «No vino … se descuenta» manda aunque esté «No descontar faltas»:** el «No descontar faltas» de «Cómo se le paga» vale para las horas sueltas que faltan; los días con motivo que se descuenta (No vino avisó / sin aviso / falta reiterada / permiso sin goce) elegidos a mano se descuentan igual. Caso real: Blanca F011, sábados de noviembre. (Prueba t760.)
- **v1561 · El descuento dice QUÉ DÍAS:** «No vino a trabajar (avisó): sábados 7, 14, 21 y 28 · 4 días (32:00)» en el resumen y en el recibo (se rearman las líneas después de nombrar los días). (Prueba t760.)
- **v1562 · Montos por día:** cada fecha con «No vino … se descuenta» muestra «💸 Se descuenta ₲ X (H h)», y en «Visualizar todo» el descuento lista día por día (• sábado 7 · 08:00 h · ₲ …) con el total. (Prueba t760.)
- **v1563 · ⏰ Entra por acuerdo desde (carga automática):** su horario programado es lo que cubre el sueldo (ej. tarde-noche 15:00–23:00). Si por acuerdo entra antes (ej. 13:00), con ENCENDIDO cada día sin cargar cuenta 13:00–23:00 y lo de 13 a 15 se paga como hora extra — da lo mismo que cargarlo a mano. Lo cargado a mano en un día manda. Además: en tarde-noche el «No vino» elegido a mano ahora SÍ se descuenta (antes el cálculo de turno lo pisaba). Caso real: Virgilio. (Prueba t762.)
- **v1564 · Sábado ROJO oscuro, domingo VERDE oscuro (todo el fondo):** la fila entera del sábado en rojo (cuadros de adentro en rojo claro) y la del domingo en verde (cuadros en verde claro). La fecha donde estás cargando sigue resaltada encima. (Prueba t759.)
- **v1565 · Tarde-noche es SIEMPRE 15:00–23:00 (regla del dueño):** si el horario programado empieza antes (ej. 13:00–23:00), el sueldo cubre igual 15–23; lo de antes de las 15 es hora extra diurna (valor hora base, sin recargo) y lo de después de las 23, hora extra nocturna +30 %. Automático y a mano dan lo mismo. Caso real: Virgilio. (Prueba t762.)
- **v1566 · Al actualizar vuelve al funcionario donde lo dejaste:** la primera vuelta espera a que estén cargados los funcionarios (antes se daba por hecha y un toque guardaba al primero de la lista, Enriqueta); «donde lo dejaste» más nuevo manda sobre el viejo. (Prueba t763.)
- **v1567 · Tarde-noche explicado:** en «Cómo se calcula» los renglones dicen «Horas de su turno 15:00–23:00 que no trabajó» (con los días y montos) y «Horas extra fuera de su turno» (antes de las 15 diurnas · después de las 23 +30 %); el valor de la hora que se descuenta es el real (salario ÷ 30 ÷ 8). En la ficha, debajo del turno: «⏰ Acuerdo de entrada» con el turno que tiene que cumplir y cómo se paga lo de antes. (Prueba t762.)
- **v1568 · Cartel «Entra por acuerdo desde» claro:** dice «Su turno: tarde-noche 15:00 a 23:00 · de 13:00 a 15:00 = HORA EXTRA diurna cada día». Antes comparaba con el horario programado (13:00) y decía «es la misma hora: no hay extra», aunque el cálculo sí pagaba la extra. (Prueba t762.)
- **v1569 · Sin la palabra «acuerdo»:** el dueño aclaró que «acuerdo» era una forma de decir. Ahora dice «⏰ Entra a las 13:00» y «⏰ Hora de entrada»: si entra antes de su turno, lo de antes se paga como hora extra. Botón «🗑️ Borrar hora». (Prueba t762.)
- **v1571 · Turno + entrada y salida programadas (modelo del dueño):** en la ficha se define el turno normal (ej. tarde-noche 15–23, o Celia 16–00) y aparte «⏰ Entra a las 13:00 y sale a las 00:00». Con ENCENDIDO, cada día cuenta así: lo de antes del turno = hora extra diurna (valor base) y lo de después = hora extra nocturna +30 % (diurna si es antes de las 20). Da lo mismo que cargarlo a mano. (Prueba t762.)
- **v1572 · Sin pagar dos veces:** la hora nocturna trabajada fuera del turno tarde-noche se paga solo como extra nocturna +30 % (antes también sumaba diferencia nocturna). Celia 16–00 cobra sus 4 h de diferencia por día. (Prueba t762.)
- **v1573 · Resumen detallado de tarde-noche:** «Horas extra ANTES de su turno (de 13:00 a 15:00) · h × valor hora base», «Horas extra DESPUÉS de su turno (de 23:00 a 00:00) · h × hora +30 %», sueldo base «Su turno tarde-noche 15:00–23:00 · 8 h sin corte · cumplió su turno…», y «Horas de su turno … que no trabajó». Ya no dice «Extras diurnas +50 %». Y el renglón «⏰ Entra a las» ocupa todo el ancho (el cuadro del funcionario se deformaba). (Prueba t762.)
- **v1574 · Feriado = salario ÷ 30 (regla del dueño):** el pago del feriado sale del salario base de cada funcionario (3.044.000 ÷ 30 = 101.467; el aprendiz con su propio salario) y sigue al salario si cambia. El 96.635 viejo era 2.899.048 ÷ 30 (salario de antes de julio). Si se escribe «Feriado Gs» a mano, manda lo escrito; borrarlo vuelve al automático. El domingo sigue a mano por funcionario. (Prueba t764.)
- **v1575 · Arreglo:** con ENCENDIDO y «Entra a las» igual a la hora del turno (ej. Celia 16:00), la planilla dejaba los días vacíos y descontaba todo el mes; ahora sigue la carga automática normal. Y el feriado ÷ 30 solo se MUESTRA (lo guardado no se toca, así abrir no marca «Editado»). (Pruebas t762, t751, t764.)
- **v1576 · Pantalla quieta en beneficios/descuentos:** al tocar «Crear BENEFICIO nuevo», «Crear DEDUCCIÓN nueva», «➕ Incentivo» y demás botones de conceptos, el botón queda en el mismo lugar de la pantalla aunque la planilla se redibuje; el renglón nuevo recibe el cursor sin mover la pantalla (solo si queda fuera de vista se acerca lo mínimo). Mover la ruedita lo suelta. (Prueba t765.)
- **v1577 · «Cómo se pagaron»:** con la carga automática, los domingos y feriados sin horas cargadas ahora se cuentan (decía «0 × 200.000» aunque pagaba 600.000).
- **v1578 · Llegadas tarde con nombre:** el resumen dice «Llegó tarde: día 9 (+00:10) · día 10 (+00:14)…» y «Salió antes: …» (antes decía «días sin marcar y sin motivo»), con el valor hora real (salario ÷ 30 ÷ 8); los cuadros «Llegadas tarde» y «Salidas temprano» muestran el total. Regla v1472 sigue: si el mes tiene menos horas programadas que 208, esa diferencia no se descuenta. (Prueba t766.)
- **v1579 · 📝 Amonestación escrita por llegadas tardías:** si el mes tiene llegadas tarde cargadas, debajo del resumen aparece «⏰ Llegó tarde N día(s) · 📝 Crear amonestación escrita». El acta trae fecha, empleador/sucursal, datos del funcionario, horario, tabla de días (entrada fijada, hora real, atraso, total), fundamento (Código del Trabajo art. 65 inc. c, art. 81 inc. r — esta acta es el apercibimiento previo; el descuento no es multa: art. 47 inc. k y 63 inc. a; Constitución arts. 86 y 91), exhortación, descargo y firmas (empleador, trabajador, 2 testigos). Se guarda en la ficha (E.amon[mes]) y, si está marcado, sale en HOJA APARTE junto con el recibo. (Prueba t767.)
- v1580 · 7 dic · 📅 Calendario del mes: nuevo botón «🗓️ Todos los meses en calendario» — un bloque por mes (desde el actual hasta el último pago pendiente), cada uno con sus totales, sus filtros (Todo / cheques diferidos / a la vista / gastos generales / vencidos), el calendario y al final el resumen del día tocado (o el próximo con pagos). Tocar un día o un filtro de cualquier mes no hace saltar la pantalla. El «📚 Todos los meses» en tabla sigue igual. Prueba t768.
- v1581–v1586 · 8 dic · hechas en otro chat y publicadas solo en la página de Claude (no estaban en GitHub ni en la app instalada): ¿Qué cambió? en el resumen de la planilla, servicios externos y visitas, costo por sucursal con prorrateo, ficha guiada y clasificación, alta de funcionarios sin Excel, feriado y domingo por persona en la ficha. Traídas al repositorio desde la página publicada; se corrigió __APPB (había quedado en 1580) a 1586.
- v1587 · 8 dic · 🛡️ GUARDIA DE PUBLICACIÓN (pedido del dueño, después de que la v1581–1586 quedó solo en la página de Claude): build.py no arma si los tres números de versión (__APPB, LECTOR_VER, VBUILD) no coinciden, ni si la versión es más vieja que la del repositorio. Además pone al principio de la página un aviso para cualquier chat: traer la última versión de GitHub antes de cambiar, y al terminar subir a GitHub + Cloudflare y recién después publicar en Claude. Hoja del Proyecto: «Cómo publicar el Baúl».
- v1588 · 8 dic · (dueño) Ficha: con ADMIN elegido, el título «Sucursal» dice «Empresa» y la opción se ve «EMPRESA NISSI» (el dato sigue ADMIN; solo estética). 🌐 Externo sin horario (E.sinHor / mod externo) desvinculado de las horas y de lo propio de un interno: con carga encendida o apagada y con «Descontar horas» prendido o apagado cobra su salario completo; no se descuentan faltantes, llegadas tarde ni salidas antes; no se aplica feriado, domingo, nocturnas ni extras por horas. Solo queda lo marcado a mano por día («No vino» con monto). El cuadro «Cómo se calcula» lo explica. Pruebas t769, t770.
- v1589 · 8 dic · (dueño: «revisar todos los puntos») 🌐 Externo: siempre categoría EXTERNO aunque la ficha tenga otra (sin vacaciones, aguinaldo, IPS, feriados, preaviso ni indemnización); se ocultan los bloques propios de un interno: «Cómo fueron los días», resumen de horas (total válido, llegadas tarde, salidas, cortes, extras), «Horas: cómo se contaron», amonestación por llegadas tarde (salvo un acta ya guardada), opciones de turno/nocturno/domingo/feriado, «Descontar horas», valor hora, calculadora de horas. Solo se oculta: nada guardado cambia. Recibo revisado: categoría EXTERNO, sin IPS ni horas. Prueba t770 ampliada.
- v1590 · 8 dic · (dueño) Pagos y visitas de externos: los campos (sucursal, fecha, hora, monto, cobra con) se ven enteros; el título de «Cómo se calcula» de un externo dice «🌐 Externo sin horario» en vez de un turno.
- v1591 · 8 dic · (dueño) 💵 MARCAR PAGADO: en «💳 Pagos del mes» cada funcionario tiene «💵 Marcar pagado» (doble confirmación; avisa si falta factura) y ↩️ para quitarlo; arriba Total a pagar / Ya pagado / Falta pagar, que baja al marcar. «🖨️ Hoja para marcar a mano»: N.º, código, funcionario, sucursal, neto, casilla Pagado, fecha y firma, con los tres totales. En «📋 Lista de todos» cada fila dice pagado / parcial / falta pagar y abajo los totales con los dos botones. Usa el mismo dato de Pagos del mes (E.pay[mes][columna].pg). Prueba t771.
- v1592 · 8 dic · (dueño) 💰 CAPITAL PARA SALARIOS · caja administrativa (Baúl), en «💳 Pagos del mes»: campo para cargar la plata que hay ahora (puntos de miles, doble confirmación); desde ese momento cada «💵 Pagado» la baja (guarda C.capSal[mes] = {m, f, pg0, src}). Muestra capital, pagado desde entonces, queda, falta pagar y si alcanza; aviso grande: todo pagado / alcanza para todos / alcanza para N de M (y en cada pendiente «✅ le alcanza» o «🔴 no alcanza»). Botones: 📥 usar el saldo de la caja Baúl de tesorería y ✍️ actualizar el saldo de esa caja desde la planilla (queda en Saldos diarios como actualización manual). Pagar funciona igual sin capital. La hoja impresa y la Lista de todos muestran el capital. Prueba t772.
- v1593 · 8 dic · (dueño: la hoja daba 40.948.087 y la lista 38.460.748) Pagos, hoja y capital usan el NETO REAL de cada funcionario (todas sus formas de cobro, también una en negativo por descuento, como Hugo «Mixto»); neto negativo = se paga 0 y figura «debe ₲ X». Hoja impresa con columnas Sin deducciones / Descuentos / Neto a pagar y fila de TOTALES; abajo: total sin deducciones, descuentos, total a pagar (sin negativos) y neto de la planilla (con negativos = la lista), más ya pagado / falta pagar y la nota de quién debe. Pagos del mes y Lista de todos muestran la misma línea de totales. Prueba t773.
- v1594 · 8 dic · (dueño) ERROR «Editado · falta guardar firme» que volvía en cada actualización (Enriqueta): el feriado salario÷30 cambiaba E.valFer un instante al dibujar y el guardado automático lo anotaba como edición. Ahora solo se muestra en el campo (el dato no se toca) y se limpia la marca equivocada cuando lo único marcado era el feriado. Contador del filtro: «Se ven N de M cargados · X activos y Y de baja» (con los nombres al pasar el puntero). Prueba t774.
- v1595 · 8 dic · (dueño) En la lista de funcionarios, quien fue editado y guardado firme otra vez dice «✅ Procesado · ✏️ editado» también cuando el panel cuenta «editado N vez/veces» (antes solo miraba modOk). Prueba t775.
- v1596 · 8 dic · (dueño: María Angélica, de baja desde sept/oct, salía en Pagos con 140.024) Pagos del mes, hoja para marcar, capital y lista para el banco dejan afuera a los de baja con la misma regla de la Lista de todos (estado de baja o fecha de baja ya pasada); su último pago va por Liquidación final. En los demás reportes del mes (filtro general): afuera quien estaba de baja antes de ese mes; quien se va dentro del mes sigue (IPS/recibos de sus últimos días); con el filtro «DE BAJA» se ven igual. Prueba t776.
- v1597 · 8 dic · (dueño) 📂 Mostrar todo / Mostrar menos: las FECHAS (fila por fila, .pl-tb) y «📊 Cómo fueron los días» arrancan cerrados; barra con resumen y botón; la elección queda guardada en el equipo (localStorage pl-fold-tb / pl-fold-tl); tocar un día de la tira o «Ir a las fechas para cargar» abre las fechas solo. Más 3D y nitidez: filas del gráfico con relieve, barras con brillo y sombra, texto más nítido; tarjetas de fechas con sombra. rvlib abre las fechas para las pruebas viejas (PLFOLD=1 prueba el plegado). Prueba t777.
- v1598 · 8 dic · (dueño: el total a pagar real es 38.460.748) Total a pagar, falta pagar, capital/alcanza y hoja impresa DESCUENTAN lo que deben los que quedaron en negativo (igual que la lista de la planilla); a ellos no se les paga (fila «0 · debe ₲ X») y la nota dice que su saldo se descuenta del total.
- v1599 · 8 dic · (dueño) 💳 Pagos del mes en PANTALLA COMPLETA; selector «📋 Resumida (por forma de cobro)» / «📊 Por conceptos»: una columna por cada beneficio (verde) y cada descuento (rojo), total cobra, total descuentos, neto, pago, con totales por columna (encabezado y nombre fijos al desplazar); vista guardada en el equipo (pl-pgvista). «👁 Ver todo» en cada funcionario: lo que cobra y lo que se le descuenta, con «💵 Marcar pagado». La confirmación de pagado detalla beneficios y descuentos. askBox respeta saltos de línea. Prueba t778.
- v1600 · 8 dic · (dueño) Se quita el botón flotante «📅 Ir a las fechas para cargar» (no lo usa y tapaba los botones de pago). «📊 Por conceptos» entra entero en la pantalla sin desplazar: tabla de ancho fijo, títulos completos y nombres en varias líneas (ajustar texto), botones más chicos; con más de 13 conceptos achica la letra sola. Prueba t779.
- v1601 · 8 dic · Pagos: programar fecha de pago ya no marca «Editado» (y limpia esas marcas); el campo muestra la fecha y avisa «📅 Pago programado» / «💵 Hoy toca pagar»; por conceptos con líneas divisorias marcadas y títulos grandes centrados.
- v1602 · 8 dic · Pagos: cuadro «🏥 IPS a pagar» (obrero + patronal) por empresa/titular y sucursal, con total e impresión; nombres con relieve en «por conceptos».
- v1603 · 8 dic · La limpieza de marcas «Editado» que dejó programar la fecha de pago corre en cada dibujo (llegaban datos de la nube después); solo borra marcas de pago, las ediciones reales quedan. Test t780.
- v1604 · 8 dic · Pagos como Excel: un clic selecciona la celda (no navega), flechas/Enter/Tab recorren, doble clic abre al funcionario; rayas marcadas y nombres con relieve también en la vista resumida. Test t781.
- v1605 · 9 dic · IPS a pagar: una fila por funcionario con su nombre, subtotal por sucursal, y «🔁 Prestado» explicado cuando trabaja en una sucursal de la otra empresa pero su IPS va por otra patronal; título sin nombre repetido. Test t782.
- v1606 · 9 dic · Impresión de «IPS a pagar» completa: A4 con márgenes, letra más compacta, filas que no se parten, encabezado repetido y «fin del informe». Test t783.
- v1607 · 9 dic · «🏢 Sucursales y patronal»: la parte «Cada sucursal y su dueño (patronal)» va primero (antes quedaba al final y no se veía).
- v1608 · 9 dic · Sucursales y patronal: opción «👥 Ambos (compartida)» (ADMIN: cada funcionario elige su patronal; en IPS avisa si falta elegir) y botón «🗑️ Quitar esta sucursal» para repetidas sin funcionarios (doble confirmación). Tests t784, t785.
- v1609 · 9 dic · Cargo y Sub cargo: cargos nuevos (compras, gestiones de carga y transferencias, encargado/a de compras y de solicitudes, deliverista, entregador, regente, regente y vendedora), campo «④b Sub cargo» opcional en la ficha (se ve en la lista y en la barra del funcionario), y el desplegable de cargo muestra la lista completa al tocarlo. Test t786.
- v1610 · 9 dic · Cargos nuevos (contador, enc. inventario, dinavisa, sucursales, controlados, RRHH, administrativo, pagos y gastos) y nombres cortos («ENC. …», «CARGA Y TRANSFERENCIAS»); los largos de v1609 se renombran una vez en la lista y en las fichas; cada cargo nuevo se agrega una sola vez (si lo borrás no vuelve). Revisión completa t768–t786 ✅.
- v1611 · 9 dic · «✅ Control para habilitar pagos»: por mes y sucursal, 13 puntos (inventarios a conciliar, faltantes/sobrantes de caja, adelantos, crédito, mermas por vencidos, multas por canje, llegadas tardías, procedimientos, malas gestiones, controlados sin receta / falta en estante / falta de recetas, factura al día) con ✅/❌/➖, monto y detalle; montos de la planilla como ayuda; impresión por sucursal o todas con detalle por funcionario y firmas; «Marcar pagado» avisa si falta (se puede pagar igual). Botón en planilla y en Pagos. Test t787.
- v1612 · 9 dic · «📝 Escritos de RRHH» en la planilla: objetivos de incentivo (meta por clientes × compra, días del mes, contactos/día, referidos, punto de partida, escala editable, cómo se mide, remuneración, notas), plan diario y mensajes para clientes (invitación, producto difícil + doctor/equivalente, pedir referidos, escribir al referido, recordatorio de tratamiento), membrete de su patronal, edición a mano, guardado en el Baúl (cfg.escritos), lista para reabrir/imprimir/borrar (doble confirmación) y IA (sample) dentro de Claude para mejorar o pedir cambios. Test t788.
- v1613 · 9 dic · Escritos: panel «💬 Conversá con la IA» al costado de la hoja: consultar (no cambia la hoja, con datos del funcionario y sus escritos anteriores), aplicar a la hoja, «✍️ Usar esto en la hoja» en cada respuesta; la conversación se guarda con el escrito. Botones de la hoja ya no ocupan todo el ancho.
- v1614 · 9 dic · Objetivo de incentivo: secciones (con tilde) «Cómo captar clientes nuevos», «Cómo recuperar a los clientes que no vienen más» (mensaje, qué preguntar, motivos y qué hacer) e «Informe de cada cliente contactado» (planilla para completar, se entrega cada sábado); «📄 Copiar para otro funcionario»; al cambiar de funcionario ofrece la meta del último objetivo de su sucursal.
- v1615 · 9 dic · Escritos: franja con funcionario, sucursal, patronal (membrete), cargo y turno; al cambiar de funcionario la hoja se rearma sola con sus datos (si se corrigió a mano, pregunta). t788 ampliado.
- v1616 · 9 dic · Arreglo: el botón «📝 Escritos de RRHH» usaba el mismo nombre interno (data-escopen) que el de ESCUDO NISSI y abría las dos pantallas; ahora es data-rhesc. Revisados los demás nombres nuevos: sin choques.
- v1617 · 9 dic · Escritos: si empresa y titular de la patronal son el mismo nombre, el membrete y la franja lo muestran una sola vez.
- v1618 · 9 dic · Escritos: «📥 Importar archivo» (.json del Baúl: busca al funcionario por código/nombre y arma la hoja con su sucursal y patronal; .html/.txt como escrito libre, limpiando scripts) y «📤 Exportar archivo» (.json). Test t789.
- v1619 · 9 dic · Escritos: «📋 Pegar escrito» (pegar el texto que Claude deja en el chat; mismo importador que el archivo, busca al funcionario y arma con su sucursal y patronal). t789 ampliado.
- v1620 · 9 dic · Escritos: al cambiar el mes del objetivo, «Se liquida en» pasa solo al mes siguiente y los días de trabajo se recalculan (si no se cambiaron a mano), y la hoja se rearma. t789 ampliado.
- v1621 · 9 dic · Escritos: «🖨️ Imprimir objetivos de cada funcionario» (elige el mes; el último objetivo guardado de cada uno, una hoja por funcionario, ordenado por sucursal). t789 ampliado.
- v1622 · 9 dic · Escritos: la hoja se actualiza sola al cambiar cualquier dato del formulario (si tiene correcciones a mano, avisa); «Guardar» arma con los datos últimos antes de guardar (o pregunta si hay correcciones a mano). t789 ampliado.
- v1623 · 9 dic · Escritos: un escrito nuevo arranca con el último funcionario y mes usados; borrador automático en el equipo mientras se carga, con «↩️ Seguir donde quedaste» (o descartar) al volver a entrar; Guardar lo pasa al Baúl/nube y borra el borrador. Test t790.
- v1624 · 9 dic · Imprimir recibos: «procesado» usa la misma regla que la lista (también «Aplicar y guardar firme»); antes salía ⛔ a los guardados firme. El que falta dice «⏳ falta procesar». Test t791.
- v1625 · 9 dic · Imprimir recibos/detalle: al marcar funcionarios uno por uno la lista ya no vuelve arriba (parecía trabada). Test t792.
- v1626 · 9 dic · «⚡ Impresión rápida» (tilde en «¿Cómo imprimís?», queda guardado en el equipo): saca degradados, sombras y fondos pesados en todas las impresiones de la planilla; el trabajo de impresión queda ~9 veces más liviano (6 recibos: 3,7 MB → 0,4 MB) y la impresora responde enseguida. Test t793.
- v1627 · 9 dic · Escritos: «📚 Qué se imprime» con tilde por sección (objetivo con números, punto de partida, plan, mensajes, captar, recuperar, informe, cómo se mide, escala, remuneración, firmas) y botones «📄 Todo» / «📘 Solo estrategias (sin números)» (título «Guía de trabajo»); recuperar clientes suma motivos «ya no lo necesito», «falleció» con mensaje de pésame, esquema de la semana y privacidad. Test t794.
- v1628 · 9 dic · Impresión nítida en todas las hojas de la planilla: colores y relieves salen tal cual (print-color-adjust exact, el navegador ya no los borra), letra de trazo preciso, todo vectorial; escritos con relieve (membrete enmarcado, títulos con barra, tablas con encabezado en degradé y filas alternadas). La ⚡ impresión rápida sigue disponible.
- v1629 · 9 dic · Imprimir recibos ya no deja a los funcionarios en «Editado · falta guardar firme»: el contador de impresiones (prn) y las marcas temporales (__prLbl/__borr/__ret) no cuentan como edición, y se limpian solas las marcas que ya habían quedado (las ediciones reales quedan). Test t795.
- v1630 · 9 dic · Lista de todos: debajo del estado, «🖨️ recibo impreso N vez/veces» del mes (cuenta originales y reimpresiones; no cambia el estado). t795 ampliado.
- v1631 · 9 dic · Fila del domingo: el aviso decía «todavía no se paga» con el modo apagado, pero el domingo marcado «Asistió» se paga directo la guardia completa (regla del 2-dic); ahora lo dice así.
- v1632 · 9 dic · El recibo se imprime solo (ya no se pega la amonestación); botón «📝 Imprimir amonestaciones (N)» al lado de «Imprimir recibos»: lista de los que tienen amonestación del mes, se eligen y salen una por hoja. Test t796.
- v1633 · 9 dic · Recibos: tilde «📝 Con su amonestación» (por defecto sí): recibo y su amonestación en la hoja siguiente; sin tilde solo recibo; «📝 Imprimir amonestaciones» sigue aparte. La amonestación la arma sola el sistema (llegadas tardías + salidas antes) y dice que la generó el sistema. Test t797.
- v1634 · 9 dic · YA PROCESADOS: el ya PAGADO se ve amarillo con 💵 (leyenda 🟥/🟩/🟨). «Costo por sucursal» rediseñado: cuadro comparativo con color por sucursal, barra y %, compartidos en lista, tarjeta de color por sucursal con subtotales por grupo, 🖨️ Imprimir. Tests t798, t799.
- v1635 · 9 dic · Lista de todos: botón «💵 Pagado» en cada fila (2 confirmaciones, respeta el aviso del control) y «↩️ quitar»; la fila pagada queda toda amarilla. Test t800.
- v1636 · 10 dic · Lista de todos: botón «🖨️ Recibo» en cada fila (pregunta cómo imprimir, con o sin amonestación). Test t801.
- v1637 · 10 dic · Lista de todos: tilde por fila + barra «☑️ Marcar todos / ⬜ Desmarcar / 🖨️ Imprimir recibos marcados (N)». Test t802.
- v1638 · 10 dic · Arreglo: marcar/quitar pagado sube la hora de cambio (mt) del funcionario y lo marca para guardar; antes la copia de la nube podía pisar el pagado (caso Nancy). Test t803.
- v1639 · 10 dic · Saldo en contra: en la Lista de todos «➡️ Pasar a <mes siguiente>» (todo junto por defecto o en 2–24 cuotas), 2 confirmaciones; crea deuda «Saldo negativo de <mes> (cerró en contra)» desde el mes siguiente; fila amarilla; el recibo dice dónde se descuenta; «↩️ quitar». Test t804.
- v1641 · 10 dic · Saldo negativo → «🤝 Conciliar»: elegís un pago en el mes siguiente (por defecto) o 2/3/4/6 meses; imprime PAGARÉ A LA ORDEN (vence fin del último mes, editable) y botón «📄 Pagaré» para reimprimir. El recibo conciliado ya no sale negativo: saldo − / cubierto con pagaré + / TOTAL ₲ 0 · CONCILIADO Y PAGADO y «recibí la totalidad». Test t804.
- v1642 · 10 dic · Recibo híbrido: al conciliar, el pagaré lleva N.º correlativo (cfg.pgrN) y se imprime al pie del recibo («✂ PAGARÉ forma parte de este recibo»); el recibo dice «Cubierto con pagaré N.º …». Pagaré suelto opcional. Test t804.
- v1643 · 10 dic · Recibo largo: si hay que achicarlo para que entre en una A4, primero se ensancha (194/zoom mm) y así ocupa todo el ancho de la hoja; pagaré al pie más compacto y con letra que acompaña al recibo.
- v1644 · 10 dic · Recibo: usa todo el alto de la A4 (antes calculaba con 249 mm; ahora 274 mm útiles), letra hasta 15 px en recibos cortos y renglones estirados hasta llenar la hoja; también en los recibos largos achicados.
- v1645 · 10 dic · Conciliado: botón «🧾 Recibo separado» (recibo sin el pagaré al pie, dice «pagaré firmado aparte»); el «🖨️ Recibo» sigue siendo híbrido (recibo + pagaré). Test t804.
- v1646 · impresión: la hoja oculta de impresión ya no se borra a los 1,5 s (rompía la vista previa mientras la impresora se conectaba); se borra al terminar de imprimir (afterprint), en la próxima impresión o a los 10 min — qPrKeep()
- v1647 · pagos con candado: Pagar se habilita solo con procesado+guardado firme+recibo impreso; PAGADO deja la fila 🔒 bloqueada (cambios se revierten); «✏️ Editar» pide clave (encargado/editor) + motivo, registra quién/cuándo/cuánto había cobrado (E.payLog, historial), anula pagaré si era conciliado; el recibo nuevo dice a cuál reemplaza y la diferencia; al repagar avisa la diferencia a entregar — t805
- v1648 · 10 dic · Conciliado corregido: al volver a guardar firme, el saldo negativo nuevo se concilia solo con pagaré nuevo (mismas cuotas, reemplaza al anulado) y abre la impresión del recibo con el pagaré (t806).
- v1649 · 10 dic · Fila de la lista: cuántas veces y de qué forma se imprimió (combinado con pagaré / recibo separado / recibo / pagaré suelto), último y si el pagaré vigente ya salió impreso (t807).
- v1650 · 10 dic · Caja: ⚙️ Configuración del dueño (facturar sin control de vencimiento · copiar barra sin PIN; habilitar pide clave); copiar barra directo por defecto (PIN opcional); presupuesto: ¿cómo pidió? (WhatsApp, llamada, mensaje, Facebook, Instagram, presencial); sin impresora de tickets el ticket se ve en pantalla + 🧾 Ver tickets (t808; t646/t739 y pruebas de PIN al día).
- v1651 · 10 dic · Elegir cliente por C.I.: el encontrado arriba, Enter lo elige y salta a Buscar producto (t809). Cobro por transferencia/PIX: obligatorio N.º de cuenta que recibe (relaciona entidad y titular desde Gestión de cheques) y N.º de comprobante; queda en la venta y el ticket (t810).
- v1652 · 10 dic · Recibo impreso nunca se pierde cuando el Baúl deshace otro cambio sin guardar de un funcionario procesado (caso Blanca: no se encendía 💵 Pagar) (t811). Aguinaldo: igual para todos con salario base (₲ 3.044.000, editable; opción legal 1/12), recibo individual y 💵 PAGADO por funcionario (quitar pide clave) (t812).
- v1653 · 10 dic · ESPEJO: al volver de la ventana de imprimir (impresora lenta, varios minutos) se renueva la intención y se guarda: lo marcado al imprimir se sube a la central y no vuelve atrás (caso Blanca). Chip del conciliado = 💵 pagado (amarillo) (t813).
- v1654 · 10 dic · Planilla: botón «🔎 ¿Por qué?» junto a «primero imprimí el recibo»: muestra modo (normal/auditoría), impresiones registradas, guardado firme (avisa fecha futura), tamaño de la ficha y estado con la central (pendiente, vuelto atrás por el espejo, muy grande).
- v1655 · 10 dic · Imprimir: se marca siempre el funcionario real de la planilla (por id), aunque el recibo se arme con una copia; se anota cada elección en «¿Cómo imprimís?» (ORIGINAL/BORRADOR/cerrar) y «🔎 ¿Por qué?» muestra los últimos intentos.
- v1656 · 10 dic · Aguinaldo: salario base × meses trabajados ÷ 12 según FECHA DE INGRESO (mes incompleto por días/30; hasta la baja), ingreso editable en la misma tabla (⚠️ sin fecha), recibo dice meses e ingreso (t812). Lista: la columna de estado/pago se acomoda en renglones, nada queda escondido a la derecha.
- v1657 · 10 dic · Tesorería → 🎁 SOLICITUD A PROVEEDORES: escrito genérico de colaboración de fin de año (cena, aguinaldos, regalos); monto comprado por años calculado de los cheques o a mano; plantilla editable con {PROVEEDOR} {MONTO} {DETALLE}…; guardar uno por proveedor con estado y lo que dieron; imprimir, WhatsApp (wa.me) y correo (mailto) sin salir del Baúl (t814).
- v1658 (11 dic): Cobros fijos — filas SIN MONTO se pueden quitar con ✕ aunque el mes esté pagado/procesado (doble confirmación, queda en historial); aviso amarillo y botón «🧹 Quitar filas vacías». Las filas con monto siguen bloqueadas. Test t815.
- v1659 (11 dic): la ✕ de «🔍 Ver cómo se contó cada día» no cerraba (compartía data-dgx con el 🩺 diagnóstico de pantalla, que se abría en su lugar) → data-pldgx, también Esc. Test t816.
- v1660 (11 dic): 🎁 Solicitud a proveedores → ✉️ Correo: mailto no abría nada (compu sin programa de correo). Ahora elige 📧 Gmail (con escrito listo), 📨 Outlook/Hotmail, 💻 programa de la compu o 📋 copiar. t814 ampliado.
- v1661 (11 dic): las filas quitadas «volvían al rato»: la ✕ de quitar fila (texto ✕) no contaba como edición de una persona y el ESPEJO la volvía atrás. Ahora [data-fjd/cnd/dbd/fjclean] y la doble confirmación marcan intención; fjDel también. t815 ampliado.
- v1662 (12 dic): 📝 AGENDA DE TAREAS (Inicio → Mi casa y Distrito Financiero): calendario del mes; tipos 👤 personal / 📌 esporádico / ⚡ fugaz; rutinas (diaria, lun-vie, semanal, mensual); lo no hecho pasa a hoy ⏰; hecho/mañana/editar/borrar (doble confirmación); filtros; en el mismo día cheques, pagos, legales, 💳 tarjetas (vence + aviso N días antes, nuevo campo «avi» en la tarjeta, cierre) y 📑 documentos que vencen; aviso al entrar y a la hora de cada tarea. MEMC.agt.list (sincroniza). Test t817.
- v1663 (12 dic): Agenda de tareas — sábado (celeste), domingo (rosado) y feriado (verde) con colores distintos en el calendario y en la cabecera.
- v1664 (12 dic): 🚫 Anular la clave anterior (Menú): la clave de antes ya no entra en ese aparato («Esa es tu clave ANTERIOR»); al cambiar la contraseña la anterior queda anulada sola; no deja anular la actual; ↩️ volver a permitir (doble confirmación). settings.pwOld (hash+sal, por aparato). Test t818.
- v1665 (12 dic): aparato VACIADO (después de borrar el dato viejo) quedaba sin datos: el espejo creía «ya lo tengo» (known) y solo bajaba lo nuevo (since). Ahora svHas/svMissing detectan lo que falta y al entrar baja TODO; vbFix pone since=0. Test t819.
- v1666 (12 dic): 🛡️ escudo de cambios en masa: si un aparato quiere subir >120 cambios de una vez (OPPO quiso subir 2842 tras vaciarse), no sube nada y pregunta: «↩ No subir: quedarme con lo de la CENTRAL (recomendado)» o «⬆️ Subirlos igual» (doble confirmación). Test t820.
- v1667 (12 dic): tocar «⏳ Subiendo N cambio(s)» abre la lista de lo pendiente con «⬆️ Reintentar subir» o «↩ Descartar: quedarme con la CENTRAL» (doble confirmación). Test t821.
- v1668 (12 dic): una lista VACÍA («Funcionario: []», «Cheque: []»…) nunca se sube encima de una lista con datos de la central (se vuelve a lo de la central).
- v1669 (12 dic): Planilla → ♻️ Copias de seguridad → «🔍 Comparar con hoy»: muestra funcionarios que faltan/sobran y qué cambió de cada uno (solo mirar). Test t822.
- v1670 (12 dic): «📝 Agenda de tareas» también en el Inicio clásico (panel Trabajo, primer botón).
- v1671 (12 dic): 🗄️ Copias automáticas EN LA CENTRAL (bk/…): foto cifrada de todo el Baúl por módulo; el dueño elige 📅 una por día (por defecto) / 🕐 una por hora / 💾 en cada guardado; últimas 14; 🔍 comparar con hoy (faltan/cambiaron/nuevos por módulo) y ⬇️ bajar archivo; copia antes de cambiar la contraseña. Menú y tarjeta de Inicio «🗄️ En la central». Test t823.
- v1672 (12 dic): Agenda — cada tarea muestra «📝 Cargada el dd/mm/aaaa hh:mm por <usuario> en <aparato>», «✏️ Cambiada…» y «✅ Hecha… por… en…» (by/dev/mby/mdev/okBy/okDev/okW). window.__svDev y __accWho.
- v1673 (12 dic): Agenda — «De otros módulos del Baúl» muestra resumen (cheques/pagos/legales con totales) y solo 5 líneas, con «▼ Mostrar más (N más)» / «▲ Mostrar menos».
- v1674 (12 dic): una clave que abre algún archivo viejo pero NO los datos guardados del aparato (VID) ya no entra ni cambia la clave del aparato («🚫 Esa clave no abre tus datos de este aparato: es una clave ANTERIOR»). Test t824 (ganchos __tEnc/__tMatPush solo con webdriver).
- v1675 (12 dic): 🩺 Estado de la IA ya no dice «Todo bien» si la última prueba dio clave mala / sin crédito / sin permiso / sesión vencida (muestra el error); con clave propia no aparece la ❌ de «Familia».
- v1676 (14 dic): Agenda — los campos Importancia y ¿Se repite? se ven completos (selects al 100% del ancho, columnas ≥230px).
- v1677 (14 dic): 🗓️ PAGOS A PAGAR (al lado de 💳 Cheques a pagar): pendientes de agenda de pagos y gastos fijos agrupados por concepto; ✅ Pagado uno a uno (fecha y cuenta opcional), ✅ Pagado hasta… (bloque, fecha de cada vencimiento, no resta), 🚫 No corresponde, ↩️ Deshacer (t825). Agenda: lo hecho va a 📦 Hechas, 🎙️ Dictar + ✨ Entender (fecha/hora/rutina/importancia), 🧠 Tu día, 📊 Semana cumplida, ⚙️ Avisos (re-aviso y noche, por aparato), 🔁 detecta rutinas; botones grandes en celular (t826).
- v1678 (14 dic): PAGOS A PAGAR por mes: feriado trabajado / horas extra se pagan el día de sueldos del mes siguiente (window.__ppPf); lo del mes que viene va a 🔒 Próximos meses sin botón de pagar; «Pagado hasta» no pasa de fin de mes; VENCIDOS y agenda usan esa fecha (t827).
- v1679 (14 dic): 🗂️ estante «Planes y documentos» en la Biblioteca (migración para cuentas viejas) con la guía «Plan de crecimiento de las webs» (solo el dueño); sala 🗂️ en Distrito Financiero (f:plan) que abre la Biblioteca en ese estante (t828).
- v1680 (14 dic): 🔫 Caja: el lector carga el producto aunque esté abierto «Clientes» (barra de producto → grilla; barra desconocida de 8–14 cifras → «Buscar producto»; la C.I. sigue eligiendo cliente) y con el cursor fuera de los campos (lector siempre listo) (t829).
- v1681 (14 dic): 🖥️ Caja inteligente: la venta primero (ventanas, cliente, buscar producto, grilla); las herramientas bajan a «🧰 Herramientas» en bloques (Caja del turno, Ventas y tickets, Clientes y precios, Artículos, Datos de prueba plegado). Con la caja cerrada, abrir caja queda arriba (t830; tests de datos de prueba clickean dentro del bloque plegado).
- v1682 (14 dic): 👤 Caja: el que vende es SIEMPRE el de la sesión del aparato (dueño → dueño; funcionario → él), sin lista para elegir otro; V.vendAct se recalcula en cada load (no viaja por el espejo). window.__accOwner (t831).
- v1683 · 14 dic · CAJA: el cuadro de clientes busca por C.I., RUC **o nombre** y avisa al instante «✅ YA ESTÁ CARGADO · Enter» o «❌ NO ESTÁ CARGADO · ⚡ Registrarlo ahora»; ☁️ clientes de la central: cada aparato sube los suyos y baja los de las otras sucursales (nunca borra ni pisa); producto inexistente: aviso rojo «NO ESTÁ CARGADO» + vibración; stock 0: «⛔ SIN STOCK»; PIX: el redondeo del R$ ya no frena el cobro. COMPRAS en el celular: la vista elegida en «Ver:» se respeta y hay botón «📱 Celular». Pruebas t832 (venta con las 6 formas de pago, lector y descripción), t833, t834.
- v1684 · 14 dic · COMPRAS ordenado por bloques (1 Datos · 2 Negociación · 3 Agregar productos · 4 Ver y filtrar; pasos, totales, buscador y productos siempre a la vista; «🧩 Vista clásica» vuelve a como era; menú en 2 columnas en el celu). ₲ montos con punto de miles al escribir (PVP, costo, presentaciones, paga). Ficha: PVP + costo → % de descuento solo (lo escrito a mano manda). Caja: al abrir trae de la nube el catálogo y stock de COMPRAS; stock de la sucursal del aparato; la ficha nueva creada desde la venta entra sola a la venta. Pruebas t835 (y rvlib: pruebas viejas de compras en vista clásica, NGLAY=1 para bloques).
- v1685 · 14 dic · ☁️ FICHAS DE ARTÍCULOS EN LA CENTRAL: el aparato que importó (la notebook) sube sus fichas cifradas a la nube en 96 bloques (cat/c00…c95); cada aparato unido las baja al abrir la caja y cada 3 min; se juntan los cambios de cada aparato, nunca se borra una ficha. Caja: «🏪 Vendo desde [sucursal]» (stock de esa sucursal) + estado «☁️ Productos». 18.000 fichas suben en segundos. Prueba t836 (notebook + celular con la nube de prueba).
- v1686 · 14 dic · Caja: el estado «☁️ Central» cuenta TODOS los productos para vender (fichas + los de Compras), así «0 fichas» no confunde; renombrado interno del estado de sincronización.
- v1687 · 14 dic · 🛟 Caja: si en el almacén grande de ESTE aparato hay fichas de artículos que la caja no ve (otra sesión / se perdió la marca), aparece «🛟 Encontré N fichas» y se traen (solo agrega, no pisa, doble confirmación) y suben a la central. 🎨 Salón y Presupuestos centrados con botones en relieve 3D que crecen parejo; título «Caja inteligente» centrado. Prueba t837.
- v1688 · 15 dic · Caja → 🧰 Herramientas → 📦 Artículos: botón directo «📥 Importar de Vital (Excel / migración)» (abre el mismo importador de Fichas de artículos).
- v1689 · 15 dic · Caja abierta: «💵 Caja del turno» a lo ancho en 4 grupos parejos (⏱️ Turno · 💵 Billetes y dinero · 📲 Atención · 🔧 Control) + Modo. Importar migración de Vital: por defecto TODOS los productos (18.192) en dos tarjetas claras (antes por defecto solo los con stock = 3.076). Prueba t838 (archivo real: importa 18.192 en ~4,5 min, sube a la central y el celular baja todo).
- v1690 · 15 dic · ☁️ LA CAJA EN LA CENTRAL: cada máquina sube una copia cifrada de SU caja (ventas, turnos, billetes, remesas, pagos, presupuestos, stock vendido; como mucho cada 2 min y al salir) en caja/dev/<aparato>; configuración compartida (promos, reglas, cotización, convenios, sucursales) en caja/cfg, la última que se cambia manda y al unirse un aparato con otra config PREGUNTA cuál vale; stock por sucursal (caja/stk-<suc>) para las máquinas de esa sucursal sin stock propio; panel «☁️ Cajas en la central» (máquinas, última copia, ventas de hoy, 🛟 Recuperar aquí con doble confirmación y copia previa). Prueba t839.
- v1691 · 15 dic · 💰 Actualizar saldos reales: escribir «+monto» SUMA al saldo actual (muestra «➕ queda: …» y la diferencia); sin + reemplaza como antes. Prueba t840.
- v1692 · 15 dic · 🗓️ Cheques a pagar: «Ordenar: 📅 Vencimiento» (el más viejo primero, por defecto) / «💰 Monto» (como antes), se recuerda por aparato. Prueba t841.
- v1693 · 15 dic · ✅ Debitado y pagado: «¿Descontar este cheque del saldo del banco?» Sí / No (el saldo real ya lo incluye). 💰 Actualizar saldos reales: «🧾 Desde el último saldo real el sistema descuenta…» por cuenta con cada cheque pagado y movimiento y su ☑ descontar; «🏦 ± Gasto / ingreso» del banco (chequera, comisión, intereses, depósito) que mueve o no el saldo. Movimientos del mismo día después del saldo real ahora cuentan. Prueba t842.
- v1694 · 15 dic · 🗓️ Calendario de pagos: dentro de cada día «📅 Ordenar por vencimiento» (el más viejo primero, por defecto) / «💰 Por monto» (vencidos primero y el más grande, como antes); misma preferencia que Cheques a pagar. Prueba t843.
- v1695 · 15 dic · 🔴 Cheques a pagar y Calendario de pagos: los VENCIDOS que pasan al día siguiente en ROJO intenso (fondo rojo fuerte, franja roja, letras blancas).
- v1696 · 15 dic · 💸 Adelanto / descuento de cheques: en el cheque (✏️, ahora también en cada fila de Cheques a pagar) se carga entidad, monto que TE ENTREGARON y fecha; el sistema calcula costo en ₲, % en N días, % mensual y anual, y lo muestra en Cheques a pagar y en la lista de cheques. Prueba t844.
- v1697 · 15 dic · 💵 Descuento de cheques: nueva sección «💸 Cheques propios adelantados» con cada cheque adelantado (entidad, monto, te entregaron, costo, días, % mensual, ✏️) y totales. t844 ampliado.
- v1698 · 15 dic · 🧾 Cargar/editar cheque: «¿Para qué es este cheque?» (🛒 Pago de mercaderías / 💸 Descuento o adelanto de cheque / 📄 Otro); si es descuento aparecen ahí mismo entidad, monto que te entregaron y fecha (con el costo calculado); en Cheques a pagar avisa si falta cargar lo entregado. t844 ampliado.
- v1699 · 15 dic · 📒 Cargar chequera: «💰 Costo de la chequera ₲», «¿Descontar del banco?» y fecha → se anota como gasto del banco «Chequera N1–N2» que mueve o no el saldo (se ve en 🧾 de Saldos reales). Prueba t845.

## v1700 · 15 dic
- Tesorería: cartel rojo «🔴 FALTA DEPOSITAR HOY ₲ X» en la tarjeta del banco (Cheques a pagar, Saldos diarios, Saldo de cada banco hoy) cuando el saldo no alcanza para los cheques de hoy y atrasados; si alcanza, «👍 Alcanza · sobran ₲ X». Calendario: «🔴 Falta depositar: ₲ X» con el monto exacto. Prueba t846.

## v1701 · 15 dic
- Saldos diarios: lista «🟰 Es el saldo / ➕ SUMAR (depósito) / ➖ RESTAR (retiro)» junto al monto (en Android el teclado no tiene «+»), pregunta «Saldo ahora → Queda en» antes de guardar. Actualizar todas juntas: botón ➕ por cuenta (forma rápida) y 💵 Depósito con N.º de boleta (forma completa, movimiento del banco). Prueba t848.

## v1702 · 15 dic
- Saldos: «🚫 Desvincular» pide doble confirmación y queda dentro de «⋯»; aviso «🚫 Cuentas desvinculadas ↩️ Reactivar» en Saldos diarios y en Actualizar todas juntas (antes solo en Proveedores → Mis empresas). Actualizar todas juntas en tarjetas compactas de 2 líneas (cuenta + saldo de hoy · ➕ 💵 monto · ⋯), letra más chica y nítida, monto con separador de miles. «⚡ Cargar rápido»: cuenta en lista con su saldo, Sumar/Restar, «queda X» en vivo. Pruebas t848, t849 (t842 ajustada al nuevo botón 💵).

## v1703 · 15 dic
- 🔗 Stock compartido entre aparatos de la misma sucursal: la caja principal (la que tiene el stock) publica el stock real y la hora; cada aparato publica lo vendido en esa sucursal después de esa hora y todos lo restan. Un ingreso no pierde lo vendido por otros; un inventario contado manda. No restan: anuladas, sucursal de pruebas y ventas 🧪 (interruptor por aparato en ☁️ Cajas en la central; marca las ventas desde que se prende). Las de prueba igual suben a la central y se ven aparte. Panel muestra el rol: 💻 CAJA PRINCIPAL / 📱 VENDEDOR EXTERNO. Arreglo: el aviso a la central al guardar la caja (v1690) no corría porque se envolvía save antes de definirla. Prueba t850.

## v1704 · 15 dic
- Saldos diarios: cada tarjeta de banco con 🟰 Corregir saldo · ➕ Sumar depósito (con N.º de boleta) · ➖ Restar → cuadrito con la cuenta ya elegida, «Saldo ahora» y «Queda en» en vivo, confirma y guarda. Al reactivar una cuenta, el aviso indica usar «🟰 Corregir saldo». Prueba t851.

## v1705 · 15 dic
- Caja en PASOS: ① Turno (abrir caja / caja del turno: inicio, billetes, remesa, cierre; en el celular una línea que se abre al tocar) → ② Desde dónde vendo (sucursal, productos y avisos) → ③ Venta → 🧰 Herramientas. La caja del turno ya no queda escondida en Herramientas.
- ⚖️ Ajustar billetes de la caja durante el turno: se cuenta lo que hay de verdad; detecta cambio de billetes (misma plata) o faltante/sobrante; pide autorización y motivo, imprime comprobante y queda en 🔎 Análisis de ajustes. Botón del inicio: «Inicio del turno: ver lo cargado / corregir».
- Aviso de configuración más claro («Una sola vez… ☁️ Usar los de la caja principal (recomendado)»). Pruebas t852, t853.

## v1706 · 15 dic
- Cuentas: el estado de cada cuenta (activa / desvinculada / ya no existe) se guarda con su hora (cfg.ctaSt) y al espejar gana el cambio más nuevo de CADA cuenta. Antes la lista entera del otro aparato pisaba la reactivación (Basa-G volvía a quedar desvinculada). Botón «🗑️ Ya no existe» en el aviso de desvinculadas (doble confirmación, historial guardado, se recupera en Mis empresas). Prueba t854.

## v1707 · 15 dic
- Cuentas: el estado con hora de cada cuenta (ctaSt) se aplica cada vez que se lee Tesorería, así una marca vieja que traiga el espejo (desvinculada / eliminada) no vuelve atrás lo que decidiste. Prueba t854 ampliada.

## v1708 · 15 dic
- Cuentas: el estado con hora solo se anota cuando se decide a mano (Reactivar / Desvincular / Ya no existe). La v1706 anotaba solo el estado viejo de otro aparato (notebook) y el espejo lo traía de vuelta; esas marcas automáticas ya no mandan. Prueba t854 ampliada.

## v1709 · 15 dic
- «🗑️ Ya no existe»: doble confirmación sin dos cuadros seguidos (1.er toque → «⚠️ Tocá otra vez para confirmar», 2.º toque → un solo «Sí»). En el OPPO el segundo cuadro seguido se cerraba solo y la cuenta no se sacaba. Prueba t854 ampliada.

## v1710 · 15 dic · 🖥️ Verificador de precios para clientes
- Caja › 🧰 Herramientas › «🖥️ Verificador de precios (para clientes)», o la dirección terminada en `#verificador` (para dejar fija en una PC del pasillo).
- Pantalla completa: en espera muestra «Pasá tu producto aquí», carrusel de promos de hoy, cotización y hora.
- Al pasar la barra (o tipear código/nombre): ⭐ mejor precio de hoy, tabla con todas las formas de pago (registrado / sin registrarte), promos de banco del día y aviso «Registrate gratis».
- Usa el mismo cálculo de la caja (lineP); nunca muestra costo ni depósito. Vuelve a la espera a los 30 s. Salir: ✕ dos toques.
- Prueba: t855 (PC y celular).

## v1711 · 15 dic · Verificador: 📷 cámara y búsqueda al instante
- Botón «📷 Escanear» en el verificador (usa window.__barCam, el mismo lector por cámara de la caja).
- Búsqueda manual al instante (220 ms, sin Enter) por nombre, principio activo, laboratorio, código Nissi o parte de la barra; lista para tocar.
- t855 ampliado.

## v1712 · 15 dic · Verificador: 📷 cámara fija (tablet)
- Botón arriba «📷 Cámara fija: apagada / frontal / trasera» (se guarda en el aparato, localStorage vf-cam).
- Prendida: la cámara queda siempre leyendo (BarcodeDetector o ZXing); al ver una barra (2 lecturas iguales, EAN válida) muestra el precio solo, con pitido; no repite el mismo código por 6 s.
- Vista chica de la cámara abajo a la derecha. Al salir del verificador se apaga.
- t855 ampliado.

## v1713 · 15 dic · El verificador (#vfOv) y la cámara (#barCamOv) no cuentan como «pantalla tapada» en el informe de botones (son pantallas completas a propósito).

## v1714 · 15 dic — Cheque pagado: cambiar «se descuenta / no se descuenta» del saldo
- En 🧾 Gestión de cheques (filtro «Pagado»), cada cheque pagado del banco muestra el botón «➖ Se descuenta del saldo · cambiar» o «🚫 NO se descuenta del saldo · cambiar».
- Al tocarlo pregunta con el saldo ahora → queda en. Si el cheque es anterior al último saldo real, avisa que no cambia el saldo (el saldo real manda).
- Queda en el registro (hist). Prueba: t856.

## v1715 · 15 dic — Lo cargado SIN CONEXIÓN no lo pisa la central · ♻️ recuperar cheques pagados perdidos
- Causa: al reconectar, svStart rearmaba cada módulo solo con lo de la central y pisaba lo cambiado sin conexión en registros que ya existían (ej.: cheques A pagar → Pagado).
- Ahora: huella `sv-h` (solo hashes) de lo que aparato y central tenían igual. Al reconectar, lo que cambió este aparato y la central no tocó queda y se sube. En cheques gana el cambio más reciente (c.u). Si los dos cambiaron, queda la central y lo propio se guarda aparte (`sv-resc`) → cuadro «🛟 Usar la mía / Dejar la de la central».
- svCheck ya no descarta lo pendiente de subir (antes, a los 3 min, ganaba la central).
- ♻️ Aviso arriba de Tesorería: cheques que el registro (hist) dice «✅ Debitado y pagado» y hoy están «A pagar». Se recuperan con fecha de débito y «¿descontar del saldo?», con doble confirmación, o «No es un pago». Prueba: t857.

## v1716 · 15 dic — 🛟 «Volver a dejarlos como estaban» no respondía
- El escucha de «📥 Recibir compra» (captura, [data-rec]) frenaba los botones de Tesorería data-rec all/selall/mark. Ahora los deja pasar. Prueba: t858.

## v1717 · 15 dic — Cheques a pagar: resumen, cuentas desvinculadas con cheques, ✅ cheques ya pagados
- Arriba: «💳 A pagar hoy (con atrasados)» vs «🏦 Saldo en los bancos» y «🔴 Falta depositar».
- Si una cuenta tiene cheques a pagar pero está desvinculada (ej.: Basa-G), aviso con ↩️ Reactivar ahí mismo.
- «✅ CHEQUES YA PAGADOS · revisar y corregir» (desplegable): filtro Mes / Desde–Hasta (fecha de débito) / Banco / búsqueda + atajos Hoy, 7 días, Este mes, Mes anterior, Todo. Por cheque: ✏️ Editar, ESTADO y ➖/🚫 descuenta. Prueba: t859.

## v1718 · 15 dic — 🛵 Delivery: facturar al cobrar · 🔁 Corregir venta · 🎟️ Vale de compra (ventas de prueba, modelo para Alberto)
- Pedido de delivery: botón «🛵 Cobrar en la puerta (forma de pago REAL) y facturar»: cada forma de pago con su total; si cambió, avisa la diferencia y pide motivo; transferencia/PIX/QR piden N.º de comprobante. Pasa a venta y abre el cobro. La venta guarda cobP (dijo → real).
- Después del cobro de un delivery: «📲 Mandar el comprobante» por WhatsApp (wa.me, 595…) o correo (mailto).
- 🧾 Ver tickets: por venta «🔁 Corregir» y «📲 Mandar», y «📋 Correcciones».
- 🔁 Corregir: forma de pago (mismo total → 📝 corrección sin anular; o 🚫 siempre anular, V.pr.corrModo, lo cambia el dueño) · cambia el total → anula + factura nueva ligada (ref) · ↩️ devolución / 🚫 anular toda: stock y lotes vuelven; dinero 🎟️ vale de compra (favor del cliente + V.vales) o 💵 devolver. PIN de quien autoriza, motivo, V.corrs.
- La venta ahora guarda el costo de cada renglón (para recalcular igual). Diseño: claude/delivery-cobro-y-correcciones.md. Prueba: t860.

## v1719 · 15 dic — Debitado y pagado: fecha de débito por defecto HOY · pagados agrupados por día
- Caso real: QUIMFA ₲ 14.933.153 se debitó el 15/12 pero el cuadro trajo la fecha del cheque (14/12) → quedó antes del último saldo real y no se restó (Baúl 36.449.638 vs banco 21.516.485).
- Al marcar «✅ Debitado y pagado» la fecha de débito viene con HOY (editable; muestra cuándo vencía). «Marcar N como debitados» también usa HOY.
- «✅ Cheques ya pagados»: agrupados por día de débito con «📅 HOY mar 15/12 · N cheque(s) · ₲ X». Pruebas: t858, t859.

## v1720 · 15 dic — «Falta depositar» inteligente: pasadas las 17 h mira MAÑANA; desde las 00:00, HOY
- tesCorteLbl() / tesSalFalta(): «🔴 PARA MAÑANA mié 16/12 FALTA DEPOSITAR ₲ X» con detalle (atrasados sin debitar + los que vencen ese día − saldo en el banco). Antes de las 17 h (y desde las 00:00): «HOY».
- Aplicado en: Saldos diarios, Cheques a pagar (tarjetas), Panel (🔴 2 · FALTA DEPOSITAR), tablero «Saldo de cada banco», Calendario del mes y Agenda de tareas (los atrasados se ven en el próximo cobro). El Panel de control ya lo hacía (v1415). Prueba: t861.

## v1721 · 15 dic — Cheques a pagar: siempre arranca por vencimiento (el más viejo primero) · atrasados y del día en grupos
- El orden «💰 Monto» dura solo mientras mirás (TES_UI.apOrd); al entrar, siempre «📅 Vencimiento». El activo lleva ✅.
- En el día del cobro: «⏰ ATRASADOS — vencieron antes y todavía no se cobraron · N · ₲» y «📅 VENCEN EL MIÉ 16/12 · N · ₲». Filas del día en azul suave (no negro). Prueba: t862.

## v1722 · 15 dic — «Falta depositar» con la plata REAL del banco + venta promedio y cuánto sigue faltando
- Antes el Calendario/Panel de control mostraba ₲ 6.453.312 (ya le sumaba la venta del día, cfg.ventaDia ₲ 20 M) y Saldos/Cheques a pagar ₲ 26.453.312.
- Ahora en todos: número grande = con lo que hay hoy en el banco; abajo «💵 Venta promedio que entra: ₲ 20.000.000 (la plata que se recoge mañana de la venta de hoy) → con esa venta sigue faltando ₲ 6.453.312» (o «alcanza»). tesFaltaDia / tesVentaTxt; pcSt; tesSalFalta; tarjetas y resumen de Cheques a pagar.
- Calendario: pasadas las 17 h el día de hoy ya no muestra falta (se mira el próximo cobro). Prueba: t861.

## v1723 · 15 dic — Panel corregido (dueño: «no me parece correcto»)
- «2 · FALTA DEPOSITAR» decía «⚠️ sin dato» y «Qué hacer hoy» se bloqueaba por los 3 atrasados. Ahora, si el saldo real de ESE banco se cargó hoy, los atrasados que siguen «A pagar» cuentan como pendientes confirmados (tesFiable).
- «DISPONIBLE DE VERDAD» pasadas las 17 h: «PARA MAÑANA MIÉ 16/12» = plata real − retenido − lo que vence mañana (−26.453.312 en el caso real).
- tesCob (pico 30 días / rojo 6 meses / gráfico): lo atrasado y lo de hoy sin debitar cae en el próximo cobro, no «hoy». Prueba: t863.

## v1724 · 15 dic — Cheques propios adelantados: estado y separados
- Cada adelantado muestra ESTADO (✅ Debitado dd/mm o ⏳ A pagar). Primero «⏳ FALTAN PAGAR · n · ₲», después «✅ YA DEBITADOS · n · ₲». Tarjetas: «⏳ Falta cubrir en el banco» (solo pendientes) y «✅ Ya debitados». Prueba: t864.

## v1725 · 15 dic — 📉 MONITOR DE PÉRDIDAS FINANCIERAS (Tesorería, pestaña «perd»)
- Cuenta como pérdida (dueño): 💳 tarjetas (adelanto de efectivo ~14 %/mes, intereses del resumen por financiar ANDE/IPS/terrenos, cargos; se cargan con «➕ Cargar costo de tarjeta», T.tarC), 💸 adelanto de cheques propios (tesAdvCalc), 💵 descuento de cheques de terceros (cfg.dsco), 🤝 intereses de préstamos (T.deu int, o mes si es «sin cuota/solo interés»; el del hermano también: es costo mientras haga falta el capital), 🏦 comisiones/multas/intereses del banco (T.mov), 🔴 cheques rechazados (cantidad).
- Por mes y año, promedio, sube/baja, proyección anual, % de las ventas (venta promedio × días sin domingos), por tipo.
- «📊 ¿Qué plata te sale más cara?»: % mensual de cada fuente (hermano 2 %, adelantos, tarjeta 14 %…).
- «🔎 Por qué pasó»: cada adelanto/descuento con los cheques que vencían esa semana. «🛡️ Cómo evitarlo»: reserva del peor mes, venta extra por día, intereses que se ahorran, reglas.
- Accesos desde «💵 Descuento de cheques» y «💳 Deudas y préstamos». Prueba: t865.

## v1726 · 15 dic — Adelantados: la fila ya debitada va toda en verde (tr.adv-pg). Prueba: t864.

## v1727 · 15 dic — 🖨️ Cheques a cubrir: rango, por fecha o por cuenta, PDF propio, WhatsApp/correo/compartir
- Botones: Hoy · Mañana (próximo cobro, por defecto pasadas las 17 h) · Hasta el viernes · Próximos 7 días · Desde/Hasta a mano. «Incluir atrasados» (tildado).
- 📅 Por fecha: ⏰ atrasados primero y después día por día con total del día, acumulado y «falta depositar hasta este día». 🏦 Por cuenta: como antes. Resumen con venta promedio.
- 📄 PDF armado en el aparato (cc2Pdf, Helvetica WinAnsi, sin internet ni librerías). 📤 Compartir (navigator.share con el PDF), 🟢 WhatsApp (comparte el PDF si se puede; si no, lo descarga y abre wa.me con el resumen), ✉️ Correo (descarga + mailto), 🖨️ Imprimir. Prueba: t866.

## v1728 · 15 dic — Caja abierta: «⚙️ Modo» (Barra libre, Ver tickets) en una fila a lo ancho, sin hueco a la derecha (.vt-cmodo). Prueba: t867.

## v1729 · 15 dic — 🔒 Cada aparato en su sucursal · 🌐 venta online solo web · 🔐 auditor anexado por la máquina central (misma red)
- Registro del aparato (una vez, clave dueño/encargado; localStorage 'vt-dev' + V.devReg; ID de sucursal V.sucId S01…). Aparato de sucursal: «Vendo desde» con las otras 🔒; no puede abrir caja, remesar, pagar, billetes, inventario, ajustes ni carga de productos de otra sucursal.
- Aparato 🌐 WEB: solo «🌐 Vender online» (dueño, encargados, vendedores habilitados en V.pr.onl, con PIN); nunca caja, inventario, ajustes ni carga. La venta queda con online {by, rol, de} y dev.
- Inventario: no se abre ni se suma a uno de otra sucursal. La máquina central genera «🔐 Habilitar aparato auditor» (código 6 dígitos, 30 min, permiso inventario, IP pública del local vía /cdn-cgi/trace). El auditor entra con el código y la misma IP (Wi-Fi/cable del local).
- Doc para Alberto: claude/sucursales-aparatos-y-venta-online.md. Prueba: t868.

## v1730 · 🛡️ Seguridad de las sucursales (15 dic)
- Módulo SEG en el cierre de la caja (después de vsOnlCfg): botón `[data-segop]` en la barra ② con 🔔 de avisos nuevos → panel `#segOv` con pestañas 🔔 Avisos · 📜 Bitácora · 🖥️ Aparatos y QR · 🕘 Horario · 👆 Huella · 👥 Inventario · 📖 Guía (imprimible).
- 📜 `segLog(k, txt, by, lv)` → `V.bit` numerada (`V.bitN`), encadenada SHA-256 (`p`→`h`) y firmada ECDSA con la clave del aparato (`kd`, `s`); `segVerify` detecta líneas cambiadas, borradas en el medio o al final. lv 'a' = aviso; `V.pr.segVisto` marca vistos (pide clave). `V.pr.segTel` = WhatsApp del dueño (wa.me).
- 🔏 `segKeyEnsure`: clave ECDSA P-256 no exportable en IndexedDB `seg-nissi`; pública en `V.devReg[id].pk`. Cada venta cobrada se firma (`svM.sg`, `segSaleCore`); `segSalesCheck` avisa si se cambió después de cobrar. `⛔ Dar de baja` (`V.devReg[id].baja`) → `vsDev()` devuelve null y hay que registrar de nuevo.
- 📱 QR: `segQrMake` (aparato registrado + clave) → enlace `#anx=` firmado, 10 min, IP del local; `segAnxAsk` controla firma, vencimiento, misma IP (`vsIp`), uso único (`seg-anx-used`) y pregunta antes de anexar.
- 👆 `window.__segBio` (WebAuthn de plataforma, lista en localStorage `seg-bio`); `plkAsk` muestra «👆 Con huella o rostro».
- 🕘 `V.pr.hor[suc] = {on, ab, ci}` (mismo horario = 24 h, cruza medianoche); fuera de hora, ini/abrir/cobrar y inventario abrir/unir piden clave → `V.horP[suc] = {until, by}` (1 h o hasta que abra).
- 👥 Inventario: «✔ Dejar así» con diferencia pide la clave de OTRA persona que la que contó (`o.ok2`); `V.pr.inv2 === false` lo apaga.
- Avisos que se generan: registro/anexo/baja de aparatos, intentos bloqueados (otra sucursal, aparato WEB, inventario ajeno), fuera de horario, huellas, cambios de configuración, bitácora o ventas tocadas, diferencias de inventario faltantes.
- Prueba: t869. Ganchos: `__segNow`, `__segBioTest`, `window.__seg`.

## v1731 · 📑 Modelos de escritos de RR HH (15 dic)
- Lista «📝 Escritos de RRHH»: arriba «✍️ ¿Qué querés preparar?» con botones grandes (`.es-menu`, `data-esn="lib" data-esmod=…`): Convocatoria a reunión, Comunicado, Llamado de atención, Pedido de descargo, Acta de reunión, Escrito libre y Objetivo de incentivo. Abajo «Otras herramientas» y «📂 Escritos guardados».
- Escrito libre: select `data-esf="mod"` (ES_MODS / ES_MODT) + campos `femi` (fecha del escrito, date), `fecha` (date), `hora` (time), `lugar` (datalist de sucursales), `tema` (por defecto «conciliación y continuidad laboral»), `plazo`, `dirig` (f/s/t), `hecho`; se muestran según el modelo (`data-esms`). `esMod(E, A, f)` arma la hoja con membrete, nombre, C.I., cargo, sucursal; `esFL` fecha larga con día de la semana. Cambiar cualquier campo rearma (pregunta si la hoja se corrigió a mano). El modelo elegido queda en `pl-esc-last.mod`.
- Accesos: botón «✍️ NOTAS Y ESCRITOS» en el encabezado del funcionario de la planilla (`.who-fi[data-rhesc][data-rhemp]`, abre con ese funcionario elegido vía `ES_PRE`), en el panel lateral de inicio («Trabajo» → `data-rhesc`) y en 🧰 Todas las herramientas (TOOLREG).
- Prueba: t870.

## v1732 · 📢 Comunicado que no queda vacío (15 dic)
- El modelo Comunicado también muestra Día, Hora, Lugar y Motivo: si se elige el día, la hoja agrega la convocatoria (comparecencia para uno, «convoca al personal» para la sucursal o todos). Sin texto ni día, la hoja muestra un aviso amarillo de qué completar (antes quedaba una raya vacía).
- «La Gerencia de …» usa el nombre de la empresa (o «Nissifarma»), nunca el nombre del titular.
- Prueba: t870.

## v1733 · 🖋️ Membrete y firmas de los escritos (15 dic)
- `P.cfg.escFirma = {mem, ruc, f[]}` (por defecto NISSIFARMA, con RUC, firmas «Director General» y «Encargada de Recursos Humanos», sin nombres). `esHd` arma el membrete; `esFirmasH` pone al funcionario a la izquierda y las firmas de la empresa al lado, con 80 px para firma y sello. «La Gerencia de Nissifarma» sale del membrete.
- Botón «🖋️ Membrete y firmas» (`data-esfir`) en la barra del escrito: nombre de arriba, RUC sí/no, una firma por renglón; guarda con confirmación y rearma la hoja (pregunta si estaba corregida a mano). Vale para modelos y escrito libre; el objetivo de incentivo no cambia.
- Prueba: t870.

## v1734 · 16 dic — ⏱️ Urgencia al pedir a otra sucursal
- `sucRank(x, need, mo, ds)`: `mo` = 'dias' (por defecto: más días de stock después de dar), 'cerca' (la más cercana por Km), 'dlv' (primero la sucursal donde está el delivery `V.dlvSuc`, después la más cercana). Siempre primero las que pueden dar sin quedarse sin la última unidad.
- `sucDlg`: fila «⏱️ ¿Qué tan urgente?» (radios `name=sucurg`, select `data-sdl`), texto de ayuda `data-surgh`.
- Toda sucursal sin stock suficiente tiene «📨 Solicitar igual» (`data-sno`, la sucursal aprueba o rechaza); la central queda como una opción más.
- `dr` con guardia contra redibujo doble (blur → change).
- Prueba: t871. (t555 «ticket RETIRAR EN» ya fallaba en v1733.)

## v1735 · 16 dic — 📨 Ficha antes de pedir a otra sucursal
- `sucDlg`: los botones `data-str/sno/senc/scen` ya NO mandan solos: abren la ficha `frmH()` (estado `fm`) con a dónde va (de → para), cuánto (`data-fq`), para qué (`sucfp` urgencia/reposición), para cuándo (`sucfc` ahora / hora `data-fh` / otro día `data-fd`), nota (`data-fn`). «✅ Enviar» (`data-fok`) y «← Volver» (`data-fback`). Al enviar, pantalla «✅ Listo» (`data-fdone`, `data-fclose`).
- La solicitud guarda `para`, `cuando`, `nota`, `modo`; la transferencia también. La lista 📨 Solicitudes muestra para qué / cuándo / nota.
- Pruebas: t872 (nueva); t555/t556/t558/t871 ahora confirman en la ficha.

## v1736 · 16 dic — 🌐 Mis direcciones y dominios
- `window.__dom.open()` (después de `window.__skl`): lista fija `FIJAS` (webs del Grupo Nissi tienda./popa./joshi.gruponissi.com.py y Desapego, sistemas, dominios registrados, administración: Cloudflare, NIC.py, Gmail, Search Console) + propias en localStorage `baul-dominios` (agregar/editar con askBox, borrar con doble confirmación). Botones Abrir / Copiar / WhatsApp. Solo direcciones, nunca claves.
- Acceso: tarjeta `f:dom` (sala Trabajo), botón `data-domopen` en el menú lateral Trabajo, TOOLREG (buscador).
- Prueba: t873.

## v1737 · 16 dic — 🏢 Sistema Grupo Nissi (réplica del Baúl)
- Script en el `<head>`: `window.__GN` = abierto desde sistema.gruponissi.com.py (o `?gn=1`); `window.__APPN` = 'Sistema Grupo Nissi' / 'Baúl Nissi'. Cambia título, `#libTitle`, pantalla de entrada y `.brand`. Mismos módulos; los datos quedan aparte porque cada dirección (origen) guarda lo suyo y usa su propio código de nube.
- `cloudflare.yml`: paso que agrega el dominio sistema.gruponissi.com.py al proyecto baul-nissi (falta el CNAME `sistema` → baul-nissi.pages.dev en Cloudflare DNS).
- Mis direcciones: entrada «Sistema Grupo Nissi».

## v1738 · 16 dic — 📄 Ficha del Grupo Nissi para imprimir
- En «🌐 Mis direcciones y dominios»: bloque «📄 Documentos del Grupo Nissi» con 🖨️ Imprimir (`data-domprint`) y 👁️ Ver (`data-domver`). `FICHA()` arma la hoja A4: dominio, servidores DNS, registros CNAME, direcciones, dónde se administra, pendientes y recuadro para anotar a mano (sin claves). `window.__dom.ficha()` para pruebas.

## v1739 · 16 dic — 🖼️ Ícono propio del Sistema Grupo Nissi
- Script después del `<link rel="manifest">`: si `window.__GN`, cambia el manifiesto a `/icons/gn.webmanifest` (nombre «Sistema Grupo Nissi», corto «Grupo Nissi»), el apple-touch-icon `/icons/gn-apple-180.png`, el theme-color verde y el favicon. Íconos GN verde y dorado en `icons/gn-*.png`.
- En Desapego (`functions/_middleware.js`): cada subdominio de tienda sirve su propio manifiesto, `icon.svg` y `apple-touch-icon.png` (T verde, P rosado, J negro y dorado, JR azul).

## v1740 · 16 dic — 🏢 Grupo Nissi sale del Baúl
- Pedido de Ramón: el Sistema Grupo Nissi es **otra empresa, otra app**, sin relación con el Baúl (el Baúl queda como su laboratorio). Se quitó del Baúl el script `__GN`/`__APPN` del head, el cambio de manifiesto e íconos GN, y el paso del dominio en `cloudflare.yml`. (Quedan referencias inertes a `window.__GN` en el título y la marca: sin el script valen el Baúl de siempre.)
- La central vive ahora en el repositorio privado `desapego`, carpeta `grupo-nissi/` (proyecto de Cloudflare `grupo-nissi`, base D1 `grupo-nissi-db`, dirección sistema.gruponissi.com.py → CNAME `grupo-nissi.pages.dev`).
- v1741 · 16 dic · 🗄️ «Copias automáticas en la central» ahora aparece en el buscador de ☰ Todas las herramientas (antes solo en la tarjeta del inicio, que se esconde después de hacer una copia). Prueba t874.
- v1742 · 16 dic · 🗄️ Copias en la central sin parpadeo: al tocar un botón ya no salta arriba y la lista queda a la vista mientras se actualiza. Prueba t875.
- v1743 · 16 dic · 🗄️ Copias en la central: si tocás «Hacer una copia ahora» mientras se hace la automática, avisa «Ya se está haciendo una copia… esperá unos segundos» (antes decía «No se pudo») y el botón queda en «⏳ Haciendo la copia…» hasta terminar. Prueba t876.
- v1744 · 16 dic · 🗄️ Copias en la central: la automática NO hace otra copia si nada cambió (huella de los datos) y la historia se protege: se guardan las últimas 14 + la primera copia de cada uno de los últimos 14 días. Pruebas t875 t876.
- v1745 · 16 dic · 💾 Agregar chequera: doble confirmación y aviso grande si falta cuenta/número o si el PRIMER N° es mayor que el ÚLTIMO (antes un toast de 2 s). Prueba t877.
- v1746 · 16 dic · 💾 Guardar cheque: los errores (falta proveedor/monto/fecha, emisión después del cobro, número repetido) salen en un cuadro grande «⛔ No se guardó el cheque» (antes un toast de 2 s). Si la cuenta tiene chequera DIFERIDA y la fecha de cobro es HOY o ya pasó, pregunta «¿Guardar igual con esa fecha?». Prueba t878.
- v1747 · 16 dic · 🔢 N° de cheque sugerido: sale de la chequera que estás usando AHORA (la del último cheque cargado), no de la más vieja que quedó con talones sueltos (ej.: sugería 15453860 en vez de 15651078). Prueba t879.
- v1748 · 16 dic · 📒 N° de cheque: (1) la chequera elegida a mano manda; (2) si el último cheque cargado de la cuenta es de un talonario que todavía no está en CHEQUERAS, sigue con ese número +1; (3) si no, la chequera del último cheque; (4) si ninguna tiene cheques, la última chequera cargada. Nuevo selector «📒 Chequera» junto al N° (cambia el número al elegir). Pruebas t879 t880.
- v1749 · 16 dic · 📒 Agregar chequera: todos los avisos en cuadro grande (se pisa con otra chequera —dice cuál—, más de 500 talones) y al guardar bien «✅ Chequera agregada … ya aparece en la lista». Prueba t881.
- v1750 · 16 dic · 📒 Cada chequera tiene su ID (CH-1, CH-2…, en orden de carga, no cambia): columna ID en CHEQUERAS, en el selector «📒 Chequera» del cheque y en «✅ Chequera agregada · CH-n». Prueba t882.
- v1751 · 16 dic · 👤 «¿Quién la usa?» en cada chequera (al cargar y en ✏️ Editar), se ve en la lista y en el selector «📒 Chequera». La chequera elegida al cargar un cheque queda recordada en ESE aparato (localStorage tes-ksel por cuenta): cada uno sigue con su talonario. Prueba t883.
- v1752 · 📤 Gestión de cheques y gastos → ⬆️ Importar / ⚙️: botón «Exportar para el Sistema Grupo Nissi» (archivo .json con cheques, chequeras, saldos, agenda, deudas, gastos fijos, feriados, ajustes e historial; quita números de tarjeta). Prueba t884.
- v1753 · 💰 Actualizar saldos reales: en cada cuenta botones explícitos ✅ Dejar este monto (saldo real, por defecto) · ➕ Sumar al saldo · ➖ Restar del saldo, con «queda» antes de guardar; 💾 Guardar saldos reales fijo abajo (siempre visible). Prueba t885.
- v1754 · 🔔 Gestión de cheques y gastos: alarma arriba cuando una cuenta con cheques no tiene el saldo real de hoy (🏦 Actualizar ahora abre la cuenta lista para escribir) · guía de 3 pasos en Actualizar saldos reales · en Cheques a pagar cada banco tiene 🏦 Actualizar saldo y 🔎 Conciliar · al guardar un saldo avisa los cheques con fecha pasada y lleva a conciliar. Prueba t886.
- v1755 (17-dic-2026): Planilla → botón «📤 Pasar funcionarios al Sistema Grupo Nissi» (solo ficha, vacaciones y neto real de noviembre 2026). Prueba t887.
- v1756 (17-dic-2026): «Pasar funcionarios» lleva IPS como lo calcula la planilla (con/mixto = IPS, factura/categoría sin IPS = sin IPS), inactivos/de baja y neto de noviembre calculado si no se cerró. Prueba t887.
- v1757 (18-dic-2026): 🎯 Descuentos inteligentes: referencia como «% del tope» (por grupo, rubro o producto), interruptores por regla «todas las formas de pago toman la referencia» y «sin datos = registrado» (✅ sí · ⛔ no · ↳ hereda), margen bajo marcado (proveedor no pasa la retención). Prueba t888.
- v1758 (18-dic-2026): Compras (#articulos): mientras abre ya muestra «← Volver» (en celulares lentos aparecía el ✕ de emergencia, informe de botones Android 335×658). Prueba t889.
- v1759 (18-dic-2026): 🎉 Promos: «lleva N, paga M» (3×2 sobre las unidades del renglón), «hasta el tope» (mayorista), cantidad desde/hasta, 🧺 kit (todos los códigos juntos en la venta), motivo. 💡 Sugerencias y hoy: plata que falta por semana (cheques, sueldos, deudas, fijos de Gestión de cheques), aguinaldo, pro-salario, stock parado 60 días → crean promo APAGADA; 🎂 cumpleaños de hoy con WhatsApp. Prueba t890.
- v1760 (18-dic-2026): 🧾 Caja inteligente: primero el PRECIO PÚBLICO y «❓ Preguntale al cliente: ¿con qué vas a pagar?» (botones por forma de pago; sin elegir no se abre el cobro), después «🗣️ Para decirle al cliente» con el precio en efectivo y la comisión del banco (↺ cambiar); cambio de forma de pago dentro del cobro: avisa el precio nuevo y queda registrado (movimiento «cruce»); margen bajo (proveedor que no pasa la retención): solo efectivo salvo promo con retorno de banco. Interruptores V.pr.pvpPri / V.pr.mbEf. Las pruebas viejas corren sin esto (rvlib {vtNew}). Prueba t891.
- v1761 · 18 dic · 🔒 ganancia bloqueada obligatoria (sin ella no hay descuentos y se vende a precio público con cualquier pago) · 🪜 ganancia bloqueada por tramo según lo que da el proveedor (V.pr.retT, la regla propia de grupo/rubro/producto manda) · 🌎 fuera del esquema por producto (DRL.p.fuE/fuT: precio propio efectivo / tarjeta-QR, sin tope ni descuentos) · prueba t892
- v1762 · 18 dic · 💲 precio manual por forma de pago (efectivo, tarjeta, QR, transf./PIX; vacíos toman efectivo o tarjeta) para productos fuera de los criterios · filtro «💲 Precio manual» en Descuentos inteligentes → Productos · prueba t892
- v1763 · 18 dic · 🧾 notas de crédito del pedido en la Negociación del pedido (₲ por caja o total repartido por monto, motivo con lista, a todos o elegidos, afecta o no el costo): factura − NC = a pagar, tabla de costo real, KPI y en la impresión · prueba t893
- v1764 · 18 dic · 🎁 bonificaciones del pedido en la Negociación del pedido (desde X cajas de cada producto o sumando, regla compro+regalo, motivo con lista, a todos o elegidos, afecta o no el costo; si no afecta entra al stock), tabla llegan / costo real · prueba t894
- v1765 · 18 dic · 🎁 bonificaciones inteligentes: tipo «compro + regalo» (1+1, 10+5, 20+5, desde X o sin mínimo) o 🪜 escalones (compra 50 → regala 10, 100 → 20), de cada producto o sumando; avisa cuánto falta para el próximo escalón · prueba t894
- v1766 · 18 dic · 🔗 enlace del vendedor: 🔁 contrapropuesta de cantidad (con su motivo) y ➕ productos nuevos sugeridos; en la orden el comprador acepta su cantidad (una o todas) o deja las suyas, y suma los sugeridos que quiera · prueba t895
- v1767 · 18 dic · 🔎 Buscador de RUC con el listado público de la DNIT (ex SET): carga ruc0…ruc9 (.zip/.txt) en cajones por los 4 últimos números (nube del Baúl o este aparato), busca nombre/DV/estado; aviso en 👥 Clientes al escribir el RUC (t896)
- v1768 · 18 dic · 📥 ¿Cómo lo vas a cargar? (Proveedores → Cargar facturas/extracto): «A mano» con su color y el 👁 adentro; en el celular las 3 formas una debajo de otra (t897)
- v1769 · 18 dic · 📂 Grupos y subgrupos de Vital: nombres reales (125 grupos, 651 subgrupos) y cada ficha se ordena sola por su código interno (MIG 04 «G2-S41»), solo lo vacío; el nombre del dueño manda (t898)
- v1770 · 19 dic · Venta: casillero «Total» reparte en cascada entre vencimientos (el que vence antes primero) + sugerencia de llevar combinado con otra presentación que vence antes. Inventario: 🏆 Ranking de diferencias por persona, ubicación y motivo (t899, t900).
- v1771 · 19 dic · 🏢 Mis empresas: botón «📤 Pasar Mis empresas al Sistema Grupo Nissi» (archivo con nombre, RUC y titular; no pasa por el chat).
- v1772 · 20 dic · 🛰️ Tecnología para dueños (menú, buscador y camino Empresario): 20 lecciones en 4 niveles (abrir un local → cuidarlo → varias sucursales → muchos negocios desde cualquier lugar): internet, IP, impresoras, claves y wifi, UPS, cámaras con aviso, alarmas, copias 3-2-1, acceso remoto seguro, MikroTik, doble internet, VLAN, VPN WireGuard, inventario, nube/híbrido, monitoreo, control remoto, plantilla de sucursal, permisos, el dueño que gobierna la tecnología. Pregunta obligatoria antes de marcar, práctica al azar, palabras en simple y «Mi mapa del negocio». Avance por perfil (Paloma, Joshua).
- v1773 · 23 dic · 📤 Planilla → «Pasar funcionarios al Sistema Grupo Nissi» ahora lleva toda la ficha: turno, horario de cada día, valor de domingo y feriado, forma de cobro (IPS, mixto, factura, externo), segundo cargo; además de sucursal, cargo, ingreso, salario y vacaciones que ya iban.
