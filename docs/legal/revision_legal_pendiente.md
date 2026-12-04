# Informe para la revisión legal de PsyDoctor

Preparado el 2026-11-28 para que el asesor legal revise los textos y las funciones nuevas. **No es asesoría legal**: es un inventario de lo que la plataforma hace hoy, lo que dicen los textos vigentes y las preguntas que hay que resolver. Las "propuestas de redacción" son borradores para acelerar la revisión, no texto definitivo.

Textos vigentes: `/terminos` (v1.1), `/privacidad` (v1.1), `/fundadores` (v1.0, vigente desde el 18-oct-2026). Código: `src/app/terminos`, `src/app/privacidad`, `src/app/fundadores`.

## 0. Estado de los puntos urgentes (actualizado 27-11-2026)
1. **Ley 21.719.** Corrección: la vigencia **no** es el 1-dic-2026. El texto consolidado de la BCN indica que sus modificaciones entran en vigencia el **15 de octubre de 2027**. Análisis completo en `cumplimiento_ley_21719.md`.
2. **Google Analytics sin consentimiento:** **resuelto en código** (banner de cookies; la analítica no se carga sin aceptación). Pendiente de publicar.
3. **Fecha dinámica en Términos:** **resuelto en código** (fecha fija, versión 1.2). Pendiente de publicar.
4. Los textos de Términos, Privacidad y Fundadores fueron corregidos (ver §7 de `cumplimiento_ley_21719.md`); falta la revisión de un abogado habilitado.

## 1. Términos y Condiciones (`/terminos`, v1.1)
Lo que ya dice: plataforma de intermediación; servicios clínicos son del profesional independiente; no recibe ni retiene pagos de sesiones; política de cancelación (15 minutos, anticipación); no gestiona reembolsos de Isapre/Fonasa; notas clínicas cifradas; no responde por opiniones o conductas del profesional.

**Falta o está desactualizado**
- **Suscripciones de profesionales** (planes Pro y Premium, cobro con Mercado Pago, ciclo mensual y anual "12 meses pagando 10", renovación, baja de la renovación, vencimiento y retorno al plan gratuito, política de reembolsos, aviso previo de vencimiento, comprobantes). Hoy los Términos dicen que la plataforma ofrece "procesamiento de pagos" y que no procesa pagos de sesiones, pero **no mencionan el cobro de la suscripción**.
- **Opiniones verificadas:** reglas (una por cita completada, solo el paciente de esa cita), moderación y causales de retiro, respuesta única del profesional, prohibición de incentivar o presionar opiniones, eliminación por el autor, uso del puntaje y niveles de reputación en el orden de búsqueda.
- **Insignias y niveles** ("Nuevo", "Confiable", "Destacado", "Excelencia", "Fundador"): qué significan, que no son una calificación clínica y que el plan de pago no los compra.
- **Sala de video:** Google Meet como proveedor tercero; indicar que la plataforma no graba sesiones (confirmar que es así).
- **Soporte/tickets:** uso del canal, no enviar datos clínicos.
- **Verificación del profesional** ("Inscrito en el Registro de la Superintendencia"): la verificación es manual por el equipo; definir alcance y límite de responsabilidad si el registro cambia después.

**Preguntas**
- ¿Aplica la Ley del Consumidor (19.496) a los profesionales como contratantes de la suscripción? ¿Derecho de retracto en contratación a distancia?
- ¿Boleta o factura por la suscripción? ¿Quién la emite y cómo se solicita?
- ¿Cláusulas de modificación unilateral de planes y precios, y plazo de aviso?

## 2. Política de Privacidad (`/privacidad`, v1.1)
Lo que ya dice: Ley 19.628 y adecuación a 21.719, Ley 20.584, derechos del titular, encargados (hosting, Resend), "nunca vendemos datos", cifrado de fichas.

**Falta o está desactualizado**
- **Nuevos tratamientos:** opiniones (el autor queda vinculado internamente al paciente aunque se publique como "Paciente verificado"), tickets de soporte, reportes de opiniones, métricas de reputación del profesional (asistencia, tiempo de respuesta), invitaciones automáticas por correo.
- **Encargados y terceros:** además de hosting y Resend, hoy intervienen **Google (Meet y OAuth), Mercado Pago, Google Analytics y GitHub Actions (llama al cron, sin datos personales)**. Revisar la tabla de encargados.
- **Transferencias internacionales:** varios de esos proveedores operan fuera de Chile.
- **Plazos de conservación:** la política no define cuánto se guardan datos de cuenta, opiniones, tickets y registros de auditoría (el texto no usa la palabra "retención"). Para la ficha clínica, confirmar el plazo legal aplicable.
- **Decisiones automatizadas:** el filtro de opiniones detecta palabras de crisis y datos de contacto y deriva a revisión humana; la reputación se calcula automáticamente. Evaluar si requiere información al titular.
- **Cookies/analítica:** ver punto 0.2.
- **Opiniones con datos de salud:** un comentario puede contener datos sensibles aunque se pida evitarlos. Definir tratamiento y plazo de eliminación cuando se retira.

**Preguntas**
- ¿Base de licitud de las opiniones (consentimiento del paciente al enviarlas, interés legítimo para el puntaje)? ¿Hace falta un consentimiento explícito en el formulario?
- ¿Cómo se atiende una solicitud de supresión de un paciente que escribió una opinión? Hoy puede borrarla él mismo; un administrador solo la retira.

## 3. Programa Fundadores (`/fundadores`, v1.0)
Lo que ya dice: 20 cupos, plan gratis por 12 meses, insignia y **"perfil destacado" durante los primeros 6 meses desde el lanzamiento público**, no incluye costos de terceros, sin garantía de pacientes ni ingresos, sin exclusividad, término del período.

**Inconsistencias o puntos a decidir**
- **"Perfil destacado"** vs. el principio de diseño de que **el plan no altera el orden de búsqueda**. Hoy el orden depende solo de la puntuación. Decidir qué significa "destacado" y ajustar el texto o el producto para que no haya una promesa incumplida.
- **Beneficio real:** el sistema activa **plan Pro** por 12 meses (hoy el texto debe decir "Pro", y qué ocurre al terminar). Confirmar que el texto coincide y que se informa con 60 días de anticipación (hay una alerta interna para eso).
- **Revocación:** el administrador puede rechazar a un fundador ya aprobado y liberar el cupo (el plan Pro se retira si sigue siendo el concedido). Falta una cláusula con las causales y el procedimiento.
- **Cupos:** se asignan por orden de aprobación, no de registro. Confirmar que el texto lo dice con claridad.
- **"Comisiones de procesamiento de medios de pago"** (cláusula 5a): hoy el pago al profesional es directo y la plataforma no cobra comisión; ajustar para evitar confusión.
- **Insignia "Fundador":** ahora es visible junto al nivel de reputación; confirmar que el texto lo contempla.

## 4. Opiniones: propuesta de redacción (borrador para revisión)
> **Opiniones de pacientes.** Las opiniones provienen de pacientes que completaron una sesión con el profesional y evalúan el servicio (puntualidad, trato, claridad, reserva), no el resultado clínico. Se publican sin nombre ("Paciente verificado"). PsyDoctor puede retirar opiniones que contengan datos personales o de contacto, contenido clínico, insultos, spam o información falsa comprobable; no retira opiniones solo por ser negativas. El profesional puede responder una vez y reportar una opinión; ninguna de las partes puede ofrecer ni pedir incentivos a cambio de opiniones. El paciente puede editar su opinión durante 48 horas y eliminarla en cualquier momento.

## 5. Suscripciones: propuesta de redacción (borrador para revisión)
> **Suscripción de profesionales.** Los planes de pago se contratan por 1 o 12 meses (12 meses con precio de 10). El pago se procesa por Mercado Pago y PsyDoctor no almacena datos de tarjetas. El plan se activa al confirmarse el pago y vence en la fecha indicada en la cuenta; se avisa por correo una semana antes. Quien da de baja la renovación conserva los beneficios hasta el término del período. [Política de reembolsos, boleta/factura y modificación de precios: a definir con el asesor.]

## 6. Datos de referencia para el asesor
- **Datos que se guardan:** cuenta (correo, nombre, teléfono, RUT del profesional), citas, notas clínicas cifradas del profesional, mensajes del chat, opiniones y reportes, tickets, registros de auditoría de acciones administrativas, aceptación de la política de cancelación por cita (`policyAcceptedAt`), consentimientos (`ConsentLog`).
- **Proveedores:** Railway (hosting y base de datos), Resend (correo), Google (Meet y acceso con Google), Mercado Pago (suscripciones), Google Analytics, GitHub (código y cron).
- **Quién ve qué:** el paciente figura como "Paciente verificado" en opiniones; el administrador ve nombre y correo del autor para moderar; el profesional no ve la identidad del autor.
- **Documentos técnicos:** `CLAUDE.md`, `docs/design/opiniones_verificadas.md`, `docs/deploy/mercadopago.md`.

## 7. Lo que puedo hacer yo después de la revisión
Aplicar al código y a las páginas los textos aprobados, subir la versión de cada documento (v1.2 / v2.0), fijar fechas, agregar el banner de cookies o retirar Analytics, y añadir el consentimiento explícito en el formulario de opiniones.
