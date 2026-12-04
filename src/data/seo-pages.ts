import { OG } from '../lib/og';

export type PageSeo = {
  title: string;
  description: string;
  canonical: string;
  image: string;
  ogTitle: string;
  ogDescription: string;
  ogImageAlt: string;
  /** Název webu v og:site_name. Podstránky berou výchozí hodnotu ve SEO.astro. */
  siteName?: string;
};

/** Finální SEO + sociální metadata — přesně dle zadání (sekce 2 + 4). */
export const seoPages = {
  home: {
    siteName: 'REAMAR Agentura pro kupující',
    title: 'Agentura pro kupující | Novostavby Praha | REAMAR',
    description:
      'Zastupujeme kupující novostaveb v Praze a okolí. Vybíráme vhodné byty z celého trhu, zpřístupňujeme neveřejné předprodeje a vyjednáváme s developery.',
    canonical: '/',
    image: OG.uvod,
    ogTitle: 'Agentura pro kupující | Novostavby Praha | REAMAR',
    ogDescription:
      'Zastupujeme kupující novostaveb v Praze a okolí. Vybíráme vhodné byty z celého trhu, zpřístupňujeme neveřejné předprodeje a vyjednáváme s developery.',
    ogImageAlt: 'REAMAR — Agentura pro kupující, náhled pro sdílení',
  },
  bydleni: {
    title: 'Vlastní bydlení v novostavbě v Praze | REAMAR',
    description:
      'Hledáte novostavbu pro vlastní bydlení? Porovnáme projekty v Praze a okolí, vybereme vhodné byty a při jednání s developerem hájíme vaše zájmy.',
    canonical: '/bydleni',
    image: OG.bydleni,
    ogTitle: 'Nové bydlení. Někdo na vaší straně.',
    ogDescription:
      'Pomáháme porovnat novostavby a hájíme vaše zájmy při jednání s developerem.',
    ogImageAlt: 'REAMAR — Bydlení, náhled pro sdílení',
  },
  investice: {
    title: 'Investice do novostaveb v Praze | REAMAR',
    description:
      'Investujete do bytu v novostavbě? Sledujeme ceny, dispozice i předprodeje a pomáháme vám porovnat projekty. S developery jednáme na vaší straně.',
    canonical: '/investice',
    image: OG.investice,
    ogTitle: 'Investice začíná srovnáním trhu.',
    ogDescription:
      'Ceny, předprodeje a výběr investičních bytů. Developerské know-how na vaší straně.',
    ogImageAlt: 'REAMAR — Investice, náhled pro sdílení',
  },
  oNas: {
    title: 'Novostavby známe z druhé strany stolu | REAMAR',
    description:
      'Známe více než 200 developerských projektů z pohledu prodeje. Dnes zkušenosti z druhé strany stolu využíváme při zastupování kupujících novostaveb.',
    canonical: '/o-nas',
    image: OG.oNas,
    ogTitle: 'Novostavby známe z druhé strany stolu.',
    ogDescription:
      'Zkušenosti z více než 200 developerských projektů. Dnes je využíváme pro kupující.',
    ogImageAlt: 'REAMAR — O nás, náhled pro sdílení',
  },
  konzultace: {
    title: 'Konzultace | REAMAR',
    description:
      'Probereme vaše představy, podíváme se na možnosti na trhu a představíme vám formy naší spolupráce.',
    canonical: '/konzultace',
    image: OG.sluzby,
    ogTitle: 'Dobrý nákup začíná správným rozhovorem.',
    ogDescription:
      'Nezávazná konzultace k nákupu novostavby. Ozveme se do 24 hodin.',
    ogImageAlt: 'REAMAR — Konzultace k nákupu novostavby, náhled pro sdílení',
  },
  portal: {
    title: 'Klientský portál pro kupující novostaveb | REAMAR',
    description:
      'Ceny, nabídky a srovnání developerských projektů na jednom místě. Podívejte se, jak náš klientský portál pomáhá při výběru novostavby v Praze.',
    canonical: '/klientsky-portal',
    image: OG.coDelame,
    ogTitle: 'Trh novostaveb tak, jak ho vidíme my.',
    ogDescription:
      'Klientský portál pro lepší přehled o nabídkách, cenách a srovnání projektů.',
    ogImageAlt: 'REAMAR — Klientský portál, náhled pro sdílení',
  },
  agent: {
    title: 'Agent pro kupující | Jan Vitvera | REAMAR',
    description:
      'Jan Vitvera ukazuje developerský trh z druhé strany stolu. Příběhy z nákupů novostaveb, zkušenosti z praxe a videa od Agentury pro kupující.',
    canonical: '/agent-pro-kupujici',
    image: OG.coDelame,
    ogTitle: 'Agent pro kupující. Jan Vitvera.',
    ogDescription:
      'Příběhy a zkušenosti z developerského trhu, tentokrát z pohledu kupujícího.',
    ogImageAlt: 'Jan Vitvera — Agent pro kupující, náhled pro sdílení',
  },
  pribehy: {
    title: 'Příběhy z trhu | REAMAR',
    description:
      'Co se skutečně řeší při nákupu novostavby? Příběhy, rozhovory a zkušenosti z pražského developerského trhu. Videa a články Agentury pro kupující.',
    canonical: '/pribehy-z-trhu/',
    image: OG.pribehy,
    ogTitle: 'Příběhy z trhu. Novostavby bez filtru.',
    ogDescription: 'Videa a příběhy z praxe Agentury pro kupující.',
    ogImageAlt: 'REAMAR — Příběhy z trhu, náhled pro sdílení',
  },
  kontakt: {
    title: 'Kontakt | REAMAR',
    description:
      'Hledáte nové bydlení nebo investiční byt? Napište nám, co hledáte. Probereme vaše zadání a možnosti zastupování při nákupu novostavby v Praze a okolí.',
    canonical: '/kontakt',
    image: OG.uvod,
    ogTitle: 'Pojďme probrat, co hledáte.',
    ogDescription: 'Agentura pro kupující novostaveb. Napište nám své zadání.',
    ogImageAlt: 'REAMAR — Kontakt, náhled pro sdílení',
  },
} as const satisfies Record<string, PageSeo>;
