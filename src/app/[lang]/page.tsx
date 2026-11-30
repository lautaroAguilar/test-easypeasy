import AskChat from "@/components/AskChat";
import ArticleActions from "@/components/article/ArticleActions";
import Toc, { type TocItem } from "@/components/article/Toc";
import { ChatUIProvider } from "@/components/chat/ChatContext";
import FeverChart from "@/components/FeverChart";
import LangSwitch from "@/components/LangSwitch";
import Story from "@/components/Story";
import {
  MOMENT_IDS,
  POINTS,
  readMinutes,
  SERIES,
  SUMMARY,
  dayLabel,
  points,
  signedPct,
} from "@/lib/story";
import { getDictionary } from "./dictionaries";

const AUTHOR = {
  name: "Lautaro Aramis",
  initials: "LA",
  url: "https://www.linkedin.com/in/lautaroaramis",
};

// Mismo orden que method.sources en los diccionarios.
const SOURCE_URLS = [
  "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-11272026-nid27112026/",
  "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvda-20261111.htm",
  "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nvda-20261122.htm",
  "https://www.timesfreepress.com/news/2026/nov/20/sp-500-sinks-3-7-and-nasdaq-composite-goes-negative-for-the-year-as-tech-sell-off-worsens/",
  "https://www.advisor.ca/economy/economic-indicators/fed-minutes-point-to-need-for-higher-interest-rates/",
  "https://www.stlpr.org/npr/2026-11-19/investors-scramble-for-a-piece-of-ai-giant-anthropic-in-blockbuster-ipo",
];

const ROW_KEYS = ["nas", "sp", "dow", "rut"] as const;
const ROW_NAMES: Record<(typeof ROW_KEYS)[number], string> = {
  nas: "Nasdaq",
  sp: "S&P 500",
  dow: "Dow Jones",
  rut: "Russell 2000",
};

function Avatar({ size }: { size: "sm" | "lg" }) {
  return (
    <span className={`avatar avatar-${size}`} aria-hidden>
      {AUTHOR.initials}
    </span>
  );
}

export default async function Home() {
  const { locale, t } = await getDictionary();

  const toc: TocItem[] = [
    { id: "inicio", label: t.toc.intro },
    ...MOMENT_IDS.map((id) => ({ id, label: t.moments[id].title })),
    { id: "como-termino", label: t.outcome.title },
    { id: "fuentes", label: t.method.title },
  ];

  const minutes = readMinutes([
    t.intro.lede,
    t.intro.howTo,
    ...MOMENT_IDS.flatMap((id) => {
      const m = t.moments[id];
      return [m.title, m.what, m.why, m.extra ?? ""];
    }),
    t.outcome.lead,
    t.outcome.lesson,
    t.method.body,
  ]);

  return (
    <ChatUIProvider>
      <div className="layout">
        <aside className="author" aria-label={t.author.asideLabel}>
          <div className="author-inner">
            <Avatar size="lg" />
            <p className="author-name">{AUTHOR.name}</p>
            <p className="author-bio">{t.author.bio}</p>
            <a
              className="author-link"
              href={AUTHOR.url}
              target="_blank"
              rel="noreferrer"
            >
              {t.author.link}
            </a>
          </div>
        </aside>

        <main className="article-wrap">
          <article className="article">
            <div className="article-top">
              <ul className="tags" aria-label={t.tagsLabel}>
                {t.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <LangSwitch current={locale} t={t.langSwitch} />
            </div>

            <h1>{t.title}</h1>
            <p className="subtitle">{t.subtitle}</p>

            <div className="byline">
              <Avatar size="sm" />
              <span className="byline-name">{AUTHOR.name}</span>
              <a
                className="byline-follow"
                href={AUTHOR.url}
                target="_blank"
                rel="noreferrer"
              >
                {t.byline.follow}
              </a>
              <span className="byline-meta">
                {minutes} {t.byline.readTime}, {t.byline.published}
              </span>
            </div>

            <ArticleActions t={t.actions} />

            <section id="inicio" className="intro" aria-label={t.intro.label}>
              <p className="lede">{t.intro.lede}</p>
              <p>{t.intro.howTo}</p>

              <figure className="figure">
                <ul className="legend">
                  {SERIES.map((s) => (
                    <li key={s.key}>
                      <span
                        className="legend-key"
                        style={{ background: s.color }}
                        aria-hidden
                      />
                      <span className="legend-name">{s.name}</span>
                      <span className="legend-plain">{t.series[s.key]}</span>
                    </li>
                  ))}
                </ul>
                <div className="chart-box">
                  <FeverChart
                    activeRange={null}
                    locale={locale}
                    labels={t.chart}
                  />
                </div>
                <figcaption>{t.intro.caption}</figcaption>
              </figure>
            </section>

            <Story t={t} locale={locale} />

            <section id="como-termino" aria-labelledby="como-termino-title">
              <h2 id="como-termino-title">{t.outcome.title}</h2>
              <p>{t.outcome.lead}</p>
              <div className="table-wrap">
                <table className="data-table">
                  <caption className="sr-only">
                    {t.outcome.tableCaption}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">{t.outcome.cols.index}</th>
                      <th scope="col">{t.outcome.cols.drop}</th>
                      <th scope="col">{t.outcome.cols.rebound}</th>
                      <th scope="col">{t.outcome.cols.total}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROW_KEYS.map((key) => (
                      <tr key={key}>
                        <th scope="row">
                          {ROW_NAMES[key]}
                          <span className="row-note">
                            {t.outcome.rows[key]}
                          </span>
                        </th>
                        <td>
                          {signedPct(SUMMARY.caida_12_al_20_pct[key], locale)}
                        </td>
                        <td>
                          {signedPct(SUMMARY.rebote_20_al_27_pct[key], locale)}
                        </td>
                        <td className="total">
                          {signedPct(SUMMARY.total_12_al_27_pct[key], locale)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>{t.outcome.lesson}</p>

              <details className="raw">
                <summary>{t.outcome.daily}</summary>
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th scope="col">{t.outcome.dayCol}</th>
                        <th scope="col">S&amp;P 500</th>
                        <th scope="col">Nasdaq</th>
                        <th scope="col">Dow Jones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {POINTS.map((p) => {
                        const d = dayLabel(p.date, locale);
                        return (
                          <tr key={p.date}>
                            <th scope="row">
                              {d.weekday} {d.label}
                              {p.halfDay ? ` (${t.chart.halfDay})` : ""}
                            </th>
                            <td>{points(p.close.sp, locale)}</td>
                            <td>{points(p.close.nas, locale)}</td>
                            <td>{points(p.close.dow, locale)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="small">{t.outcome.holiday}</p>
              </details>
            </section>

            <section id="fuentes" aria-labelledby="fuentes-title">
              <h2 id="fuentes-title">{t.method.title}</h2>
              <p>{t.method.body}</p>
              <p>{t.method.excludedIntro}</p>
              <ul>
                {t.method.excluded.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
              <ul className="sources">
                {t.method.sources.map((label, i) => (
                  <li key={SOURCE_URLS[i]}>
                    <a href={SOURCE_URLS[i]} target="_blank" rel="noreferrer">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="disclaimer">{t.method.disclaimer}</p>
            </section>

            <ArticleActions t={t.actions} />
          </article>
        </main>

        <aside className="toc-wrap">
          <Toc items={toc} label={t.toc.label} />
        </aside>
      </div>

      <AskChat locale={locale} t={t.chat} />
    </ChatUIProvider>
  );
}
