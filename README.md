# siamoape.it

Sito di APE ODV, Associazione di Psicologia dell'Emergenza.
Fatto con [Astro](https://astro.build), pubblicabile su GitHub Pages o Cloudflare Workers come sito statico.

## Comandi

| Comando | Cosa fa |
| --- | --- |
| `npm install` | Installa le dipendenze |
| `npm run dev` | Apre il sito in locale su `localhost:4321` |
| `npm run build` | Genera il sito in `dist/` |
| `npm run deploy` | Genera e pubblica su Cloudflare Workers |

## Dove si cambiano le cose

- **Contatti, orari, IBAN, codice fiscale, iscrizione al RUNTS:** `src/data/sito.json`
- **Voci del menu:** `src/data/menu.ts`
- **Testi:** `src/pages/`
- **Colori e stile:** `src/styles/global.css`
- **Notizie:** dal pannello (sotto), oppure un file in `src/content/notizie/`

## Notizie

La sezione è nascosta finché in `src/data/sito.json` c'è `"notizie": false`; con `true` torna nel menu, nel piede e nella home.

La pagina `/notizie/` è la prima voce del menu. Finché non c'è una notizia vera mostra quelle con `esempio: true`, che poi spariscono da sole. Nella home compaiono solo le notizie vere.
Si scrivono da [Pages CMS](https://app.pagescms.org), senza toccare il codice: `.pages.yml` descrive il modulo e ogni salvataggio diventa un commit che pubblica il sito.

1. Chi gestisce il repository entra in Pages CMS con GitHub e autorizza solo questo repository.
2. Da Collaborators invita il presidente con la sua email: non gli serve un account GitHub.

Se una notizia ha un errore la pubblicazione si ferma e resta online la versione precedente.

## Domini

- `siamoape.it` è il dominio principale, `apeancona.it` rimanda lì.
- Entrambi si registrano su OVHcloud, intestati all'associazione, con i nameserver di Cloudflare.
- Prima di cambiare i nameserver va disattivato DNSSEC su OVHcloud. Poi si riattiva da Cloudflare.
- La posta di `siamoape.it` è su Microsoft 365: i record MX, SPF, DKIM e DMARC vanno in Cloudflare, senza proxy. DANE richiede DNSSEC attivo.
- La PEC resta quella attuale.

## Pubblicazione automatica

**GitHub Pages:** Settings > Pages > Source > GitHub Actions (una volta sola).
Poi ogni push su `main` pubblica il sito con `.github/workflows/pages.yml`.
Nei link interni usare sempre `percorso('/pagina/')`, così funzionano anche in una sottocartella.
GitHub Pages ignora `public/_headers`, che vale solo su Cloudflare.

**Cloudflare Workers:** Workers & Pages, crea un Worker collegando questo repository.
Comando di build `npm run build`, comando di deploy `npx wrangler deploy`.

## Prima di andare online

- [ ] Testi approvati da APE, soprattutto quelli per bambini e la frase "ti richiamiamo noi"
- [ ] IBAN confermato con un estratto conto
- [ ] Pagina privacy (`src/pages/privacy.astro`): far verificare la bozza e completare i punti evidenziati in giallo
- [ ] Se si passa a Cloudflare, aggiornare nella privacy chi ospita il sito
- [ ] Domini siamoape.it e apeancona.it registrati e collegati
- [ ] Nuova email in `src/data/sito.json` e nella pagina privacy (oggi cita Gmail)
- [ ] Pages CMS collegato e aggiunto alla pagina privacy, se serve
- [ ] Dichiarazione di accessibilità (`src/pages/accessibilita.astro`): approvata da APE. Aggiornare la data quando cambia il sito
- [ ] Quando il dominio funziona in HTTPS, aggiungere `Strict-Transport-Security` in `public/_headers`, partendo da una durata breve
- [ ] Con una prima notizia vera, `"notizie": true` in `src/data/sito.json`
- [ ] `"online": true` in `src/data/sito.json` (finché è `false`, i motori di ricerca non indicizzano il sito)

I font sono inclusi nel sito e non ci sono cookie o richieste a servizi esterni. L'unico script è `public/torna-su.js`, la freccia per tornare in cima.
Il logo è di APE ODV. Il logo ANPAS Marche (`public/anpas-marche.webp`) è del Comitato regionale e viene da anpasmarche.org.
