import { anthropic } from "@ai-sdk/anthropic";
import { google } from "@ai-sdk/google";
import {
  APICallError,
  convertToModelMessages,
  createUIMessageStreamResponse,
  RetryError,
  streamText,
  toUIMessageStream,
  wrapLanguageModel,
  type LanguageModel,
  type UIMessage,
} from "ai";
import { chatErrors, chatInstructions } from "@/lib/chat-context";
import { defaultLocale, hasLocale, type Locale } from "@/lib/i18n";

const MAX_MESSAGES = 12;
const MAX_CHARS = 600;

// Errores pasajeros del proveedor: saturación, límite de uso o caída momentánea.
const TRANSIENT = new Set([408, 429, 500, 502, 503, 504]);

function statusOf(error: unknown): number | undefined {
  const err = RetryError.isInstance(error) ? error.lastError : error;
  return APICallError.isInstance(err) ? err.statusCode : undefined;
}

/**
 * Si el modelo principal está saturado, la misma pregunta va al modelo de respaldo.
 * El cambio ocurre antes de que llegue el primer texto, así que no se mezclan respuestas.
 */
type ProviderModel = ReturnType<typeof google> | ReturnType<typeof anthropic>;

function withFallback(
  primary: ProviderModel,
  backup: ProviderModel,
): LanguageModel {
  return wrapLanguageModel({
    model: primary,
    middleware: {
      specificationVersion: "v4",
      wrapStream: async ({ doStream, params }) => {
        try {
          return await doStream();
        } catch (error) {
          const status = statusOf(error);
          if (status === undefined || !TRANSIENT.has(status)) throw error;
          console.warn(
            `[chat] Modelo principal no disponible (${status}). Uso el de respaldo: ${backup.modelId}`,
          );
          return backup.doStream(params);
        }
      },
    },
  });
}

// AI_PROVIDER=google (por defecto) o anthropic. AI_MODEL y AI_FALLBACK_MODEL permiten cambiar los modelos.
function getModel(
  locale: Locale,
): { model: LanguageModel } | { error: string } {
  const errors = chatErrors(locale);
  const provider = process.env.AI_PROVIDER ?? "google";
  if (provider === "anthropic") {
    if (!process.env.ANTHROPIC_API_KEY)
      return { error: errors.missingKey("ANTHROPIC_API_KEY") };
    const primary = anthropic(process.env.AI_MODEL ?? "claude-haiku-5-5");
    const fallback = anthropic(
      process.env.AI_FALLBACK_MODEL ?? "claude-haiku-4-5",
    );
    return { model: withFallback(primary, fallback) };
  }
  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY)
    return { error: errors.missingKey("GOOGLE_GENERATIVE_AI_API_KEY") };
  const primary = google(process.env.AI_MODEL ?? "gemini-flash-latest");
  const fallback = google(
    process.env.AI_FALLBACK_MODEL ?? "gemini-flash-lite-latest",
  );
  return { model: withFallback(primary, fallback) };
}

/** Mensaje para la persona que usa el chat, en el idioma de la página. El detalle técnico queda en la terminal. */
function friendlyError(error: unknown, locale: Locale): string {
  console.error("[chat]", error);
  const errors = chatErrors(locale);
  const status = statusOf(error);
  if (status === 429 || status === 502 || status === 503 || status === 504)
    return errors.busy;
  if (status === 401 || status === 403) return errors.auth;
  if (status === 404) return errors.model;
  return errors.generic;
}

export async function POST(req: Request) {
  const body: { messages: UIMessage[]; lang?: string } = await req.json();
  const locale: Locale =
    body.lang && hasLocale(body.lang) ? body.lang : defaultLocale;
  const errors = chatErrors(locale);

  const selected = getModel(locale);
  if ("error" in selected) {
    return Response.json({ error: selected.error }, { status: 500 });
  }

  // Límites simples para que una demo pública no se use de más.
  const recent = body.messages.slice(-MAX_MESSAGES);
  const last = recent.at(-1);
  const lastText =
    last?.parts.map((p) => (p.type === "text" ? p.text : "")).join("") ?? "";
  if (lastText.length > MAX_CHARS) {
    return Response.json({ error: errors.tooLong(MAX_CHARS) }, { status: 400 });
  }

  const result = streamText({
    model: selected.model,
    instructions: chatInstructions(locale),
    messages: await convertToModelMessages(recent),
    temperature: 0.2,
    maxOutputTokens: 600,
    maxRetries: 1, // con el respaldo alcanza; más reintentos solo hacen esperar
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      onError: (error) => friendlyError(error, locale),
    }),
  });
}
