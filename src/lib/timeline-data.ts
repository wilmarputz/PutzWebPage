import type {
  TimelineEntry,
  TimelineLocale,
  TimelineUiCopy,
} from "@/types/timeline"

export const timelineEntries: TimelineEntry[] = [
  {
    id: "leaving-brazil",
    year: "2017",
    order: 1,
    image: "/images/timeline/2017-leaving-brazil.jpg",
    type: "migration",
    translations: {
      pt: {
        period: "2017",
        chapter: "SAINDO DO BRASIL",
        title: "Saí do Brasil aos 18.",
        body: "Em 2017, aos 18 anos, saí do Brasil para vir para a Europa e fui morar em Zurique pela primeira vez. Não era o fim de uma história nem o início de um plano perfeitamente definido. Era a primeira vez que a minha vida mudava de país, de língua e de escala.",
        alt: "Ilustração pixelada de uma viagem do Brasil para Zurique, com o avatar numa plataforma e uma rota entre os dois lugares.",
      },
      en: {
        period: "2017",
        chapter: "LEAVING BRAZIL",
        title: "I left Brazil at eighteen.",
        body: "In 2017, at eighteen, I left Brazil for Europe and moved to Zurich for the first time. It was not the end of one story or the beginning of a perfectly defined plan. It was the first time my life changed country, language and scale.",
        alt: "Pixel-art illustration of a journey from Brazil to Zurich, with the avatar on a platform and a route between both places.",
      },
      de: {
        period: "2017",
        chapter: "BRASILIEN VERLASSEN",
        title: "Mit achtzehn verließ ich Brasilien.",
        body: "2017 verließ ich mit 18 Jahren Brasilien, um nach Europa zu kommen, und zog zum ersten Mal nach Zürich. Es war weder das Ende einer Geschichte noch der Beginn eines perfekt definierten Plans. Zum ersten Mal veränderten sich mein Land, meine Sprache und die Größe meiner Welt.",
        alt: "Pixel-Art-Illustration einer Reise von Brasilien nach Zürich, mit dem Avatar auf einem Bahnsteig und einer Route zwischen beiden Orten.",
      },
    },
  },
  {
    id: "vorarlberg",
    year: "2017–2018",
    order: 2,
    image: "/images/timeline/2017-2018-vorarlberg-work.png",
    type: "work",
    translations: {
      pt: {
        period: "2017–2018",
        chapter: "CRIANDO CASCA",
        title: "Bregenz, Lauterach, o frio e os dias longos.",
        body: "Depois de Zurique, mudei-me para Vorarlberg, onde vive a família austríaca do lado do meu pai. Vivi entre Bregenz e Lauterach, na região do Bodensee. Trabalhei no Freischwimmer, perto da ópera no lago, em dias que chegavam a 10 ou 12 horas. Depois fui para os correios austríacos em Lauterach, entregando cartas importantes e encomendas pela região. Foram os primeiros trabalhos que realmente me deram casca.",
        alt: "Ilustração pixelada dividida entre trabalho num restaurante em Bregenz e entregas nos correios austríacos em Lauterach.",
      },
      en: {
        period: "2017–2018",
        chapter: "THE HARD WAY",
        title: "Bregenz, Lauterach, the cold and the long days.",
        body: "After Zurich, I moved to Vorarlberg, where my father’s Austrian family lives. I lived between Bregenz and Lauterach, in the Bodensee region. I worked at Freischwimmer near the lakeside opera stage, often doing ten- to twelve-hour days. Later, I joined the Austrian Post in Lauterach, delivering important letters and parcels across the area. These were the first jobs that really toughened me up.",
        alt: "Pixel-art illustration split between restaurant work in Bregenz and Austrian Post deliveries in Lauterach.",
      },
      de: {
        period: "2017–2018",
        chapter: "DER HARTE WEG",
        title: "Bregenz, Lauterach, die Kälte und die langen Tage.",
        body: "Nach Zürich zog ich nach Vorarlberg, wo die österreichische Familie meines Vaters lebt. Ich lebte zwischen Bregenz und Lauterach in der Bodensee-Region. Im Freischwimmer, nahe der Seebühne, arbeitete ich oft zehn bis zwölf Stunden am Tag. Später arbeitete ich bei der Österreichischen Post in Lauterach und lieferte wichtige Briefe und Pakete in der Region aus. Das waren die ersten Jobs, die mir wirklich Härte gegeben haben.",
        alt: "Geteilte Pixel-Art-Illustration mit Restaurantarbeit in Bregenz und Zustellungen der Österreichischen Post in Lauterach.",
      },
    },
  },
  {
    id: "international-relations",
    year: "2018–2019",
    order: 3,
    image: "/images/timeline/2018-2019-international-relations.png",
    type: "education",
    translations: {
      pt: {
        period: "2018–2019",
        chapter: "APRENDENDO O MUNDO",
        title: "Portugal, Relações Internacionais e novos pontos de vista.",
        body: "Em 2018, mudei-me para Portugal para estudar Relações Internacionais, por interesse em história, geografia, geopolítica e conflitos de interesse. O plano era concluir a licenciatura, fazer um MBA e trabalhar numa multinacional. Em 2019, tornei-me presidente do Núcleo de Relações Internacionais — o primeiro brasileiro a assumir esse cargo na universidade. Organizámos eventos, palestras, seminários e debates para abrir espaço a mais perspetivas.",
        alt: "Ilustração pixelada de uma sala universitária de debate com mapas, estudantes e o avatar junto a um microfone.",
      },
      en: {
        period: "2018–2019",
        chapter: "LEARNING THE WORLD",
        title: "Portugal, International Relations and new perspectives.",
        body: "In 2018, I moved to Portugal to study International Relations, drawn by history, geography, geopolitics and conflicts of interest. The plan was to finish the degree, pursue an MBA and work for a multinational company. In 2019, I became president of the International Relations student association — the first Brazilian to hold that role at my university. We organised events, talks, seminars and debates to make room for more perspectives.",
        alt: "Pixel-art illustration of a university debate room with maps, students and the avatar beside a microphone.",
      },
      de: {
        period: "2018–2019",
        chapter: "DIE WELT VERSTEHEN",
        title: "Portugal, Internationale Beziehungen und neue Perspektiven.",
        body: "2018 zog ich nach Portugal, um Internationale Beziehungen zu studieren. Geschichte, Geografie, Geopolitik und Interessenkonflikte hatten mich schon immer interessiert. Der Plan war, das Studium abzuschließen, einen MBA zu machen und in einem multinationalen Unternehmen zu arbeiten. 2019 wurde ich als erster Brasilianer Präsident der Studierendenvertretung für Internationale Beziehungen an meiner Universität. Wir organisierten Veranstaltungen, Vorträge, Seminare und Debatten, um Raum für mehr Perspektiven zu schaffen.",
        alt: "Pixel-Art-Illustration eines universitären Debattenraums mit Karten, Studierenden und dem Avatar neben einem Mikrofon.",
      },
    },
  },
  {
    id: "theo",
    year: "2019",
    order: 4,
    image: "/images/timeline/2019-theo.png",
    type: "startup",
    translations: {
      pt: {
        period: "2019",
        chapter: "A PRIMEIRA STARTUP",
        title: "A primeira vez que tentei construir um negócio.",
        body: "Em 2019, fundei em Portugal a THEO, uma startup de mobilidade sustentável. A ideia era recompensar utilizadores de veículos sem emissão de carbono por reduzirem a sua pegada ambiental. O projeto não avançou por falta de investimento, mas foi a primeira vez que vivi o mundo empresarial pelo lado de dentro: ideia, proposta, limitações e tentativa.",
        alt: "Ilustração pixelada de mobilidade sustentável, com o avatar junto a um veículo urbano e a um painel de rotas.",
      },
      en: {
        period: "2019",
        chapter: "THE FIRST STARTUP",
        title: "The first time I tried to build a business.",
        body: "In 2019, I founded THEO in Portugal, a sustainable mobility startup. The idea was to reward people using non-emitting vehicles for reducing their environmental footprint. The project did not move forward because investment did not arrive, but it was my first experience of business from the inside: an idea, a proposition, constraints and an attempt.",
        alt: "Pixel-art illustration of sustainable mobility, with the avatar beside an urban vehicle and a route panel.",
      },
      de: {
        period: "2019",
        chapter: "DAS ERSTE STARTUP",
        title: "Das erste Mal, dass ich versuchte, ein Unternehmen aufzubauen.",
        body: "2019 gründete ich in Portugal THEO, ein Startup für nachhaltige Mobilität. Die Idee war, Menschen mit emissionsfreien Fahrzeugen dafür zu belohnen, dass sie ihren ökologischen Fußabdruck verringern. Das Projekt wurde wegen fehlender Investitionen nicht weitergeführt, aber es war meine erste Erfahrung mit der Unternehmenswelt von innen: Idee, Konzept, Grenzen und Versuch.",
        alt: "Pixel-Art-Illustration nachhaltiger Mobilität mit dem Avatar neben einem Stadtfahrzeug und einer Routentafel.",
      },
    },
  },
  {
    id: "pandemic-pause",
    year: "2020",
    order: 5,
    image: "/images/timeline/2020-pandemic-pause.png",
    type: "transition",
    translations: {
      pt: {
        period: "2020",
        chapter: "A PAUSA",
        title: "A vida passou para dentro de uma tela.",
        body: "A pandemia começou em março de 2020. As aulas passaram para o online; vieram as máscaras, as vacinas, a distância e uma rotina muito mais limitada. Muita coisa ficou suspensa, mas o tempo continuou a andar.",
        alt: "Ilustração pixelada de um quarto escuro com o avatar diante de uma aula online, uma máscara e uma cidade vazia pela janela.",
      },
      en: {
        period: "2020",
        chapter: "THE PAUSE",
        title: "Life moved inside a screen.",
        body: "The pandemic began in March 2020. Classes moved online; masks, vaccines, distance and a much more limited routine followed. Many things felt suspended, but time kept moving.",
        alt: "Pixel-art illustration of a dark room with the avatar in front of an online class, a face mask and an empty city outside the window.",
      },
      de: {
        period: "2020",
        chapter: "DIE PAUSE",
        title: "Das Leben verlagerte sich auf einen Bildschirm.",
        body: "Im März 2020 begann die Pandemie. Der Unterricht wurde online abgehalten; Masken, Impfungen, Abstand und ein viel eingeschränkterer Alltag folgten. Vieles fühlte sich angehalten an, aber die Zeit lief weiter.",
        alt: "Pixel-Art-Illustration eines dunklen Zimmers mit dem Avatar vor Online-Unterricht, einer Maske und einer leeren Stadt vor dem Fenster.",
      },
    },
  },
  {
    id: "degree-zurich-packages",
    year: "2021–2022",
    order: 6,
    image: "/images/timeline/2021-2022-zurich-packages.png",
    type: "work",
    translations: {
      pt: {
        period: "2021–2022",
        chapter: "UM DIPLOMA E MUITAS CAIXAS",
        title: "Formatura, Zurique outra vez e encomendas demais.",
        body: "Formei-me em Relações Internacionais a meio de 2021 e, no fim do mesmo ano, voltei a morar em Zurique. Em outubro, comecei a trabalhar nos correios de Zurique, aproveitando a experiência que já tinha tido nos correios austríacos. Desta vez, eram sobretudo encomendas, não cartas: um trabalho pesado, financeiramente compensador e uma aula prática sobre o quanto as pessoas em Zurique compram online.",
        alt: "Ilustração pixelada com o avatar a equilibrar uma pilha de encomendas num carrinho, com Zurique ao fundo.",
      },
      en: {
        period: "2021–2022",
        chapter: "A DEGREE AND A LOT OF BOXES",
        title: "Graduation, Zurich again and too many parcels.",
        body: "I completed my International Relations degree in the middle of 2021 and moved back to Zurich later that year. In October, I started working for the Zurich post office, building on my earlier experience with the Austrian Post. This time it was mostly parcels, not letters: demanding work, financially rewarding, and a practical lesson in how much people in Zurich order online.",
        alt: "Pixel-art illustration of the avatar balancing a tall stack of parcels on a cart, with Zurich in the background.",
      },
      de: {
        period: "2021–2022",
        chapter: "EIN ABSCHLUSS UND VIELE PAKETE",
        title: "Abschluss, wieder Zürich und zu viele Pakete.",
        body: "Mitte 2021 schloss ich mein Studium der Internationalen Beziehungen ab und zog später im selben Jahr wieder nach Zürich. Im Oktober begann ich bei der Post in Zürich zu arbeiten, aufbauend auf meiner Erfahrung bei der Österreichischen Post. Dieses Mal ging es vor allem um Pakete, nicht um Briefe: körperlich anspruchsvoll, finanziell lohnend und eine praktische Lektion darin, wie viel Menschen in Zürich online bestellen.",
        alt: "Pixel-Art-Illustration des Avatars mit einem hohen Stapel Pakete auf einem Wagen, Zürich im Hintergrund.",
      },
    },
  },
  {
    id: "trust-safety",
    year: "2022–2023",
    order: 7,
    image: "/images/timeline/2022-2023-trust-safety.png",
    type: "work",
    translations: {
      pt: {
        period: "2022–2023",
        chapter: "DENTRO DAS PLATAFORMAS",
        title: "Regras, decisões e sistemas grandes.",
        body: "No fim de 2022, voltei para Portugal, onde tinha criado vínculos e queria viver de forma mais estável. O alemão abriu-me uma oportunidade em Trust & Safety, Content Analysis e Content Review. Passei a analisar conteúdos para grandes plataformas tecnológicas e a avaliar se podiam ou não permanecer nelas. Foi um período de perceber melhor como regras, compliance e processos funcionam dentro de empresas grandes.",
        alt: "Ilustração pixelada do avatar diante de monitores com painéis abstratos de revisão, filtros e decisões.",
      },
      en: {
        period: "2022–2023",
        chapter: "INSIDE THE PLATFORMS",
        title: "Rules, decisions and large systems.",
        body: "At the end of 2022, I returned to Portugal, where I had built strong ties and wanted to create a more stable life. German opened an opportunity in Trust & Safety, Content Analysis and Content Review. I reviewed content for large technology platforms and assessed whether it could remain on them. It was a period of understanding how rules, compliance and processes work inside large companies.",
        alt: "Pixel-art illustration of the avatar in front of monitors with abstract review panels, filters and decisions.",
      },
      de: {
        period: "2022–2023",
        chapter: "INNERHALB DER PLATTFORMEN",
        title: "Regeln, Entscheidungen und große Systeme.",
        body: "Ende 2022 kehrte ich nach Portugal zurück, wo ich starke Bindungen aufgebaut hatte und ein stabileres Leben führen wollte. Deutsch eröffnete mir eine Möglichkeit in Trust & Safety, Content Analysis und Content Review. Ich prüfte Inhalte für große Technologieplattformen und bewertete, ob sie dort bleiben durften. Es war eine Zeit, in der ich besser verstand, wie Regeln, Compliance und Prozesse in großen Unternehmen funktionieren.",
        alt: "Pixel-Art-Illustration des Avatars vor Monitoren mit abstrakten Prüfpaneelen, Filtern und Entscheidungen.",
      },
    },
  },
  {
    id: "learning-to-build",
    year: "2023",
    order: 8,
    image: "/images/timeline/2023-learning-to-build.png",
    type: "education",
    translations: {
      pt: {
        period: "2023",
        chapter: "APRENDENDO A CONSTRUIR",
        title: "Queria dar asas à imaginação.",
        body: "Em 2023, entrei no bootcamp intensivo de programação da Le Wagon. Sempre gostei de informática, games e tecnologia — durante muito tempo, era a pessoa que a família chamava quando precisava resolver algo técnico. Durante três meses, estudei das 9h às 19h. O curso não me preparou para tudo, mas acendeu uma ideia importante: eu podia construir muito mais coisas no futuro, se dependesse de mim.",
        alt: "Ilustração pixelada do avatar a estudar programação numa mesa com laptop, café, caderno e diagramas.",
      },
      en: {
        period: "2023",
        chapter: "LEARNING TO BUILD",
        title: "I wanted to give my imagination more room.",
        body: "In 2023, I joined Le Wagon’s intensive programming bootcamp. I had always liked computers, games and technology — for a long time, I was the person my family called whenever something technical needed fixing. For three months, I studied from 9 a.m. to 7 p.m. The course did not prepare me for everything, but it sparked an important idea: I could build far more in the future if I took responsibility for it.",
        alt: "Pixel-art illustration of the avatar studying programming at a desk with a laptop, coffee, notebook and diagrams.",
      },
      de: {
        period: "2023",
        chapter: "LERNEN ZU BAUEN",
        title: "Ich wollte meiner Vorstellungskraft mehr Raum geben.",
        body: "2023 begann ich das intensive Programmier-Bootcamp bei Le Wagon. Computer, Games und Technologie hatten mich schon immer interessiert — lange Zeit war ich die Person, die meine Familie rief, wenn etwas Technisches gelöst werden musste. Drei Monate lang lernte ich täglich von 9 bis 19 Uhr. Der Kurs bereitete mich nicht auf alles vor, aber er weckte eine wichtige Idee: Ich könnte in Zukunft viel mehr selbst bauen, wenn ich es selbst in die Hand nehme.",
        alt: "Pixel-Art-Illustration des Avatars beim Programmierenlernen an einem Schreibtisch mit Laptop, Kaffee, Notizbuch und Diagrammen.",
      },
    },
  },
  {
    id: "sportsbuddy-small-builds",
    year: "2023–2024",
    order: 9,
    image: "/images/timeline/2024-sportsbuddy.png",
    type: "project",
    translations: {
      pt: {
        period: "2023–2024",
        chapter: "COMEÇAR A FAZER DE VERDADE",
        title: "SportsBuddy, websites pequenos e prática real.",
        body: "A Le Wagon terminou em dezembro de 2023 com a apresentação dos projetos finais. O meu foi o SportsBuddy, uma aplicação para encontrar pessoas com quem treinar. Em 2024, continuei a construir: comecei a perguntar a amigos, familiares e conhecidos se alguém precisava de um website simples. Alguns foram feitos de graça para ganhar prática; outros foram para amigos, clientes e pequenos negócios. Foi quando aprender deixou de ser só estudar e passou a ser entregar coisas reais.",
        alt: "Ilustração pixelada do SportsBuddy com uma aplicação de treino, um mapa e pessoas a combinar uma atividade física.",
      },
      en: {
        period: "2023–2024",
        chapter: "MAKING THINGS FOR REAL",
        title: "SportsBuddy, small websites and real practice.",
        body: "Le Wagon ended in December 2023 with final-project presentations. Mine was SportsBuddy, an app for finding people to train with. In 2024, I kept building: I started asking friends, relatives and people around me if anyone needed a simple website. Some were built for free to gain practice; others were for friends, clients and small businesses. That was when learning stopped being only study and started becoming real delivery.",
        alt: "Pixel-art illustration of SportsBuddy with a training app, map and people arranging a physical activity.",
      },
      de: {
        period: "2023–2024",
        chapter: "DINGE WIRKLICH MACHEN",
        title: "SportsBuddy, kleine Websites und echte Praxis.",
        body: "Le Wagon endete im Dezember 2023 mit Präsentationen der Abschlussprojekte. Meines war SportsBuddy, eine App, um Menschen zum gemeinsamen Training zu finden. 2024 baute ich weiter: Ich fragte Freunde, Verwandte und Bekannte, ob jemand eine einfache Website brauchte. Einige entstanden kostenlos, um Praxis zu sammeln; andere für Freunde, Kunden und kleine Unternehmen. In dieser Zeit wurde Lernen mehr als nur Studium — es wurde zu echter Umsetzung.",
        alt: "Pixel-Art-Illustration von SportsBuddy mit einer Trainings-App, Karte und Personen, die eine sportliche Aktivität vereinbaren.",
      },
    },
  },
  {
    id: "crypto-coinheads",
    year: "2024",
    order: 10,
    image: "/images/timeline/2024-coinheads-gallery.png",
    type: "project",
    translations: {
      pt: {
        period: "2024",
        chapter: "UM UNIVERSO DIGITAL",
        title: "Comunidade crypto e o primeiro projeto pago.",
        body: "Em 2024, entrei mais fundo no universo crypto. Criei uma comunidade, conheci muitas pessoas online e construí o meu primeiro projeto remunerado: uma galeria digital para a coleção Coinheads, onde os utilizadores podiam explorar os 5.555 PFPs e descarregar versões em alta resolução. Foi uma experiência em que comunidade, construção e trabalho pago se encontraram.",
        alt: "Ilustração pixelada de uma galeria digital com PFPs abstratos, painéis de coleção e um terminal de download.",
      },
      en: {
        period: "2024",
        chapter: "A DIGITAL UNIVERSE",
        title: "Crypto community and my first paid project.",
        body: "In 2024, I went deeper into the crypto space. I built a community, met many people online and completed my first paid project: a digital gallery for the Coinheads collection, where users could explore all 5,555 PFPs and download high-resolution versions. It was an experience where community, building and paid work came together.",
        alt: "Pixel-art illustration of a digital gallery with abstract PFPs, collection panels and a download terminal.",
      },
      de: {
        period: "2024",
        chapter: "EIN DIGITALES UNIVERSUM",
        title: "Krypto-Community und mein erstes bezahltes Projekt.",
        body: "2024 tauchte ich tiefer in die Krypto-Welt ein. Ich baute eine Community auf, lernte viele Menschen online kennen und setzte mein erstes bezahltes Projekt um: eine digitale Galerie für die Coinheads-Kollektion, in der Nutzer alle 5.555 PFPs entdecken und Versionen in hoher Auflösung herunterladen konnten. Es war eine Erfahrung, in der Community, Bauen und bezahlte Arbeit zusammenkamen.",
        alt: "Pixel-Art-Illustration einer digitalen Galerie mit abstrakten PFPs, Sammlungsbereichen und einem Download-Terminal.",
      },
    },
  },
  {
    id: "still-in-motion",
    year: "2025–2026",
    order: 11,
    image: "/images/timeline/2026-still-in-motion.png",
    type: "transition",
    translations: {
      pt: {
        period: "2025–2026",
        chapter: "AINDA EM MOVIMENTO",
        title: "Outra lente, mais código e a próxima Suíça.",
        body: "Em 2025, continuei em Trust & Safety de forma remota, fiz um website remunerado para uma empresa de construção civil e comecei a estudar Product Management por sentir frustração com uma visão limitada de carreira em Web Development. No mesmo ano, o Remy chegou e uma pessoa importante saiu da minha vida. Em 2026, entrei na Finastra como SDR para DACH, focado em Universal Banking. A oportunidade não trouxe o encaixe que esperava, mas trouxe-me de volta ao código, às ferramentas de IA e à vontade de continuar a construir. A próxima paragem é a Suíça.",
        alt: "Ilustração pixelada de transição com o avatar numa mesa de trabalho, elementos de código e inteligência artificial, uma rota e montanhas suíças ao fundo.",
      },
      en: {
        period: "2025–2026",
        chapter: "STILL IN MOTION",
        title: "A different lens, more code and Switzerland next.",
        body: "In 2025, I continued in Trust & Safety remotely, built a paid website for a civil construction company and began studying Product Management after feeling frustrated with a narrow view of a web development career. That same year, Remy arrived and an important person left my life. In 2026, I joined Finastra as a DACH SDR focused on Universal Banking. The opportunity was not the fit I expected, but it brought me back to code, AI tools and the desire to keep building. Switzerland is the next stop.",
        alt: "Pixel-art transition illustration with the avatar at a work desk, code and AI elements, a route and Swiss mountains in the background.",
      },
      de: {
        period: "2025–2026",
        chapter: "NOCH IN BEWEGUNG",
        title: "Eine andere Perspektive, mehr Code und als Nächstes die Schweiz.",
        body: "2025 arbeitete ich remote weiter im Bereich Trust & Safety, baute eine bezahlte Website für ein Bauunternehmen und begann Product Management zu lernen, nachdem ich mit einer zu engen Vorstellung einer Web-Development-Karriere frustriert war. Im selben Jahr kam Remy in mein Leben, während eine wichtige Person ging. 2026 begann ich bei Finastra als SDR für den DACH-Markt mit Fokus auf Universal Banking. Die Chance war nicht der passende Platz, den ich erwartet hatte, aber sie brachte mich zurück zu Code, KI-Tools und dem Wunsch, weiterzubauen. Die Schweiz ist die nächste Station.",
        alt: "Pixel-Art-Illustration eines Übergangs mit dem Avatar an einem Arbeitsplatz, Code- und KI-Elementen, einer Route und Schweizer Bergen im Hintergrund.",
      },
    },
  },
]

export const timelineUiCopy: Record<TimelineLocale, TimelineUiCopy> = {
  en: {
    sectionLabel: "Story",
    sectionTitle: "A horizontal archive",
    previous: "Previous",
    next: "Next",
    languageLabel: "Language",
    status: (index, total, year, title) =>
      `Timeline item ${index} of ${total}: ${year} — ${title}`,
  },
  pt: {
    sectionLabel: "História",
    sectionTitle: "Um arquivo horizontal",
    previous: "Anterior",
    next: "Seguinte",
    languageLabel: "Idioma",
    status: (index, total, year, title) =>
      `Item da timeline ${index} de ${total}: ${year} — ${title}`,
  },
  de: {
    sectionLabel: "Geschichte",
    sectionTitle: "Ein horizontales Archiv",
    previous: "Zurück",
    next: "Weiter",
    languageLabel: "Sprache",
    status: (index, total, year, title) =>
      `Timeline-Eintrag ${index} von ${total}: ${year} — ${title}`,
  },
}

export function getTimelineTranslation(
  entry: TimelineEntry,
  locale: TimelineLocale
) {
  return entry.translations[locale]
}
