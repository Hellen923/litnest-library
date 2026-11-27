// Library Page Functionality

let currentFilter = {
    search: '',
    genre: 'All',
    sort: 'default'
};

let currentPage = 1;
const booksPerPage = 8;
let allFilteredBooks = [];

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    loadGenreDropdown();
    loadBooks();
    updateStats();
    setupEventListeners();
});

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const themeToggleBtn = document.getElementById('themeToggle');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeToggleBtn) {
            themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    
    const themeToggleBtn = document.getElementById('themeToggle');
    if (!themeToggleBtn) return;
    
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

// Load Genre Dropdown
function loadGenreDropdown() {
    const genres = getUniqueGenres();
    const dropdown = document.getElementById('genreFilter');
    
    genres.forEach(genre => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        dropdown.appendChild(option);
    });
}

// Load and Display Books
function loadBooks(append = false) {
    const grid = document.getElementById('booksGrid');
    
    if (!append) {
        grid.innerHTML = '<div class="col-12 loading"><i class="fas fa-spinner spinner"></i><p class="mt-3">Loading books...</p></div>';
        currentPage = 1;
    }
    
    setTimeout(() => {
        let books = filterNovels(currentFilter.search, currentFilter.genre);
        books = sortNovels(books, currentFilter.sort);
        allFilteredBooks = books;
        
        if (append) {
            currentPage++;
        }
        
        displayBooks(books, append);
        updateCollectionTitle(books.length);
        updateLoadMoreButton(books.length);
    }, 300);
}

function displayBooks(books, append = false) {
    const grid = document.getElementById('booksGrid');
    
    if (books.length === 0) {
        grid.innerHTML = `
            <div class="col-12 empty-state">
                <i class="fas fa-book-open empty-icon"></i>
                <h3 class="mb-3">No books found</h3>
                <p class="text-muted">Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    const startIndex = append ? (currentPage - 1) * booksPerPage : 0;
    const endIndex = currentPage * booksPerPage;
    const booksToShow = books.slice(startIndex, endIndex);
    
    const booksHTML = booksToShow.map(book => createBookCard(book)).join('');
    
    if (append) {
        grid.innerHTML += booksHTML;
    } else {
        grid.innerHTML = booksHTML;
    }
    
    // Add click handlers
    document.querySelectorAll('.book-card').forEach(card => {
        card.addEventListener('click', () => {
            const bookId = card.dataset.bookId;
            window.location.href = `book.html?id=${bookId}`;
        });
    });
}

function createBookCard(book) {
    const stars = '★'.repeat(Math.floor(book.rating || 4.5));
    const coverContent = book.cover 
        ? `<img src="${book.cover}" alt="${book.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
           <div class="book-title-cover" style="display:none;">${truncate(book.title, 30)}</div>`
        : `<div class="book-title-cover">${truncate(book.title, 30)}</div>`;
    
    return `
        <div class="col-xl-3 col-lg-4 col-md-6">
            <div class="book-card" data-book-id="${book.id}">
                <div class="book-cover">${coverContent}</div>
                <div class="book-details">
                    <h3 class="book-title-sm">${book.title}</h3>
                    <p class="book-author">
                        <i class="fas fa-pen-nib me-2"></i>${book.author}
                    </p>
                    <span class="book-genre">${book.genre}</span>
                    <div class="book-rating">
                        <span class="stars">${stars}</span>
                        <span>${book.rating || '4.5'}</span>
                    </div>
                    <a href="book.html?id=${book.id}" class="read-btn" onclick="event.stopPropagation()">
                        <i class="fas fa-book-reader"></i> Read Book
                    </a>
                </div>
            </div>
        </div>
    `;
}

function updateLoadMoreButton(totalBooks) {
    const container = document.getElementById('loadMoreContainer');
    const shownBooks = currentPage * booksPerPage;
    
    if (shownBooks < totalBooks) {
        container.style.display = 'block';
    } else {
        container.style.display = 'none';
    }
}

// Update Stats
function updateStats() {
    const uniqueAuthors = [...new Set(novelsData.map(n => n.author))].length;
    const genres = getUniqueGenres().length;
    
    document.getElementById('totalBooks').textContent = novelsData.length;
    document.getElementById('totalGenres').textContent = genres;
    document.getElementById('totalAuthors').textContent = uniqueAuthors;
}

function updateCollectionTitle(count) {
    const title = document.getElementById('collectionTitle');
    const resultsCount = document.getElementById('resultsCount');
    
    if (currentFilter.search || currentFilter.genre !== 'All') {
        title.textContent = `Search Results`;
        resultsCount.textContent = `${count} ${count === 1 ? 'book' : 'books'} found`;
    } else {
        title.textContent = 'Featured Collection';
        resultsCount.textContent = `${count} ${count === 1 ? 'book' : 'books'}`;
    }
}

// Event Listeners
function setupEventListeners() {
    // Theme toggle
    const themeToggleBtn = document.getElementById('themeToggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }
    
    // Search input
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            currentFilter.search = e.target.value;
            loadBooks();
        }, 500);
    });
    
    // Genre filter
    document.getElementById('genreFilter').addEventListener('change', (e) => {
        currentFilter.genre = e.target.value;
        loadBooks();
    });
    
    // Sort select
    document.getElementById('sortSelect').addEventListener('change', (e) => {
        currentFilter.sort = e.target.value;
        loadBooks();
    });
    
    // Load More button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            displayBooks(allFilteredBooks, true);
            updateLoadMoreButton(allFilteredBooks.length);
        });
    }
    
    // Smooth scroll for book cards
    document.addEventListener('scroll', () => {
        const cards = document.querySelectorAll('.book-card');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    });
}

// Utility Functions
function truncate(str, length) {
    return str.length > length ? str.substring(0, length) + '...' : str;
}

// Initial card animation setup
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        .book-card {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }
        
        #loadMoreBtn:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
    `;
    document.head.appendChild(style);
});
