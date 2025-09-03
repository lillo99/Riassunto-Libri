// Dati iniziali con tre libri dimostrativi
let books = [
    {
        id: 1,
        title: "Il Nome della Rosa",
        author: "Umberto Eco",
        year: 1980,
        cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1415375471i/119073.jpg",
        summary: "Ambientato in un monastero benedettino del XIV secolo, il romanzo segue il frate francescano Guglielmo da Baskerville e il suo giovane discepolo Adso da Melk mentre indagano su una serie di misteriosi omicidi. Guglielmo, un ex inquisitore dotato di straordinaria capacità deduttiva, deve risolvere i crimini che sembrano essere collegati alla biblioteca del monastero, la più grande d'Europa, accessibile solo al bibliotecario. Il romanzo esplora temi profondi come la conoscenza, la fede, la superstizione e il potere, intrecciando filosofia medievale, teologia e logica aristotelica. La narrazione è ricca di riferimenti storici e culturali, creando un affresco vivido del Medioevo europeo. Il titolo stesso, 'Il Nome della Rosa', rimanda al concetto filosofico che i nomi sono convenzioni e che la verità può essere sfuggente. La biblioteca, con la sua struttura labirintica e i suoi segreti, diventa una metafora della conoscenza umana e delle sue limitazioni. Il romanzo culmina in una rivelazione che mette in discussione la natura stessa della verità e della giustizia."
    },
    {
        id: 2,
        title: "1984",
        author: "George Orwell",
        year: 1949,
        cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1657781208i/5470.jpg",
        summary: "Il romanzo distopico di Orwell presenta un mondo totalitario governato dal Grande Fratello, dove ogni aspetto della vita è controllato e sorvegliato. Il protagonista, Winston Smith, lavora al Ministero della Verità, dove si occupa di riscrivere la storia per adattarla alle esigenze del Partito. In un mondo dove il pensiero è un crimine e l'amore è proibito, Winston si innamora di Julia e insieme iniziano una relazione clandestina. Il romanzo introduce concetti fondamentali come il 'bipensiero' (la capacità di credere simultaneamente a due idee contraddittorie), la 'neolingua' (una versione semplificata della lingua per limitare il pensiero), e la sorveglianza totale attraverso i 'teleschermi'. La storia culmina con l'arresto di Winston e Julia, seguita da un processo di 'rieducazione' che distrugge la loro individualità e li trasforma in fedeli del regime. Il romanzo è una potente critica dei totalitarismi e un monito sui pericoli della manipolazione dell'informazione e del controllo sociale. La frase 'Il Grande Fratello ti guarda' è diventata un simbolo universale della sorveglianza di massa."
    },
    {
        id: 3,
        title: "Il Signore degli Anelli",
        author: "J.R.R. Tolkien",
        year: 1954,
        cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1554329005i/5907.jpg",
        summary: "L'epica saga fantasy di Tolkien racconta la missione di distruggere l'Anello del Potere, un oggetto malvagio creato dal Signore Oscuro Sauron per dominare la Terra di Mezzo. Il giovane hobbit Frodo Baggins eredita l'Anello da suo zio Bilbo e deve portarlo al Monte Fato, l'unico luogo dove può essere distrutto. Accompagnato dalla Compagnia dell'Anello, un gruppo eterogeneo che include hobbit, uomini, elfi, nani e uno stregone, Frodo intraprende un viaggio pericoloso attraverso la Terra di Mezzo. Il romanzo esplora temi universali come l'amicizia, il coraggio, il sacrificio, la tentazione del potere e la lotta tra bene e male. La narrazione è ricca di dettagli mitologici, lingue inventate e una geografia immaginaria complessa. I personaggi rappresentano diverse razze e culture, ognuna con le proprie tradizioni e valori. La storia culmina nella Guerra dell'Anello, dove le forze del bene si uniscono per sconfiggere Sauron, mentre Frodo e il suo fedele amico Sam completano la loro missione quasi impossibile. Il romanzo è considerato una delle opere più influenti della letteratura fantasy, con un impatto duraturo sulla cultura popolare e sulla narrativa moderna."
    }
];

// Elementi DOM
const booksGrid = document.getElementById('booksGrid');
const addBookBtn = document.getElementById('addBookBtn');
const bookModal = document.getElementById('bookModal');
const summaryModal = document.getElementById('summaryModal');
const bookForm = document.getElementById('bookForm');
const closeModal = document.getElementById('closeModal');
const closeSummaryModal = document.getElementById('closeSummaryModal');
const cancelBtn = document.getElementById('cancelBtn');
const charCount = document.getElementById('charCount');
const bookSummary = document.getElementById('bookSummary');

// Funzione per salvare i libri nel localStorage
function saveBooks() {
    localStorage.setItem('books', JSON.stringify(books));
}

// Funzione per caricare i libri dal localStorage
function loadBooks() {
    const savedBooks = localStorage.getItem('books');
    if (savedBooks) {
        books = JSON.parse(savedBooks);
    }
}

// Funzione per generare un ID univoco
function generateId() {
    return Math.max(...books.map(book => book.id), 0) + 1;
}

// Funzione per creare una card del libro
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
        <div class="book-cover">
            ${book.cover ? `<img src="${book.cover}" alt="Copertina di ${book.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <i class="fas fa-book" style="display: none;"></i>` : '<i class="fas fa-book"></i>'}
        </div>
        <div class="book-info">
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">${book.author}</p>
            <p class="book-year">${book.year}</p>
            <p class="book-summary-preview">${book.summary.substring(0, 100)}${book.summary.length > 100 ? '...' : ''}</p>
        </div>
    `;
    
    card.addEventListener('click', () => showBookSummary(book));
    return card;
}

// Funzione per mostrare il riassunto completo del libro
function showBookSummary(book) {
    document.getElementById('summaryTitle').textContent = book.title;
    document.getElementById('summaryAuthor').textContent = book.author;
    document.getElementById('summaryYear').textContent = book.year;
    document.getElementById('summaryText').textContent = book.summary;
    
    const coverImg = document.getElementById('summaryCover');
    if (book.cover) {
        coverImg.src = book.cover;
        coverImg.style.display = 'block';
    } else {
        coverImg.style.display = 'none';
    }
    
    summaryModal.classList.add('active');
}

// Funzione per mostrare il modal per aggiungere un libro
function showAddBookModal() {
    document.getElementById('modalTitle').textContent = 'Aggiungi Nuovo Libro';
    bookForm.reset();
    charCount.textContent = '0';
    bookModal.classList.add('active');
}

// Funzione per nascondere i modal
function hideModals() {
    bookModal.classList.remove('active');
    summaryModal.classList.remove('active');
}

// Funzione per renderizzare la griglia dei libri
function renderBooks() {
    booksGrid.innerHTML = '';
    books.forEach(book => {
        booksGrid.appendChild(createBookCard(book));
    });
}

// Event listeners
addBookBtn.addEventListener('click', showAddBookModal);
closeModal.addEventListener('click', hideModals);
closeSummaryModal.addEventListener('click', hideModals);
cancelBtn.addEventListener('click', hideModals);

// Chiudi modal cliccando fuori
bookModal.addEventListener('click', (e) => {
    if (e.target === bookModal) hideModals();
});

summaryModal.addEventListener('click', (e) => {
    if (e.target === summaryModal) hideModals();
});

// Gestione del contatore di caratteri
bookSummary.addEventListener('input', () => {
    const count = bookSummary.value.length;
    charCount.textContent = count;
    
    if (count > 5800) {
        charCount.style.color = '#ef4444';
    } else if (count > 5000) {
        charCount.style.color = '#f59e0b';
    } else {
        charCount.style.color = '#64748b';
    }
});

// Gestione del form
bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newBook = {
        id: generateId(),
        title: document.getElementById('bookTitle').value.trim(),
        author: document.getElementById('bookAuthor').value.trim(),
        year: parseInt(document.getElementById('bookYear').value),
        cover: document.getElementById('bookCover').value.trim() || null,
        summary: document.getElementById('bookSummary').value.trim()
    };
    
    books.push(newBook);
    saveBooks();
    renderBooks();
    hideModals();
    
    // Mostra un messaggio di successo
    showNotification('Libro aggiunto con successo!');
});

// Funzione per mostrare notifiche
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 2000;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Anima l'entrata
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Rimuovi dopo 3 secondi
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Inizializzazione
document.addEventListener('DOMContentLoaded', () => {
    loadBooks();
    renderBooks();
});

// Gestione errori delle immagini
document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') {
        e.target.style.display = 'none';
        const icon = e.target.nextElementSibling;
        if (icon && icon.classList.contains('fas')) {
            icon.style.display = 'flex';
        }
    }
}, true);
