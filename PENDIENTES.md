# Datos [PENDIENTE]

Lista de datos que faltan o deben confirmarse antes de publicar en producción.

## 1. Enlace de Telegram (resuelto)

- `TELEGRAM_URL` en `lib/site.ts` apunta a `https://t.me/+34617447486`. Todos los CTAs de Telegram (hero, servicios, partners, contacto y botón flotante) leen de ahí.

## 2. Testimonios

- La web actual publica tres citas (John Doe, Any Rodiz, Robert Davos). Los nombres parecen placeholders, por lo que **la sección de testimonios no se renderiza** hasta contar con citas reales y verificables.
- Para activarla: añadir las citas en `testimonials.items` de `lib/content/en.ts` y `lib/content/es.ts`. El componente `components/sections/testimonials.tsx` se muestra automáticamente en cuanto haya al menos una.

## 3. Páginas legales

- El pie enlaza a los enlaces legales actuales: `https://francesc.cc/privacidad/`, `/terminos/` y `/cookies/`.
- Si esta landing sustituye francesc.cc, hay que migrar esas páginas al nuevo proyecto o mantener redirecciones. Actualizar las URLs en `LEGAL` (`lib/site.ts`) si cambian.

## 4. SEO: validación de temas con datos de búsqueda

Pendiente de keyword research antes de fijar titulares y textos:

- AI product consulting
- AI implementation services
- MLOps services
- AI MVP development
- real estate due diligence consulting

## 5. Datos de contacto y perfiles

- Email: `sales@francesc.cc`
- Telegram: https://t.me/+34617447486
- LinkedIn: https://www.linkedin.com/company/francesc-llc
- D&B: sello Small Business incrustado en el pie (`components/dnb-seal.tsx`) y perfil en `sameAs` del JSON-LD.
- Dominio de referencia / canonical asumido: `https://francesc.cc` (`SITE_URL` en `lib/site.ts`).

## 6. Partners

- No hay partners ni logos publicados; la sección "Join as Partner" usa solo texto y CTA. Si se quieren mostrar partners reales, faltan nombres, logos y permisos de uso.

## 7. Imagen Open Graph

- Generada dinámicamente (1200×630) para EN (`/opengraph-image`) y ES (`/es/opengraph-image`) con los colores de marca. Sustituible por arte final si se desea.

## 8. No declarado (por regla de contenido)

- No se declara ubicación ni oficina, precios, cifras, clientes, certificaciones ni rentabilidades garantizadas.
- Los proyectos "próximamente" no se marcan como software disponible en JSON-LD (`CreativeWork` + `creativeWorkStatus: ComingSoon`).
