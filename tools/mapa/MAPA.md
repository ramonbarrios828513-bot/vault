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
