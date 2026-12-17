# Hero – La Casa del Burger

Sito Next.js (App Router) del ristorante Hero Burger di Predazzo. I contenuti (menu, eventi, recensioni…) stanno nei file in `src/app/Services/`.

## Season Burger e Limited Edition: sono due cose diverse

- **Season Burger**: cambia ogni stagione. È il burger con `seasonBurger: true` in `menuItems.tsx` (uno solo alla volta) e compare nel **marquee** della home con la scritta "BURGER DI STAGIONE!". Di solito è anche nel menu.
- **Limited Edition**: dura poco, di solito meno di un mese. Si aggiunge il burger in `menuItems.tsx` (di solito con `onMenu: false`, così non compare nel menu) e una voce in `limitedEditionEvents` in `eventsService.ts` con le date: compare nel **calendario** come "Limited Edition: <nome>".
- `onMenu: false` vuol dire solo "nascondi dal menu e dal carosello della home", non "è una limited edition".
- Non usare più "burger del mese / burger of the month" nel codice.

## Google Analytics: ogni link a Plateform deve inviare un evento

Ogni pulsante o link che porta a `heroburger.plateform.app` deve inviare un evento a Google Analytics con `sendGAEvent` (da `@next/third-parties/google`). Quando aggiungi un nuovo pulsante, modal o evento con un link a Plateform, aggiungi anche il tracciamento.

| Link | Evento GA |
|---|---|
| `https://heroburger.plateform.app/` (prenotazione; Plateform aggiunge `/welcome` da solo) | `prenota_click` |
| `https://heroburger.plateform.app/frontpage/esperienze` e le singole esperienze `…/frontpage/esperienze/<codice>` | `esperienze_click` |

Parametri da inviare sempre:

```ts
sendGAEvent('event', 'prenota_click', {   // oppure 'esperienze_click'
  button_location: 'nome_del_punto',      // es. 'navbar', 'burger_modal', 'event_video_modal'
  restaurant: 'Hero Burger Predazzo',
  // più un dato che identifica cosa è stato cliccato, se c'è:
  // event_name, burger_name, beer_name
});
```

Note:
- **Eventi del calendario** (`src/app/Services/eventsService.ts`): non serve aggiungere codice. `events-calendar.tsx` traccia già da solo ogni `link` a Plateform con `trackPlateformClick`, scegliendo l'evento giusto in base all'URL. Basta inserire il `link` corretto.
- **Pulsanti in componenti server** (pagine senza `'use client'`): l'`onClick` non funziona lì, quindi crea un piccolo componente client per il pulsante, come `src/app/staffAndPremises/reserve-button-client.tsx`.
- I link a Plateform scritti nel testo degli articoli del blog (`seedBlogData.js`, database) non vanno tracciati.
- Un nuovo valore di `button_location` va bene, ma deve essere breve, in snake_case e descrivere dove si trova il pulsante.
