import type {
  Project,
  ProjectGroupMeta,
  ProjectLocale,
  ProjectsUiCopy,
} from "@/types/project"

function bannerImage(
  slug: string,
  alt: Record<ProjectLocale, string>,
  priority = false
): Project["images"][number] {
  return {
    src: `/images/projects/${slug}-cover.png`,
    kind: "screenshot",
    priority,
    alt,
  }
}

function screenImage(
  slug: string,
  index: string,
  alt: Record<ProjectLocale, string>,
  kind: Project["images"][number]["kind"] = "screenshot",
  ext: "png" | "jpg" = "png"
): Project["images"][number] {
  return {
    src: `/images/projects/${slug}-screen-${index}.${ext}`,
    kind,
    alt,
  }
}

export const projectGroups: ProjectGroupMeta[] = [
  {
    id: "selected-builds",
    index: "01",
    translations: {
      en: {
        title: "SELECTED BUILDS",
        description:
          "The projects with the most context, delivery or unfinished ambition.",
      },
      pt: {
        title: "SELECTED BUILDS",
        description:
          "Os projetos com mais contexto, entrega ou ambição ainda em aberto.",
      },
      de: {
        title: "SELECTED BUILDS",
        description:
          "Die Projekte mit dem meisten Kontext, der klarsten Umsetzung oder offener Ambition.",
      },
    },
  },
  {
    id: "built-for-real-people",
    index: "02",
    translations: {
      en: {
        title: "BUILT FOR REAL PEOPLE",
        description:
          "Small and practical things made for actual people and businesses.",
      },
      pt: {
        title: "BUILT FOR REAL PEOPLE",
        description:
          "Coisas pequenas e práticas feitas para pessoas e negócios reais.",
      },
      de: {
        title: "BUILT FOR REAL PEOPLE",
        description:
          "Kleine, praktische Dinge für echte Menschen und Unternehmen.",
      },
    },
  },
  {
    id: "experiments-and-ideas",
    index: "03",
    translations: {
      en: {
        title: "EXPERIMENTS & IDEAS",
        description:
          "Things built to test an idea, learn a system or follow curiosity.",
      },
      pt: {
        title: "EXPERIMENTS & IDEAS",
        description:
          "Coisas feitas para testar uma ideia, aprender um sistema ou seguir a curiosidade.",
      },
      de: {
        title: "EXPERIMENTS & IDEAS",
        description:
          "Dinge, die gebaut wurden, um eine Idee zu testen, ein System zu lernen oder Neugier zu folgen.",
      },
    },
  },
]

export const projectsUiCopy: Record<ProjectLocale, ProjectsUiCopy> = {
  en: {
    pageLabel: "PROJECTS",
    pageTitle: "PROJECTS",
    pageIntro: "Things I built, tested, delivered\nand sometimes left behind.",
    languageLabel: "Language",
    openProject: "Open project",
    archiveLink: "View archive",
    backToProjects: "Back to projects",
    visitWebsite: "Visit website",
    viewRepository: "Repository",
    whatWasIt: "What was it?",
    whatIBuilt: "What I built",
    theBuild: "The build",
    openImage: "View image",
    closeImage: "Close",
    statusHeading: "Status",
    factsHeading: "Facts",
    factYear: "Year",
    factType: "Type",
    factStatus: "Status",
    factLink: "Link",
    previousProject: "Previous project",
    nextProject: "Next project",
    projectPosition: (index, total) =>
      `${String(index).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
    statusLabels: {
      live: "LIVE",
      "still-developing": "STILL DEVELOPING",
      "in-use": "IN USE",
      delivered: "DELIVERED",
      paused: "PAUSED",
      archived: "ARCHIVED",
      prototype: "PROTOTYPE",
      unclassified: "UNCLASSIFIED",
    },
  },
  pt: {
    pageLabel: "PROJETOS",
    pageTitle: "PROJETOS",
    pageIntro:
      "Coisas que construí, testei, entreguei\ne por vezes deixei para trás.",
    languageLabel: "Idioma",
    openProject: "Abrir projeto",
    archiveLink: "Ver arquivo",
    backToProjects: "Voltar aos projetos",
    visitWebsite: "Visitar website",
    viewRepository: "Repositório",
    whatWasIt: "O que foi?",
    whatIBuilt: "O que construí",
    theBuild: "O build",
    openImage: "Ver imagem",
    closeImage: "Fechar",
    statusHeading: "Estado",
    factsHeading: "Factos",
    factYear: "Ano",
    factType: "Tipo",
    factStatus: "Estado",
    factLink: "Link",
    previousProject: "Projeto anterior",
    nextProject: "Projeto seguinte",
    projectPosition: (index, total) =>
      `${String(index).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
    statusLabels: {
      live: "LIVE",
      "still-developing": "AINDA EM DESENVOLVIMENTO",
      "in-use": "EM USO",
      delivered: "ENTREGUE",
      paused: "EM PAUSA",
      archived: "ARQUIVADO",
      prototype: "PROTÓTIPO",
      unclassified: "NÃO CLASSIFICADO",
    },
  },
  de: {
    pageLabel: "PROJEKTE",
    pageTitle: "PROJEKTE",
    pageIntro:
      "Dinge, die ich gebaut, getestet, geliefert\nund manchmal zurückgelassen habe.",
    languageLabel: "Sprache",
    openProject: "Projekt öffnen",
    archiveLink: "Archiv ansehen",
    backToProjects: "Zurück zu Projekten",
    visitWebsite: "Website besuchen",
    viewRepository: "Repository",
    whatWasIt: "Was war es?",
    whatIBuilt: "Was ich gebaut habe",
    theBuild: "Der Build",
    openImage: "Bild ansehen",
    closeImage: "Schließen",
    statusHeading: "Status",
    factsHeading: "Fakten",
    factYear: "Jahr",
    factType: "Typ",
    factStatus: "Status",
    factLink: "Link",
    previousProject: "Vorheriges Projekt",
    nextProject: "Nächstes Projekt",
    projectPosition: (index, total) =>
      `${String(index).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
    statusLabels: {
      live: "LIVE",
      "still-developing": "NOCH IN ENTWICKLUNG",
      "in-use": "IN VERWENDUNG",
      delivered: "GELIEFERT",
      paused: "PAUSIERT",
      archived: "ARCHIVIERT",
      prototype: "PROTOTYP",
      unclassified: "UNKLASIFIZIERT",
    },
  },
}

export const projects: Project[] = [
  {
    id: "coinheads-gallery",
    slug: "coinheads-gallery",
    order: 1,
    year: "2024",
    group: "selected-builds",
    status: "archived",
    primaryType: "PAID COMMUNITY PROJECT",
    repositoryUrl: "https://github.com/wilmarputz/coinheadsgallery",
    timelineId: "crypto-coinheads",
    hasDetailPage: true,
    visual: {
      size: "large",
      background: "black",
      imagePlacement: "center",
      accent: "download",
    },
    images: [
      bannerImage("coinheads-gallery", {
        en: "Coinheads banner with pixel coin mark on a blue background",
        pt: "Banner Coinheads com moeda em pixel art sobre fundo azul",
        de: "Coinheads-Banner mit Pixel-Münze auf blauem Hintergrund",
      }),
      screenImage("coinheads-gallery", "01", {
        en: "Coinheads Gallery grid of pixel avatars with orange filter sidebar",
        pt: "Grelha Coinheads Gallery com avatares em pixel e barra de filtros laranja",
        de: "Coinheads-Gallery-Raster mit Pixel-Avataren und oranger Filterleiste",
      }),
      screenImage("coinheads-gallery", "02", {
        en: "Coinheads detail modal showing a selected PFP with download actions",
        pt: "Modal de detalhe Coinheads com PFP selecionada e ações de download",
        de: "Coinheads-Detailmodal mit ausgewähltem PFP und Download-Aktionen",
      }),
    ],
    translations: {
      en: {
        title: "Coinheads Gallery",
        shortDescription:
          "My first paid project: a digital gallery for the 5,555 Coinheads collection.",
        intro:
          "A community gallery where people could explore the collection and download high-resolution PFPs.",
        whatWasIt:
          "Coinheads Gallery was built for the Yield Hackers community.\n\nIt gave people a simple place to browse all 5,555 Coinheads and download profile pictures in high resolution.",
        whatIBuilt: [
          "A browseable digital gallery for the full Coinheads collection.",
          "A way for users to access high-resolution PFP downloads.",
          "A community-facing website built around a specific collection and its members.",
        ],
        statusNote:
          "Archived. The gallery is no longer active, but the collection still exists.",
      },
      pt: {
        title: "Coinheads Gallery",
        shortDescription:
          "O meu primeiro projeto pago: uma galeria digital para a coleção de 5.555 Coinheads.",
        intro:
          "Uma galeria para a comunidade explorar a coleção e descarregar PFPs em alta resolução.",
        whatWasIt:
          "Coinheads Gallery foi criada para a comunidade Yield Hackers.\n\nDava às pessoas um lugar simples para explorar todos os 5.555 Coinheads e descarregar fotos de perfil em alta resolução.",
        whatIBuilt: [
          "Uma galeria digital navegável para toda a coleção Coinheads.",
          "Uma forma de os utilizadores descarregarem PFPs em alta resolução.",
          "Um website voltado para uma comunidade e uma coleção específicas.",
        ],
        statusNote:
          "Arquivado. A galeria já não está ativa, mas a coleção continua a existir.",
      },
      de: {
        title: "Coinheads Gallery",
        shortDescription:
          "Mein erstes bezahltes Projekt: eine digitale Galerie für die 5.555 Coinheads-Kollektion.",
        intro:
          "Eine Community-Galerie zum Entdecken der Kollektion und zum Herunterladen von PFPs in hoher Auflösung.",
        whatWasIt:
          "Coinheads Gallery wurde für die Yield-Hackers-Community gebaut.\n\nSie bot einen einfachen Ort, um alle 5.555 Coinheads zu entdecken und Profilbilder in hoher Auflösung herunterzuladen.",
        whatIBuilt: [
          "Eine durchsuchbare digitale Galerie für die gesamte Coinheads-Kollektion.",
          "Eine Möglichkeit für Nutzer, PFPs in hoher Auflösung herunterzuladen.",
          "Eine Website für eine konkrete Community und Kollektion.",
        ],
        statusNote:
          "Archiviert. Die Galerie ist nicht mehr aktiv, aber die Kollektion existiert weiterhin.",
      },
    },
  },
  {
    id: "sweet-apllo",
    slug: "sweet-apllo",
    order: 2,
    year: "2025",
    group: "selected-builds",
    status: "live",
    primaryType: "CLIENT LANDING PAGE",
    repositoryUrl: "https://github.com/wilmarputz/apllo-orders",
    externalUrl: "https://www.sweetapllo.com/",
    timelineId: "sportsbuddy-small-builds",
    hasDetailPage: true,
    visual: {
      size: "large",
      background: "orange",
      imagePlacement: "right",
      accent: "order-card",
    },
    images: [
      bannerImage("sweet-apllo", {
        en: "Sweet Apllo brand banner with striped apple mark and wordmark",
        pt: "Banner da marca Sweet Apllo com maçã às faixas e logótipo",
        de: "Sweet Apllo Markenbanner mit gestreiftem Apfel und Wortmarke",
      }),
      screenImage("sweet-apllo", "01", {
        en: "Sweet Apllo hero with The Original Glazed Apple product shot",
        pt: "Hero Sweet Apllo com produto The Original Glazed Apple",
        de: "Sweet Apllo Hero mit The Original Glazed Apple Produktfoto",
      }),
      screenImage("sweet-apllo", "02", {
        en: "Sweet Apllo WhatsApp delivery dialog for placing an order",
        pt: "Dialogo de entrega WhatsApp Sweet Apllo para fazer pedido",
        de: "Sweet Apllo WhatsApp-Lieferdialog zum Bestellen",
      }),
      screenImage("sweet-apllo", "03", {
        en: "Sweet Apllo partnerships contact form on a deep red background",
        pt: "Formulário de parcerias Sweet Apllo em fundo vermelho",
        de: "Sweet Apllo Partnerschaftsformular auf tiefrotem Hintergrund",
      }),
    ],
    translations: {
      en: {
        title: "Sweet Apllo",
        shortDescription:
          "A live ordering landing page for a Portugal-based candy-apple business.",
        intro:
          "A simple commercial flow built around how the business actually receives orders.",
        whatWasIt:
          "Sweet Apllo is a landing page created for a candy-apple business in Portugal.\n\nThe goal was to present the products clearly and make it easier for customers to start an order.",
        whatIBuilt: [
          "A product-focused landing page.",
          "An order-request form.",
          "Paths that direct customers to WhatsApp or food-delivery apps to complete their order.",
        ],
        statusNote: "Live.",
      },
      pt: {
        title: "Sweet Apllo",
        shortDescription:
          "Uma landing page ativa de pedidos para um negócio de maçãs do amor em Portugal.",
        intro:
          "Um fluxo comercial simples, construído em torno da forma como o negócio realmente recebe pedidos.",
        whatWasIt:
          "Sweet Apllo é uma landing page criada para um negócio de maçãs do amor em Portugal.\n\nO objetivo era apresentar os produtos com clareza e facilitar o início de uma encomenda.",
        whatIBuilt: [
          "Uma landing page focada nos produtos.",
          "Um formulário de pedido.",
          "Caminhos que direcionam os clientes para WhatsApp ou aplicações de entrega para concluir a encomenda.",
        ],
        statusNote: "Ativo.",
      },
      de: {
        title: "Sweet Apllo",
        shortDescription:
          "Eine aktive Bestell-Landingpage für ein kandiertes-Apfel-Geschäft in Portugal.",
        intro:
          "Ein einfacher kommerzieller Ablauf, der darauf basiert, wie das Geschäft Bestellungen tatsächlich entgegennimmt.",
        whatWasIt:
          "Sweet Apllo ist eine Landingpage für ein Geschäft mit kandierten Äpfeln in Portugal.\n\nDas Ziel war, die Produkte klar zu präsentieren und den Start einer Bestellung einfacher zu machen.",
        whatIBuilt: [
          "Eine produktorientierte Landingpage.",
          "Ein Formular für Bestellanfragen.",
          "Wege, die Kunden zu WhatsApp oder Essensliefer-Apps weiterleiten, um ihre Bestellung abzuschließen.",
        ],
        statusNote: "Live.",
      },
    },
  },
  {
    id: "bulls",
    slug: "bulls",
    order: 3,
    year: "2024",
    group: "experiments-and-ideas",
    status: "archived",
    primaryType: "TOKEN LAUNCH PAGE",
    repositoryUrl: "https://github.com/wilmarputz/bullstoken",
    timelineId: "crypto-coinheads",
    hasDetailPage: true,
    visual: {
      size: "large",
      background: "black",
      imagePlacement: "left",
      accent: "token",
    },
    images: [
      bannerImage("bulls", {
        en: "Bullstoken banner with bull mascot and $BULLS wordmark",
        pt: "Banner Bullstoken com mascote de touro e logótipo $BULLS",
        de: "Bullstoken-Banner mit Stier-Maskottchen und $BULLS-Schriftzug",
      }),
      screenImage("bulls", "01", {
        en: "$BULLS launch page hero with mascot and PRESALE call to action",
        pt: "Hero da página $BULLS com mascote e call to action PRESALE",
        de: "$BULLS-Launchseite mit Maskottchen und PRESALE-Call-to-Action",
      }),
    ],
    translations: {
      en: {
        title: "$BULLS",
        shortDescription: "A launch page for a token created on Base.",
        intro:
          "A small exploration of digital launches, community-facing pages and online identity.",
        whatWasIt:
          "$BULLS was a webpage created for the launch of a token on Base, an Ethereum Layer 2 network.\n\nIt was part of a period of exploring crypto communities and how new digital projects introduce themselves online.",
        whatIBuilt: [
          "A launch-oriented webpage.",
          "A visual home for the token project.",
          "A simple public-facing page for early community attention.",
        ],
        statusNote:
          "Archived. This page is presented as part of the project archive, not as investment information.",
      },
      pt: {
        title: "$BULLS",
        shortDescription:
          "Uma página de lançamento para um token criado na Base.",
        intro:
          "Uma pequena exploração de lançamentos digitais, páginas voltadas à comunidade e identidade online.",
        whatWasIt:
          "$BULLS foi uma webpage criada para o lançamento de um token na Base, uma rede Layer 2 do Ethereum.\n\nFez parte de um período de exploração de comunidades crypto e de como novos projetos digitais se apresentam online.",
        whatIBuilt: [
          "Uma webpage orientada para lançamento.",
          "Uma casa visual para o projeto do token.",
          "Uma página pública simples para a atenção inicial da comunidade.",
        ],
        statusNote:
          "Arquivado. Esta página faz parte do arquivo de projetos e não representa informação de investimento.",
      },
      de: {
        title: "$BULLS",
        shortDescription: "Eine Launch-Seite für einen Token auf Base.",
        intro:
          "Eine kleine Erkundung digitaler Launches, Community-orientierter Seiten und Online-Identität.",
        whatWasIt:
          "$BULLS war eine Webseite für den Launch eines Tokens auf Base, einem Ethereum-Layer-2-Netzwerk.\n\nEs war Teil einer Phase, in der ich Krypto-Communities und die Art erkundete, wie sich neue digitale Projekte online vorstellen.",
        whatIBuilt: [
          "Eine auf den Launch ausgerichtete Webseite.",
          "Ein visuelles Zuhause für das Token-Projekt.",
          "Eine einfache öffentliche Seite für die erste Aufmerksamkeit der Community.",
        ],
        statusNote:
          "Archiviert. Diese Seite ist Teil des Projektarchivs und keine Anlageinformation.",
      },
    },
  },
  {
    id: "neptune-developments",
    slug: "neptune-developments",
    order: 4,
    year: "2025",
    group: "selected-builds",
    status: "live",
    primaryType: "CLIENT WEBSITE",
    repositoryUrl: "https://github.com/wilmarputz/neptune",
    externalUrl: "https://neptune-developments.com/",
    timelineId: "still-in-motion",
    hasDetailPage: true,
    visual: {
      size: "large",
      background: "off-white",
      imagePlacement: "full",
      accent: "grid",
    },
    images: [
      bannerImage("neptune-developments", {
        en: "Neptune Developments logo banner on a dark blue background",
        pt: "Banner do logótipo Neptune Developments em fundo azul escuro",
        de: "Neptune Developments Logo-Banner auf dunkelblauem Hintergrund",
      }),
      screenImage("neptune-developments", "01", {
        en: "Neptune Developments homepage hero over a coastal landscape",
        pt: "Hero da homepage Neptune Developments sobre paisagem costeira",
        de: "Neptune Developments Homepage-Hero über einer Küstenlandschaft",
      }),
      screenImage("neptune-developments", "02", {
        en: "Neptune projects index with Bellamary and other developments listed",
        pt: "Índice de projetos Neptune com Bellamary e outros empreendimentos",
        de: "Neptune-Projektindex mit Bellamary und weiteren Developments",
      }),
      screenImage("neptune-developments", "03", {
        en: "Bellamary project detail page with about copy, facts and location map",
        pt: "Página de detalhe Bellamary com texto, factos e mapa de localização",
        de: "Bellamary-Detailseite mit Beschreibung, Fakten und Standortkarte",
      }),
    ],
    translations: {
      en: {
        title: "Neptune Developments",
        shortDescription: "A live website for a civil construction company.",
        intro:
          "Built to present current and future developments and create clear paths to contact.",
        whatWasIt:
          "Neptune Developments is a website created for a civil construction company.\n\nThe client already had the graphic material. I independently developed and delivered the website to present ongoing and future projects and make contact easier for interested visitors.",
        whatIBuilt: [
          "The website implementation and delivery.",
          "Pages to present current and future developments.",
          "Clear contact paths for potential clients and interested visitors.",
        ],
        statusNote: "Live.",
      },
      pt: {
        title: "Neptune Developments",
        shortDescription:
          "Um website ativo para uma empresa de construção civil.",
        intro:
          "Criado para apresentar projetos atuais e futuros e abrir caminhos claros de contacto.",
        whatWasIt:
          "Neptune Developments é um website criado para uma empresa de construção civil.\n\nO cliente já tinha o material gráfico. Desenvolvi e entreguei o website de forma independente para apresentar projetos em curso e futuros e facilitar o contacto de pessoas interessadas.",
        whatIBuilt: [
          "A implementação e entrega do website.",
          "Páginas para apresentar projetos atuais e futuros.",
          "Caminhos claros de contacto para potenciais clientes e interessados.",
        ],
        statusNote: "Ativo.",
      },
      de: {
        title: "Neptune Developments",
        shortDescription: "Eine aktive Website für ein Bauunternehmen.",
        intro:
          "Erstellt, um aktuelle und zukünftige Projekte zu präsentieren und klare Kontaktwege zu schaffen.",
        whatWasIt:
          "Neptune Developments ist eine Website für ein Bauunternehmen.\n\nDer Kunde hatte bereits das grafische Material. Ich entwickelte und lieferte die Website selbstständig, um laufende und zukünftige Projekte zu präsentieren und Interessierten die Kontaktaufnahme zu erleichtern.",
        whatIBuilt: [
          "Die Umsetzung und Auslieferung der Website.",
          "Seiten zur Präsentation aktueller und zukünftiger Projekte.",
          "Klare Kontaktwege für potenzielle Kunden und Interessierte.",
        ],
        statusNote: "Live.",
      },
    },
  },
  {
    id: "runes-forecast",
    slug: "runes-forecast",
    order: 5,
    year: "2024",
    group: "experiments-and-ideas",
    status: "archived",
    primaryType: "CRYPTO PORTFOLIO SIMULATOR",
    repositoryUrl: "https://github.com/wilmarputz/RunesForecast",
    timelineId: "crypto-coinheads",
    hasDetailPage: true,
    visual: {
      size: "standard",
      background: "off-white",
      imagePlacement: "right",
      accent: "grid",
    },
    images: [
      bannerImage("runes-forecast", {
        en: "Runes Forecast banner with metallic triquetra mark",
        pt: "Banner Runes Forecast com símbolo triquetra metálico",
        de: "Runes Forecast Banner mit metallischem Triquetra-Zeichen",
      }),
      screenImage(
        "runes-forecast",
        "01",
        {
          en: "Runes Forecast wallet search result showing BITXRUNESDEFI metrics",
          pt: "Resultado de pesquisa Runes Forecast com métricas BITXRUNESDEFI",
          de: "Runes Forecast Wallet-Suche mit BITXRUNESDEFI-Kennzahlen",
        },
        "mobile-screenshot"
      ),
      screenImage(
        "runes-forecast",
        "02",
        {
          en: "Runes Forecast price change simulator with +400% projected result",
          pt: "Simulador de variação de preço Runes Forecast com resultado +400%",
          de: "Runes Forecast Preisänderungs-Simulator mit +400% Ergebnis",
        },
        "mobile-screenshot"
      ),
      screenImage("runes-forecast", "03", {
        en: "Runes Forecast desktop view with wallet holdings cards",
        pt: "Vista desktop Runes Forecast com cartões de holdings da wallet",
        de: "Runes Forecast Desktop-Ansicht mit Wallet-Holdings-Karten",
      }),
      screenImage("runes-forecast", "04", {
        en: "Runes Forecast desktop simulation modal with price change results",
        pt: "Modal de simulação desktop Runes Forecast com resultados de preço",
        de: "Runes Forecast Desktop-Simulationsmodal mit Preisänderungsergebnissen",
      }),
    ],
    translations: {
      en: {
        title: "Runes Forecast",
        shortDescription:
          "A small tool for simulating how a crypto portfolio could change.",
        intro:
          "Built to make hypothetical portfolio scenarios easier to visualise.",
        whatWasIt:
          "Runes Forecast was an experiment for simulating how a crypto portfolio might change as individual assets appreciated.\n\nIt was built to turn a hypothetical scenario into something easier to see and compare.",
        whatIBuilt: [
          "A portfolio-scenario simulator.",
          "Inputs for exploring different asset-appreciation assumptions.",
          "A visual way to compare possible changes in a portfolio.",
        ],
        statusNote: "Archived. It was an experiment, not financial advice.",
      },
      pt: {
        title: "Runes Forecast",
        shortDescription:
          "Uma pequena ferramenta para simular como um portfólio crypto poderia variar.",
        intro:
          "Criada para tornar cenários hipotéticos de portfólio mais fáceis de visualizar.",
        whatWasIt:
          "Runes Forecast foi um experimento para simular como um portfólio crypto poderia mudar com a valorização de determinados ativos.\n\nFoi criada para transformar um cenário hipotético em algo mais fácil de ver e comparar.",
        whatIBuilt: [
          "Um simulador de cenários de portfólio.",
          "Inputs para explorar diferentes hipóteses de valorização de ativos.",
          "Uma forma visual de comparar possíveis mudanças num portfólio.",
        ],
        statusNote:
          "Arquivado. Foi um experimento, não aconselhamento financeiro.",
      },
      de: {
        title: "Runes Forecast",
        shortDescription:
          "Ein kleines Tool zur Simulation möglicher Veränderungen eines Krypto-Portfolios.",
        intro:
          "Erstellt, um hypothetische Portfolio-Szenarien leichter sichtbar zu machen.",
        whatWasIt:
          "Runes Forecast war ein Experiment zur Simulation, wie sich ein Krypto-Portfolio verändern könnte, wenn einzelne Assets an Wert gewinnen.\n\nEs wurde gebaut, um ein hypothetisches Szenario leichter sichtbar und vergleichbar zu machen.",
        whatIBuilt: [
          "Einen Simulator für Portfolio-Szenarien.",
          "Eingaben zum Erkunden verschiedener Annahmen zur Wertsteigerung von Assets.",
          "Eine visuelle Möglichkeit, mögliche Veränderungen eines Portfolios zu vergleichen.",
        ],
        statusNote:
          "Archiviert. Es war ein Experiment und keine Finanzberatung.",
      },
    },
  },
  {
    id: "m3x",
    slug: "m3x",
    order: 6,
    year: "2024–2026",
    group: "built-for-real-people",
    status: "archived",
    primaryType: "CLIENT LANDING PAGE",
    repositoryUrl: "https://github.com/wilmarputz/m3x",
    timelineId: "sportsbuddy-small-builds",
    hasDetailPage: true,
    visual: {
      size: "standard",
      background: "black",
      imagePlacement: "right",
      accent: "order",
    },
    images: [
      bannerImage("m3x", {
        en: "M3X logo banner with Est. 2021 and Experiência Mexicana on purple",
        pt: "Banner do logótipo M3X com Est. 2021 e Experiência Mexicana em roxo",
        de: "M3X Logo-Banner mit Est. 2021 und Experiência Mexicana auf Lila",
      }),
      screenImage(
        "m3x",
        "01",
        {
          en: "M3X homepage hero with taco photography and Experiência Mexicana branding",
          pt: "Hero da homepage M3X com fotografia de taco e branding Experiência Mexicana",
          de: "M3X Homepage-Hero mit Taco-Fotografie und Experiência-Mexicana-Branding",
        },
        "screenshot",
        "jpg"
      ),
      screenImage(
        "m3x",
        "02",
        {
          en: "M3X dishes gallery modal with a grid of Mexican food photography",
          pt: "Modal de pratos M3X com grelha de fotografia de comida mexicana",
          de: "M3X Gerichte-Modal mit Raster mexikanischer Food-Fotografie",
        },
        "screenshot",
        "jpg"
      ),
    ],
    translations: {
      en: {
        title: "M3X",
        shortDescription: "A landing-page project for a food-business client.",
        intro:
          "One of several smaller commercial builds made while learning by shipping.",
        whatWasIt:
          "M3X was a separate landing-page project for a food-business client.\n\nIt came from a period of building smaller commercial websites and testing different ways to present products, food and local business identity online.",
        whatIBuilt: [
          "A landing-page structure for a food-related business.",
          "A visual framework for presenting products and local identity.",
          "A practical small-business web build.",
        ],
        statusNote: "Archived.",
      },
      pt: {
        title: "M3X",
        shortDescription:
          "Um projeto de landing page para um cliente do setor alimentar.",
        intro:
          "Um de vários pequenos projetos comerciais feitos enquanto aprendia a construir e entregar.",
        whatWasIt:
          "M3X foi um projeto separado de landing page para um cliente do setor alimentar.\n\nNasceu num período em que construía websites comerciais menores e testava formas diferentes de apresentar produtos, comida e identidade de negócios locais online.",
        whatIBuilt: [
          "Uma estrutura de landing page para um negócio ligado ao setor alimentar.",
          "Uma base visual para apresentar produtos e identidade local.",
          "Um pequeno projeto web prático para negócio.",
        ],
        statusNote: "Arquivado.",
      },
      de: {
        title: "M3X",
        shortDescription:
          "Ein Landingpage-Projekt für einen Kunden aus dem Gastronomiebereich.",
        intro:
          "Eines von mehreren kleineren kommerziellen Projekten, die beim Lernen durch Bauen und Ausliefern entstanden.",
        whatWasIt:
          "M3X war ein separates Landingpage-Projekt für einen Kunden aus dem Gastronomiebereich.\n\nEs entstand in einer Phase, in der ich kleinere kommerzielle Websites baute und verschiedene Wege testete, Produkte, Essen und lokale Unternehmensidentität online zu präsentieren.",
        whatIBuilt: [
          "Eine Landingpage-Struktur für ein Unternehmen aus dem Lebensmittelbereich.",
          "Einen visuellen Rahmen zur Präsentation von Produkten und lokaler Identität.",
          "Ein praktisches kleines Webprojekt für ein Unternehmen.",
        ],
        statusNote: "Archiviert.",
      },
    },
  },
  {
    id: "royal-dough",
    slug: "royal-dough",
    order: 7,
    year: "2025",
    group: "built-for-real-people",
    status: "archived",
    primaryType: "CLIENT LANDING PAGE",
    repositoryUrl: "https://github.com/wilmarputz/royalDough",
    timelineId: "sportsbuddy-small-builds",
    hasDetailPage: true,
    visual: {
      size: "standard",
      background: "orange",
      imagePlacement: "left",
      accent: "menu",
    },
    images: [
      bannerImage("royal-dough", {
        en: "Royal Dough banner with crowned doughnut logo on pink",
        pt: "Banner Royal Dough com donut coroado sobre fundo rosa",
        de: "Royal Dough Banner mit bekröntem Donut-Logo auf Pink",
      }),
      screenImage(
        "royal-dough",
        "01",
        {
          en: "Royal Dough hero with branded wordmark over doughnut photography",
          pt: "Hero Royal Dough com logótipo sobre fotografia de doughnuts",
          de: "Royal Dough Hero mit Wordmark über Donut-Fotografie",
        },
        "screenshot",
        "jpg"
      ),
      screenImage("royal-dough", "02", {
        en: "Royal Dough order popup with Bolt Food, Uber Eats and Glovo options",
        pt: "Popup de pedido Royal Dough com Bolt Food, Uber Eats e Glovo",
        de: "Royal Dough Bestell-Popup mit Bolt Food, Uber Eats und Glovo",
      }),
      screenImage("royal-dough", "03", {
        en: "Royal Dough about section with artisanal doughnut feature banner",
        pt: "Secção sobre Royal Dough com banner de doughnuts artesanais",
        de: "Royal Dough About-Bereich mit Banner für handgemachte Donuts",
      }),
    ],
    translations: {
      en: {
        title: "Royal Dough",
        shortDescription: "A landing-page project for a food-business client.",
        intro:
          "A small commercial website built around food, product presentation and local identity.",
        whatWasIt:
          "Royal Dough was a landing-page project for a food-business client.\n\nIt was part of a period of making practical websites for smaller businesses and learning how products, menus and contact information should work together online.",
        whatIBuilt: [
          "A landing-page structure for a food-business context.",
          "A practical presentation layer for products and business information.",
          "A small commercial web build.",
        ],
        statusNote: "Archived.",
      },
      pt: {
        title: "Royal Dough",
        shortDescription:
          "Um projeto de landing page para um cliente do setor alimentar.",
        intro:
          "Um pequeno website comercial criado em torno de comida, apresentação de produto e identidade local.",
        whatWasIt:
          "Royal Dough foi um projeto de landing page para um cliente do setor alimentar.\n\nFez parte de um período em que construía websites práticos para negócios menores e aprendia como produtos, menus e informações de contacto deveriam funcionar juntos online.",
        whatIBuilt: [
          "Uma estrutura de landing page para um contexto de negócio alimentar.",
          "Uma camada prática de apresentação para produtos e informações do negócio.",
          "Um pequeno projeto web comercial.",
        ],
        statusNote: "Arquivado.",
      },
      de: {
        title: "Royal Dough",
        shortDescription:
          "Ein Landingpage-Projekt für einen Kunden aus dem Gastronomiebereich.",
        intro:
          "Eine kleine kommerzielle Website rund um Essen, Produktpräsentation und lokale Identität.",
        whatWasIt:
          "Royal Dough war ein Landingpage-Projekt für einen Kunden aus dem Gastronomiebereich.\n\nEs war Teil einer Phase, in der ich praktische Websites für kleinere Unternehmen baute und lernte, wie Produkte, Menüs und Kontaktinformationen online zusammenwirken sollten.",
        whatIBuilt: [
          "Eine Landingpage-Struktur für einen Gastronomiekontext.",
          "Eine praktische Präsentationsebene für Produkte und Unternehmensinformationen.",
          "Ein kleines kommerzielles Webprojekt.",
        ],
        statusNote: "Archiviert.",
      },
    },
  },
  {
    id: "sportsbuddy",
    slug: "sportsbuddy",
    order: 8,
    year: "2023",
    group: "experiments-and-ideas",
    status: "archived",
    primaryType: "BOOTCAMP PROJECT",
    timelineId: "sportsbuddy-small-builds",
    hasDetailPage: true,
    visual: {
      size: "standard",
      background: "off-white",
      imagePlacement: "left",
      accent: "route",
    },
    images: [
      bannerImage("sportsbuddy", {
        en: "SportsBuddy banner with dumbbell icon on dark blue",
        pt: "Banner SportsBuddy com ícone de haltere em azul escuro",
        de: "SportsBuddy-Banner mit Hantel-Icon auf Dunkelblau",
      }),
    ],
    translations: {
      en: {
        title: "SportsBuddy",
        shortDescription:
          "My first product idea for finding people to train with.",
        intro:
          "A first attempt at turning a simple social problem into a product.",
        whatWasIt:
          "SportsBuddy was my final project at Le Wagon.\n\nIt was an app concept for finding friends and arranging workouts together. The starting point was simple: sometimes the barrier to exercise is not the training itself, but having no one to go with.",
        whatIBuilt: [
          "A product concept for finding training partners.",
          "A first app-focused attempt to solve a social exercise problem.",
          "A final bootcamp project presented at the end of Le Wagon.",
        ],
        statusNote: "Archived. It was a final project, not a live platform.",
      },
      pt: {
        title: "SportsBuddy",
        shortDescription:
          "A minha primeira ideia de produto para encontrar pessoas com quem treinar.",
        intro:
          "Uma primeira tentativa de transformar um problema social simples num produto.",
        whatWasIt:
          "SportsBuddy foi o meu projeto final na Le Wagon.\n\nEra um conceito de aplicação para encontrar amigos e combinar treinos. O ponto de partida era simples: às vezes, a barreira para fazer exercício não é o treino em si, mas não ter ninguém com quem ir.",
        whatIBuilt: [
          "Um conceito de produto para encontrar parceiros de treino.",
          "Uma primeira tentativa focada em aplicação para resolver um problema social ligado ao exercício.",
          "Um projeto final de bootcamp apresentado no fim da Le Wagon.",
        ],
        statusNote:
          "Arquivado. Foi um projeto final, não uma plataforma ativa.",
      },
      de: {
        title: "SportsBuddy",
        shortDescription:
          "Meine erste Produktidee, um Trainingspartner zu finden.",
        intro:
          "Ein erster Versuch, ein einfaches soziales Problem in ein Produkt zu verwandeln.",
        whatWasIt:
          "SportsBuddy war mein Abschlussprojekt bei Le Wagon.\n\nEs war ein App-Konzept, um Freunde zu finden und gemeinsame Trainingseinheiten zu organisieren. Der Ausgangspunkt war einfach: Manchmal ist nicht das Training selbst die Hürde, sondern niemanden zu haben, mit dem man gehen kann.",
        whatIBuilt: [
          "Ein Produktkonzept zum Finden von Trainingspartnern.",
          "Einen ersten App-orientierten Versuch, ein soziales Problem rund um Bewegung zu lösen.",
          "Ein Bootcamp-Abschlussprojekt, das am Ende von Le Wagon präsentiert wurde.",
        ],
        statusNote:
          "Archiviert. Es war ein Abschlussprojekt und keine aktive Plattform.",
      },
    },
  },
  {
    id: "hosty",
    slug: "hosty",
    order: 9,
    year: "2025",
    group: "selected-builds",
    status: "paused",
    primaryType: "VIRTUAL CONCIERGE CONCEPT",
    repositoryUrl: "https://github.com/wilmarputz/HostySite",
    repositoryUrls: [
      "https://github.com/wilmarputz/HostWiseSite",
      "https://github.com/wilmarputz/HostWiseBot",
      "https://github.com/wilmarputz/HostySite",
      "https://github.com/wilmarputz/HostyBot",
    ],
    timelineId: "sportsbuddy-small-builds",
    hasDetailPage: true,
    visual: {
      size: "large",
      background: "orange",
      imagePlacement: "left",
      accent: "map-pin",
    },
    images: [
      bannerImage("hosty", {
        en: "Hosty banner with backpack mark and Virtual Concierge tagline",
        pt: "Banner Hosty com mochila e tagline Virtual Concierge",
        de: "Hosty-Banner mit Rucksack-Marke und Virtual Concierge Tagline",
      }),
      screenImage(
        "hosty",
        "01",
        {
          en: "Hosty landing hero with virtual concierge phone mockup",
          pt: "Hero da landing Hosty com mockup de telemóvel do concierge virtual",
          de: "Hosty Landing-Hero mit Virtual-Concierge-Handy-Mockup",
        },
        "screenshot",
        "jpg"
      ),
      screenImage("hosty", "02", {
        en: "Hosty exclusive features grid for guest experience tools",
        pt: "Grelha de recursos exclusivos Hosty para experiência de hóspedes",
        de: "Hosty Feature-Raster für Tools zur Gästeerfahrung",
      }),
      screenImage("hosty", "03", {
        en: "Hosty WhatsApp concierge chat answering a hotel parking question",
        pt: "Chat WhatsApp do Hosty a responder sobre estacionamento do hotel",
        de: "Hosty WhatsApp-Concierge-Chat zur Frage nach Hotelparkplätzen",
      }),
    ],
    translations: {
      en: {
        title: "Hosty",
        shortDescription:
          "A virtual concierge concept for accommodation and hotels.",
        intro:
          "An attempt to connect guest questions, maps, WhatsApp and AI-generated replies in one practical flow.",
        whatWasIt:
          "Hosty was my attempt to build a virtual concierge for local accommodation and hotels.\n\nThe idea connected a website, WhatsApp-based conversations, Google Maps and an LLM-powered response layer. Using DeepSeek, the system could identify relevant words and guest questions, then generate practical replies.",
        whatIBuilt: [
          "A website for the hospitality concept.",
          "WhatsApp-based conversational flows.",
          "Google Maps-related guest information.",
          "An LLM-powered response layer using DeepSeek.",
        ],
        statusNote:
          "Paused. The original version was lost, part of it was rebuilt, and the working product is no longer functional.",
      },
      pt: {
        title: "Hosty",
        shortDescription:
          "Um conceito de concierge virtual para alojamentos locais e hotéis.",
        intro:
          "Uma tentativa de conectar perguntas de hóspedes, mapas, WhatsApp e respostas geradas por IA num fluxo prático.",
        whatWasIt:
          "Hosty foi a minha tentativa de criar um concierge virtual para alojamentos locais e hotéis.\n\nA ideia conectava um website, conversas via WhatsApp, Google Maps e uma camada de respostas baseada em LLM. Usando DeepSeek, o sistema conseguia identificar palavras relevantes e perguntas de hóspedes para gerar respostas práticas.",
        whatIBuilt: [
          "Um website para o conceito de hospitalidade.",
          "Fluxos de conversa através do WhatsApp.",
          "Informação para hóspedes ligada ao Google Maps.",
          "Uma camada de respostas com LLM usando DeepSeek.",
        ],
        statusNote:
          "Em pausa. A versão original foi perdida, parte dela foi reconstruída e o produto funcional já não está ativo.",
      },
      de: {
        title: "Hosty",
        shortDescription:
          "Ein virtueller Concierge für Ferienunterkünfte und Hotels.",
        intro:
          "Ein Versuch, Gästefragen, Karten, WhatsApp und KI-generierte Antworten in einem praktischen Ablauf zu verbinden.",
        whatWasIt:
          "Hosty war mein Versuch, einen virtuellen Concierge für Ferienunterkünfte und Hotels zu bauen.\n\nDie Idee verband eine Website, WhatsApp-basierte Gespräche, Google Maps und eine LLM-gestützte Antwortschicht. Mit DeepSeek konnte das System relevante Begriffe und Gästefragen erkennen und praktische Antworten erzeugen.",
        whatIBuilt: [
          "Eine Website für das Hospitality-Konzept.",
          "Gesprächsabläufe über WhatsApp.",
          "Google-Maps-bezogene Informationen für Gäste.",
          "Eine LLM-gestützte Antwortschicht mit DeepSeek.",
        ],
        statusNote:
          "Pausiert. Die ursprüngliche Version ging verloren, ein Teil wurde neu aufgebaut und das funktionierende Produkt ist nicht mehr aktiv.",
      },
    },
  },
]

export function getProjectTranslation(
  project: Project,
  locale: ProjectLocale
) {
  return project.translations[locale]
}

export function getProjectsByGroup(group: Project["group"]) {
  return projects
    .filter((project) => project.group === group)
    .sort((a, b) => a.order - b.order)
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getPublicProjects() {
  return [...projects]
    .filter((project) => project.hasDetailPage)
    .sort((a, b) => a.order - b.order)
}

export function getAdjacentProjects(slug: string) {
  const list = getPublicProjects()
  const index = list.findIndex((project) => project.slug === slug)
  if (index < 0) {
    return { previous: null, next: null, index: -1, total: list.length }
  }

  return {
    previous: index > 0 ? list[index - 1] : null,
    next: index < list.length - 1 ? list[index + 1] : null,
    index,
    total: list.length,
  }
}