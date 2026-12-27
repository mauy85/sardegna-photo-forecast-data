# Sardegna Photo Forecast – dati aperti

Progetto pubblico di elaborazione sperimentale di previsioni meteo per fotografi. Non è un servizio meteorologico ufficiale e gli indici 0–100 non sono probabilità né allerte. La pagina di consultazione è il sito Sardegna Photo Forecast. Il file `forecast.json` viene rigenerato a intervalli di tre ore; è un cache pubblico, non una raccolta di dati dei visitatori.

## Fonti e attribuzioni
Dati meteorologici ricavati dalla distribuzione pubblica [Open-Meteo AWS Open Data](https://github.com/open-meteo/open-data) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)): ECMWF IFS 0,25°, NOAA/NCEP GFS, DWD ICON-EU, Météo-France ARPEGE e AROME HD, ItaliaMeteo–ARPAE ICON 2I; CAMS Global per aerosol. I dati sono elaborati e aggregati, con timestamp di emissione e dati mancanti dichiarati. WRF non incluso finché la relativa distribuzione non è verificata. MET Norway è il confronto separato sul sito, non un membro dell'indice principale. Il lettore OM è il pacchetto ufficiale `@openmeteo/file-reader` (dipendenza separata GPL-2.0-only; [sorgente](https://github.com/open-meteo/typescript-omfiles)).

Il progetto legge direttamente i dati grezzi aperti, non il servizio API gratuito Open-Meteo soggetto a restrizioni d'uso. Le informazioni non sostituiscono le previsioni ufficiali e l'esperienza sul campo. Le stime sono approssimate, non calibrate su osservazioni: differenze di quota, griglia e tempo di campionamento possono influire. I campioni temporali nativi sono esplicitati per ciascun modello. Dati assenti non sono sostituiti con numeri sintetici; il peso viene ricalcolato.

## Esecuzione
Node 22. `npm ci --ignore-scripts`, `node forecast.mjs --test` (due casi), `node forecast.mjs` (tutte le località, oggi e domani). I processi paralleli sono isolati per modello e scrivono un unico file cache, non fanno richieste per ogni visitatore. Il workflow pianificato aggiorna il JSON e uno storico sintetico dei punteggi per la calibrazione futura. Nessun servizio a pagamento, nessuna credenziale nelle sorgenti. Il software è fornito così com'è.

## Indici distinti (27 dicembre 2026)
Le previsioni solari riportano score (qualita fotografica), chroma (intensita cromatica delle nuvole), colorAgreement e scoreMethod (foto-colore-1). legacyScore conserva il precedente indice. La media ponderata viene applicata separatamente a ogni indice. Un cielo limpido puo offrire buona luce fotografica ma non nubi colorate; un cielo completamente coperto o piovoso riduce entrambi gli indici. Non sono probabilita calibrate.


23 nuovi punti indicativi con coordinate tratte da GeoNames (https://www.geonames.org/), CC BY 4.0. Totale 46 località.
