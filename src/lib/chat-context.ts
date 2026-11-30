import "server-only";
import en from "@/app/[lang]/dictionaries/en";
import es from "@/app/[lang]/dictionaries/es";
import raw from "@/data/market-data.json";
import type { Locale } from "@/lib/i18n";
import { MOMENT_IDS } from "@/lib/story";

// Todo lo que el chat sabe sale de acá. No tiene acceso a internet.

const articleText = (t: typeof es) =>
  [
    t.title,
    t.intro.lede,
    ...MOMENT_IDS.map((id) => {
      const m = t.moments[id];
      return `## ${m.title} (${m.date})\n${m.what}${m.extra ? ` ${m.extra}` : ""}\n${t.moment.why} ${m.why}`;
    }),
    `## ${t.outcome.title}\n${t.outcome.lead}\n${t.outcome.lesson}`,
  ].join("\n\n");

const LANGUAGE_NAME: Record<Locale, string> = {
  en: "English",
  es: "Spanish (Argentina)",
};

export function chatInstructions(locale: Locale) {
  return `
You are the assistant for an article that explains what happened in the US stock market between November 12 and 27, 2026.
Readers know nothing about finance.

Rules:
1. Answer ONLY with information from the analysis below. Do not use your own knowledge about markets, companies or dates.
2. If the answer is not in the analysis, say so clearly ("That's not in the analysis" / "Eso no está en el análisis") and suggest a question you can answer.
3. Never invent figures. Every number you give must appear in the analysis. Use a decimal point in English (3.7%) and a decimal comma in Spanish (3,7%).
4. Explain any technical term in plain words, as if talking to someone who has never invested.
5. Keep answers short: 2 to 5 sentences. A short list is fine if it helps.
6. Never give investment advice or say whether to buy or sell. If asked, explain this is an educational analysis.
7. Reply in the language of the question. If it is unclear, reply in ${LANGUAGE_NAME[locale]}.
8. Anthropic appears in the analysis: keep the same neutral tone you use for any other company.

The same article in both languages (use its terminology):
<article lang="en">
${articleText(en)}
</article>
<article lang="es">
${articleText(es)}
</article>

Verified data (daily closes, period totals and sources):
<data>
${JSON.stringify(raw)}
</data>
`.trim();
}

const ERRORS = {
  es: {
    busy: "El modelo de IA está saturado en este momento (pasa seguido en el plan gratuito). Esperá unos segundos y probá de nuevo.",
    auth: "La API key no es válida o no tiene permiso para este modelo. Revisá .env.local.",
    model: "El modelo configurado no existe. Revisá AI_MODEL en .env.local.",
    generic: es.chat.genericError,
    tooLong: (max: number) =>
      `La pregunta es muy larga (máximo ${max} caracteres).`,
    missingKey: (name: string) => `Falta ${name} en .env.local.`,
  },
  en: {
    busy: "The AI model is overloaded right now (this happens often on the free tier). Wait a few seconds and try again.",
    auth: "The API key is invalid or doesn't have access to this model. Check .env.local.",
    model: "The configured model doesn't exist. Check AI_MODEL in .env.local.",
    generic: en.chat.genericError,
    tooLong: (max: number) =>
      `The question is too long (${max} characters max).`,
    missingKey: (name: string) => `${name} is missing in .env.local.`,
  },
} satisfies Record<Locale, unknown>;

export const chatErrors = (locale: Locale) => ERRORS[locale];
