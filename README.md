# GastroMind 🧠🍳

Asistente de cocina con IA: dile qué tienes en la nevera y te propone 3 recetas con guía paso a paso y temporizadores.

## Estado

Base del proyecto con demo pública funcional **sin clave de IA ni coste**: un motor local de recetas ordena propuestas según los ingredientes elegidos. La arquitectura (`src/lib/ai.ts`) está preparada para conectar un proveedor de IA real cuando se configure `AI_API_KEY`, manteniendo el motor local como fallback.

## Funcionalidad actual

- Landing con misión nevera.
- Selector de ingredientes con propuestas instantáneas (máximo 3).
- Detalle de coincidencias e ingredientes que faltan.
- Guía paso a paso con temporizadores sugeridos.
- SEO básico: metadatos, Open Graph, sitemap y robots.
- Tests del motor de recetas con `node:test`.

## Desarrollo

```bash
npm install
npm run dev
npm run typecheck
npm test
npm run build
```

## Roadmap

- Conectar IA real opcional con clave.
- Temporizadores interactivos y modo cocina a pantalla completa.
- Lista de la compra con ingredientes que faltan.
- Favoritos y preferencias (vegetariano, sin gluten, picante…).
