# Alsazia low cost

Guida di viaggio per telefono che funziona offline.

## Pubblicare su GitHub Pages

1. Crea un repository pubblico.
2. **Add file > Upload files**: carica tutti i file, senza metterli in una cartella, e conferma con **Commit changes**.
3. **Settings > Pages**: in *Branch* scegli `main` e `/ (root)`, poi **Save**.
4. Dopo qualche minuto il sito è su `https://TUO-NOME.github.io/NOME-REPOSITORY/`.

## Modificare i contenuti

Apri `index.html`, premi la matita e cerca con Ctrl+F:

| Cerca | Contiene |
|---|---|
| `SEZIONE 4` | i luoghi |
| `SEZIONE 5` | le schede: cosa vedere, dove pranzare, informazioni, curiosità |
| `SEZIONE 6` | l'itinerario |
| `SEZIONE 7` | gli spartiti inclusi nel sito |
| `SEZIONE 2` | i colori e lo stile |

Se dopo una modifica la pagina resta vuota, di solito manca una virgola tra due schede o c'è un apostrofo dritto dentro un testo. Da **History** puoi recuperare la versione precedente.

## Spartiti

- **Solo per te:** pulsante *Aggiungi dal telefono*. Restano sul dispositivo, non finiscono su GitHub.
- **Per tutti:** carica il JPG o PDF nel repository e aggiungi una riga nella `SEZIONE 7`. Chiunque può scaricarli: usa solo spartiti che puoi condividere.

## File

- `index.html`: tutto il sito
- `sw.js`: uso offline
- `pdf.min.js`, `pdf.worker.min.js`: lettore PDF.js 3.11.174 di Mozilla (licenza Apache 2.0), da non modificare
- `manifest.webmanifest`, `icon-*.png`: installazione sulla schermata Home
- `esempio-pentagrammi.*`: esempi, si possono eliminare insieme alle loro righe nella `SEZIONE 7`
