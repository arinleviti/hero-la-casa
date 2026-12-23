export interface Burger {
  id: number;
  name: string;
  ingredients: string[];
  description?: string;
  modalDescription?: string;
  side?: string;
  allergens: string[];
  categories: string[];
  priceOptions: WeightOption[]; // replaces single price
  seasonBurger: boolean; // the current season burger (one per season), shown in the homepage marquee
  olympian?: boolean;
  onMenu?: boolean; // if explicitly false, the burger is hidden from the menu page (but still available elsewhere, e.g. the calendar)
  extras?: ExtraOption[];
  imageSmallUrl?: string;
  imageLargeUrl?: string; // optional for UI, if you have larger images
  burgHeroUrl?: string;
  backgroundImage?: string;
  origin?: string;
}
export interface Beer {
  id: number;
  name: string;
  characteristics: string[];
  description: string;
  beerType: string;
  priceOptions: WeightOption[];
  imageSmallUrl: string;
  imageLargeUrl: string;
  backgroundImage?: string;
}
export interface WeightOption {
  weight: number; // in grams
  price: number;
}

export interface ExtraOption {
  name: string;
  price: number;
}

export const burgers: Burger[] = [
  {
    id: 2, // unique identifier
    name: "ALTAMURA",
    ingredients: [
      "Puccia pugliese",
      "Melanzane grigliate",
      "Medaglione di mozzarella panata",
      "Salsa di pomodoro",
      "Cialda di grana croccante",
      "Basilico fresco"
    ],
    description:
      "Un omaggio ai sapori della Puglia: la puccia pugliese racchiude melanzane grigliate, un medaglione di mozzarella panata e una salsa di pomodoro ricca e profumata. La cialda di grana croccante aggiunge un tocco di sapore intenso, mentre il basilico fresco completa l’esperienza con la sua fragranza inconfondibile. Un burger che celebra la tradizione culinaria pugliese con gusto e autenticità.",
      modalDescription:"Burger di melanzane grigliate con medaglione di mozzarella panata, salsa di pomodoro e cialda di grana nel pane pugliese.",
    side: "Accompagnato da patatine non fritte",
    // autunno 2026: allergens: ["glutine"], // list allergens for allergy info
    allergens: ["glutine", "latticini", "uova"],
    categories: ["vegetariano"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 160, price: 15.90 }],
    seasonBurger: false,
    olympian: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      // autunno 2026: { name: "Mortadella", price: 2.00 },
      { name: "Mortadella", price: 1.50 },
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1783253510/Altamura_zix7uj.webp",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018370/altamura-inverno-2026_cerr0s.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1783253510/Altamura_zix7uj.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018370/altamura-inverno-2026_cerr0s.webp",
    backgroundImage: "",
  },
  /*  {
    id: 2, // unique identifier
    name: "AMERICA",
    ingredients: [
      "Pane rosso",
      "Salsa americana BBQ",
      "Cetriolini",
      "Hamburger di Brisket",
      "Cheddar CHeese sauce",
      "Crumble di Bacon"
    ],
    description:
      "Un omaggio ai sapori iconici d'oltreoceano: il pane rosso racchiude un succulento hamburger di Brisket, arricchito dalla dolcezza affumicata della salsa americana BBQ e dalla cremosità avvolgente della Cheddar Cheese sauce. I cetriolini aggiungono una nota fresca e croccante, mentre il crumble di bacon dona un tocco irresistibile di sapore e consistenza, completando un'esperienza gustativa ricca e appagante.",
      modalDescription:"Burger di Brisket con salsa BBQ, Cheddar cheese sauce e crumble di bacon nel pane rosso.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 200, price: 16.90 }],
    seasonBurger: false,
    olympian: true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Cipolle caramellate", price: 1.50 },
      { name: "Uovo al tegamino", price: 1.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1769631912/America_skhmwd.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1769631912/America_skhmwd.webp",
    backgroundImage: "",
  }, */
   /* {
    id: 3, // unique identifier
    name: "ASIA",
    ingredients: [
      "Pane giallo",
      "Cracker di alga",
      "Kimchi",
      "Petto di pollo grigliato",
      "Salsa Mango e ananas",
      "Crumble di cipolla"
    ],
    description:
      "Un omaggio ai sapori iconici dell'oriente: il pane giallo racchiude un succulento petto di pollo grigliato, arricchito dalla dolcezza esotica della salsa Mango e ananas e dalla croccantezza del kimchi fermentato. Il cracker di alga aggiunge una nota marina e croccante, mentre il crumble di cipolla dona un tocco irresistibile di sapore e consistenza, completando un'esperienza gustativa ricca e appagante.",
      modalDescription:"Burger di pollo grigliato con salsa Mango e ananas e crumble di cipolla nel pane giallo.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["pollo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 140, price: 16.90 }],
    seasonBurger: false,
    olympian: true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1769631912/Asia_nj11ah.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1769631912/Asia_nj11ah.webp",
    backgroundImage: "",
  }, */
  /* {
    id: 4, // unique identifier
    name: "EUROPA",
    ingredients: [
      "Pane Verde",
      "Rucola",
      "Mortadella",
      "Stracciatella di burrata",
      "Carne di maiale",
      "Pomodori secchi",
      "Pesto di pistacchio"
    ],
    description:
      "Un viaggio nei sapori del vecchio continente: il pane verde racchiude succulenta carne di maiale, arricchita dalla morbidezza della stracciatella di burrata e dalla delicatezza della mortadella. La rucola fresca aggiunge una nota pepata, mentre i pomodori secchi donano un tocco di dolcezza intensa. Il pesto di pistacchio completa l'esperienza con la sua cremosità e il suo aroma unico, creando un equilibrio perfetto tra sapori autentici e consistenze avvolgenti.",
      modalDescription:"Burger di maiale con mortadella, stracciatella di burrata e pesto di pistacchio nel pane verde.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["maiale"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 180, price: 16.90 }],
    seasonBurger: false,
    olympian: true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1769631913/Europe_irxc5k.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1769631913/Europe_irxc5k.webp",
    backgroundImage: "",
  }, */
   /* {
    id: 5, // unique identifier
    name: "OCEANIA",
    ingredients: [
      "Pane Blu",
      "Avocado",
      "Filetto di merluzzo panato",
      "Mayonese limone e pepe",
      "Scramble di uovo",
    ],
    description:
      "Un burger che celebra i sapori dell'Oceania: il pane blu racchiude avocado fresco, filetto di merluzzo panato, mayonese limone e pepe e uno scramble di uovo. Un mix di sapori freschi e autentici che creano un'esperienza unica.",
      modalDescription:"Burger con avocado, merluzzo panato, mayonese limone e pepe e scramble di uovo nel pane Blu.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "pesce"], // list allergens for allergy info
    categories: ["pesce"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 120, price: 16.90 }],
    seasonBurger: false,
    olympian: true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1769631912/Oceania_w7ipdw.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1769631912/Oceania_w7ipdw.webp",
    backgroundImage: "",
  }, */
  {
    id: 6, // unique identifier
    name: "CLASSICO",
    ingredients: [
      "Carne di Manzo",
      "Insalata gentile",
      "Pomodoro",
      "Irish Bacon",
      // "Insalata gentile", // doppione
      "Cheddar cheese sauce",
      "Pane HERO",
    ],
    description:
      "Un burger dal gusto deciso con carne di alta qualità, arricchito da croccante lattuga, pomodoro fresco, bacon saporito e delicata insalata gentile. Il tutto accompagnato da una fetta di formaggio Cheddar fuso e racchiuso nel soffice e fragrante pane HERO.",
      modalDescription:"Burger di manzo con bacon, Cheddar e verdure fresche nel pane HERO.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    // autunno 2026: priceOptions: [{ weight: 100, price: 12.40 },{ weight: 200, price: 13.90 }],
    priceOptions: [{ weight: 100, price: 12.90 }, { weight: 160, price: 13.90 }, { weight: 200, price: 14.50 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Cipolle caramellate", price: 1.50 },
      { name: "Uovo al tegamino", price: 2.00 },
      { name: "Cetriolini", price: 1.00 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1751639883/angus-no-bg_z07lgp.png",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018365/classico-inverno-2026_buayhl.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1751639883/angus-no-bg_z07lgp.png",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018365/classico-inverno-2026_buayhl.webp",

  },
  {
    id: 7, // unique identifier
    name: "CHICKEN",
    ingredients: [
      "Filetto di pollo panato",
      "Insalata gentile",
      "Pomodoro fresco",
      "Pane HERO",
    ],
    description:
      "Un burger di pollo dal gusto avvolgente: il filetto di pollo panato, croccante e saporito, si unisce alla freschezza dell’insalata gentile e del pomodoro maturo, racchiusi nel morbido pane HERO. Un classico intramontabile che conquista con semplicità e bontà.",
      modalDescription:"Burger di pollo panato con verdure fresche nel pane HERO.",
    side: "Accompagnato da patatine non fritte",
    // prima: allergens: ["glutine"],
    allergens: ["glutine", "uova"], // list allergens for allergy info
    categories: ["pollo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    // autunno 2026: priceOptions: [{ weight: 100, price: 11.90 },{ weight: 200, price: 13.90 }],
    priceOptions: [{ weight: 100, price: 11.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Bacon croccante", price: 1.50 },
      { name: "Uovo al tegamino", price: 2.00 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1775228468/chicken_t7mrfw.webp",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018371/chicken-inverno-2026_tmva6m.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1775228468/chicken_t7mrfw.webp"
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018371/chicken-inverno-2026_tmva6m.webp",
  }
   /* {
    id: 8, 
    name: "SAPORI DI PRIMAVERA",
    ingredients: [
      "Pane al mais",
      "Tartare di Carne Salada",
      "Cremoso alla rucola",
      "Pomodori datterini gialli",
      "Punte di asparagi verdi croccanti",
      "Olio, sale e pepe",
      "Polvere di limone nero",
    ],
    description:
      "Un burger che celebra i sapori freschi e vibranti della primavera: il pane al mais racchiude una pregiata tartare di Carne Salada, arricchita da un cremoso alla rucola che dona una nota erbacea e avvolgente. I pomodori datterini gialli aggiungono dolcezza e colore, mentre le punte di asparagi verdi croccanti offrono una consistenza sorprendente. Il tutto è esaltato da un semplice condimento di olio, sale e pepe, con un tocco finale di polvere di limone nero che dona un aroma unico e irresistibile.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], 
    categories: ["manzo"], 
    priceOptions: [{ weight: 100, price: 16.50 }],
    seasonBurger: true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1777046018/sapori_primavera_1_b9kgds.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1777046018/sapori_primavera_1_b9kgds.webp",
  }, */
  ,
  {
    id: 8, // unique identifier
    name: "NOSTRANO",
    ingredients: [
      "Carne di manzo",
      "Insalata gentile",
      "Pomodoro",
      "Speck delle Dolomiti",
      "Colata di Fontal di Cavalese",
      "Pane HERO",
    ],
    description:
      "Un morso e sei tra le cime delle Dolomiti: succulenta carne di manzo avvolta dalla freschezza dell’insalata gentile e del pomodoro maturo. A dare carattere, un tocco affumicato di Speck delle Dolomiti, mentre una generosa colata di Fontal di Cavalese scivola lenta e cremosa, abbracciando ogni ingrediente. Il tutto è legato da un classico abbinamento di maionese e ketchup, racchiuso in un fragrante pane HERO. Un tributo ai sapori autentici, per chi ama sentirsi a casa ovunque.",
    modalDescription: "Burger di manzo con speck delle Dolomiti, Fontal di Cavalese e salsa speciale nel pane HERO.",
      side: "Accompagnato da patatine non fritte",
    // autunno 2026: allergens: ["glutine", "latticini"], // list allergens for allergy info
    allergens: ["glutine", "latticini", "uova"],
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    // autunno 2026: priceOptions: [
    //   { weight: 100, price: 12.90 },
    //   { weight: 160, price: 13.90 }
    //   ],
    priceOptions: [{ weight: 100, price: 12.90 }, { weight: 160, price: 13.90 }, { weight: 200, price: 14.50 }],
    seasonBurger: false,
    extras: [{ name: "Cipolle caramellate", price: 1.5 },
    { name: "Bacon nelle patate", price: 1.50 },
    { name: "Cheddar nelle patate", price: 1.50 },
    { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1751639875/Nostrano_rree3j.png",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018366/nostrano-inverno-2026_gbm0l8.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1751639875/Nostrano_rree3j.png",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018366/nostrano-inverno-2026_gbm0l8.webp",
    backgroundImage: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1752841650/Parco-Naturale-Paneveggio-Pale-di-San-Martino-2_1_gn2mdi.png",
    origin: "Km 0"
  },
  {
    id: 9, // unique identifier
    name: "CRUDO",
    ingredients: [
      "Tartare di Fassona piemontese",
      "Insalata gentile",
      "Pomodori soleggiati",
      "Cipolla caramellata",
      "Germogli",
      "Salsa tartare",
      "Pane HERO",
    ],
    description:
      "Un burger che osa con classe: pregiata tartare di Fassona piemontese, lasciata cruda per esaltarne tutta la purezza e la delicatezza. Ad accompagnarla, insalata gentile, pomodori soleggiati e germogli freschi, in un equilibrio di freschezza e profondità. La cipolla caramellata aggiunge dolcezza, mentre la salsa tartare firma il piatto con un tocco deciso. Il tutto racchiuso nel morbido pane HERO. Crudo, sì—ma con stile.",
    modalDescription: "Burger con tartare di Fassona piemontese, cipolla caramellata e salsa tartare nel pane HERO.",
      side: "Accompagnato da patatine non fritte",
    // autunno 2026: allergens: ["glutine", "latticini"], // list allergens for allergy info
    allergens: ["glutine", "latticini", "uova", "senape"],
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 14.90 },
      { weight: 200, price: 18.50 },
      { weight: 300, price: 21.90 }
    ],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1751639880/Crudo-no-bg_q8yizx.png",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018366/crudo-inverno-2026_bros9q.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1751639880/Crudo-no-bg_q8yizx.png"
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018366/crudo-inverno-2026_bros9q.webp",
  },
  {
    id: 10, // unique identifier
    name: "TIMBER BURGER",
    ingredients: [
      "Pane Hero",
      "Carne di manzo",
      "Peperoni grigliati",
      "Speck grigliato",
      "Tosella alla piastra",
      "Salsa al pepe rosa fatta in casa"
    ],
    description: "Il burger ufficiale del Timber Team Giacomelli! Una carica di energia e gusto pensata per chi non teme il bosco né la fame. Robusta carne di manzo, accompagnata da peperoni grigliati e speck scottato alla perfezione, per un’esplosione affumicata e succosa. La rosella alla piastra aggiunge carattere e croccantezza, mentre la protagonista è lei: una salsa al pepe rosa fatta in casa, intensa e profumata come una passeggiata tra i larici. Il tutto avvolto nel fidato pane HERO. Un panino da veri boscaioli. Ma con stile.",
    modalDescription: "Burger di manzo con speck grigliato, peperoni e salsa al pepe rosa nel pane HERO.",
    side: "Accompagnato da patatine non fritte",
    // prima: allergens: ["glutine", "latticini"],
    allergens: ["glutine", "latticini", "uova"], // list allergens for allergy info
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    // vecchio prezzo: priceOptions: [{ weight: 220, price: 15.90 }],
    priceOptions: [{ weight: 100, price: 14.90 }, { weight: 160, price: 15.90 }, { weight: 200, price: 16.50 }],
    seasonBurger: false,
    extras: [
      { name: "Cipolle caramellate", price: 1.5 },
      // vecchio prezzo: { name: "Uovo al tegamino", price: 1.5 },
      { name: "Uovo al tegamino", price: 2.00 },
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1751639880/Timber-no-bg_woc0to.png", // optional for UI
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018369/timber-inverno-2026_yq5wm3.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1751639880/Timber-no-bg_woc0to.png",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018369/timber-inverno-2026_yq5wm3.webp",
    backgroundImage: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1752842107/timber-team_pnlr39.jpg"
  },
 /*  {
    id: 11, // unique identifier
    name: "KEPPORKO",
    ingredients: [
      "Carne di manzo",
      "Insalata gentile",
      "PorKetta alla piastra",
      "Pomodoro",
      "Formaggio Cheddar",
      "Pane HERO",
    ],
    description:
      "Quando la carne di manzo incontra la porKetta alla piastra, nasce un panino dal cuore doppio e deciso. La freschezza dell’insalata gentile (raddoppiata per chi ama il verde!), la succosità del pomodoro e la cremosità del formaggio Cheddar creano un’armonia irresistibile. Il tutto racchiuso nel classico pane HERO, pronto a tenere testa a tanta goduria.",
    modalDescription: "Burger di manzo con porchetta alla piastra, Cheddar e verdure fresche nel pane HERO.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini", "uova"], // list allergens for allergy info
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 13.90 },
      { weight: 160, price: 14.90 }
    ],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Cipolle caramellate", price: 1.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1751639893/Kepporko-no-bg_haupew.png", // optional for UI
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1751639893/Kepporko-no-bg_haupew.png"
  }, */
  /* {
    id: 11, // unique identifier
    name: "GOLOSO",
    ingredients: [
      "Pane nero come il carbone",
      "Carne di manzo",
      "Mortadella pistacchiata",
      "Insalata gentile",
      "Peperoni grigliati",
      "Spalmata di gorgonzola dolce"
    ],
    description:
      "Un’esplosione di gusto racchiusa in un pane nero come carbone. La succulenta carne di manzo si fonde con la morbida mortadella pistacchiata, mentre l’insalata gentile aggiunge freschezza e croccantezza. I peperoni grigliati donano una dolcezza affumicata, completata dalla spalmata avvolgente di gorgonzola dolce: un equilibrio perfetto tra sapori intensi e vellutati.",
    modalDescription: "Burger di manzo con mortadella pistacchiata, gorgonzola dolce e peperoni nel pane nero.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [
      { weight: 100, price: 12.90 },
      { weight: 160, price: 13.90 },
      { weight: 220, price: 14.90 }
    ],
    seasonBurger: false,
    extras: [
      { name: "Cipolle caramellate", price: 1.50 },
      { name: "Uovo al tegamino", price: 1.50 },
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1752839750/Hero-Il-Goloso_kci3mu.png",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1752839750/Hero-Il-Goloso_kci3mu.png"


  } */
  {
    id: 12, // unique identifier
    name: "IL TARTUFO",
    ingredients: [
      "Carne di manzo",
      "Pane nero come il carbone",
      "Crema di zucca",
      "Robiola",
      "Insalata gentile",
      "Scaglie di tartufo nero"
    ],
    description:
      "Un burger che celebra il lusso dei sapori autunnali: il pane nero come il carbone racchiude una vellutata crema di zucca, arricchita dalla morbidezza della robiola. L’insalata gentile aggiunge freschezza e croccantezza, mentre le scaglie di tartufo nero donano un aroma intenso e avvolgente, trasformando ogni morso in un’esperienza gourmet.",
    modalDescription: "Pane nero con crema di zucca, robiola e scaglie di tartufo nero.",
      side: "Accompagnato da patatine non fritte",
    // autunno 2026: allergens: ["glutine", "latticini"], // list allergens for allergy info
    allergens: ["glutine", "latticini", "sesamo"],
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    // autunno 2026: priceOptions: [
    //   { weight: 100, price: 18.90 },
    //   { weight: 160, price: 19.90 }
    //   ],
    priceOptions: [{ weight: 100, price: 18.50 }, { weight: 160, price: 19.50 }, { weight: 200, price: 19.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1789559356/tartufoAutunno2026_rtvyml.webp",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018368/tartufo-inverno-2026_vlbxsd.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1789559356/tartufoAutunno2026_rtvyml.webp"
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018368/tartufo-inverno-2026_vlbxsd.webp",

  },
  /* tolto dal menu inverno 2026/27
  {
    id: 13, // unique identifier
    name: "ITALIANO",
    ingredients: [
      "Pane HERO",
      "Carne di manzo",
      "Insalata gentile",
      "Crudo di Parma",
      "Mozzarella di bufala campana DOP",
      "Pomodoro fresco",
      "Maionese e ketchup"
    ],
    description:
      "Un classico intramontabile rivisitato con ingredienti d’eccellenza. Il pane HERO racchiude succulenta carne di manzo, fresca insalata gentile e il pregiato crudo di Parma. La mozzarella di bufala campana DOP si fonde con il pomodoro fresco, mentre una delicata maionese e un tocco di ketchup completano questo burger dal sapore autentico e irresistibile.",
    modalDescription: "Burger di manzo con crudo di Parma, mozzarella di bufala e verdure fresche nel pane HERO.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [
      { weight: 100, price: 13.50 },
      { weight: 160, price: 14.50 }
    ],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1752839752/Hero-ltaliano_s5msgu.png",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1752839752/Hero-ltaliano_s5msgu.png"
    
  }, */
 /* {
    id: 14, // unique identifier
    name: "MARRAKESH",
    ingredients: [
      "Pane giallo alla curcuma",
      "Petto di pollo grigliato",
      "Verdure saltate con spezie",
      "Chips di platano",
      "Salsa harissa piccante"
    ],
    description:
      "Un viaggio nei sapori di Marrakesh: il pane giallo alla curcuma racchiude un petto di pollo grigliato, arricchito da verdure saltate con spezie aromatiche. Le chips di platano aggiungono una croccantezza esotica, mentre la salsa harissa piccante completa l’esperienza con un tocco di fuoco e intensità. Un burger che trasporta i sensi in un mercato marocchino, tra profumi e sapori avvolgenti.",
    modalDescription: "Burger di pollo con verdure saltate con spezie, chips di platano e salsa harissa piccante nel pane giallo alla curcuma.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["pollo", "piccante"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [
      { weight: 100, price: 14.90 }
    ],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1775228467/marrakech_dytiei.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1775228467/marrakech_dytiei.webp"
    
  }, */
 {
    id: 15, // unique identifier
    name: "MANGIAFUOCO",
    ingredients: [
      "Carne di manzo",
      "Insalata gentile",
      "Bacon",
      "Salsa fuoco",
      "Salsa Harissa",
      "Pane al peperoncino",
    ],
    description: "Un burger che non ha paura di accendere i sapori: la carne di manzo succulenta si unisce alla freschezza dell’insalata gentile, mentre il bacon alla paprika aggiunge un tocco affumicato e croccante. La salsa fuoco, con il suo mix di spezie e piccantezza, si fonde con la salsa Harissa, creando un’esplosione di gusto che avvolge ogni morso. Il tutto è racchiuso in un pane al peperoncino, pronto a sfidare anche i palati più audaci. Un burger per chi ama il brivido del piccante, ma con equilibrio e carattere.",
    modalDescription: "Burger di manzo con insalata gentile, bacon, salsa fuoco e salsa Harissa nel pane al peperoncino.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["manzo", "piccante"], // e.g., vegan, vegetarian, fish, beef, spicy...
    // autunno 2026: priceOptions: [{ weight: 200, price: 16.50 }],
    priceOptions: [{ weight: 100, price: 15.50 }, { weight: 200, price: 16.50 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Jalapeno", price: 1.50 },
      { name: "Peperoncino piccante tritato", price: 1.90 },
      { name: "Peperoncino Scorpion Trinidad (SHU 1.463.700)", price: 1.50 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1751639896/Mangiafuoco-no-bg_ofnztw.png",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018366/mangiafuoco-inverno-2026_ejk43b.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1751639896/Mangiafuoco-no-bg_ofnztw.png"
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018366/mangiafuoco-inverno-2026_ejk43b.webp",
  },

  /* tolto dal menu inverno 2026/27
  {
    id: 16, // unique identifier
    name: "MARANELLO",
    ingredients: [
      "Carne di maiale",
      "Rucola",
      "Mortadella",
      "Aceto balsamico",
      "Scaglie di Parmigiano Reggiano",
      "Pane rosso"
    ],
    description: "Un burger che celebra i sapori di Maranello: la carne di maiale succulenta si unisce alla freschezza della rucola, mentre la morbida mortadella aggiunge un tocco di dolcezza. L’aceto balsamico dona una nota agrodolce, completata dalle scaglie di Parmigiano Reggiano che regalano un tocco di sapidità e cremosità. Il tutto è racchiuso in un pane rosso, pronto a portare i sapori di Maranello direttamente nel tuo piatto. Un burger per chi ama i gusti autentici e decisi, con un tocco di eleganza.",
    modalDescription: "Burger di maiale con rucola, mortadella, aceto balsamico e scaglie di Parmigiano Reggiano nel pane rosso.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["maiale"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 14.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1775228467/maranello_yauuip.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1775228467/maranello_yauuip.webp"
  }, */

  {
    id: 17, // unique identifier
    name: "SPACCANAPOLI",
    ingredients: [
      "Carne di maiale",
      "Friarielli",
      "Mozzarella impanata",
      "Ciabattina croccante"
    ],
    description: "Un burger che porta i sapori di Napoli direttamente nel tuo piatto: la carne di maiale succulenta si unisce alla freschezza dei friarielli, mentre la mozzarella impanata aggiunge un tocco di golosità e croccantezza. Il tutto è racchiuso in una ciabattina croccante, pronta a portare i sapori di Spaccanapoli direttamente nel tuo piatto. Un burger per chi ama i gusti autentici e decisi, con un tocco di tradizione partenopea.",
    modalDescription: "Burger di maiale con friarielli, mozzarella impanata e ciabattina croccante.",
    side: "Accompagnato da patatine non fritte",
    // autunno 2026: allergens: ["glutine"], // list allergens for allergy info
    allergens: ["glutine", "latticini", "uova"],
    categories: ["maiale"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 15.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1775228468/spaccanapoli_znv13z.webp",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018368/spaccanapoli-inverno-2026_fdplpu.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1775228468/spaccanapoli_znv13z.webp"
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018368/spaccanapoli-inverno-2026_fdplpu.webp",
  },

   {
    id: 18, // unique identifier
    name: "COLOR-ON",
    ingredients: [
      "Burger di verdure e avena",
      "Hummus di barbabietola",
      "Bacon di carota",
      "Insalata di cavolo cappuccio",
      "Pane giallo alla curcuma"
    ],
    description: "Un burger che celebra i colori e i sapori della natura: il burger di verdure e avena, ricco di gusto e consistenza, si unisce all’hummus di barbabietola, che dona una dolcezza terrosa e un colore vibrante. Il bacon di carota aggiunge una nota affumicata e croccante, mentre l’insalata di cavolo cappuccio regala freschezza e croccantezza. Il tutto è racchiuso in un pane giallo alla curcuma, pronto a portare i sapori della natura direttamente nel tuo piatto. Un burger per chi ama i gusti autentici e decisi, con un tocco di creatività e colore.",
    modalDescription: "Burger di verdure e avena con hummus di barbabietola, bacon di carota, insalata di cavolo cappuccio e pane giallo alla curcuma.",
    side: "Accompagnato da patatine non fritte",
    // autunno 2026: allergens: ["glutine"], // list allergens for allergy info
    allergens: ["glutine", "sesamo"],
    categories: ["vegano"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 12.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1775228468/ColorOn_ednl0e.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1775228468/ColorOn_ednl0e.webp"
  },

   {
    id: 25, // unique identifier
    name: "XI'AN",
    ingredients: [
      "Pane verde",
      "Burger Umami",
      "Kimchi",
      "Cracker di alga",
      "Crumble di cipolla",
      "Salsa agrodolce"
    ],
    description:
      "Un burger che porta i sapori di Xi'an direttamente nel tuo piatto: il pane verde racchiude un succulento burger umami, arricchito dalla piccantezza del kimchi e dalla croccantezza del cracker di alga. Il crumble di cipolla aggiunge una nota dolce e croccante, mentre la salsa agrodolce completa l'esperienza con un equilibrio perfetto tra sapori intensi e contrastanti.",
    modalDescription: "Burger umami con kimchi, cracker di alga, crumble di cipolla e salsa agrodolce nel pane verde.",
      side: "Accompagnato da patatine non fritte",
    // autunno 2026: allergens: ["glutine"], // list allergens for allergy info
    allergens: ["glutine", "soia", "sesamo"],
    // prima: categories: ["manzo"],
    categories: ["vegano"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [
      { weight: 100, price: 14.50 }
    ],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1775228468/XiAn_jwwwpr.webp",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018369/xian-inverno-2026_ulvrkh.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1775228468/XiAn_jwwwpr.webp"
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018369/xian-inverno-2026_ulvrkh.webp",
    
  },
  /* {
    id: 26, // unique identifier
    name: "WILD",
    ingredients: [
      "Ciabattina croccante e morbida",
      "Tartare di cervo nostrano",
      "Porcini dei nostri boschi",
      "Ricotta del caseificio Val di Fiemme all'erba cipollina",
      "Lamponi freschi",
      "Scaglie di cioccolato fondente"
    ],
    description:
      "Un panino che unisce eleganza e audacia. La ciabattina croccante e soffice accoglie la tartare di cervo nostrano, esaltata dai porcini dei nostri boschi e dalla ricotta del caseificio Val di Fiemme profumata all’erba cipollina. I lamponi freschi aggiungono una nota acidula e vivace, mentre le scaglie di cioccolato fondente regalano un sorprendente tocco finale per un’esperienza selvaggia e raffinata.",
    modalDescription: "Tartare di cervo con porcini, ricotta alle erbe, lamponi e scaglie di cioccolato in ciabattina croccante.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["cervo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [
      { weight: 100, price: 24.90 }
    ],
    seasonBurger: true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1754481682/wild-burger_ixpjwo.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1754481682/wild-burger_ixpjwo.webp",
  }, */
 
  /* tolto dal menu inverno 2026/27
  {
    id: 27, // unique identifier
    name: "SEASON BURGER",
    ingredients: [
      "Ciabatta croccante",
      "Stinco di maiale sfilacciato",
      "Crema di funchi porcini",
      "Chips di polenta"
    ],
    description:
      "Un panino che celebra i sapori autunnali: la ciabatta croccante racchiude un cuore di stinco di maiale sfilacciato, tenero e ricco di sapore. La crema di funghi porcini avvolge ogni morso con note intense e vellutate, mentre le chips di polenta croccante aggiungono un tocco rustico e dorato che completa l’esperienza con un perfetto contrasto di consistenze.",
      modalDescription: "Ciabatta croccante con stinco di maiale sfilacciato, crema ai funghi porcini e chips di polenta croccante.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["maiale"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [
      { weight: 160, price: 16.50 }
    ],
    seasonBurger: true, // shown in the homepage marquee
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1761858613/SEASON_OTTOBRE_2025_ksgsif.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1761858613/SEASON_OTTOBRE_2025_ksgsif.webp"

  } , */
  {
    id: 27, // unique identifier
    name: "SEASON BURGER", // inverno 2026/27
    ingredients: [
      "Pane giallo al mais",
      "Carne di manzo",
      "Stracchino",
      "Pancetta arrotolata grigliata",
      "Radicchio di Treviso"
    ],
    description:
      "Un burger che celebra i sapori invernali con un tocco di originalità. Il pane giallo al mais racchiude succulenta carne di manzo, arricchita dal gusto amarognolo del radicchio di Treviso e dalla croccantezza della pancetta arrotolata grigliata. Il morbido stracchino avvolge il tutto, creando un equilibrio perfetto tra sapori intensi e consistenze avvolgenti.",
    modalDescription: "Burger di manzo con radicchio di Treviso, pancetta arrotolata grigliata e stracchino nel pane giallo al mais.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 15.50 }, { weight: 200, price: 16.50 }],
    seasonBurger: true, // shown in the homepage marquee
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1767545271/season_burger_winter_rjuisj.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1767545271/season_burger_winter_rjuisj.webp"
  },
  
  /* {
    id: 26, // unique identifier
    name: "SEASON BURGER",
    ingredients: [
      "Pane al carbone",
      "Carne di manzo",
      "Robiola",
      "Asparagi bianchi",
      "Salsa bernese",
      "Uovo al tegamino"
    ],
    description:
      "Un burger che celebra i sapori della primavera: il pane al carbone accoglie una succulenta carne di manzo, arricchita dalla cremosità della robiola e dalla delicatezza degli asparagi bianchi. La salsa bernese aggiunge un tocco di eleganza, mentre l’uovo al tegamino completa il tutto con una nota ricca e avvolgente. Un’esperienza gustativa che racconta la bellezza dei prodotti stagionali in un panino unico.",
      modalDescription: "Burger di manzo con robiola, asparagi bianchi, salsa bernese e uovo al tegamino nel pane al carbone.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [
      { weight: 200, price: 16.50 }
    ],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1775228468/season_new_fazxwy.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1775228468/season_new_fazxwy.webp"

  }  */
  /* {
    id: 13, // unique identifier
    name: "SEASON BURGER",
    ingredients: [
      "Ciabattina croccante",
      "Stinco di maiale sfilacciato",
      "crema ai funghi porcini",
      "Chips di polenta"
    ],
    description:
      "Una ciabattina croccante accoglie un irresistibile cuore di stinco di maiale sfilacciato, tenero e ricco di sapore. La crema ai funghi porcini avvolge ogni morso con note intense e vellutate, mentre le chips di polenta croccante aggiungono un tocco rustico e dorato che completa l’esperienza con un perfetto contrasto di consistenze.",
    modalDescription: "Ciabattina croccante con stinco di maiale sfilacciato, crema ai funghi porcini e chips di polenta croccante.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["maiale"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [
      { weight: 100, price: 16.50 }
    ],
    seasonBurger: true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1761858613/SEASON_OTTOBRE_2025_ksgsif.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1761858613/SEASON_OTTOBRE_2025_ksgsif.webp"

  } */
 /*  {
    id: 31, // unique identifier
    name: "MYKONOS",
    ingredients: [
      "Pane 'Non siamo mica SEMI'",
      "Filetto di pollo grigliato",
      "Letto di carciofi con gambo",
      "Yogurt greco",
      "Spolveratina di paprika dolce"
    ],
    description:
      "Un viaggio di sapori mediterranei racchiuso nel pane “Non siamo mica SEMI”, morbido e fragrante. Il filetto di pollo grigliato si posa su un letto di carciofi croccanti con gambo, avvolto dalla freschezza cremosa dello yogurt greco. Il tocco finale? Una spolverata di paprika dolce che regala un leggero brivido di gusto, perfetto per chi ama i sapori autentici e solari.",
    modalDescription: "Burger di pollo grigliato con carciofi, yogurt greco e paprika nel pane ‘Non siamo mica SEMI’.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["pollo","burgHero"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [
      { weight: 100, price: 14.50 }
    ],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1752839752/Hero-Mykonos_jkztgl.png",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1752839752/Hero-Mykonos_jkztgl.png",
    backgroundImage: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1752842535/greek_drcjp3.png",
    burgHeroUrl:"https://res.cloudinary.com/dvr9t29vj/image/upload/v1754308597/mikonos-viaggiatore_ahukp5.webp",
    origin: "1260 Km"
  } */
   /* tolto dal menu inverno 2026/27
  {
    id: 32, // unique identifier
    name: "BANGKOK",
    ingredients: [
      "Petto di pollo marinato su salsa di soia",
      "Zucchine e peperoni al forno",
      "Anacardi tostati e salati",
      "Salsa thai",
      "Pane ai semi di zucca"
    ],
    description:
      "Un’esplosione di profumi e colori dal cuore dell’Asia: il pane ai semi di zucca racchiude un succulento petto di pollo marinato nella salsa di soia, accompagnato da zucchine e peperoni al forno per un tocco fresco e leggermente dolce. Gli anacardi tostati e salati regalano croccantezza e carattere, mentre la salsa thai lega il tutto con un equilibrio perfetto di note piccanti e aromatiche.",
    modalDescription: "Pane ai semi di zucca con pollo marinato alla soia, verdure al forno, anacardi tostati e salsa thai.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["pollo","burgHero","piccante"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [
      { weight: 100, price: 14.90 }
    ],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1761858614/BANGKOK_vikslj.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1761858614/BANGKOK_vikslj.webp",
    backgroundImage: "",
    burgHeroUrl:"https://res.cloudinary.com/dvr9t29vj/image/upload/v1761860539/STORY_BANKOK_pjlsct.webp",
    origin: "1260 Km"
  }, */
 /*  {
    id: 16, // unique identifier
    name: "L'ORTOLANO",
    ingredients: [
      "Burger di verdure",
      "Insalata gentile",
      "Pomodoro",
      "Carote",
      "Cipolla caramellata",
      "Pane 'non siamo mica SEMI'",
    ],
    description:
      "Un’esplosione di colori e freschezza per chi ama il verde senza perdere il gusto. Il burger di verdure è il cuore di questo panino, accompagnato dalla croccantezza dell’insalata gentile, la dolcezza del pomodoro, la vivacità delle carote e la nota avvolgente della cipolla caramellata. Il tutto abbracciato dal simpaticissimo pane “non siamo mica SEMI”, che dice la verità: qui si mangia serio, anche senza carne. Vegetariano sì, ma con grinta!",
    modalDescription: "Burger di verdure con insalata, pomodoro e cipolla caramellata nel pane ‘Non siamo mica SEMI’.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["vegano"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 10.50 }],
    seasonBurger: false,
    extras: [
      { name: "Formaggio", price: 1.5 },
      { name: "Uovo al tegamino", price: 1.5 },
      { name: "Cheddar cheese sauce", price: 1.50 },
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1751639893/Ortolano-no-bg_jbrtwj.png", // optional for UI
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1751639893/Ortolano-no-bg_jbrtwj.png"
  } *//* ,
  {
    id: 17, // unique identifier
    name: "IL CRUNCH",
    ingredients: [
      "Burger di frumento panato",
      "Paprika leggermente piccante",
      "Insalata gentile",
      "Bacon di barbabietola",
      "Pomodori semicerchi sott'olio",
      "Maionese vegana",
      "Pane casereccio",
    ],
    description:
      "Un morso e senti crunch — il segnale che sei nel posto giusto. Il protagonista è un burger di frumento panato, dorato e irresistibile, esaltato da un tocco di paprika leggermente piccante. A completare l’opera: insalata gentile, pomodori semicerchi sott’olio, e l’inaspettata sorpresa del bacon di barbabietola, che stupisce per sapore e texture. La maionese vegana aggiunge cremosità, mentre il pane casereccio chiude il cerchio con la sua anima rustica. Vegetale, sì. Ma con carattere da vero rockstar.",
    modalDescription: "Burger di frumento panato con bacon di barbabietola, pomodori sott'olio e maionese vegana nel pane casereccio.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["vegano", "piccante"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 9.90 }],
    seasonBurger: false,
    extras: [
      { name: "Salsa al formaggio cheddar", price: 1.5 },
      { name: "Uovo al tegamino", price: 1.5 },
      { name: "Cipolle caramellate", price: 1.50 },
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1751639882/Crunch-no-bg_ge9zzl.png", // optional for UI
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1751639882/Crunch-no-bg_ge9zzl.png"
  } */
  {
    id: 36, // unique identifier
    name: "DONNA NERA",
    ingredients: [
      "Burger di patata viola",
      "Asparagi verdi rustici",
      "Patè di olive nere",
      "Zucchine grigliate",
      "Pomodoro al forno Hero Made",
      "Ciabattina croccante e morbida",
    ],
    description:
      "Burger di patata viola, asparagi rustici, patè di olive nere e pomodoro al forno Hero Made, avvolti da zucchine grigliate e una ciabattina croccante e morbida. Intensa, raffinata, indimenticabile.",
    modalDescription: "Burger di patata viola con asparagi, patè di olive nere e pomodoro al forno nella ciabattina croccante.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["vegano"], // e.g., vegan, vegetarian, fish, beef, spicy...
    // autunno 2026: priceOptions: [{ weight: 150, price: 13.50 }],
    priceOptions: [{ weight: 150, price: 13.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1751639893/Donna-Nera-no-bg_j8ktfd.png", // optional for UI
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018365/donna-nera-inverno-2026_iuft25.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1751639893/Donna-Nera-no-bg_j8ktfd.png"
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018365/donna-nera-inverno-2026_iuft25.webp",
  },
  /* {
    id: 19, // unique identifier
    name: "GREEN BURGER",
    ingredients: [
      "Burger vegetale Beyond Meat",
      "Hummus di ceci",
      "Gocce di peperoni dolci",
      "Pomodorino datterino giallo sott'olio",
      "Radicchio rosso",
      "Pane verde come la natura",
    ],
    description:
      "Il protagonista è il succoso burger vegetale Beyond Meat, accompagnato dalla cremosità dell’hummus di ceci, le gocce di peperoni dolci e i pomodorini datterini gialli sott’olio per un’esplosione di gusto e colore. Il tutto bilanciato dall’amaro elegante del radicchio rosso e racchiuso in un pane verde come la natura. Un panino che parla chiaro: sostenibile, sorprendente, super buono.",
    modalDescription: "Burger vegetale Beyond Meat con hummus, peperoni dolci e pomodorini gialli nel pane verde naturale.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["vegano"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 115, price: 12.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Cipolle caramellate", price: 1.50 },
      { name: "Cheddar cheese sauce", price: 1.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1751639890/Green-Burger-no-bg_iiaewd.png",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1751639890/Green-Burger-no-bg_iiaewd.png"
  }, */
  {
    id: 20, // unique identifier
    name: "QUEBEC",
    ingredients: [
      "Pane nero",
      // autunno 2026: "Salmone affumicato marinato nello sciroppo d’acero",
      "Salmone sfilacciato con sciroppo d’acero",
      "Salvia fritta",
      "Panna acida con pepe al limone",
      "Coleslaw di cavolo cappuccio"
    ],
    description:
      "Un tuffo nei sapori del mare e della natura, racchiuso in un pane nero avvolgente. Il salmone affumicato, marinato nello sciroppo d’acero, si scioglie al morso, accompagnato dalla croccantezza dell’insalata di cavolo cappuccio. La panna acida con pepe al limone regala una nota fresca e vivace, mentre la salvia fritta aggiunge un tocco aromatico che completa questo burger unico e raffinato.",
    modalDescription: "Burger con salmone affumicato marinato nello sciroppo d’acero, panna acida e insalata di cavolo nel pane nero.",
      side: "Accompagnato da patatine non fritte",
    // autunno 2026: allergens: ["glutine", "latticini", "pesce"], // list allergens for allergy info
    allergens: ["glutine", "latticini", "pesce", "uova", "senape", "sesamo"],
    categories: ["pesce"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 14.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1768160498/quebec_burger_baxwcj.webp",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018368/quebec-inverno-2026_uxohx1.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1768160498/quebec_burger_baxwcj.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018368/quebec-inverno-2026_uxohx1.webp",
    backgroundImage: "",
    burgHeroUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1761860801/STORY_QUEBEC_fpr6ze.webp"
  },
  {
    id: 37, // unique identifier
    name: "IL KRAKEN",
    ingredients: [
      "Ciabattina croccante e morbida",
      "Tentacolo di polpo cotto a bassa temperatura",
      "Olive taggiasche",
      "Pomodori soleggiati",
      "Filetti di acciughe",
      "Crema di patate"
    ],
    description:
      "Un burger che porta il mare nel piatto: la ciabattina croccante e morbida racchiude un tentacolo di polpo cotto a bassa temperatura, avvolto da olive taggiasche e pomodori soleggiati. I filetti di acciughe aggiungono un tocco di sapidità, mentre la crema di patate completa l’esperienza con una nota vellutata e avvolgente. Un equilibrio perfetto tra sapori intensi e freschi, per un viaggio culinario unico.",
    modalDescription: "Burger con tentacolo di polpo, olive taggiasche, pomodori soleggiati e crema di patate nella ciabattina croccante.",
      side: "Accompagnato da patatine non fritte",
    // autunno 2026: allergens: ["glutine"], // list allergens for allergy info
    allergens: ["glutine", "pesce", "molluschi"],
    categories: ["pesce"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 115, price: 19.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1789560134/krakenAutunno2026_swmpsx.webp",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018366/kraken-inverno-2026_asmabt.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1752839749/IL-KRAKEN_1_r2hmcp.png",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018366/kraken-inverno-2026_asmabt.webp",
    // foto vecchia: backgroundImage: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1789560134/krakenAutunno2026_swmpsx.webp"
    backgroundImage: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1798018366/kraken-inverno-2026_asmabt.webp"
  },
  /* {
    id: 38, // unique identifier
    name: "AVISIO",
    ingredients: [
      "Pane ai 7 cereali",
      "Tartare di Biotrota delle Dolomiti",
      "Condimento con sale, olio e scorza di lime",
      "Finocchio fresco",
      "Salsa yogurt con mandorle croccanti",
      "Pomodoro datterino giallo sott'olio"
    ],
    description:
      "Come le acque limpide del torrente che gli dà il nome, questo burger scorre leggero e fresco. Il pane ai 7 cereali avvolge una pregiata tartare di Biotrota delle Dolomiti, insaporita con sale, olio e un tocco di scorza di lime. Il finocchio fresco e la salsa yogurt con mandorle croccanti aggiungono freschezza e croccantezza, mentre il pomodoro datterino giallo sott’olio regala un’esplosione di dolcezza mediterranea. Un equilibrio puro che celebra la natura e il territorio.",
    modalDescription: "Burger con tartare di Biotrota delle Dolomiti, finocchio fresco e salsa yogurt alle mandorle nel pane ai 7 cereali.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["pesce"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 14.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1752839752/Hero-lAvisio_a65ups.png",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/w_800,q_auto,f_auto/v1752839752/Hero-lAvisio_a65ups.png",
    origin: "Km 0"

  }, */
 /*  {
    id: 39, // unique identifier
    name: "CAPO NORD",
    ingredients: [
      "Pane nero come il carbone",
      "Salmone affumicato sfilacciato",
      "Insalata gentile",
      "Robiola fresca",
      "Pomodori soleggiati",
      "Spolverata di origano"
    ],
    description:
      "Un viaggio ai confini del gusto, racchiuso in un pane nero come carbone. Il salmone affumicato sfilacciato incontra la delicatezza dell’insalata gentile e la morbidezza della robiola fresca. I pomodori soleggiati donano un tocco di dolcezza mediterranea, mentre una leggera spolverata di origano completa questo burger dal carattere deciso e raffinato.",
    
    modalDescription: "Burger con salmone affumicato, robiola fresca e pomodori soleggiati nel pane nero.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["pesce","burgHero"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 120, price: 14.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1752839753/CAPO-NORD_1_zcgapt.png",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1752839753/CAPO-NORD_1_zcgapt.png",
    backgroundImage: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1752843271/north_cape_tgrhhm.png",
    burgHeroUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1754299227/capo-nord-viaggiatore_pwaey5.webp"
  }, */
  /* ,
  {
    id: 40, // unique identifier
    name: "PARDACIAN",
    ingredients: [
      "Pane al pepe nero",
      "Carne di bovino",
      "Puzzone di Moena",
      "Crauti",
      "Mela",
      "Speck cotto",
      "Salsa di senape e miele"
    ],
    description:
      "Un burger che racconta la tradizione Predazzana con un tocco di modernità: il pane al pepe nero avvolge una succulenta carne di bovino, arricchita dal sapore intenso del Puzzone di Moena. I crauti e la mela aggiungono freschezza e dolcezza, mentre lo speck cotto regala una nota affumicata. La salsa di senape e miele completa il tutto con un equilibrio perfetto tra piccantezza e dolcezza.",
    
    modalDescription: "Burger di bovino con Puzzone di Moena, crauti, mela e speck nel pane al pepe nero.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 200, price: 16.50 }],
    seasonBurger: true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1781773829/pardacian_1_smkfnv.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1781773829/pardacian_1_smkfnv.webp",

  } */
  /* ,
  {
    id: 23, // unique identifier
    name: "LONDON",
    ingredients: [
      "Pane ai 7 cereali",
      "Crema di piselli home-made",
      "Nuggets di merluzzo",
      "Pops di patate impanate",
    ],
    description:
      "Un viaggio di sapori tra tradizione e modernità: il pane ai 7 cereali, ricco e fragrante, racchiude una delicata crema di piselli home-made che esalta la freschezza dei nuggets di merluzzo dorati. A completare il tutto, i pops di patate impanate, croccanti e golosi, aggiungono la giusta dose di comfort food in perfetto stile britannico.",
    
    modalDescription: "Pane ai 7 cereali con crema di piselli home-made, nuggets di merluzzo dorati e croccanti pops di patate impanate.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["pesce","burgHero"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 120, price: 14.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1761858613/LONDON_iscceg.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1761858613/LONDON_iscceg.webp",
    backgroundImage: "",
    burgHeroUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1761859802/London-viaggiatore_u1rkdl.webp"
  } *//* ,
   {
    id: 24, // unique identifier
    name: "MONACO",
    ingredients: [
      "Pane Hero",
      "Salsa Ranch",
      "Insalata gentile",
      "Bacon croccante",
      "Petto di pollo panato",
      "Patate lesse",
      "Uovo all'occhio di bue"
    ],
    description:
      "Un panino ricco e deciso, perfetto per chi ama i sapori autentici: il pane Hero accoglie un gustoso petto di pollo panato, croccante fuori e morbido dentro, accompagnato da bacon croccante, uovo all’occhio di bue e patate lesse per un tocco sostanzioso. La salsa Ranch e l’insalata gentile completano il tutto con freschezza e cremosità, per un equilibrio perfetto tra comfort e carattere bavarese.",
    
    modalDescription: "Pane Hero con pollo panato, bacon croccante, uovo all’occhio di bue, patate lesse, insalata gentile e salsa Ranch.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "uovo", "latte"], // list allergens for allergy info
    categories: ["pollo","burgHero"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 120, price: 14.90 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Cipolle caramellate", price: 1.50 },
      { name: "Doppio bacon", price: 2.00 },
      { name: "Salsa Cheddar Cheese", price: 1.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1761858613/MONACO_atiego.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1761858613/MONACO_atiego.webp",
    backgroundImage: "",
    burgHeroUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1761860804/STORY_MONACO_xoxgfp.webp"
  } */
  {
    id: 43, // unique identifier
    name: "RUSTICO",
    ingredients: [
      "Pane bretzel",
      "Carne di manzo",
      "Insalata gentile",
      "Lardo",
      "Senape dolce bavarese",
      "Noci tritate",
    ],
    description:
      "Un panino dal carattere forte e autentico: il pane bretzel racchiude un succulento burger di Angus da 200g, avvolto dalla cremosità del lardo e dal tocco aromatico della senape dolce bavarese. L’insalata gentile dona freschezza, mentre le noci tritate aggiungono una nota croccante e raffinata che esalta ogni morso. Un equilibrio perfetto tra sapori decisi e genuinità montana.",
    
    modalDescription: "Pane bretzel con burger di Angus, lardo, senape dolce bavarese, insalata gentile e noci tritate.",
      side: "Accompagnato da patatine non fritte",
    // autunno 2026: allergens: ["glutine"], // list allergens for allergy info
    allergens: ["glutine", "frutta a guscio", "senape"],
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    // autunno 2026: priceOptions: [{ weight: 100, price: 13.00 }, { weight: 200, price: 14.50 }],
    priceOptions: [{ weight: 100, price: 12.90 }, { weight: 160, price: 13.90 }, { weight: 200, price: 14.50 }],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Cipolle caramellate", price: 1.50 },
      { name: "Uovo al tegame", price: 2.00 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1761858613/RUSTICO_escuqt.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1761858613/RUSTICO_escuqt.webp"
  },
  /* tolto dal menu inverno 2026/27
  {
    id: 26, // unique identifier
    name: "SOLEGGIATO",
    ingredients: [
      "Pane Hero",
      "160g di puro manzo",
      "Insalata gentile",
      "Pancetta arrotolata",
      "Scamorza affumicata",
      "Pomodori soleggiati"
    ],
    description:
      "Un panino dal gusto intenso e mediterraneo: il pane Hero racchiude 160g di puro manzo grigliato alla perfezione, arricchito da scamorza affumicata e pancetta arrotolata croccante per un contrasto irresistibile. L’insalata gentile aggiunge leggerezza, mentre i pomodori soleggiati sprigionano tutto il calore e la dolcezza del sole italiano. Un’esplosione di sapori equilibrati e appaganti.",
    
    modalDescription: "Pane Hero con manzo grigliato, scamorza affumicata, pancetta arrotolata, pomodori soleggiati e insalata gentile.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 12.90 },
      { weight: 100, price: 13.50 },
      { weight: 160, price: 14.50 }
    ],
    seasonBurger: false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Cipolle caramellate", price: 1.50 },
      { name: "Uovo al tegame", price: 2.00 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1761858613/SOLEGGIATO_OTTOBRE_2025_zmsuvo.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1761858613/SOLEGGIATO_OTTOBRE_2025_zmsuvo.webp"
  }, */
 /*  {
    id: 45, // unique identifier
    name: "HALLOWEEN",
    ingredients: [
      "Pane Nero",
      "Carne di manzo",
      "Zucca al forno",
      "Ricotta",
      "Pancetta grigliata",
    ],
    description:
      "Un panino che celebra la stagione autunnale con un tocco di mistero: il pane nero avvolge una succulenta carne di manzo, arricchita dalla dolcezza della zucca al forno e dalla cremosità della ricotta. La pancetta grigliata aggiunge un contrasto croccante e saporito, creando un equilibrio perfetto tra gusto e stagionalità. Un'esperienza culinaria da brivido.",
    
    modalDescription: "Pane Nero con carne di manzo, zucca al forno, ricotta, pancetta grigliata e patatine non fritte.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 16.50 },
    ],
    seasonBurger: true,
    onMenu:true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
     imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1788509261/halloween_burger_bjij7w.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1788509261/halloween_burger_bjij7w.webp"
  }, */
  {
    id: 46, // unique identifier
    name: "KRAMPUS",
    ingredients: [
      "Pane metà nero e metà rosso",
      "Carne di maiale",
      "Rosti di patate",
      "Formaggio di capra",
      "Pancetta affumicata e grigliata",
      "Salsa bbq"
    ],
    description:
      "Un burger da paura, perfetto per chi ama i sapori decisi e la tradizione alpina: il pane metà nero e metà rosso racchiude una succulenta carne di maiale, arricchita da un rosti di patate croccante e dal sapore intenso del formaggio di capra. La pancetta affumicata e grigliata aggiunge un tocco di gusto deciso, mentre la salsa bbq completa il tutto con una nota dolce e affumicata. Un'esperienza culinaria che non lascia indifferenti.",
    
    modalDescription: "Pane metà nero e metà rosso con carne di maiale, rosti di patate, formaggio di capra, pancetta affumicata e grigliata e salsa bbq.",
      side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["maiale"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 16.50 },
    ],
    seasonBurger: false,
    onMenu:false,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1788509262/krampus_burger_cth9ou.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1788509262/krampus_burger_cth9ou.webp"
  },
  {
    id: 47, // unique identifier
    name: "BUENOS AIRES",
    ingredients: [
      "Pane blu",
      "Carne di diaframma",
      "Chimichurri",
      "Verdure pastellate",
      "Coleslaw",
    ],
    description:
      "Un burger che porta i sapori dell’Argentina nel piatto: il pane blu avvolge una succulenta carne di diaframma, arricchita dal gusto intenso del chimichurri e dalla croccantezza delle verdure pastellate. Il coleslaw aggiunge freschezza e leggerezza, creando un equilibrio perfetto tra sapori decisi e texture contrastanti. Un’esperienza culinaria che celebra la tradizione argentina con un tocco moderno.",
    
    modalDescription: "Pane blu con carne di diaframma, chimichurri, verdure pastellate e coleslaw.",
      side: "Accompagnato da patatine non fritte",
    // autunno 2026: allergens: ["glutine", "latticini"], // list allergens for allergy info
    allergens: ["glutine", "latticini", "uova", "senape", "sesamo"],
    categories: ["manzo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    // autunno 2026: priceOptions: [{ weight: 100, price: 16.50 },
    //   ],
    priceOptions: [{ weight: 180, price: 18.90 }],
    seasonBurger: false,
    onMenu:true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Cipolle caramellate", price: 1.50 },
      { name: "Uovo al tegame", price: 2.00 }
    ],
    // foto vecchia: imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1789560657/buenosaires_juym1z.webp",
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018370/buenos-aires-inverno-2026_vyndo5.webp",
    // foto vecchia: imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1789560657/buenosaires_juym1z.webp"
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018370/buenos-aires-inverno-2026_vyndo5.webp",
  },
  {
    id: 48, // unique identifier
    name: "NONNA CLAUS",
    ingredients: [
      "Ciabattina croccante",
      "Lenticchie in umido",
      "Coste al burro",
      "Cotechino casereccio",
      "Salsa cren (rafano) a parte"
    ],
    description:
      "Nasce dalle cucine delle nostre nonne, unico nel suo genere: una ciabattina croccante racchiude lenticchie in umido, coste al burro e cotechino casereccio cotto lentamente a fuoco dolce, come da tradizione delle nostre nonne. Servito con salsa cren (rafano) a parte. Saprà conquistare il vostro palato.",
    modalDescription: "Ciabattina croccante con lenticchie in umido, coste al burro e cotechino casereccio cotto lentamente a fuoco dolce come da tradizione delle nostre nonne. Servito con salsa cren (rafano) a parte.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "latticini"], // list allergens for allergy info
    categories: ["maiale"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 15.90 },
    ],
    seasonBurger: false,
    onMenu: true, // limited edition until 10 January 2027: set back to false afterwards
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1797522341/nonna-claus-burger_qgwktn.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1797522341/nonna-claus-burger_qgwktn.webp"
  },
  {
    id: 49, // unique identifier
    name: "GOLDEN CRUNCH",
    ingredients: [
      "Pane al cacao",
      "Filetto di pollo panato",
      "Avocado",
      "Uovo",
      "Senape affumicata al pepe di Cayenna",
      "Crumble di cipolla"
    ],
    description:
      "Dorato, croccante e sorprendente: il pane al cacao racchiude un filetto di pollo panato, la cremosità dell’avocado e un uovo che avvolge ogni morso. La senape affumicata al pepe di Cayenna aggiunge carattere, mentre il crumble di cipolla regala l’ultima nota croccante.",
    modalDescription: "Pollo panato con avocado, uovo, senape affumicata al pepe di Cayenna e crumble di cipolla nel pane al cacao.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "uova", "senape"], // list allergens for allergy info
    categories: ["pollo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 15.90 }],
    seasonBurger: false,
    onMenu: true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Bacon croccante", price: 1.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018366/golden-crunch-inverno-2026_lllrk4.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018366/golden-crunch-inverno-2026_lllrk4.webp",
  },
  {
    id: 50, // unique identifier
    name: "CANCUN",
    ingredients: [
      "Pane Cristal",
      "Cochinita (maiale sfilacciato e speziato alla messicana)",
      "Salsa verde piccante al tomatillo",
      "Tortillas croccanti",
      "Crema di fagioli neri"
    ],
    description:
      "Un viaggio in Messico: il pane Cristal è farcito con cochinita, maiale sfilacciato e speziato alla messicana, su una vellutata crema di fagioli neri. La salsa verde al tomatillo porta freschezza e piccantezza, mentre le tortillas aggiungono la giusta croccantezza.",
    modalDescription: "Pane Cristal con cochinita di maiale, salsa verde piccante al tomatillo, tortillas croccanti e crema di fagioli neri.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine"], // list allergens for allergy info
    categories: ["maiale", "piccante"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 13.90 }],
    seasonBurger: false,
    onMenu: true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 },
      { name: "Jalapeno", price: 1.50 },
      { name: "Cipolle caramellate", price: 1.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018370/cancun-inverno-2026_u7zup4.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018370/cancun-inverno-2026_u7zup4.webp",
  },
  {
    id: 51, // unique identifier
    name: "MUMBAI",
    ingredients: [
      "Pane HERO",
      "Petto di pollo grigliato",
      "Bacon",
      "Zucchine grigliate",
      "Salsa al curry",
      "Pistacchi"
    ],
    description:
      "I profumi dell’India nel nostro pane HERO: petto di pollo grigliato, bacon croccante e zucchine grigliate incontrano una salsa al curry avvolgente e aromatica. I pistacchi completano il tutto con una nota tostata e raffinata.",
    modalDescription: "Pollo grigliato con bacon, zucchine grigliate, salsa al curry e pistacchi nel pane HERO.",
    side: "Accompagnato da patatine non fritte",
    allergens: ["glutine", "frutta a guscio", "latticini", "uova", "senape"], // list allergens for allergy info
    categories: ["pollo"], // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 100, price: 14.90 }],
    seasonBurger: false,
    onMenu: true,
    extras: [
      { name: "Bacon nelle patate", price: 1.50 },
      { name: "Cheddar nelle patate", price: 1.50 },
      { name: "Cheddar + Bacon nelle patate", price: 2.50 }
    ],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/c_fill,g_auto,w_250,q_auto,f_auto/v1798018366/mumbai-inverno-2026_wmzbzp.webp",
    imageLargeUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/q_auto,f_auto/v1798018366/mumbai-inverno-2026_wmzbzp.webp",
  },
];


export const beers: Beer[] = [
  {
    id: 1, // unique identifier
    name: "KALTENBERG KELLER",
    characteristics: [
      "COLORE • Paglierino opalescente",
      "GUSTO • Amabilmente maltato e leggermente luppolato",
      "RETROGUSTO • Intensi sentori di lievito",
      "GRADO ALCOLICO • 5,1%"
    ],
    description:
      "SUA ALTEZZA, LA BIRRA. Tutto nasce con il casato dei Wittelsbach che ha regnato per oltre 700 anni in Baviera, influenzando e caratterizzando fortemente la tradizione e la cultura birraria tedesca. Oggi il Principe Luitpold di Baviera continua a tramandare le speciali ricette della gamma König Ludwig e Kaltenberg, garantendone la qualità.",
    beerType: "Lager non filtrata", // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 0.20, price: 2.90 }, { weight: 0.40, price: 5.50 }],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1752652306/karltenberg-keller-small_btncjy.png",
    imageLargeUrl: "",
    backgroundImage: ""
  },
  {
    id: 2, // unique identifier
    name: "PATER LINUS BLANCHE",
    characteristics: [
      "COLORE • Bianco opalescente",
      "GUSTO • Fresco, fruttato (agrumato), leggermente speziato",
      "RETROGUSTO • Note di coriandolo e di arance Curaçao",
      "GRADO ALCOLICO • 4,5%"
    ],
    description:
      "QUANDO LA BIRRA È UNA VOCAZIONE. Godersi una birra d’abbazia è un’esperienza che va ben oltre il gusto. Dietro c’è un mondo fatto di passione e pazienza, come nel caso della Pater Linus, la cui ricetta è stata creata dall’omonimo priore dell’Abbazia di Koenigmuenster, in Germania, e tramandata fino a oggi grazie all’ostinazione dei monaci benedettini che l’hanno custodita senza alterarne l’anima.",
    beerType: "Abbazia Blanche",
    priceOptions: [{ weight: 0.25, price: 3.50 }, { weight: 0.50, price: 6.00 }],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1752652306/pater-linus-small_o9p264.png",
    imageLargeUrl: "",
    backgroundImage: ""
  },
  {
    id: 3, // unique identifier
    name: "OBERBRÄU DOPPIO MALTO ROSSA",
    characteristics: [
      "COLORE • Ambrato intenso",
      "GUSTO • Aroma intenso e fruttato",
      "RETROGUSTO • Note di malto e caramello",
      "GRADO ALCOLICO • 6,5%"
    ],
    description:
      "CAPOLAVORO DELL’ARTE BIRRARIA BAVARESE. Oberbräu 1605 ha le sue origini in Holzkirchen, un paesino incastonato nelle innevate alpi bavaresi. Nel 1605 la famiglia reale Wittelsbach concesse agli abitanti di Holzkirchen i diritti di produzione della birra. Il giorno dell’ufficializzazione di questo permesso, tutti gli abitanti festeggiarono per le strade cantando e ballando e non si sprecò tempo nell’inaugurare il birrificio locale per la produzione della birra denominata inizialmente Holzkirchener Oberbräu. Questo momento segnò l’inizio di un patrimonio di birra d’eccellenza. Da allora e in stretta aderenza alla legge di purezza, Oberbräu 1605 è magistralmente prodotta con acqua, luppolo e orzo. Più di 400 anni dopo, la birreria di Holzkirchen produce ancora questo autentico capolavoro dell’arte birarria bavarese sotto il controllo del Principe Luitpold di Baviera.",
    beerType: "Doppio malto rossa, bassa fermentazione", // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 0.20, price: 2.90 }, { weight: 0.40, price: 5.50 }],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1752652306/oberrau-dm-small_r90sjj.png",
    imageLargeUrl: "",
    backgroundImage: ""
  },
  {
    id: 4, // unique identifier
    name: "RYE RIVER RETRO IPA",
    characteristics: [
      "COLORE • Dorato intenso",
      "GUSTO • Equilibrato, maltato e floreale",
      "RETROGUSTO • Balsamico, floreale e agrumato",
      "GRADO ALCOLICO • 5,6%"
    ],
    description:
      "Rye River è un birrificio artigianale indipendente nato nel 2013 nella contea di Kildare, vicino a Dublino (Irlanda). Ha vinto oltre 180 premi internazionali per le sue birre, tutte realizzate con grande passione. Tutte le ricette hanno un profilo dell’acqua unico che corrisponde allo stile della birra. Utilizzano malti selezionati a mano con combinazioni diverse per ogni birra selezionando i migliori luppoli da tutto il mondo per assicurarsi che siano il più freschi possibile.",
    beerType: "IPA",
    priceOptions: [{ weight: 0.20, price: 2.90 }, { weight: 0.40, price: 5.50 }],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1752652306/rye-river-small_soky7d.png",
    imageLargeUrl: "",
    backgroundImage: ""
  },
  {
    id: 5, // unique identifier
    name: "WARSTEINER PREMIUM FRESH (ALC. 0,0%)",
    characteristics: [
      "COLORE • Oro chiaro",
      "GUSTO • Vivace, leggermente amarognolo, con delicato sentore di malto",
      "RETROGUSTO • Fresco, vivace e leggermente fruttato",
      "GRADO ALCOLICO • 0,0%"
    ],
    description:
      "Rye River è un birrificio artigianale indipendente nato nel 2013 nella contea di Kildare, vicino a Dublino (Irlanda). Ha vinto oltre 180 premi internazionali per le sue birre, tutte realizzate con grande passione. Tutte le ricette hanno un profilo dell’acqua unico che corrisponde allo stile della birra. Utilizzano malti selezionati a mano con combinazioni diverse per ogni birra selezionando i migliori luppoli da tutto il mondo per assicurarsi che siano il più freschi possibile.",
    beerType: "Premium pilsner analcolica", // e.g., vegan, vegetarian, fish, beef, spicy...
    priceOptions: [{ weight: 0.30, price: 3.50 }, { weight: 0.20, price: 6 }],
    imageSmallUrl: "https://res.cloudinary.com/dvr9t29vj/image/upload/v1752652306/warsteiner-small_tmbezy.png",
    imageLargeUrl: "",
    backgroundImage: ""
  }
]

export const cammBeer = {
	title: "CAMM - LA REGINA DELLE BIRRE!",
	subtitle: " PRODOTTA IN ESCLUSIVA PER HERO. Non pastorizzata,  a bassa fermentazione beverina e con una nota pepata",
	description: "CAMM è una birra artigianale nata dalla collaborazione tra Mauro, Anna, Chantal e il birrificio di Fiemme, con il Mastro Birraio Michele Gilmozzi. Dopo mesi di sperimentazioni, hanno creato una Helles non pastorizzata, senza conservanti, maturata per 40 giorni. Il suo gusto equilibrato e amarognolo è arricchito dal pepe di Sichuan, che le dona un aroma originale. CAMM rappresenta la passione, l’amicizia e l’innovazione dei quattro amici, offrendo un’esperienza unica ad ogni sorso.",

  priceOptions: [
    {weight: 200, price: 2.90},
    {weight: 400, price: 5.50}
  ] as WeightOption[]
}
