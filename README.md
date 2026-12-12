# Agustín Wojtyszyn · Portfolio

Sitio bilingüe de desarrollo Full Stack. Next.js, React y TypeScript. La portada, los servicios, los casos y la página de privacidad se generan como HTML estático.

## Desarrollo

Usar Node 22 o superior. Instalar con `npm ci` y ejecutar `npm run dev`. La raíz redirige a `/es` y la versión en inglés está en `/en`. Las variables opcionales se documentan en `.env.example`.

## Dónde editar

- `src/sections/portfolio.tsx` contiene la portada, los servicios resumidos y la presentación personal.
- `src/components/gallery.tsx` compone la galería Órbita, Inmersión y Enfoque.
- `src/components/work.tsx` define los cuatro casos y la selección de juegos.
- `src/components/exhibit.tsx` presenta capturas y simulaciones locales de pedidos, mantenimiento y revisión de documentos.
- `src/components/dunes.tsx` abre el minijuego en `#games`. Su motor de Canvas 2D se carga al abrir la demo. El código de Android se mantiene en su propio repositorio.
- `src/content/projects.ts` y `src/content/seo-services.ts` contienen los textos bilingües de los casos y los servicios.
- `src/lib/site.ts` centraliza identidad, enlaces y dominio canónico.
- `src/app/base.css` importa las hojas de la portada. Las páginas internas usan también `studio-detail.css`.
- `public/share.jpg` es la composición social de 1200 × 630. Se conserva la antigua URL /opengraph-image mediante una reescritura.

Las páginas de casos se enlazan desde el índice por tipo de trabajo. Conservan noindex y no se incluyen en el sitemap. No publicar credenciales, enlaces a aplicaciones privadas ni capturas con información de terceros. El acceso a VIDA sigue en /vida y la portada no descarga el juego.

## Verificación

```sh
npm ci
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

También se puede usar un Chromium local indicando la ruta del ejecutable en CHROMIUM_PATH. Las pruebas de navegador arrancan la compilación de producción en el puerto 3100. Revisar además las tres escenas, la legibilidad de la tipografía y los cambios de página en un teléfono.
