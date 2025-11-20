// ============================================
// LANGUAGE SWITCHING FUNCTIONALITY
// ============================================

// Current language (default: Vietnamese)
let currentLang = localStorage.getItem('language') || 'vi';

// Language toggle function
function toggleLanguage() {
    currentLang = currentLang === 'vi' ? 'en' : 'vi';
    localStorage.setItem('language', currentLang);
    updateLanguage();
}

// Update page content based on current language
function updateLanguage() {
    const lang = currentLang;
    const langToggleBtn = document.getElementById('langToggle');
    const langText = langToggleBtn.querySelector('.lang-text');

    // Update button text
    langText.textContent = lang === 'vi' ? 'EN' : 'VI';
    langToggleBtn.setAttribute('aria-label', lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt');

    // Update HTML lang attribute
    document.documentElement.setAttribute('lang', lang);

    // Update meta tags
    document.querySelector('meta[name="description"]').setAttribute('content', translations[lang]['meta-description']);
    document.title = translations[lang]['meta-title'];

    // Update all elements with data-lang attribute
    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Update search placeholder if exists
    const searchInput = document.querySelector('input[type="text"]');
    if (searchInput) {
        searchInput.placeholder = translations[lang]['search-placeholder'];
    }
}

// ============================================
// VIEW SWITCHING FUNCTIONALITY
// ============================================

// Current view mode (default: grid)
let currentView = localStorage.getItem('viewMode') || 'grid';

// Switch to grid view
function switchToGridView() {
    currentView = 'grid';
    localStorage.setItem('viewMode', currentView);
    updateView();
}

// Switch to list view
function switchToListView() {
    currentView = 'list';
    localStorage.setItem('viewMode', currentView);
    updateView();
}

// Update view display
function updateView() {
    const toolsGrids = document.querySelectorAll('.tools-grid');
    const gridBtn = document.getElementById('gridViewBtn');
    const listBtn = document.getElementById('listViewBtn');

    if (currentView === 'list') {
        // Switch to list view
        toolsGrids.forEach(grid => grid.classList.add('list-view'));
        gridBtn.classList.remove('active');
        listBtn.classList.add('active');
    } else {
        // Switch to grid view
        toolsGrids.forEach(grid => grid.classList.remove('list-view'));
        gridBtn.classList.add('active');
        listBtn.classList.remove('active');
    }
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    // Set up language toggle button
    const langToggleBtn = document.getElementById('langToggle');
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', toggleLanguage);
    }

    // Set up view toggle buttons
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    if (gridViewBtn) {
        gridViewBtn.addEventListener('click', switchToGridView);
    }
    if (listViewBtn) {
        listViewBtn.addEventListener('click', switchToListView);
    }

    // Apply saved language and view
    updateLanguage();
    updateView();
});

// Image Error Handling - Fallback for broken images
document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') {
        e.target.onerror = null;
        e.target.src = 'https://r2.flowith.net/sandbox-placeholder.png';
        e.target.style.objectFit = 'cover';
        e.target.style.objectPosition = 'center';
    }
}, true);

// Smooth Scroll Enhancement
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Update active nav item
            document.querySelectorAll('.nav-list a').forEach(link => {
                link.style.background = 'var(--bg-card)';
                link.style.color = 'var(--text-secondary)';
            });
            this.style.background = 'var(--primary-color)';
            this.style.color = 'white';
        }
    });
});

// Scroll Spy - Highlight active section in navigation
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('.tool-section');
    const navLinks = document.querySelectorAll('.nav-list a');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.background = 'var(--bg-card)';
        link.style.color = 'var(--text-secondary)';

        if (link.getAttribute('href') === `#${current}`) {
            link.style.background = 'var(--primary-color)';
            link.style.color = 'white';
        }
    });
});

// Intersection Observer for Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all tool cards for animation
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.tool-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.5s ease ${index * 0.05}s`;
        observer.observe(card);
    });
});

// Search Functionality (bonus feature)
function createSearchBar() {
    const nav = document.querySelector('.main-nav .container');
    const searchContainer = document.createElement('div');
    searchContainer.style.cssText = 'text-align: center; margin-top: 15px;';

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = translations[currentLang]['search-placeholder'];
    searchInput.style.cssText = `
        padding: 12px 20px;
        border-radius: 25px;
        border: 2px solid var(--border-color);
        background: var(--bg-card);
        color: var(--text-primary);
        width: 300px;
        max-width: 90%;
        font-size: 1rem;
        outline: none;
        transition: all 0.3s ease;
    `;

    searchInput.addEventListener('focus', () => {
        searchInput.style.borderColor = 'var(--primary-color)';
        searchInput.style.boxShadow = '0 0 20px rgba(99, 102, 241, 0.3)';
    });

    searchInput.addEventListener('blur', () => {
        searchInput.style.borderColor = 'var(--border-color)';
        searchInput.style.boxShadow = 'none';
    });

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const toolCards = document.querySelectorAll('.tool-card');
        const sections = document.querySelectorAll('.tool-section');

        toolCards.forEach(card => {
            const toolName = card.querySelector('.tool-name').textContent.toLowerCase();
            const toolDesc = card.querySelector('.tool-desc').textContent.toLowerCase();

            if (toolName.includes(searchTerm) || toolDesc.includes(searchTerm)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });

        // Hide sections with no visible cards
        sections.forEach(section => {
            const visibleCards = section.querySelectorAll('.tool-card[style*="display: flex"]');
            if (visibleCards.length === 0 && searchTerm !== '') {
                section.style.display = 'none';
            } else {
                section.style.display = 'block';
            }
        });
    });

    searchContainer.appendChild(searchInput);
    nav.appendChild(searchContainer);
}

// Initialize search bar
document.addEventListener('DOMContentLoaded', createSearchBar);

// Track external link clicks (Analytics placeholder)
document.querySelectorAll('.tool-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const toolName = e.target.closest('.tool-card').querySelector('.tool-name').textContent;
        console.log(`Tool clicked: ${toolName}`);
        // Add your analytics tracking here
    });
});

// Back to Top Button
function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
    `;

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.1)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
    });

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.pointerEvents = 'all';
        } else {
            button.style.opacity = '0';
            button.style.pointerEvents = 'none';
        }
    });

    document.body.appendChild(button);
}

// Initialize back to top button
document.addEventListener('DOMContentLoaded', createBackToTopButton);

// Tool Card Hover Sound Effect (Optional - disabled by default)
// Uncomment to enable
/*
const hoverSound = new Audio('data:audio/wav;base64,UklGRhIAAABXQVZFZm10IBAAAAABAAEA...');
document.querySelectorAll('.tool-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        hoverSound.currentTime = 0;
        hoverSound.play().catch(() => {});
    });
});
*/

console.log('🎯 Luffy\'s AI Toolbox loaded successfully!');
