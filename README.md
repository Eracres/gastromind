# GastroMind 🧠🍳

Asistente de cocina con IA: dile qué tienes en la nevera y te propone recetas con guía paso a paso y temporizadores.

Demo pública: https://gastromind.vercel.app

## Estado

Demo pública funcional **sin clave de IA ni coste**: un motor local de recetas ordena propuestas según los ingredientes elegidos. La arquitectura (`src/lib/ai.ts`) está preparada para conectar un proveedor de IA real cuando se configure `AI_API_KEY`, manteniendo el motor local como fallback.

## Funcionalidad actual

- Landing con misión nevera: 31 ingredientes por categorías, con buscador.
- Catálogo de 20 recetas variadas (desayuno, comida, cena, postre y snack).
- Filtros por tiempo máximo, dificultad, tipo de comida y preferencias (vegetariano, vegano, sin gluten, saludable, picante).
- Detalle de coincidencias e ingredientes que faltan, con aviso si tienes todo.
- Lista de la compra de lo que falta, con copiar y compartir.
- Favoritos e historial de recetas cocinadas guardados en `localStorage`.
- Modo cocina paso a paso con barra de progreso y temporizadores funcionales (iniciar, pausar, reiniciar, +1 min).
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
- Modo cocina a pantalla completa y avisos sonoros del temporizador.
- Cantidades y raciones ajustables en la lista de la compra.
