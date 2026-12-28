// app/privacy/page.tsx
import { Container } from 'react-bootstrap';

export const metadata = {
  title: 'Privacy e Cookie Policy | Hero Burger',
  description: 'Informativa sulla privacy e sui cookie di Hero – La Casa del Burger',
};

// Se cambia qualcosa sul sito (nuovo modulo, nuovo servizio esterno, nuovi cookie),
// aggiornare anche questa pagina e la data qui sotto.
const LAST_UPDATED = '28 dicembre 2026';

export default function PrivacyPage() {
  return (
    <Container className="py-5">
      <h1 className="mb-4 text-center">Informativa sulla Privacy e sui Cookie</h1>

      <p>
        In questa pagina spieghiamo quali dati personali raccogliamo tramite il
        sito herolacasadelburger.it, perché lo facciamo e quali sono i tuoi
        diritti, in base al Regolamento UE 2016/679 (<strong>GDPR</strong>).
      </p>

      <h2 className="mt-4">1. Chi tratta i tuoi dati</h2>
      {/* DA COMPLETARE: ragione sociale e partita IVA del titolare */}
      <p>
        Il titolare del trattamento è <strong>Hero – La Casa del Burger</strong>,
        Via Minghetti 1, Predazzo (TN). <br />
        📧{' '}
        <a href="mailto:info@herolacasadelburger.it">
          info@herolacasadelburger.it
        </a>{' '}
        – 📞 <a href="tel:+393334160031">+39 333 41 60 031</a>
      </p>

      <h2 className="mt-4">2. Quali dati raccogliamo e perché</h2>
      <ul>
        <li>
          <strong>Richiesta di preventivo per eventi:</strong> nome, cognome,
          email, telefono, data e orario, numero di persone, scelte di menu e
          note. Li usiamo per rispondere alla tua richiesta e preparare il
          preventivo (misure precontrattuali richieste da te).
        </li>
        <li>
          <strong>Lavora con noi:</strong> nome, cognome, email, telefono,
          presentazione e CV. Li usiamo solo per valutare la tua candidatura
          (misure precontrattuali richieste da te). Ti chiediamo di non inserire
          dati sensibili non necessari, ad esempio sulla salute.
        </li>
        <li>
          <strong>Commenti agli articoli del blog:</strong> nome o nickname,
          email e testo del commento. Nome e testo sono pubblici, l’email no. Li
          usiamo per pubblicare il commento e, se serve, contattarti in merito
          (consenso, che dai inviando il commento).
        </li>
        <li>
          <strong>Statistiche di visita:</strong> pagine viste, clic sui pulsanti
          di prenotazione, tipo di dispositivo e un identificativo casuale del
          browser. Le raccogliamo con Google Analytics{' '}
          <strong>solo se accetti i cookie</strong> (consenso).
        </li>
        <li>
          <strong>Dati tecnici di navigazione:</strong> ad esempio l’indirizzo
          IP, necessario per mostrarti il sito e proteggerlo (legittimo
          interesse).
        </li>
      </ul>
      <p>
        Compilare i moduli è facoltativo, ma senza i dati obbligatori non possiamo
        rispondere alla richiesta. Non vendiamo i tuoi dati, non facciamo
        pubblicità mirata e non prendiamo decisioni automatizzate.
      </p>

      <h2 className="mt-4">3. Servizi esterni che utilizziamo</h2>
      <ul>
        <li>
          <strong>Netlify</strong> – ospita il sito
        </li>
        <li>
          <strong>Supabase</strong> – database dei commenti del blog
        </li>
        <li>
          <strong>FormSubmit</strong> – ci inoltra via email i moduli “preventivo”
          e “Lavora con noi”
        </li>
        <li>
          <strong>Google Analytics</strong> – statistiche di visita, solo con il
          tuo consenso
        </li>
        <li>
          <strong>CookieScript</strong> – banner dei cookie e registrazione della
          tua scelta
        </li>
        <li>
          <strong>Cloudinary</strong> – immagini e video del sito
        </li>
        <li>
          <strong>OpenStreetMap</strong> – mappa per raggiungerci
        </li>
      </ul>
      <p>
        Per fornire questi contenuti i servizi ricevono il tuo indirizzo IP.
        Alcuni, come Google e Netlify, hanno sede negli Stati Uniti: i dati
        possono quindi essere trattati anche fuori dall’Unione Europea. Per
        informazioni sulle garanzie applicate puoi scriverci.
      </p>
      <p>
        Le prenotazioni dei tavoli avvengono sul sito di{' '}
        <strong>Plateform</strong>, che ha una propria informativa. Lo stesso vale
        per i social network a cui rimandano i nostri link.
      </p>

      <h2 className="mt-4">4. Per quanto tempo li conserviamo</h2>
      <ul>
        <li>
          Richieste di preventivo: per il tempo necessario a gestire la richiesta
          e l’eventuale evento
        </li>
        <li>
          Candidature: per il tempo necessario a valutarle
        </li>
        <li>
          Commenti ed email associate: finché il commento resta pubblicato, salvo
          tua richiesta di cancellazione
        </li>
        <li>Cookie: per la durata indicata qui sotto</li>
      </ul>

      <h2 className="mt-4">5. Cookie</h2>
      <p>
        Usiamo un cookie tecnico, sempre attivo, e i cookie statistici di Google
        Analytics, che vengono installati <strong>solo se accetti</strong>. Se
        rifiuti o chiudi il banner con la X, il sito funziona normalmente senza
        cookie statistici.
      </p>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Cookie</th>
              <th>Fornitore</th>
              <th>A cosa serve</th>
              <th>Tipo</th>
              <th>Durata</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>CookieScriptConsent</td>
              <td>CookieScript</td>
              <td>Ricorda la tua scelta sui cookie</td>
              <td>Tecnico</td>
              <td>180 giorni</td>
            </tr>
            <tr>
              <td>_ga, _ga_468DWJLVY4</td>
              <td>Google Analytics</td>
              <td>Distinguono i browser per contare visite e clic</td>
              <td>Statistico, con consenso</td>
              <td>Fino a 2 anni</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Puoi cambiare idea in qualsiasi momento con l’icona del cookie in basso
        nella pagina: se ritiri il consenso, Google Analytics si ferma e i suoi
        cookie vengono cancellati.
      </p>

      <h2 className="mt-4">6. I tuoi diritti</h2>
      <p>
        Puoi chiederci in ogni momento di accedere ai tuoi dati, correggerli,
        cancellarli, limitarne l’uso, riceverli in formato leggibile o opporti al
        loro trattamento. Puoi anche ritirare un consenso già dato, senza effetti
        su quanto fatto prima. Basta scrivere a{' '}
        <a href="mailto:info@herolacasadelburger.it">
          info@herolacasadelburger.it
        </a>
        .
      </p>
      <p>
        Se ritieni che i tuoi dati non siano trattati correttamente, puoi
        presentare reclamo al{' '}
        <a
          href="https://www.garanteprivacy.it"
          target="_blank"
          rel="noopener noreferrer"
        >
          Garante per la protezione dei dati personali
        </a>
        .
      </p>

      <h2 className="mt-4">7. Modifiche</h2>
      <p>
        Possiamo aggiornare questa informativa: la versione più recente è sempre
        su questa pagina. Ultimo aggiornamento: {LAST_UPDATED}.
      </p>
    </Container>
  );
}
