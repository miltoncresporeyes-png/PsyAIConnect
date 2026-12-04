# Sistema de diseño PsyDoctor

Versión 1.0 · 2026-11-28. Fuente de verdad: `tailwind.config.ts`, `src/app/globals.css` (capa `components`) y `src/components/ui/*`.

## 1. Principios
Seriedad y calma (producto de salud mental): pocos colores, mucho aire, jerarquía clara, textos legibles, objetivos táctiles grandes. Mobile first: se diseña para 375 px y se amplía.

## 2. Escala de 8 px
Valores permitidos de espaciado (Tailwind): **1 (4) · 2 (8) · 3 (12) · 4 (16) · 6 (24) · 8 (32) · 10 (40) · 12 (48) · 16 (64)**.
No se usan 1.5, 2.5, 3.5, 5 ni 7 (6, 10, 14, 20 y 28 px). Medio paso de 2 px (`py-0.5`) solo en chips.
- Padding de tarjeta: `p-4` móvil, `p-6` escritorio. Separación entre secciones: `space-y-6` o `gap-6`. Entre campos: `space-y-4`. Etiqueta ↔ control: 8 px.

## 3. Color
| Rol | Token | Uso |
|---|---|---|
| Marca / acción principal | `primary-800` (hover `primary-900`) | Botón principal, enlaces destacados, foco `primary-600` |
| Marca suave | `primary-50/100` | Fondos de chips y resaltados |
| Neutros | `slate-*` (`gray-*` es alias de `slate`) | Texto `slate-900`/`600`/`500`, bordes `slate-200`, fondos `slate-50/100` |
| Éxito | `emerald-*` (`green-*` es alias) | Estados correctos |
| Aviso | `amber-*` | Atención, pendiente |
| Error / crisis | `red-*` | Errores, acciones destructivas |
| Información | `sky-*` | Neutral informativo |
`primary` es la familia **teal** de Tailwind (coincide con el color del tema de la PWA). Evitar `indigo`, `purple`, `violet`, `blue` como color de marca.

## 4. Tipografía
Títulos: **Outfit** (`font-heading`). Cuerpo: **Inter**. Mínimo **12 px** (`text-xs`); no usar `text-[10px]`/`text-[11px]`.
| Clase | Uso |
|---|---|
| `.page-title` | h1 de pantalla: 24 px, semibold |
| `.section-title` | h2: 20 px, semibold |
| `.card-title` | título de tarjeta: 16 px, semibold |
| `.body-text` | texto de apoyo: 14 px / 24 px |
| `.caption` | notas y metadatos: 12 px |
Hero y páginas de marketing pueden usar `text-3xl`–`text-5xl`.

## 5. Forma y elevación
Radios: controles y botones **8** (`rounded-lg`), tarjetas **12** (`rounded-xl`), modales y hero **16** (`rounded-2xl`), chips y avatares `rounded-full`. No usar `rounded-md` ni `rounded-3xl`.
Sombras: tarjeta `shadow-sm`, menús y hover `shadow-md`, modales `shadow-lg`. No usar `shadow-xs` (no existe en Tailwind 3), `shadow-xl` ni `shadow-2xl`.

## 6. Componentes
| Componente | Dónde | Notas |
|---|---|---|
| `Button` | `components/ui/button.tsx` | variantes `primary`, `secondary`, `outline`, `ghost`, `danger`, `link`; tamaños `sm`, `md`, `lg`, `icon`; `loading`, `fullWidth`; con `href` es un enlace |
| Clases `.btn-*` | `globals.css` | Para HTML existente: `.btn-primary`, `.btn-secondary`, `.btn-outline`, `.btn-ghost`, `.btn-danger`, `.btn-sm`, `.btn-lg` |
| `Card` y `.card` | `components/ui/card.tsx` | Estática. Si es clicable: `.card-interactive` |
| `Badge` | `components/ui/badge.tsx` | tonos `neutral`, `brand`, `success`, `warning`, `danger`, `info` |
| `Field` + `Input` | `components/ui/field.tsx` | Etiqueta, ayuda y error con ARIA |
| `EmptyState` | `components/ui/empty-state.tsx` | Icono, título, explicación y acción |
| Panel admin | `components/admin/ui.tsx` | Mismo sistema (radio 12, `p-4 sm:p-6`) |

Alturas de botón e input: **móvil 44 px, escritorio 40 px** (`sm`: 40/32; `lg`: 48). Todo objetivo táctil mide **al menos 44 px** en móvil. Inputs a 16 px en móvil para evitar el zoom de iOS (ya aplicado).

## 7. Patrones UX
- **Una acción principal por pantalla**, a la derecha en escritorio y a todo el ancho en móvil.
- **Listas**: tarjetas en móvil, tabla en escritorio. Estados vacíos con `EmptyState` y una acción.
- **Carga**: spinner en el botón (`loading`) o esqueleto, nunca pantalla en blanco.
- **Errores**: mensaje junto al campo (`Field`) y `role="alert"`. Mensajes humanos, sin códigos.
- **Confirmación** de acciones destructivas con texto de consecuencia.
- **Modales**: hoja inferior en móvil (`rounded-t-2xl`), centrados en escritorio, cierran con Escape y tocando fuera.
- **Foco visible** siempre (`focus-visible:ring-2 ring-primary-600`).

## 8. Migración realizada (2026-11-28)
Automatizada sobre todas las pantallas y componentes (`src/**/*.tsx`):
- 126 textos de 10–13 px → `text-xs`/`text-sm` (mínimo legible 12 px).
- 615 espaciados fuera de la escala → 8 px (`1.5→2`, `2.5→3`, `3.5→4`, `5→6`, `7→8`).
- 43 radios (`md→lg`, `3xl→2xl`) y 94 sombras unificadas.
- 50 títulos h1 de pantalla → `.page-title` (misma tipografía y jerarquía).
- Marca unificada en teal (`primary` = teal; `bg-primary-600/700` → `primary-800`), neutros `gray` → `slate`, `green` → `emerald`.
- `.btn`, `.input`, `.badge`, `.card` rediseñados con alturas de 44/40 px, foco visible y sin hover en tarjetas estáticas.
- Objetivos táctiles: botón de menú, ayuda inmediata, pie de página y "volver" ahora ≥ 44 px.

## 9. Pendiente (siguiente iteración)
- Migrar botones artesanales (`<button className="bg-teal-…">`, ~300) a `<Button>`; hoy ya heredan color, radio y espaciado por los codemods.
- Reemplazar acentos `indigo`/`purple`/`blue` decorativos por la paleta de marca.
- Unificar las tablas de dashboard con el patrón tarjeta/tabla del admin.
- Pruebas visuales automáticas (Playwright) de las pantallas clave en 375 px y 1280 px.
