import type { MomentId } from "@/lib/story";

const es = {
  meta: {
    title: "Dos semanas de fiebre en la bolsa",
    description:
      "Qué pasó en Wall Street entre el 12 y el 27 de noviembre de 2026, explicado para cualquiera: la renuncia y el regreso del CEO de Nvidia, la caída y el rebote.",
  },
  langSwitch: { label: "Idioma", es: "Español", en: "English" },
  author: {
    bio: "Desarrollador web y diseñador UI/UX. Este análisis lo investigué y construí con Claude.",
    link: "Ver perfil en LinkedIn",
    asideLabel: "Sobre el autor",
  },
  tags: ["Wall Street", "Nvidia", "Inteligencia artificial", "Explicado fácil"],
  tagsLabel: "Temas",
  title: "Dos semanas de fiebre en la bolsa",
  subtitle:
    "Qué pasó en Wall Street entre el 12 y el 27 de noviembre de 2026, contado para quien nunca invirtió.",
  byline: {
    follow: "Seguir",
    readTime: "min de lectura",
    published: "30 de noviembre de 2026",
  },
  actions: {
    label: "Acciones del artículo",
    ask: "Preguntale al análisis",
    share: "Compartir",
    copied: "Link copiado",
  },
  intro: {
    label: "Introducción",
    lede: "Entre el 12 y el 20 de noviembre, la bolsa de Estados Unidos perdió casi un 9%. En los cuatro días hábiles siguientes recuperó más de la mitad. Casi todo giró alrededor de una sola empresa: Nvidia, la que fabrica los chips de la inteligencia artificial.",
    howTo:
      "Para seguir la historia vamos a usar un gráfico que funciona como la planilla de temperatura de un paciente. La línea blanca es la temperatura normal: el nivel de cada índice el 12 de noviembre. Todo lo que queda abajo es plata que se perdió desde ese día.",
    caption:
      "Cuánto se alejó cada índice de su nivel del 12 de noviembre. Pasá el mouse o usá las flechas para ver cada día.",
  },
  series: {
    nas: "El más cargado de tecnológicas.",
    sp: "Las 500 más grandes: el termómetro general.",
    dow: "30 gigantes tradicionales.",
  },
  chart: {
    title: "Variación de los índices desde el 12 de noviembre, en porcentaje",
    desc: "Los tres índices caen hasta el 20 de noviembre (Nasdaq −10,8%, S&P 500 −9,0%, Dow −7,9%), rebotan el 23 y cierran el 27 en Nasdaq −4,9%, S&P 500 −3,9% y Dow −2,9%. Usá las flechas para recorrer los días.",
    baseline: "nivel del 12 de noviembre",
    axis: "Noviembre de 2026, solo días con el mercado abierto",
    halfDay: "media rueda",
    start: "punto de partida",
    miniCaption: "El tramo sombreado son los días de este momento.",
  },
  moment: {
    why: "Por qué importa.",
    sources: "Fuentes",
    ask: "Preguntar sobre esto",
  },
  moments: {
    prologo: {
      title: "El día que renunció la cara de la IA",
      date: "Jueves 12 de noviembre",
      what: "Jensen Huang, cofundador y CEO de Nvidia desde hace 33 años, renunció tras una investigación interna sobre su conducta personal. Asumió como interina la directora financiera, Colette Kress.",
      extra:
        "La acción llegó a caer 14% en el día y terminó recortando la mitad de esa baja.",
      why: "Nvidia fabrica los chips que mueven casi toda la IA y es una de las empresas más grandes de la bolsa. Un 1% de Nvidia mueve al S&P 500 más que casi cualquier otra acción.",
      sources: ["SEC 8-K de Nvidia (11/11)", "AP vía La Nación (12/11)"],
      question:
        "¿Por qué la renuncia de Jensen Huang afectó a todo el mercado?",
    },
    inflacion: {
      title: "Una semana verde con una mala noticia escondida",
      date: "Viernes 13 de noviembre",
      what: "El S&P 500 cerró su primera semana positiva desde octubre (+2,5%), pero el viernes se conoció que los precios mayoristas (PPI) subieron 6,5% interanual, la suba más alta desde noviembre de 2022.",
      extra: null,
      why: "Más inflación significa que la Reserva Federal probablemente suba las tasas, y eso encarece el crédito con el que se construyen los centros de datos de IA.",
      sources: ["AP vía La Nación (13/11)", "AFP vía BSS (13/11)", "IBTimes"],
      question:
        "¿Por qué una suba de los precios mayoristas preocupa a la bolsa?",
    },
    caida: {
      title: "Buenos números, malas caras",
      date: "Del lunes 16 al jueves 19",
      what: "Seis ruedas seguidas de baja, la racha más larga desde 2024. El 17, Nvidia presentó resultados récord y mejoró sus proyecciones, pero la acción terminó cayendo. El directorio dijo que no iba a reincorporar a Huang. El 18, las minutas de la Fed mostraron que casi todos sus miembros esperan subir la tasa en diciembre (el mercado le asignaba casi 95% de probabilidad). El 19, Anthropic (la empresa que hace Claude) salió a la bolsa con la mayor oferta inicial de la historia: precio de US$83, abrió a US$111,50 y cerró a US$97,17. Aun así, ese día el Dow perdió 1.101 puntos y más del 90% de las acciones del S&P 500 cayeron.",
      extra: null,
      why: "Muestra que el problema no eran los resultados de las empresas, sino la duda sobre cuánto más puede durar el boom de la IA con tasas en suba.",
      sources: [
        "AP vía La Nación (16-19/11)",
        "AP vía Advisor.ca (minutas Fed)",
        "NPR / TechRepublic / Neoteo (IPO Anthropic)",
        "SCMP / NPR (directorio de Nvidia)",
      ],
      question: "¿Por qué cayó Nvidia si sus resultados fueron buenos?",
    },
    fondo: {
      title: "Viernes negro (antes del Black Friday)",
      date: "Viernes 20 de noviembre",
      what: "El S&P 500 cayó 3,7% y el Nasdaq 5,3%. Fue la séptima baja seguida. El S&P entró en “corrección” (más de 10% abajo de su récord del 6 de octubre) y el Nasdaq quedó negativo en el año.",
      extra: null,
      why: "Fue la peor semana del S&P en más de 18 meses (−8,6%) y la del Nasdaq (−10%) estuvo cerca de ser la peor desde marzo de 2020.",
      sources: ["AP (Yakima Herald, Times Free Press, NPR Illinois)"],
      question: "¿Qué significa que el S&P 500 entró en corrección?",
    },
    rebote: {
      title: "Vuelve Huang, vuelve el mercado",
      date: "Lunes 23 de noviembre",
      what: "El directorio de Nvidia reincorporó a Jensen Huang como CEO por voto unánime. El S&P 500 subió 4,7% y el Nasdaq 6,5% en un solo día, y se cortó la racha de siete bajas.",
      extra: null,
      why: "Muestra cuánto depende hoy el mercado entero de una sola empresa y de una sola persona.",
      sources: ["SEC 8-K de Nvidia (22-23/11)", "AP vía La Nación (23/11)"],
      question: "¿Por qué subió tanto el mercado cuando volvió Huang?",
    },
    cierre: {
      title: "Vaivén y final feliz (a medias)",
      date: "Del martes 24 al viernes 27",
      what: "El martes y el miércoles la tecnología volvió a caer y Anthropic quedó por debajo de su precio de salida. El miércoles el S&P llegó a perder 3,2% en el día por un dato de inflación y la amenaza de nuevos aranceles, pero lo recuperó casi todo. Tras el feriado, el Black Friday (medio día) cerró con +1,6%. Fue la mejor semana del mercado en más de un año.",
      extra: null,
      why: "Se recuperó más de la mitad de la caída, pero el S&P sigue casi 4% abajo de donde estaba el 12 de noviembre.",
      sources: ["AP vía La Nación (24, 25 y 27/11)", "N Global News (27/11)"],
      question: "¿Cómo terminó la quincena para cada índice?",
    },
  } satisfies Record<MomentId, unknown>,
  outcome: {
    title: "Cómo terminó",
    lead: "El rebote no alcanzó. Los cuatro índices cerraron el 27 de noviembre por debajo de donde estaban el 12, y cuanta más tecnología tiene un índice, más se movió para los dos lados.",
    tableCaption: "Variación porcentual de cada índice en el período",
    cols: {
      index: "Índice",
      drop: "Caída hasta el 20",
      rebound: "Rebote desde el 20",
      total: "Saldo",
    },
    rows: {
      nas: "El más cargado de tecnología",
      sp: "El termómetro general",
      dow: "30 gigantes tradicionales",
      rut: "Empresas más chicas",
    },
    lesson:
      "Lo que deja la quincena: Nvidia presentó resultados récord y su acción igual cayó. El mercado no estaba reaccionando a los números de las empresas, sino a la confianza en el boom de la IA y a la posibilidad de que la Reserva Federal suba las tasas, que hoy están entre 3,75% y 4%.",
    daily: "Ver los cierres día por día",
    dayCol: "Día",
    holiday:
      "El jueves 26 el mercado estuvo cerrado por el Día de Acción de Gracias.",
  },
  method: {
    title: "De dónde salen los datos",
    body: "Los cierres son los que publica Associated Press cada día. Antes de usarlos, un script comprobó que cada cierre menos el anterior da exactamente la variación publicada (40 de 40 coinciden) y que los totales semanales también cuadran. Los hechos sobre Nvidia salen de sus presentaciones ante la SEC.",
    excludedIntro: "Lo que quedó afuera a propósito:",
    excluded: [
      "Que Nvidia cayó cerca de 14% el 20 de noviembre: aparecía en una sola fuente menor (stockinvest.us).",
      "Los ingresos trimestrales de Nvidia (unos US$115.800 millones): solo aparecían en fuentes secundarias.",
      "Muchos resultados de búsqueda eran de noviembre de 2025, de otro año pero con titulares casi iguales. Quedaron todos descartados.",
    ],
    sources: [
      "Associated Press: cierres diarios de los índices (12 al 27 de noviembre)",
      "Nvidia ante la SEC: renuncia de Jensen Huang (8-K, 11 de noviembre)",
      "Nvidia ante la SEC: reincorporación de Jensen Huang (8-K, 22 de noviembre)",
      "AP: el S&P 500 entra en corrección (20 de noviembre)",
      "AP: las minutas de la Fed anticipan una suba de tasas (18 de noviembre)",
      "NPR: la salida a bolsa de Anthropic (19 de noviembre)",
    ],
    disclaimer:
      "Contenido informativo y educativo. No es asesoramiento financiero.",
  },
  toc: { label: "Contenido del artículo", intro: "Cómo leer el gráfico" },
  chat: {
    launcherOpen: "Preguntale al análisis",
    launcherClose: "Cerrar",
    panelLabel: "Chat sobre el análisis",
    title: "Preguntale al análisis",
    subtitle: "Responde solo con los datos de este artículo.",
    close: "Cerrar chat",
    suggestionsIntro: "Probá con alguna de estas o escribí la tuya:",
    suggestions: [
      "¿Por qué Nvidia movió a todo el mercado?",
      "¿Qué es una corrección?",
      "¿Me afecta esto si no invierto?",
      "¿Cuál fue el peor día y por qué?",
    ],
    placeholder: "Por ejemplo: ¿por qué volvió Jensen Huang?",
    inputLabel: "Tu pregunta sobre el análisis",
    footer: "Generado por IA. Puede tener errores.",
    thinking: "Leyendo el análisis…",
    retry: "Reintentar",
    send: "Enviar pregunta",
    stop: "Detener respuesta",
    genericError:
      "No se pudo generar la respuesta. Probá de nuevo en unos segundos.",
  },
};

export default es;
export type Dictionary = typeof es;
