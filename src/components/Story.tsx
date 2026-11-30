import type { Dictionary } from "@/app/[lang]/dictionaries";
import AskAbout from "@/components/chat/AskAbout";
import FeverChart from "@/components/FeverChart";
import type { Locale } from "@/lib/i18n";
import { MOMENT_IDS, MOMENT_RANGES, SERIES } from "@/lib/story";

/** Los seis momentos de la quincena, cada uno con su tramo del gráfico resaltado. */
export default function Story({
  t,
  locale,
}: {
  t: Dictionary;
  locale: Locale;
}) {
  return (
    <>
      {MOMENT_IDS.map((id) => {
        const m = t.moments[id];
        return (
          <section
            key={id}
            id={id}
            className="moment"
            aria-labelledby={`${id}-title`}
          >
            <h2 id={`${id}-title`}>{m.title}</h2>
            <p className="moment-date">{m.date}</p>

            <figure className="figure figure-mini">
              <ul className="legend legend-mini">
                {SERIES.map((s) => (
                  <li key={s.key}>
                    <span
                      className="legend-key"
                      style={{ background: s.color }}
                      aria-hidden
                    />
                    <span className="legend-name">{s.name}</span>
                  </li>
                ))}
              </ul>
              <div className="chart-box chart-box-mini">
                <FeverChart
                  activeRange={MOMENT_RANGES[id]}
                  endLabels={false}
                  locale={locale}
                  labels={t.chart}
                />
              </div>
              <figcaption>{t.chart.miniCaption}</figcaption>
            </figure>

            <p>{m.what}</p>
            {m.extra && <p>{m.extra}</p>}
            <blockquote>
              <strong>{t.moment.why}</strong> {m.why}
            </blockquote>

            <div className="moment-foot">
              <p className="moment-src">
                {t.moment.sources}: {m.sources.join("; ")}.
              </p>
              <AskAbout question={m.question} label={t.moment.ask} />
            </div>
          </section>
        );
      })}
    </>
  );
}
