# Archivio Riassunti Libri

Una web app minimalista e pulita per archiviare i riassunti dei tuoi libri preferiti.

## Caratteristiche

- **Design Minimalista**: Interfaccia pulita e moderna con animazioni fluide
- **Card dei Libri**: Anteprima con copertina, titolo, autore e anno di pubblicazione
- **Riassunti Completi**: Visualizzazione dettagliata dei riassunti (max 6000 caratteri)
- **Aggiunta Libri**: Pulsante "+" per aggiungere nuovi libri all'archivio
- **Persistenza Dati**: I libri vengono salvati nel localStorage del browser
- **Responsive**: Ottimizzata per desktop, tablet e mobile

## Libri Dimostrativi

L'app include tre libri di esempio:
1. **Il Nome della Rosa** - Umberto Eco (1980)
2. **1984** - George Orwell (1949)
3. **Il Signore degli Anelli** - J.R.R. Tolkien (1954)

## Come Utilizzare

1. **Visualizzare i Libri**: Clicca su una card per vedere il riassunto completo
2. **Aggiungere un Libro**: Clicca il pulsante "+" in alto a destra
3. **Compilare il Form**: Inserisci titolo, autore, anno, URL copertina (opzionale) e riassunto
4. **Salvare**: Il libro verrà aggiunto alla tua collezione

## Tecnologie Utilizzate

- HTML5
- CSS3 (con Flexbox e Grid)
- JavaScript ES6+
- Font Awesome per le icone
- Google Fonts (Inter)

## Avvio dell'Applicazione

1. Apri il file `index.html` nel tuo browser
2. L'applicazione si caricherà automaticamente con i libri dimostrativi
3. I tuoi libri personali verranno salvati automaticamente

## Struttura del Progetto

```
book-summaries-app/
├── index.html          # Struttura HTML principale
├── styles.css          # Stili CSS
├── script.js           # Logica JavaScript
└── README.md           # Questo file
```

## Funzionalità Avanzate

- **Contatore Caratteri**: Visualizzazione in tempo reale del numero di caratteri
- **Gestione Errori**: Fallback per immagini non caricate
- **Notifiche**: Feedback visivo per le azioni dell'utente
- **Validazione**: Controlli sui campi obbligatori
- **Animazioni**: Transizioni fluide per un'esperienza utente ottimale

## Personalizzazione

Puoi facilmente personalizzare l'app modificando:
- Colori nel file `styles.css`
- Libri dimostrativi nel file `script.js`
- Layout e stili per adattarli alle tue preferenze

## Compatibilità

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Licenza

Questo progetto è open source e disponibile per uso personale e educativo.
