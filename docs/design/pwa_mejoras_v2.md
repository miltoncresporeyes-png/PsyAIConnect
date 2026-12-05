# PWA PsyDoctor: revisión, comparación y plan de versión 2

_Fecha: 4-dic-2026 · Rama base: `feat/panel-admin`_

## 1. Estado actual

| Área | Hoy | Evaluación |
|---|---|---|
| Manifest (`src/app/manifest.ts`) | Nombre, íconos `any` + `maskable`, `standalone`, `theme_color` teal, 2 accesos directos (Mis citas, Soporte) | Correcto, pero sin `screenshots`, sin `display_override` y con `orientation: portrait` fija (en tablet queda bloqueada) |
| Service worker (`public/sw.js`) | Solo estáticos públicos + `offline.html`; nunca `/api` ni HTML. Producción lo sirve con `no-store` | Muy bien en privacidad. `VERSION = 'v1'` se cambia a mano y no avisa al usuario cuando hay una versión nueva |
| Página sin conexión | Botón Reintentar + teléfonos de crisis (*4141, Salud Responde, 131) | Muy bien. Se puede mantener tal cual |
| Instalación (`InstallPwaButton`) | Depende de `beforeinstallprompt` | **En iPhone nunca aparece**: Safari no emite ese evento. Los usuarios de iOS no tienen forma guiada de instalar |
| `start_url: /dashboard` | Abre el panel | Sin sesión redirige al login. Mejor `/dashboard?source=pwa` para medir aperturas desde la app |
| Navegación móvil | `MobileDashboardNav` existe, pero solo se monta en `/dashboard`; en las subpáginas queda el menú hamburguesa | Fricción: las apps del rubro mantienen la barra inferior en todo el panel (Inicio, Citas, Mensajes, Perfil) |
| Notificaciones | Solo correo (recordatorios 24 h/2 h, invitación a opinar) | Sin push. Es la brecha más grande frente a las apps nativas |
| Mensajes | Polling cada 8 s con la conversación abierta | Funciona; sin aviso cuando la app está cerrada |
| Calendario | Exportación `.ics` (`/api/citas/[id]/calendario`) | Bien |
| Producción | `psydoctor.cl` responde 200; el manifest está publicado | Producción va **atrasada** respecto de la rama: el OG público todavía dice "Únete a la lista de espera", texto que ya no existe en el código |

## 2. Comparación con el mercado

Referencias: Doctoralia (directorio y agenda con app nativa), Encuadrado (agenda chilena para psicólogos), Terapi (Chile), Terapify (México), Therapyside (España, app iOS/Android), BetterHelp/Talkspace (EE. UU.).

| Capacidad | Rubro (habitual) | PsyDoctor |
|---|---|---|
| App instalable | Nativa en tiendas | PWA (Android sí; iOS sin guía) |
| Notificaciones push de cita/mensaje | Estándar | No |
| Barra de navegación inferior | Estándar | Solo en la portada del panel |
| Recordatorios multicanal (push/WhatsApp/SMS) | Común | Solo correo |
| Reprogramar/cancelar en 2 toques | Estándar | Desde el detalle de la cita |
| Reseñas verificadas | Doctoralia | **Sí, con moderación** (ventaja) |
| Videollamada integrada | Común (sala propia) | Google Meet por cita (sale de la app) |
| Sin comisión al paciente | Poco común | **Sí** (ventaja de modelo) |
| Datos de salud fuera del dispositivo | Variable | **Sí, el SW no los cachea** (ventaja) |
| Línea de crisis visible | Algunas | Sí, incluso sin conexión |
| Ficha de tienda (Play Store) | Sí | No (se puede con TWA) |

## 3. Oportunidades de mejora (priorizadas)

### P1 — Alto impacto, bajo riesgo
1. **Notificaciones push web** (Android, escritorio e iOS ≥ 16.4 con la app instalada en la pantalla de inicio).
   - Tabla `PushSubscription` (userId, endpoint, claves, userAgent, createdAt). Cambio aditivo: seguro con `db push`.
   - Librería `web-push` + claves VAPID (`VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`).
   - Enviar desde el cron existente: recordatorio 24 h/2 h, solicitud aceptada/rechazada, mensaje nuevo, invitación a opinar.
   - **Privacidad:** el texto de la notificación no lleva datos clínicos ni el nombre del otro participante ("Tienes una cita mañana a las 18:00", "Tienes un mensaje nuevo"). Preferencia por tipo en `/dashboard/cuenta`. Pedir permiso **después** de una acción (por ejemplo, al confirmar una cita), nunca al cargar la página.
   - Actualizar `/privacidad` §6.1 (proveedores de push: FCM/APNs/Mozilla) y subir la versión.
2. **Guía de instalación en iOS**: si `navigator.standalone` es falso y el navegador es Safari en iOS, mostrar "Compartir → Agregar a inicio" (una vez, descartable). Necesaria para que el push funcione en iPhone.
3. **Barra inferior en todo el panel móvil**: mover `MobileDashboardNav` a `src/app/dashboard/layout.tsx` y reducirla a 4 ítems por rol (`md:hidden`, objetivos de 44 px, `env(safe-area-inset-bottom)`):
   - Paciente: Inicio · Citas · Mensajes · Cuenta.
   - Profesional: Inicio · Agenda · Mensajes · Perfil.
   - Contador de no leídos con la Badging API (`navigator.setAppBadge`) cuando la app está instalada.
4. **Aviso de nueva versión**: el SW toma la versión del build (no a mano) y la app muestra "Hay una nueva versión · Actualizar" en vez de `skipWaiting` silencioso.
5. **Manifest más completo**: `screenshots` (móvil y escritorio, para la ventana de instalación enriquecida de Android), quitar la orientación fija, `start_url: '/dashboard?source=pwa'`, accesos directos por rol (Mensajes, Disponibilidad).

### P2 — Mediano plazo
6. **Videollamada sin salir de la app**: evaluar retomar `src/components/video/VideoCall.tsx` (SDK de Daily, ya instalado) en lugar de abrir Meet; mantener Meet como alternativa.
7. **Reprogramar/cancelar desde la tarjeta de cita** y "Agregar al calendario" visible en la confirmación.
8. **Recordatorio por WhatsApp** (WhatsApp Business API) como canal opcional para disminuir inasistencias. Requiere evaluar costo y actualizar la política de privacidad.
9. **Medición**: eventos GA (con consentimiento) para la instalación, la apertura en modo standalone y la aceptación del push.

### P3 — Opcional
10. **Ficha en Google Play vía TWA** (Bubblewrap, `/.well-known/assetlinks.json`). Da presencia en la tienda sin app nativa.
11. Biometría (WebAuthn/passkeys) como segundo factor alternativo al código por correo.

### Higiene detectada
- Borrar los archivos huérfanos `src/generated/client/query_engine-windows.dll.node.tmp*`.
- `src/lib/realtime.ts` (Supabase) existe, pero la mensajería hace polling cada 8 s: decidir si se usa tiempo real o se retira la dependencia.
- Los endpoints `beta-waitlist` y `waitlist` siguen respondiendo con textos de lista de espera; decidir si se retiran.

## 4. Plan de despliegue de la versión 2

### Fase 0 — Ordenar lo pendiente (antes de cualquier funcionalidad nueva)
1. Revisar y commitear el trabajo sin commitear de `feat/panel-admin` (~170 archivos) en commits temáticos.
2. `npx tsc --noEmit` · `npx next lint` · `npx jest` · `npm run build` (con el servidor de desarrollo detenido).
3. Abrir PR `feat/panel-admin → master`, revisar y hacer merge. Railway despliega: verificar `/api/health`, `/admin/sistema` (heartbeat del cron) y que el OG ya no mencione la lista de espera.

### Fase 1 — Rama `feat/pwa-v2` (P1)
| Paso | Entrega | Verificación |
|---|---|---|
| 1 | Manifest + guía iOS + aviso de nueva versión | Lighthouse PWA; instalación real en Android (Chrome) y iPhone (Safari) |
| 2 | Barra inferior por rol | Viewport 375 px y 768 px; navegación con teclado; ≥ 44 px |
| 3 | Push: esquema, API de suscripción, preferencias, envío desde el cron | Pruebas jest del armado de payloads (sin datos clínicos); push real en Android e iOS instalado |
| 4 | Política de privacidad v1.3 (§6.1) | Revisión del texto; fecha y versión actualizadas |

> El service worker no se puede probar en el navegador integrado de Claude: probarlo en Chrome y en un iPhone real.

### Fase 2 — Puesta en producción
1. **Railway — variables nuevas**: `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT=mailto:<correo de soporte>`. Agregarlas a `scripts/check-env.mjs` y a `docs/deploy/staging_checklist.md`.
2. **Esquema**: solo cambios aditivos (nueva tabla, columnas opcionales). Railway corre `db push --accept-data-loss`; correr `prisma db push` contra una copia o staging primero y confirmar que no propone borrar nada.
3. **Staging**: desplegar la rama en un entorno de staging de Railway con su propia base, completar el checklist y probar push e instalación en dispositivos reales.
4. **Producción**: PR `feat/pwa-v2 → master` y merge. Railway construye con Nixpacks; el healthcheck `/api/health` decide si el deploy queda activo.
5. **Despliegue gradual del push**: interruptor (variable `PUSH_ENABLED` o un ajuste en el admin) apagado al inicio, encendido para el admin, luego para profesionales y al final para pacientes.
6. **Post-despliegue (48 h)**: errores en Sentry, envíos fallidos (410 Gone → borrar la suscripción), tasa de aceptación del permiso, inasistencias antes y después.

### Reversión
- Código: "Redeploy" del despliegue anterior en Railway.
- Push: apagar el interruptor (sin redeploy).
- SW: si un SW defectuoso queda instalado, publicar un `sw.js` que se desregistre a sí mismo (`self.registration.unregister()`); `sw.js` ya se sirve con `no-store`, así que el cambio llega en la siguiente visita.
- Esquema: la tabla nueva puede quedar sin uso; no hace falta revertirla.

## 5. Estimación aproximada
| Bloque | Esfuerzo |
|---|---|
| Fase 0 | 0,5–1 día |
| Manifest + guía iOS + aviso de versión | 1 día |
| Barra inferior | 1 día |
| Push completo (incluye privacidad y pruebas) | 3–4 días |
| Staging + producción gradual | 1–2 días |

## 6. Estado (4-dic-2026)
- **Fase 0:** completa (PR #6 en producción). Textos de lista de espera y de reembolso corregidos en la rama `fix/textos-lista-espera`.
- **Fase 1:** implementada sin commitear: manifest (capturas, sin orientación fija, accesos), guía de instalación en iPhone, aviso de nueva versión, barra inferior en todo el panel y notificaciones push (tabla `PushSubscription`, `/api/push`, envíos desde recordatorios, decisiones de cita y mensajes, interruptor `PUSH_ENABLED`). Privacidad v1.3.
- **Pendiente de verificar:** barra inferior y tarjeta de notificaciones con sesión iniciada; push e instalación en dispositivos reales (staging, checklist §8b).
