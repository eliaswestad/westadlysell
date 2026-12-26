# westadlysell.no

Nettside med slektstreet for Westad og Lysell. Ren HTML uten byggesteg.

- `index.html`: hele siden. Personene ligger i listen `folk` nederst i filen, med forklaring av feltene rett over.
- `middleware.js`: krever et felles passord. Sett miljøvariabelen `FAMILIEPASSORD` i Vercel. Uten den vises ikke siden. Slett filen hvis siden skal være åpen for alle.
- `vercel.json`: ber søkemotorer om ikke å indeksere siden.

Passordet beskytter bare nettsiden, ikke koden her. Ikke legg inn opplysninger om ekte personer så lenge repoet er offentlig.
