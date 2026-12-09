# Alfredo Tuttofare — sito vetrina

Sito statico di 2 pagine (Home e Servizi) realizzato con [Astro](https://astro.build) e TypeScript.

## Struttura

```
src/config/site.ts     Dati del sito (nome, contatti, mappa, foto, flag recensioni)
src/pages/             Pagine: index.astro (Home), servizi.astro (Servizi)
src/layouts/Base.astro Layout comune (header, footer, meta)
src/components/        Componenti (Reviews.astro)
src/lib/reviews.ts     Recensioni Google (TO BE, non implementate)
src/styles/global.css  Stile
public/images/         Foto (oggi segnaposto SVG da sostituire)
wrangler.jsonc         Configurazione deploy Cloudflare
```

## Sviluppo locale

Requisiti: Node.js 20+ e npm.

```bash
npm install        # installa le dipendenze
npm run dev        # server di sviluppo su http://localhost:4321
npm run check      # controllo dei tipi TypeScript
npm run build      # controllo + build di produzione nella cartella dist/
npm run preview    # anteprima della build
```

## Personalizzazione

- Modifica nome, telefono, email, indirizzo, zona servita e mappa in `src/config/site.ts`.
- Sostituisci i segnaposto in `public/images/` con le foto vere, mantenendo i nomi
  (`ritratto`, `al-lavoro`, `serramenti`, `fabbro`, `legno`, `manutenzione`).
  Se cambi estensione (es. `.jpg`), aggiorna i percorsi in `site.ts` e in `src/pages/servizi.astro`.
- **Recensioni Google (TO BE):** il flag `site.reviews.enabled` è `false` e `src/lib/reviews.ts`
  è solo predisposto. Quando verranno implementate serviranno `GOOGLE_PLACES_API_KEY` e `GOOGLE_PLACE_ID` (da impostare come secret sull'hosting, non servono per la mappa).

## Deploy

Il sito è **statico**: `npm run build` genera tutto in `dist/`. Quella cartella può essere
pubblicata su qualsiasi hosting, senza server né database.

| Impostazione        | Valore          |
| ------------------- | --------------- |
| Build command       | `npm run build` |
| Cartella di output  | `dist`          |
| Versione Node       | 20 o superiore  |

### Cloudflare (Wrangler)

`wrangler.jsonc` è il file di configurazione di [Wrangler](https://developers.cloudflare.com/workers/wrangler/),
la CLI di Cloudflare. Con Workers Static Assets pubblica `dist/` direttamente sulla rete Cloudflare:

```jsonc
{
  "name": "alfredo-tuttofare",          // nome del progetto, diventa <nome>.<account>.workers.dev
  "compatibility_date": "2026-12-01",   // versione del runtime Cloudflare
  "assets": {
    "directory": "./dist",              // cartella da pubblicare
    "html_handling": "auto-trailing-slash", // /servizi serve servizi/index.html
    "not_found_handling": "404-page"    // usa la pagina 404 se presente
  }
}
```

Deploy manuale:

```bash
npx wrangler login     # una sola volta: autenticazione nel browser
npm run deploy         # build + wrangler deploy
npm run cf:preview     # anteprima locale con Wrangler (build + wrangler dev)
```

Deploy automatico da Git: nella dashboard Cloudflare (Workers & Pages → Create → Import a repository)
imposta build command `npm run build` e deploy command `npx wrangler deploy`.
Per un dominio personalizzato: dashboard → progetto → Settings → Domains & Routes.

### Altre piattaforme

Il processo è sempre lo stesso: eseguire la build e pubblicare `dist/`.

- **Netlify / Vercel / GitHub Pages / Cloudflare Pages (git):** collega il repository, imposta
  build command `npm run build` e output directory `dist`. Per GitHub Pages in un sotto-percorso
  imposta `site` e `base` in `astro.config.mjs`.
- **Hosting tradizionale (FTP / SFTP / cPanel):** esegui `npm run build` in locale e carica
  il contenuto di `dist/` nella cartella pubblica del server (es. `public_html`).
- **Server proprio (nginx, Apache):** copia `dist/` nella document root. Le pagine sono in
  `dist/index.html` e `dist/servizi/index.html`, quindi non servono regole di rewrite.

Dopo il deploy verifica che le due pagine (`/` e `/servizi`) si aprano e che le foto siano caricate.
