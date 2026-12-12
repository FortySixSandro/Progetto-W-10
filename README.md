# nuvola. — App Meteo

App React per controllare il meteo nelle città di tutto il mondo, con i dati delle
[OpenWeatherMap API](https://openweathermap.org/api).

Progetto settimanale: creata con **Vite**, stile con **Bootstrap / React-Bootstrap** e CSS,
navigazione con **React Router**, grafico con **Chart.js**.

## Funzionalità

- **Panoramica (home)**: le tue città preferite e alcune città del mondo con il meteo attuale e una foto.
- **Ricerca**: scrivi il nome di una città e scegli quella giusta tra le città con lo stesso nome
  (es. Napoli in Italia o Naples in Florida).
- **La mia posizione**: apre il meteo della città in cui ti trovi (geolocalizzazione del browser).
- **Pagina della città**: meteo attuale, temperatura percepita, massima e minima, alba e tramonto,
  vento, probabilità di pioggia, umidità, pressione e grafico della temperatura (24 ore / 5 giorni).
- **Previsioni**: i prossimi 5 giorni, con il dettaglio ogni 3 ore.
- **Preferiti**: salva le città con il cuore ♡; restano salvate nel browser.
- **Foto delle città**: per le città famose il loro monumento più conosciuto, per le altre la foto
  di Wikipedia; se non c'è una foto, una "cartolina" colorata in base al meteo.
- **Tema chiaro e scuro**, e versione per **telefono**.

## Come avviarla

1. Controlla di avere Node e npm installati:
   ```bash
   node -v
   npm -v
   ```
2. Installa le dipendenze:
   ```bash
   npm install
   ```
3. Crea il file `.env` copiando `.env.example` e scrivi la tua API key di OpenWeatherMap
   (gratuita, si ottiene registrandosi su openweathermap.org):
   ```
   VITE_OWM_API_KEY=la_tua_api_key
   ```
4. Avvia il server di sviluppo e apri http://localhost:5173:
   ```bash
   npm run dev
   ```
   Per fermare il server premi `Ctrl + C` nel terminale.

## Struttura del progetto

```
src/
├── main.jsx                 punto di partenza: Bootstrap, BrowserRouter e App
├── App.jsx                  layout, barra di ricerca, rotte, preferiti, tema e footer
├── App.css                  stile dell'app
├── index.css                stili di base e colori dei temi chiaro e scuro
├── api/
│   ├── weather.js           chiamate a OpenWeatherMap (meteo, previsioni, ricerca città)
│   └── photos.js            foto delle città da Wikipedia
├── utils/
│   └── format.js            date, orari, vento e raggruppamento delle previsioni per giorno
├── components/
│   ├── Button.jsx / .css    function component: riceve il testo come prop, ha il suo CSS,
│   │                        usato due volte in App ("Cerca" e "La mia posizione")
│   ├── Image.jsx            class component: riceve immagine e descrizione come props
│   │                        (da App per il logo nel footer, e dalle card per icone e foto)
│   ├── Sidebar.jsx          logo, menu, bottone del tema e città salvate
│   ├── SavedCity.jsx        città salvata nella sidebar
│   ├── CityCard.jsx         card di una città con il meteo attuale
│   ├── CityPhoto.jsx        foto della città o "cartolina" di riserva
│   ├── StatCard.jsx         card con un dato (vento, umidità...)
│   └── TempChart.jsx        grafico della temperatura (Chart.js)
└── pages/
    ├── Home.jsx             /                  panoramica
    ├── SearchResults.jsx    /cerca/:query      risultati della ricerca
    ├── CityDetail.jsx       /meteo/:city       pagina della città
    ├── Forecast.jsx         /previsioni/:city  previsioni dei prossimi giorni
    ├── Favorites.jsx        /preferiti         città preferite
    └── NotFound.jsx         *                  pagina non trovata
```

## API usate

Tutte gratuite:

- OpenWeatherMap: **Current Weather**, **5 day / 3 hour Forecast**, **Geocoding** (diretto e inverso)
- Wikipedia: immagine principale delle pagine (senza chiave)

Il piano gratuito di OpenWeatherMap permette 60 richieste al minuto: per restare sotto il limite
l'app ricorda per 10 minuti le risposte già ricevute.
