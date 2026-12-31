# Datos [PENDIENTE]

Lista de datos que faltan o deben confirmarse antes de publicar en producción.

## 1. Enlace de Telegram (bloqueante para los CTAs de Telegram)

- Variable única: `NEXT_PUBLIC_TELEGRAM_URL` = `https://t.me/+<NUMERO>` (definida en `lib/site.ts`).
- Mientras no exista:
  - En vista previa (desarrollo): el icono flotante, el CTA del hero y los CTAs de servicios/partners están visibles y llevan a la sección `#contact`; nunca a un número inventado.
  - En producción: el icono flotante y los CTAs de Telegram no se renderizan; quedan el CTA de email y el resto de la página.
- Añadir la variable en Vars del proyecto (o en Vercel) con el número definitivo. No requiere cambios de código.

## 2. Testimonios

- La web actual publica tres citas (John Doe, Any Rodiz, Robert Davos). Los nombres parecen placeholders, por lo que **la sección de testimonios no se renderiza** hasta contar con citas reales y verificables.
- Para activarla: añadir las citas en `testimonials.items` de `lib/content/en.ts` y `lib/content/es.ts`. El componente `components/sections/testimonials.tsx` se muestra automáticamente en cuanto haya al menos una.

## 3. Páginas legales

- El pie enlaza a los enlaces legales actuales: `https://francesc.cc/privacidad/`, `/terminos/` y `/cookies/`.
- Si esta landing sustituye francesc.cc, hay que migrar esas páginas al nuevo proyecto o mantener redirecciones. Actualizar las URLs en `LEGAL` (`lib/site.ts`) si cambian.

## 4. SEO: validación de temas con datos de búsqueda de EE. UU.

Pendiente de keyword research antes de fijar titulares y textos:

- AI product consulting
- AI implementation services
- MLOps services
- AI MVP development
- real estate due diligence consulting

## 5. Datos de contacto y perfiles (tomados de la web actual, confirmar)

- Email: `sales@francesc.cc`
- X: https://x.com/Francesc_llc
- LinkedIn: https://www.linkedin.com/company/francesc-llc
- Dominio de referencia / canonical asumido: `https://francesc.cc` (`SITE_URL` en `lib/site.ts`).

## 6. Partners

- No hay partners ni logos publicados; la sección "Join as Partner" usa solo texto y CTA. Si se quieren mostrar partners reales, faltan nombres, logos y permisos de uso.

## 7. Imagen Open Graph

- Generada dinámicamente (1200×630) para EN (`/opengraph-image`) y ES (`/es/opengraph-image`) con los colores de marca. Sustituible por arte final si se desea.

## 8. No declarado (por regla de contenido)

- No se declara oficina en EE. UU., precios, cifras, clientes, certificaciones ni rentabilidades garantizadas.
- Los proyectos "próximamente" no se marcan como software disponible en JSON-LD (`CreativeWork` + `creativeWorkStatus: ComingSoon`).
