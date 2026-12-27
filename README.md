# associazioneape.org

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

- **Contatti, orari, IBAN, codice fiscale:** `src/data/sito.json`
- **Voci del menu:** `src/data/menu.ts`
- **Testi:** `src/pages/`
- **Colori e stile:** `src/styles/global.css`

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
- [ ] Dominio associazioneape.org registrato e collegato
- [ ] `"online": true` in `src/data/sito.json` (finché è `false`, i motori di ricerca non indicizzano il sito)

I font sono inclusi nel sito e non ci sono cookie o richieste a servizi esterni. L'unico script è `public/torna-su.js`, la freccia per tornare in cima.
Il logo è di APE ODV.
