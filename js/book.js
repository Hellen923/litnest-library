// Book Detail Page Functionality

let currentBook = null;

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    loadBookDetails();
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

// Load Book Details
function loadBookDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = urlParams.get('id');
    
    if (!bookId) {
        showError('Book not found');
        return;
    }
    
    currentBook = getNovelById(bookId);
    
    if (!currentBook) {
        showError('Book not found');
        return;
    }
    
    displayBookDetails(currentBook);
}

function displayBookDetails(book) {
    // Update page title
    document.getElementById('pageTitle').textContent = `${book.title} by ${book.author} | LitNest`;
    
    const stars = '★'.repeat(Math.floor(book.rating || 4.5));
    const isBookmarked = checkBookmark(book.id);
    const progress = getProgress(book.id);
    
    const coverContent = book.cover 
        ? `<img src="${book.cover}" alt="${book.title}" onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='flex';">
           <div class="text-center text-white p-4" style="display:none;">
               <i class="fas fa-book-open fa-4x mb-3"></i>
               <h3>${book.title}</h3>
           </div>`
        : `<div class="text-center text-white p-4">
               <i class="fas fa-book-open fa-4x mb-3"></i>
               <h3>${book.title}</h3>
           </div>`;
    
    const content = `
        <!-- Book Hero Section -->
        <section class="book-hero">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-lg-8">
                        <h1 class="book-title-main">${book.title}</h1>
                        <p class="book-author-name">by ${book.author}</p>
                        
                        <div class="book-meta">
                            <div class="meta-item">
                                <span class="meta-label">Genre</span>
                                <span class="meta-value">${book.genre}</span>
                            </div>
                            <div class="meta-item">
                                <span class="meta-label">Pages</span>
                                <span class="meta-value">${book.pages || 'N/A'}</span>
                            </div>
                            <div class="meta-item">
                                <span class="meta-label">Published</span>
                                <span class="meta-value">${book.year || 'N/A'}</span>
                            </div>
                            <div class="meta-item">
                                <span class="meta-label">Rating</span>
                                <span class="meta-value">${book.rating || '4.5'} ★</span>
                            </div>
                        </div>
                        
                        <div class="action-buttons">
                            <button class="action-btn bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" id="bookmarkBtn">
                                <i class="fas fa-bookmark"></i>
                                <span id="bookmarkText">${isBookmarked ? 'Bookmarked' : 'Add to Bookmarks'}</span>
                            </button>
                            <button class="action-btn share-btn" onclick="shareBook()">
                                <i class="fas fa-share-alt"></i> Share Book
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Main Content -->
        <div class="container">
            <div class="row">
                <!-- Sidebar -->
                <div class="col-lg-4">
                    <div class="book-sidebar">
                        <div class="book-cover-large">
                            ${coverContent}
                        </div>
                        
                        <div class="info-card">
                            <h3 class="info-title">Book Details</h3>
                            <div class="mb-3">
                                <strong>Author:</strong> ${book.author}
                            </div>
                            <div class="mb-3">
                                <strong>Genre:</strong> 
                                <span class="badge bg-primary">${book.genre}</span>
                            </div>
                            ${book.language ? `
                            <div class="mb-3">
                                <strong>Language:</strong> ${book.language}
                            </div>` : ''}
                            ${book.year ? `
                            <div class="mb-3">
                                <strong>Year:</strong> ${book.year}
                            </div>` : ''}
                            ${book.pages ? `
                            <div class="mb-3">
                                <strong>Pages:</strong> ${book.pages}
                            </div>` : ''}
                            <div class="mb-3">
                                <strong>Rating:</strong>
                                <div class="mt-1">
                                    <span style="color: #f39c12; font-size: 1.2rem;">${stars}</span>
                                    <span class="ms-2">${book.rating || '4.5'}/5</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="info-card">
                            <h3 class="info-title">Reading Progress</h3>
                            <div class="d-flex justify-content-between mb-2">
                                <span>Progress</span>
                                <span id="progressText">${progress}%</span>
                            </div>
                            <div class="progress-bar-custom">
                                <div class="progress-fill" id="progressBar" style="width: ${progress}%"></div>
                            </div>
                            <div class="mt-3">
                                <input type="range" class="form-range" id="progressSlider" 
                                       min="0" max="100" value="${progress}" 
                                       oninput="updateProgressDisplay(this.value)">
                                <button class="btn btn-primary w-100 mt-2" onclick="saveProgress()">
                                    <i class="fas fa-save"></i> Save Progress
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Main Content -->
                <div class="col-lg-8">
                    <div class="book-content-wrapper">
                        <!-- Summary -->
                        <div class="book-summary">
                            <h3 class="mb-4">
                                <i class="fas fa-info-circle me-2 text-primary"></i>About This Book
                            </h3>
                            <p>${book.summary || 'No summary available for this book.'}</p>
                        </div>

                        <!-- Book Content -->
                        ${book.content ? `
                        <div class="content-container">
                            <div class="d-flex justify-content-between align-items-center mb-4 pb-3" style="border-bottom: 2px solid var(--dark-cream);">
                                <h3><i class="fas fa-book-open me-2"></i>Start Reading</h3>
                                <div>
                                    <button class="btn btn-sm btn-outline-secondary" onclick="adjustFontSize(-1)">
                                        <i class="fas fa-minus"></i> A
                                    </button>
                                    <button class="btn btn-sm btn-outline-secondary ms-2" onclick="adjustFontSize(1)">
                                        <i class="fas fa-plus"></i> A
                                    </button>
                                </div>
                            </div>

                            <div id="bookText" style="white-space: pre-wrap; font-family: inherit;">
                                ${book.content}
                            </div>

                            <div class="text-center mt-5 pt-4" style="border-top: 2px solid var(--dark-cream);">
                                <p class="text-muted mb-3">Enjoying this book?</p>
                                <button class="btn btn-primary px-4" onclick="saveProgress()">
                                    <i class="fas fa-bookmark me-2"></i> Save Your Progress
                                </button>
                            </div>
                        </div>
                        ` : `
                        <div class="alert alert-info">
                            <div class="d-flex align-items-center">
                                <i class="fas fa-info-circle fa-2x me-3"></i>
                                <div>
                                    <h4>Content Preview</h4>
                                    <p class="mb-0">This is a preview. Full content would be available in the complete version.</p>
                                </div>
                            </div>
                        </div>
                        `}

                        <!-- Related Books -->
                        <div class="mt-5">
                            <h3 class="mb-4">
                                <i class="fas fa-book-reader me-2 text-primary"></i>You Might Also Like
                            </h3>
                            <div id="relatedBooks" class="row g-3"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('bookContent').innerHTML = content;
    loadRelatedBooks(book);
}

function loadRelatedBooks(currentBook) {
    const related = novelsData
        .filter(b => b.id !== currentBook.id && b.genre === currentBook.genre)
        .slice(0, 4);
    
    const container = document.getElementById('relatedBooks');
    
    if (related.length === 0) {
        container.innerHTML = '<p class="text-muted">No related books found.</p>';
        return;
    }
    
    container.innerHTML = related.map(book => `
        <div class="col-md-6 col-lg-3">
            <a href="book.html?id=${book.id}" class="text-decoration-none">
                <div class="card h-100" style="transition: transform 0.3s;">
                    <div style="height: 200px; background: linear-gradient(135deg, var(--dark-cream), #d1b8a0); display: flex; align-items: center; justify-content: center;">
                        ${book.cover ? `<img src="${book.cover}" class="card-img-top" style="height: 200px; object-fit: cover;" alt="${book.title}">` : `<div class="text-white text-center p-3"><h6>${book.title}</h6></div>`}
                    </div>
                    <div class="card-body">
                        <h6 class="card-title">${book.title.length > 30 ? book.title.substring(0, 30) + '...' : book.title}</h6>
                        <p class="card-text text-muted small">${book.author}</p>
                    </div>
                </div>
            </a>
        </div>
    `).join('');
    
    // Add hover effect
    container.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
            card.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '';
        });
    });
}

// Bookmark Functions
function checkBookmark(bookId) {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    return bookmarks.includes(bookId);
}

function toggleBookmark() {
    if (!currentBook) return;
    
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    const index = bookmarks.indexOf(currentBook.id);
    const btn = document.getElementById('bookmarkBtn');
    const text = document.getElementById('bookmarkText');
    
    if (index > -1) {
        bookmarks.splice(index, 1);
        btn.classList.remove('bookmarked');
        text.textContent = 'Add to Bookmarks';
        showNotification('Removed from bookmarks');
    } else {
        bookmarks.push(currentBook.id);
        btn.classList.add('bookmarked');
        text.textContent = 'Bookmarked';
        showNotification('Added to bookmarks');
    }
    
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

// Progress Functions
function getProgress(bookId) {
    const progress = JSON.parse(localStorage.getItem('progress') || '{}');
    return progress[bookId] || 0;
}

function updateProgressDisplay(value) {
    document.getElementById('progressText').textContent = value + '%';
    document.getElementById('progressBar').style.width = value + '%';
}

function saveProgress() {
    if (!currentBook) return;
    
    const value = document.getElementById('progressSlider').value;
    const progress = JSON.parse(localStorage.getItem('progress') || '{}');
    progress[currentBook.id] = parseInt(value);
    localStorage.setItem('progress', JSON.stringify(progress));
    
    showNotification(`Progress saved: ${value}%`);
}

// Font Size Adjustment
let currentFontSize = 1.15;
function adjustFontSize(change) {
    currentFontSize += change * 0.1;
    currentFontSize = Math.max(0.8, Math.min(2, currentFontSize));
    document.getElementById('bookText').style.fontSize = currentFontSize + 'rem';
}

// Share Function
function shareBook() {
    if (!currentBook) return;
    
    const shareData = {
        title: currentBook.title,
        text: `Check out "${currentBook.title}" by ${currentBook.author} on LitNest Library!`,
        url: window.location.href
    };
    
    if (navigator.share) {
        navigator.share(shareData)
            .then(() => showNotification('Book shared successfully'))
            .catch(err => console.log('Error sharing:', err));
    } else {
        navigator.clipboard.writeText(window.location.href)
            .then(() => showNotification('Link copied to clipboard!'))
            .catch(err => {
                console.log('Error copying:', err);
                prompt('Copy this link:', window.location.href);
            });
    }
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'alert alert-success';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 9999;
        min-width: 250px;
        animation: slideIn 0.3s ease;
    `;
    notification.innerHTML = `<i class="fas fa-check-circle me-2"></i>${message}`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Error Display
function showError(message) {
    document.getElementById('bookContent').innerHTML = `
        <div class="container py-5">
            <div class="text-center">
                <i class="fas fa-exclamation-triangle fa-4x text-warning mb-3"></i>
                <h2>${message}</h2>
                <p class="text-muted">The book you're looking for doesn't exist.</p>
                <a href="library.html" class="btn btn-primary mt-3">
                    <i class="fas fa-arrow-left me-2"></i>Back to Library
                </a>
            </div>
        </div>
    `;
}

// Event Listeners
function setupEventListeners() {
    const themeToggleBtn = document.getElementById('themeToggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }
    
    // Back button with theme preservation
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Ensure theme is saved before navigation
            const currentTheme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
            localStorage.setItem('theme', currentTheme);
            window.location.href = 'library.html';
        });
    }
    
    // Bookmark button (delegated event)
    document.addEventListener('click', (e) => {
        if (e.target.closest('#bookmarkBtn')) {
            toggleBookmark();
        }
    });
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
