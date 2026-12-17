// A regular restaurant event (karaoke night, tasting, party, etc.). Can span
// a single day (from === to) or a longer period, just like the
// limited-edition entries below.
export interface RestaurantEvent {
  id: number;
  icon: string; // root-relative path into /public, e.g. '/events-icons/karaoke.svg' or '/burger-jukebox-tiny.webp'
  title: string;
  from: string; // ISO date string, e.g. '2026-09-12'. For a one-day event, set to === from.
  to: string; // ISO date string, e.g. '2026-09-12'
  link?: string;
  videoLink?: string; // optional hosted video URL (e.g. Cloudinary), played directly in an in-page modal instead of opening `link` in a new tab
  imageLink?: string; // optional image (e.g. a poster) shown in an in-page modal; takes the place of `link` on the row, which becomes the modal's booking button
  description?: string; // optional text shown under the image in the image modal; line breaks are kept
}

// A "limited edition" burger entry: a special burger available for a short
// time (usually less than a month), shown in the calendar as
// "Limited Edition: <name>". It references a Burger from menuItems.tsx by id
// instead of carrying its own icon/title/link. The burger itself usually has
// onMenu: false so it stays out of the menu page.
// Not to be confused with the Season Burger (Burger.seasonBurger), which
// changes every season and is shown in the homepage marquee.
export interface LimitedEditionEvent {
  id: number;
  burgerId: number; // set this to the Burger.id of the limited edition
  from: string; // ISO date string, e.g. '2026-09-01'
  to: string; // ISO date string, e.g. '2026-09-30'
}

// Discriminated union so the component can render either kind of row
// without guessing at shape.
export type CalendarEntry =
  | { kind: 'event'; data: RestaurantEvent }
  | { kind: 'limitedEdition'; data: LimitedEditionEvent };

// --- DATA -------------------------------------------------------------
// Edit these arrays to add/remove events. Dates use ISO format
// (YYYY-MM-DD) so they sort and parse predictably.
//
// Google Analytics: any `link` to heroburger.plateform.app is tracked
// automatically by events-calendar.tsx (esperienze_click for
// /frontpage/esperienze..., prenota_click for the booking page). If you add
// a Plateform link anywhere else on the site, track it too — see CLAUDE.md.

export const restaurantEvents: RestaurantEvent[] = [
  {
    id: 1,
    icon: '/logos/kanta-game-logo.webp',
    title: '🧑‍🎤Serata Kanta Game🎤',
    from: '2026-10-01',
    to: '2026-10-01',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/377bca57f7e0ac982c0f737c0169f9cf',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1788526568/kanta-game_yzhbgw.mp4'

  },
  {
    id: 2,
    icon: '/burger-jukebox-tiny.webp',
    title: '🍔Burger & Jukebox🎶',
    from: '2026-10-22',
    to: '2026-10-22',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/e9528526631b43d3c5b394694c32f6a0',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1777392357/Video-2026-04-10-13-37-10_kjtxcr.mp4',
  },
  {
    id: 3,
    icon: '/MarqueeImgs/envelopes_stack_shrunk.png',
    title: '🎂Si parte con le buste del Compleanno Hero!🎁',
    from: '2026-09-21',
    to: '2026-10-31',
    link: '/buste',
  },
  {
    id: 4,
    icon: '/MarqueeImgs/pumpkin.webp',
    title: '🧛Halloween party👻',
    from: '2026-10-31',
    to: '2026-10-31',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/3a9c0cdf7849371c384251b0838b2061',
  },
  {
    id: 5,
    icon: '/logos/kanta-game-logo.webp',
    title: '🧑‍🎤Serata Kanta Game🎤',
    from: '2026-11-05',
    to: '2026-11-05',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/377bca57f7e0ac982c0f737c0169f9cf',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1788526568/kanta-game_yzhbgw.mp4'
  },
  {
    id: 6,
    icon: '/burger-jukebox-tiny.webp',
    title: '🍔Burger & Jukebox🎶',
    from: '2026-11-26',
    to: '2026-11-26',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/e9528526631b43d3c5b394694c32f6a0',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1777392357/Video-2026-04-10-13-37-10_kjtxcr.mp4',
  },
  {
    id: 7,
    icon: '/events-icons/desmontegada-icon.svg',
    title: '🍺Bavarian Fest🍺',
    from: '2026-10-04',
    to: '2026-10-04',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/3e826753b671cded01d9ced150048a17',
  },
  {
    id: 7,
    icon: '/events-icons/san-martino-icon.svg',
    title: '🔥San Martino🔔',
    from: '2026-11-11',
    to: '2026-11-11',
  },
  {
    id: 8,
    icon: '/logos/kanta-game-logo.webp',
    title: '🧑‍🎤Serata Kanta Game🎤',
    from: '2026-12-03',
    to: '2026-12-03',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/377bca57f7e0ac982c0f737c0169f9cf',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1788526568/kanta-game_yzhbgw.mp4'
  },
  {
    id: 9,
    icon: '/burger-jukebox-tiny.webp',
    title: '🍔Burger & Jukebox🎶',
    from: '2026-12-17',
    to: '2026-12-17',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/e9528526631b43d3c5b394694c32f6a0',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1777392357/Video-2026-04-10-13-37-10_kjtxcr.mp4',
  },
  {
    id: 10,
    icon: '/events-icons/krampus-icon.webp',
    title: '👹Arrivano i Krampus!⛓️',
    from: '2026-12-06',
    to: '2026-12-06'
  },
   {
    id: 11,
    icon: '/events-icons/santa-grinch-icon.webp',
    title: '🎅Babbo Natale e il Grinch!🤢',
    from: '2026-12-23',
    to: '2026-12-23',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/fe1b3e61e651c77b457e9e99a3a09529/reserve',
    imageLink: '/events/babbo-natale-grinch.webp',
    description: `Il 23 dicembre vi aspetta una serata davvero speciale!

Il Natale si trasforma in un'esperienza magica per grandi e piccini!
Vi aspettiamo per una serata speciale: BABBO NATALE 🎅 farà visita qui da HERO, arriverà carico di regali, pronto a sorprendere i bambini con la sua presenza affettuosa e a scattare foto indimenticabili insieme a loro.

MA ATTENZIONE... con lui arriverà anche il GRINCH 💚 che, con il suo carattere buffo e simpatico, sarà al nostro fianco per assicurarsi che il divertimento non manchi mai.`,
  },
  {
    id: 12,
    icon: '/events-icons/calendario-avvento-icon.webp',
    title: "🎄Il Calendario dell'Avvento di Hero🎁",
    from: '2026-12-01',
    to: '2026-12-23',
    link: 'https://heroburger.plateform.app/frontpage/esperienze',
    imageLink: '/events/calendario-avvento.webp',
    description: `Ogni giorno, dal 1° al 23 dicembre, ti aspetta una sorpresa diversa!

🍔 Prenota il tuo tavolo
🎁 Vieni a mangiare da Hero
✨ Ritira il premio del giorno

23 giorni, 23 sorprese e un solo posto dove trovarle: HERO! ❤️`,
  },

  // --- GENNAIO 2027 ---
  {
    id: 13,
    icon: '/logos/kanta-game-logo.webp',
    title: '🧑‍🎤Serata Kanta Game🎤',
    from: '2027-01-14',
    to: '2027-01-14',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/377bca57f7e0ac982c0f737c0169f9cf',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1788526568/kanta-game_yzhbgw.mp4'
  },
  {
    id: 14,
    icon: '/burger-jukebox-tiny.webp',
    title: '🍔Burger & Jukebox🎶',
    from: '2027-01-21',
    to: '2027-01-21',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/e9528526631b43d3c5b394694c32f6a0',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1777392357/Video-2026-04-10-13-37-10_kjtxcr.mp4',
  },

  // --- FEBBRAIO 2027 ---
  {
    id: 16,
    icon: '/logos/kanta-game-logo.webp',
    title: '🧑‍🎤Serata Kanta Game🎤',
    from: '2027-02-04',
    to: '2027-02-04',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/377bca57f7e0ac982c0f737c0169f9cf',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1788526568/kanta-game_yzhbgw.mp4'
  },
  {
    id: 17,
    icon: '/burger-jukebox-tiny.webp',
    title: '🍔Burger & Jukebox🎶',
    from: '2027-02-18',
    to: '2027-02-18',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/e9528526631b43d3c5b394694c32f6a0',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1777392357/Video-2026-04-10-13-37-10_kjtxcr.mp4',
  },
  {
    id: 18,
    icon: '/Experiences/hearts.png',
    title: '💘San Valentino💘',
    from: '2027-02-14',
    to: '2027-02-14',
  },
  {
    id: 19,
    icon: '/events-icons/martedi-grasso-icon.webp',
    title: '🎭Martedì Grasso🎉',
    from: '2027-02-09',
    to: '2027-02-09',
  },
  {
    id: 20,
    icon: '/events-icons/burger-maschera-icon.webp',
    title: '🍔I Burger in maschera🎭',
    from: '2027-02-04',
    to: '2027-02-09',
  },
  {
    id: 21,
    icon: '/events-icons/beer-to-ride-icon.webp',
    title: '🚲Beer to Ride🍺',
    from: '2027-02-11',
    to: '2027-02-11',
  },

  // --- MARZO 2027 ---
  {
    id: 22,
    icon: '/logos/kanta-game-logo.webp',
    title: '🧑‍🎤Serata Kanta Game🎤',
    from: '2027-03-04',
    to: '2027-03-04',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/377bca57f7e0ac982c0f737c0169f9cf',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1788526568/kanta-game_yzhbgw.mp4'
  },
  {
    id: 23,
    icon: '/burger-jukebox-tiny.webp',
    title: '🍔Burger & Jukebox🎶',
    from: '2027-03-18',
    to: '2027-03-18',
    link: 'https://heroburger.plateform.app/frontpage/esperienze/e9528526631b43d3c5b394694c32f6a0',
    videoLink: 'https://res.cloudinary.com/dvr9t29vj/video/upload/v1777392357/Video-2026-04-10-13-37-10_kjtxcr.mp4',
  },
  {
    id: 24,
    icon: '/events-icons/beer-to-ride-icon.webp',
    title: '🚲Beer to Ride🍺',
    from: '2027-03-11',
    to: '2027-03-11',
  },
];

// Limited editions shown in the calendar. Set the burgerId and the dates by
// hand for each one; the entry appears in the month of its `from` date.
export const limitedEditionEvents: LimitedEditionEvent[] = [
  {
    id: 1,
    burgerId: 45, // HALLOWEEN
    from: '2026-10-12',
    to: '2026-11-01',
  },
  {
    id: 2,
    burgerId: 46, // KRAMPUS
    from: '2026-11-16',
    to: '2026-12-06',
  },
  {
    id: 3,
    burgerId: 48, // NONNA CLAUS
    from: '2026-12-23',
    to: '2027-01-10',
  },
];