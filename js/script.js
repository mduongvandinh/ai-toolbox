// ============================================
// THEME SWITCHING FUNCTIONALITY
// ============================================

// Current theme (default: dark)
let currentTheme = localStorage.getItem('theme') || 'dark';

// Theme toggle function
function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', currentTheme);
    updateTheme();
}

// Update page theme
function updateTheme() {
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = themeToggleBtn.querySelector('.theme-icon');

    // Update data-theme attribute on html element
    document.documentElement.setAttribute('data-theme', currentTheme);

    // Update button icon
    themeIcon.textContent = currentTheme === 'dark' ? '🌙' : '☀️';

    // Update aria-label
    themeToggleBtn.setAttribute('aria-label',
        currentTheme === 'dark' ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'
    );
}

// ============================================
// LANGUAGE SWITCHING FUNCTIONALITY
// ============================================

// Current language (default: Vietnamese)
let currentLang = localStorage.getItem('language') || 'vi';

// Language configurations
const languages = ['vi', 'en', 'zh', 'ja', 'ko'];
const languageLabels = {
    'vi': '🇻🇳 VI',
    'en': '🇬🇧 EN',
    'zh': '🇨🇳 ZH',
    'ja': '🇯🇵 JA',
    'ko': '🇰🇷 KO'
};

// Language toggle function - cycles through all languages
function toggleLanguage() {
    const currentIndex = languages.indexOf(currentLang);
    const nextIndex = (currentIndex + 1) % languages.length;
    currentLang = languages[nextIndex];
    localStorage.setItem('language', currentLang);
    updateLanguage();
}

// Update page content based on current language
function updateLanguage() {
    const lang = currentLang;
    const langToggleBtn = document.getElementById('langToggle');
    const langText = langToggleBtn.querySelector('.lang-text');

    // Update button text to show next language
    const currentIndex = languages.indexOf(lang);
    const nextIndex = (currentIndex + 1) % languages.length;
    const nextLang = languages[nextIndex];
    langText.textContent = languageLabels[nextLang].split(' ')[1]; // Show just the language code
    langToggleBtn.setAttribute('aria-label', `Switch language to ${languageLabels[nextLang]}`);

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
// RATING SYSTEM FUNCTIONALITY
// ============================================

// Load ratings from localStorage
function loadRatings() {
    return JSON.parse(localStorage.getItem('toolRatings') || '{}');
}

// Save ratings to localStorage
function saveRatings(ratings) {
    localStorage.setItem('toolRatings', JSON.stringify(ratings));
}

// Update star display for a tool
function updateStarDisplay(toolId, rating) {
    const ratingContainer = document.querySelector(`.tool-rating[data-tool-id="${toolId}"]`);
    if (!ratingContainer) return;

    const stars = ratingContainer.querySelectorAll('.star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('filled');
        } else {
            star.classList.remove('filled');
        }
    });
}

// Initialize rating system
function initRatingSystem() {
    const ratings = loadRatings();

    // Apply saved ratings
    Object.keys(ratings).forEach(toolId => {
        updateStarDisplay(toolId, ratings[toolId]);
    });

    // Add click handlers to all stars
    document.querySelectorAll('.tool-rating').forEach(ratingContainer => {
        const toolId = ratingContainer.getAttribute('data-tool-id');
        const stars = ratingContainer.querySelectorAll('.star');

        stars.forEach(star => {
            star.addEventListener('click', () => {
                const rating = parseInt(star.getAttribute('data-rating'));
                const ratings = loadRatings();
                ratings[toolId] = rating;
                saveRatings(ratings);
                updateStarDisplay(toolId, rating);
            });
        });
    });
}

// ============================================
// FAVORITES FUNCTIONALITY
// ============================================

// Load favorites from localStorage
function loadFavorites() {
    return JSON.parse(localStorage.getItem('toolFavorites') || '[]');
}

// Save favorites to localStorage
function saveFavorites(favorites) {
    localStorage.setItem('toolFavorites', JSON.stringify(favorites));
}

// Update favorite button display
function updateFavoriteButton(toolId, isFavorite) {
    const card = document.querySelector(`.tool-card[data-tool-id="${toolId}"]`);
    if (!card) return;

    const favoriteBtn = card.querySelector('.favorite-btn');
    const heartIcon = favoriteBtn.querySelector('.heart-icon');

    if (isFavorite) {
        heartIcon.textContent = '♥';
        favoriteBtn.classList.add('active');
    } else {
        heartIcon.textContent = '♡';
        favoriteBtn.classList.remove('active');
    }
}

// Initialize favorites system
function initFavoritesSystem() {
    const favorites = loadFavorites();

    // Apply saved favorites
    favorites.forEach(toolId => {
        updateFavoriteButton(toolId, true);
    });

    // Add click handlers to all favorite buttons
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = btn.closest('.tool-card');
            const toolId = card.getAttribute('data-tool-id');
            let favorites = loadFavorites();

            if (favorites.includes(toolId)) {
                favorites = favorites.filter(id => id !== toolId);
                updateFavoriteButton(toolId, false);
            } else {
                favorites.push(toolId);
                updateFavoriteButton(toolId, true);
            }

            saveFavorites(favorites);
        });
    });
}

// ============================================
// TAG FILTERING FUNCTIONALITY
// ============================================

let currentTag = 'all';

// Filter tools by tag
function filterByTag(tag) {
    currentTag = tag;
    const toolCards = document.querySelectorAll('.tool-card');
    const sections = document.querySelectorAll('.tool-section');

    // Update filter buttons
    document.querySelectorAll('.filter-tag').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-tag') === tag) {
            btn.classList.add('active');
        }
    });

    // Filter tool cards
    toolCards.forEach(card => {
        const tags = card.getAttribute('data-tags') || '';
        if (tag === 'all' || tags.includes(tag)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });

    // Hide sections with no visible cards
    sections.forEach(section => {
        const visibleCards = section.querySelectorAll('.tool-card[style*="display: flex"]');
        if (visibleCards.length === 0 && tag !== 'all') {
            section.style.display = 'none';
        } else {
            section.style.display = 'block';
        }
    });
}

// Initialize tag filtering
function initTagFilter() {
    document.querySelectorAll('.filter-tag').forEach(btn => {
        btn.addEventListener('click', () => {
            const tag = btn.getAttribute('data-tag');
            filterByTag(tag);
        });
    });
}

// ============================================
// GUIDE MODAL FUNCTIONALITY
// ============================================

// Tool guides data
const toolGuides = {
    chatgpt: {
        vi: {
            title: 'ChatGPT - Hướng dẫn sử dụng',
            content: `
                <h3>Giới thiệu</h3>
                <p>ChatGPT là trợ lý AI đối thoại mạnh mẽ được phát triển bởi OpenAI.</p>

                <h3>Cách sử dụng</h3>
                <ol>
                    <li>Truy cập <a href="https://chat.openai.com" target="_blank">chat.openai.com</a></li>
                    <li>Đăng ký hoặc đăng nhập tài khoản</li>
                    <li>Nhập câu hỏi hoặc yêu cầu của bạn</li>
                    <li>Nhận câu trả lời và tiếp tục cuộc trò chuyện</li>
                </ol>

                <h3>Tính năng nổi bật</h3>
                <ul>
                    <li>Trả lời câu hỏi và giải đáp thắc mắc</li>
                    <li>Hỗ trợ viết lách và sáng tạo nội dung</li>
                    <li>Lập trình và debug code</li>
                    <li>Dịch thuật và học ngôn ngữ</li>
                </ul>
            `
        },
        en: {
            title: 'ChatGPT - User Guide',
            content: `
                <h3>Introduction</h3>
                <p>ChatGPT is a powerful conversational AI assistant developed by OpenAI.</p>

                <h3>How to Use</h3>
                <ol>
                    <li>Visit <a href="https://chat.openai.com" target="_blank">chat.openai.com</a></li>
                    <li>Sign up or log in to your account</li>
                    <li>Enter your question or request</li>
                    <li>Receive answers and continue the conversation</li>
                </ol>

                <h3>Key Features</h3>
                <ul>
                    <li>Answer questions and provide explanations</li>
                    <li>Writing and content creation support</li>
                    <li>Programming and code debugging</li>
                    <li>Translation and language learning</li>
                </ul>
            `
        }
    }
    // Add more tool guides here as needed
};

// Show guide modal
function showGuide(toolId) {
    const modal = document.getElementById('guideModal');
    const titleEl = document.getElementById('guideTitle');
    const bodyEl = document.getElementById('guideBody');

    const guide = toolGuides[toolId];
    if (guide && guide[currentLang]) {
        titleEl.textContent = guide[currentLang].title;
        bodyEl.innerHTML = guide[currentLang].content;
    } else {
        titleEl.textContent = 'Guide Not Available';
        bodyEl.innerHTML = '<p>Hướng dẫn cho công cụ này đang được cập nhật. Vui lòng truy cập website chính thức để biết thêm chi tiết.</p>';
    }

    modal.classList.add('active');
}

// Hide guide modal
function hideGuide() {
    const modal = document.getElementById('guideModal');
    modal.classList.remove('active');
}

// Initialize guide modal
function initGuideModal() {
    // Add click handlers to info buttons
    document.querySelectorAll('.info-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const toolId = btn.getAttribute('data-tool-id');
            showGuide(toolId);
        });
    });

    // Close modal when clicking close button
    const closeBtn = document.querySelector('.guide-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', hideGuide);
    }

    // Close modal when clicking outside
    const modal = document.getElementById('guideModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                hideGuide();
            }
        });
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
    // Set up theme toggle button
    const themeToggleBtn = document.getElementById('themeToggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }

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

    // Apply saved theme, language and view
    updateTheme();
    updateLanguage();
    updateView();

    // Initialize rating, favorites, tag filter and guide modal
    initRatingSystem();
    initFavoritesSystem();
    initTagFilter();
    initGuideModal();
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
