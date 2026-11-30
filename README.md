# Dos semanas de fiebre en la bolsa

Análisis de los movimientos de la bolsa de EE.UU. entre el 12 y el 27 de noviembre de 2026, en formato de
artículo, con un chat flotante para hacerle preguntas mientras leés. Proyecto para entrevista: investigado, verificado y construido con Claude.

## Correr el proyecto

```bash
npm install
cp .env.example .env.local   # en Windows: copy .env.example .env.local
npm run dev
```

Completá `.env.local` con tu API key y abrí http://localhost:3000.

## Idiomas

El sitio está en inglés (`/en`) y español (`/es`). Al entrar a `/`, `src/proxy.ts` redirige según el idioma del
navegador: español si lo prefiere, inglés en cualquier otro caso. El selector EN/ES de arriba del artículo cambia de
idioma en cualquier momento.

- `src/app/[lang]/dictionaries/es.ts` y `en.ts`: todos los textos de la página, del gráfico y del chat. `en.ts` está
  tipado con la forma de `es.ts`, así que si falta una traducción el build falla.
- `src/lib/i18n.ts`: idiomas disponibles y el idioma por defecto.
- Fechas y números se formatean con `Intl` según el idioma (3,7% / 3.7%, "13 nov" / "Nov 13").
- El chat recibe el idioma de la página: responde en el idioma de la pregunta y, si no queda claro, en el de la página.

## Chat

El chat usa el [AI SDK](https://ai-sdk.dev) con componentes de [AI Elements](https://ai-sdk.dev/elements) (basados en shadcn/ui).
Responde solo con el contenido de `src/data/market-data.json`, que va como instrucciones del modelo.

| Variable | Para qué |
| --- | --- |
| `AI_PROVIDER` | `google` (por defecto, gratis para probar) o `anthropic` (Claude) |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Key de Google AI Studio |
| `ANTHROPIC_API_KEY` | Key de Anthropic |
| `AI_MODEL` | Opcional: otro modelo (por defecto `gemini-flash-latest` o `claude-haiku-5-5`) |
| `AI_FALLBACK_MODEL` | Opcional: modelo de respaldo si el principal está saturado (por defecto `gemini-flash-lite-latest` o `claude-haiku-4-5`) |

Si el modelo principal responde que está saturado (error 503 o 429, común en el plan gratuito de Google), la API
reintenta sola con el modelo de respaldo. Si los dos fallan, el chat muestra el motivo y un botón para reintentar;
el detalle técnico queda en la terminal donde corre `npm run dev`.

La consigna pide usar exclusivamente Claude: para la entrega, usá `AI_PROVIDER=anthropic`.

## Estructura

- `src/data/market-data.json`: datos verificados (cierres diarios de AP, momentos, fuentes y lo que se excluyó).
- `src/lib/story.ts`: transforma los datos (variación % contra el 12/11 y tramos de cada momento).
- `src/components/FeverChart.tsx`: gráfico SVG propio, con tooltip, navegación con flechas y tramo resaltado.
- `src/components/Story.tsx`: los seis momentos, cada uno con su tramo del gráfico resaltado.
- `src/app/[lang]/page.tsx` y `layout.tsx`: la página y su layout, uno por idioma.
- `src/app/api/chat/route.ts`: API del chat con streaming. Elige proveedor por variable de entorno.
- `src/lib/chat-context.ts`: instrucciones del asistente (con el artículo en los dos idiomas) y mensajes de error.
- `src/components/AskChat.tsx`: chat flotante (siempre montado, así no se pierde la conversación al cerrarlo).
- `src/components/chat/`: estado compartido del chat y el botón "Preguntar sobre esto" de cada sección.
- `src/components/article/`: índice con la sección activa y la barra de acciones del artículo.
- `src/components/ui` y `src/components/ai-elements`: componentes de shadcn/ui y AI Elements.

## Próximos pasos

- Página "Cómo lo hice con Claude".
