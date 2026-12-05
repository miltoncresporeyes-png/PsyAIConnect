/**
 * Textos de las notificaciones push.
 *
 * Regla de privacidad: la notificación aparece en la pantalla bloqueada, así que NUNCA lleva
 * nombres (del paciente ni del profesional), especialidad, motivo de consulta, contenido de
 * mensajes ni ningún dato clínico. Solo el tipo de aviso y, en recordatorios, la hora.
 */

export interface PushPayload {
    title: string
    body: string
    /** Ruta interna (siempre relativa, del mismo sitio) que se abre al tocar la notificación */
    url: string
    /** Agrupa avisos del mismo tipo para no apilar notificaciones repetidas */
    tag: string
}

export const pushMessages = {
    appointmentRequest(): PushPayload {
        return {
            title: 'Nueva solicitud de cita',
            body: 'Tienes una solicitud de cita por revisar.',
            url: '/dashboard/citas',
            tag: 'appointment-request',
        }
    },
    appointmentConfirmed(time: string): PushPayload {
        return {
            title: 'Cita confirmada',
            body: `Tu cita de las ${time} hrs fue confirmada.`,
            url: '/dashboard/citas',
            tag: 'appointment-decision',
        }
    },
    appointmentNotAccepted(): PushPayload {
        return {
            title: 'Solicitud no aceptada',
            body: 'Tu solicitud de cita no fue aceptada. Puedes elegir otro horario.',
            url: '/dashboard/citas',
            tag: 'appointment-decision',
        }
    },
    reminder24h(time: string, reconfirmed: boolean): PushPayload {
        return reconfirmed
            ? { title: 'Recordatorio de cita', body: `Mañana tienes una cita a las ${time} hrs.`, url: '/dashboard/citas', tag: 'appointment-reminder' }
            : {
                  title: 'Reconfirma tu cita',
                  body: `Reconfirma tu cita de mañana a las ${time} hrs para mantener tu horario.`,
                  url: '/dashboard/citas',
                  tag: 'appointment-reminder',
              }
    },
    reminder2h(time: string, appointmentId: string): PushPayload {
        return {
            title: 'Tu sesión es pronto',
            body: `Tu sesión comienza hoy a las ${time} hrs.`,
            url: `/dashboard/citas/${encodeURIComponent(appointmentId)}`,
            tag: 'appointment-reminder',
        }
    },
    newMessage(): PushPayload {
        return { title: 'Mensaje nuevo', body: 'Tienes un mensaje nuevo en PsyDoctor.', url: '/dashboard/mensajes', tag: 'new-message' }
    },
}
