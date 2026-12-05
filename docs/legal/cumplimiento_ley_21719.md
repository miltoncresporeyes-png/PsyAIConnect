# Informe de cumplimiento: Ley N° 21.719 de protección de datos personales — PsyDoctor SpA

Fecha: 27 de noviembre de 2026 · Preparado para: dirección de PsyDoctor SpA

> **Alcance y límites.** Este informe está redactado con el criterio de un abogado especialista en protección de datos, pero lo elaboró un asistente de IA, no un abogado habilitado. **Debe ser revisado y firmado por un abogado chileno antes de usarse como base de decisiones.** Solo afirmo como verificado lo que leí directamente en la fuente oficial indicada; lo demás está marcado como "por verificar".

## 1. Rectificación importante sobre la vigencia

En mensajes y documentos anteriores de este proyecto se indicó que la Ley 21.719 entraba en vigencia el **1 de diciembre de 2026**. **Eso ya no es correcto.** El texto consolidado oficial de la Biblioteca del Congreso Nacional (BCN) muestra:

- Publicación en el Diario Oficial: **13 de diciembre de 2024**; promulgación: 25 de noviembre de 2024.
- Versión consolidada: **«Con Vigencia Diferida por Fecha – 15-OCT-2027»**.
- Artículo 1° transitorio: las modificaciones a las leyes 19.628, 20.285 y 19.496 contenidas en los artículos primero, segundo y tercero **entran en vigencia el 15 de octubre de 2027**.

Consecuencia: **hasta el 15 de octubre de 2027 rige la Ley N° 19.628 en su texto actual.** El plazo adicional es una oportunidad para preparar el cumplimiento, no una razón para postergarlo: las sanciones de la nueva ley se aplicarán desde esa fecha. La política de privacidad del sitio ya fue corregida en este sentido (versión 1.2).

## 2. Fuentes

**Verificadas (leídas en su fuente oficial el 27-11-2026):**
- Ley N° 21.719, texto consolidado, Biblioteca del Congreso Nacional, LeyChile: https://www.bcn.cl/leychile/navegar?idNorma=1209272
  Artículos leídos: 3 (principios), 8 bis (decisiones automatizadas, inicio), 11 (procedimiento y plazos), 12 (consentimiento), 13 (otras bases de licitud), 14 ter (deber de información), 14 quáter y 14 quinquies (diseño y seguridad, inicio), 14 sexies (vulneraciones), 15 bis (encargados), 15 ter (evaluación de impacto), 16 y 16 bis (datos sensibles y de salud), 16 quáter (niños, niñas y adolescentes), 27 (transferencias), 34 ter (infracciones graves, inicio), 35 (sanciones), 50 (delegado), y los artículos transitorios 1°, 2°, 3° y 4°.
- Ley N° 20.584 (derechos y deberes del paciente), ficha en BCN: https://www.bcn.cl/leychile/navegar?idNorma=1039348 (se verificó solo su identificación y versión vigente; **su contenido no se analizó**).

**Por verificar (no pude leerlas en fuente oficial):**
- Número y fecha de la ley que difirió la vigencia al 15-OCT-2027 (la BCN lo consigna como versión diferida; falta la ficha de modificaciones).
- Estado de instalación de la Agencia de Protección de Datos Personales y de los reglamentos (art. 2° transitorio).
- Plazo de conservación de la ficha clínica (reglamento sanitario), que la política de privacidad afirma en 15 años.
- Ley N° 21.668 (citada en la política, sobre interoperabilidad de fichas clínicas).

Recomiendo contrastar todo con el Diario Oficial (https://www.diariooficial.interior.gob.cl) y la BCN antes de actuar.

## 3. Roles de PsyDoctor

| Tratamiento | Rol probable | Observación |
|---|---|---|
| Cuentas, citas, suscripciones, opiniones, soporte, seguridad | **Responsable de datos** | PsyDoctor decide fines y medios |
| Notas y fichas clínicas escritas por el profesional | El **profesional** es responsable; PsyDoctor sería **encargado** (art. 15 bis) | Hoy los Términos dicen que el profesional es el custodio; **falta el contrato de encargo** exigido por el art. 15 bis |
| Hosting, correo, videollamada, pagos, analítica | **Encargados** de PsyDoctor | Requieren contrato o condiciones equivalentes |

## 4. Matriz de cumplimiento

Estado: ✅ cumple · 🟡 parcial · ❌ falta. Prioridad: A (antes de la vigencia, imprescindible), B (recomendable).

| Art. | Exigencia (resumen de lo leído) | Estado en PsyDoctor | Acción | Prio. |
|---|---|---|---|---|
| 3 | Principios: licitud y lealtad; finalidad; proporcionalidad (**conservar solo el tiempo necesario y luego suprimir o anonimizar**); calidad; responsabilidad; seguridad; transparencia; confidencialidad | 🟡 Principios reflejados en la política; **falta aplicar supresión/anonimización automática** de tickets y registros | Definir plazos y programar borrado (§6) | A |
| 12 | Consentimiento libre, informado, específico, previo e inequívoco; revocable sin causa y por medios equivalentes; el responsable debe probarlo; se presume no libre si se exige para algo no necesario del contrato | 🟡 Banner de cookies implementado (rechazo = aceptación, revocable). **Falta registro probatorio en servidor** de consentimientos (hoy solo `localStorage` y `ConsentLog` clínico) | Guardar prueba de consentimiento por usuario autenticado; revisar casillas de registro | A |
| 13 | Otras bases: obligación legal, ejecución de contrato, **interés legítimo** (con derecho a ser informado sobre él), defensa de derechos | 🟡 Política 1.2 declara bases por finalidad | Documentar el análisis de interés legítimo (moderación y reputación) | A |
| 16, 16 bis | **Datos sensibles** (incluye salud): consentimiento **expreso**; los de salud solo para los fines de las leyes sanitarias, con excepciones taxativas | 🟡 Existe `ClinicalConsentForm`; el sistema trata datos de salud en notas, chat y motivo de consulta | Verificar que cada ruta de datos de salud tenga consentimiento expreso y finalidad sanitaria; revisar comentarios de opiniones y tickets (se moderan, pero pueden contenerlos) | A |
| 16 quáter | Menores: interés superior y autonomía progresiva; consentimiento de padres/representante para niños; sensibles de menores de 16 solo con consentimiento de los padres | ❌ La política dice "dirigido a adultos" pero el registro no verifica edad ni consentimiento parental | Definir política de menores y verificación de edad / consentimiento | A |
| 14 ter | Publicar en el sitio: política (fecha y versión), identidad del responsable y representante, medio de contacto, categorías de datos, destinatarios, finalidades, **base de licitud**, medidas de seguridad, derechos, **derecho a reclamar ante la Agencia**, transferencias internacionales, **período de conservación**, fuente de los datos, retiro del consentimiento, decisiones automatizadas | 🟡 Política 1.2 cubre la mayoría | Completar: nombre del representante legal, domicilio postal y fuente de datos; verificar cada letra del art. contra la política con el abogado | A |
| 4–11 | Derechos de acceso, rectificación, supresión, oposición, bloqueo y portabilidad; respuesta en **30 días corridos**, prorrogables una vez por 30; bloqueo temporal con respuesta en 2 días hábiles; reclamo ante la Agencia en 30 días hábiles | 🟡 Política 1.2 describe derechos y plazos; **no hay un procedimiento interno ni formulario**: hoy es un correo | Crear procedimiento y registro de solicitudes con autenticación de identidad; plantillas de respuesta | A |
| 8 bis | Derecho a oponerse y a no ser objeto de decisiones basadas **solo** en tratamiento automatizado con efectos jurídicos o significativos, con excepciones (contrato, consentimiento, ley) | 🟡 Reputación y filtro de opiniones: hay revisión humana en el filtro; el nivel de reputación es automático y afecta el orden de búsqueda | Documentar la base y ofrecer revisión humana (ya ofrecida en la política 1.2) | B |
| 14 | Deberes del responsable (acreditar licitud, fuentes lícitas, etc.) | 🟡 | Mantener registro interno de tratamientos (buena práctica) | B |
| 14 quáter, 14 quinquies | Protección **desde el diseño y por defecto**; medidas de seguridad acordes al riesgo: confidencialidad, integridad, disponibilidad, resiliencia | 🟡 Cifrado de notas, JWT con revalidación, auditoría admin, 2FA por correo | Documentar medidas (política de seguridad), pruebas de restauración de respaldos, revisión de accesos | A |
| 14 sexies | **Reportar a la Agencia** las vulneraciones con riesgo razonable, sin dilación; **comunicar a los titulares** si afectan datos sensibles; registrar cada incidente | ❌ No existe protocolo de incidentes | Redactar plan de respuesta a incidentes (quién decide, plazos, plantillas, registro) | A |
| 15 bis | **Contrato de encargo**: objeto, duración, finalidad, tipo de datos, categorías de titulares, obligaciones; el encargado que se excede es responsable solidario | ❌ No hay contratos documentados con Railway, Resend, Google, Mercado Pago; ni entre PsyDoctor y los profesionales | Revisar y archivar los términos de procesamiento de datos de cada proveedor; redactar contrato de encargo con profesionales para las fichas | A |
| 15 ter | **Evaluación de impacto** previa cuando el tratamiento sea de alto riesgo; obligatoria en casos como tratamiento a gran escala, perfilamiento con efectos significativos o datos sensibles en excepciones del consentimiento | 🟡 Probablemente aplicable al tratamiento de datos de salud | Hacer una EIPD del núcleo clínico (notas, chat, videollamada) y de la reputación | A |
| 27, 28 | **Transferencias internacionales** lícitas con país adecuado, cláusulas contractuales u otros instrumentos, o certificación | ❌ Proveedores en EE.UU. sin análisis documentado | Mapa de transferencias y base jurídica por proveedor | A |
| 34–38 | **Infracciones** leves/graves/gravísimas; multas hasta **5.000, 10.000 y 20.000 UTM**; reincidencia hasta el triple; empresas no pequeñas reincidentes graves o gravísimas: hasta **2% o 4% de los ingresos anuales** | — | Priorizar las graves: tratar sin base, no responder solicitudes en plazo, datos innecesarios, sin medidas de seguridad | — |
| 48–51 | Modelo de **prevención de infracciones** y certificación (voluntarios); el art. 50 permite designar un **delegado de protección de datos**; en micro, pequeñas y medianas empresas, el dueño puede asumir esa tarea | ❌ No hay delegado formal | Designar por escrito a una persona responsable (puede ser el representante legal) | B |

## 5. Calendario

| Fecha | Hito (fuente: arts. transitorios, BCN) |
|---|---|
| Ya cumplida | Los reglamentos debían dictarse dentro de 6 meses desde la publicación (art. 2° transitorio); **por verificar** si se dictaron |
| **≤ 15 de enero de 2027** (por cálculo) | Primera designación de consejeros de la Agencia, a más tardar 9 meses antes de la vigencia (art. 4° transitorio) |
| **15 de octubre de 2027** | Entran en vigencia las modificaciones a la Ley 19.628 |

**Propuesta de hitos internos:** (1) diciembre 2026: protocolo de incidentes, registro de consentimientos, revisión de contratos de proveedores; (2) primer trimestre 2027: EIPD, política de menores, contrato de encargo con profesionales, plazos de conservación implementados; (3) segundo y tercer trimestre 2027: auditoría externa y simulacro de solicitud de derechos; (4) septiembre 2027: revisión final de la política contra el texto vigente.

## 6. Plazos de conservación a decidir e implementar

El principio de proporcionalidad (art. 3 c) exige suprimir o anonimizar cuando ya no se necesiten los datos. Hoy el sistema **no borra automáticamente** nada. Propuesta, a validar con el abogado:

| Dato | Propuesta | Estado técnico |
|---|---|---|
| Tickets de soporte | 24 meses desde su cierre, luego anonimizar | No implementado |
| Invitaciones a opinar vencidas | 90 días | No implementado |
| Opiniones | Mientras la cuenta exista; eliminar al borrar la cuenta (ya ocurre por cascada) | Implementado |
| Cuentas inactivas | Definir plazo y aviso previo | No implementado |
| Logs de auditoría | 2 años (según política) | No implementado |

## 7. Cambios ya aplicados al sitio (rama de trabajo, sin publicar)

- **Banner de cookies**: Google Analytics ya no se carga sin consentimiento; "Solo esenciales" y "Aceptar analítica" tienen el mismo peso; se puede cambiar desde "Preferencias de cookies" en el pie de página; al retirar el consentimiento se borran las cookies `_ga`.
- **Términos v1.2**: fecha fija; nuevas secciones de opiniones y reputación (2.3), videoconsultas (2.4) y suscripciones de profesionales (5.2).
- **Política de privacidad v1.2**: vigencia correcta de la Ley 21.719; tabla de proveedores real (Railway, Resend, Google, Mercado Pago, Analytics; se quitaron Vercel, Transbank/Flow y Daily.co, que no se usan); bases de licitud; nuevos tratamientos; decisiones automatizadas; transferencias internacionales; plazos de respuesta y reclamo; cookies.
- **Política de privacidad v1.3** (4-dic-2026): notificaciones push opcionales (proveedor: servicio de notificaciones del navegador o teléfono; sin nombres ni datos clínicos en el aviso) y plazo de conservación de la suscripción; se corrigen tres celdas «undefined» en la tabla de conservación.
- **Programa Fundadores v1.1**: plan Pro explícito; la insignia ya no promete «perfil destacado»; se retiró la mención a comisiones de pago. **Vigente desde el 26 de enero de 2027** para respetar los 60 días de aviso que el propio programa promete (cláusula 7): hay que avisar por correo a los fundadores ya aprobados.

## 8. Decisiones del dueño y puntos para el abogado

1. **Cláusulas comerciales propuestas por mí** (no hay un texto previo que las respalde): sin reembolso por períodos iniciados salvo cobro duplicado o error; aviso de 30 días para cambiar precios. Confirmar o ajustar.
2. **Menores de edad**: ¿se permite atenderlos? ¿Con qué verificación?
3. **Ficha clínica**: confirmar el plazo legal de conservación y quién es responsable frente a la ley sanitaria.
4. **Registro de incidentes y delegado**: designar responsable.
5. **Contratos con proveedores**: reunir los términos de procesamiento de datos de cada uno y archivarlos.
6. **Aviso a fundadores** sobre los cambios del programa, con 60 días de antelación.
