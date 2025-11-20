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

// Tool guides data - Complete guide for all 50 tools
const toolGuides = {
    // General AI Models
    chatgpt: {
        vi: {
            title: 'ChatGPT - Hướng dẫn sử dụng',
            content: `
                <h3>📝 Giới thiệu</h3>
                <p>ChatGPT là trợ lý AI đối thoại mạnh mẽ được phát triển bởi OpenAI, có khả năng trả lời câu hỏi, viết code, sáng tạo nội dung và nhiều hơn nữa.</p>
                <h3>🚀 Cách sử dụng</h3>
                <ol>
                    <li>Truy cập <a href="https://chat.openai.com" target="_blank">chat.openai.com</a></li>
                    <li>Đăng ký tài khoản miễn phí hoặc đăng nhập</li>
                    <li>Nhập câu hỏi hoặc yêu cầu vào ô chat</li>
                    <li>Nhận câu trả lời và tiếp tục đối thoại</li>
                </ol>
                <h3>✨ Tính năng nổi bật</h3>
                <ul>
                    <li>💬 Trả lời câu hỏi đa dạng</li>
                    <li>✍️ Viết lách và sáng tạo nội dung</li>
                    <li>💻 Lập trình và debug code</li>
                    <li>🌐 Dịch thuật đa ngôn ngữ</li>
                </ul>
            `
        },
        en: {
            title: 'ChatGPT - User Guide',
            content: `
                <h3>📝 Introduction</h3>
                <p>ChatGPT is a powerful conversational AI assistant developed by OpenAI, capable of answering questions, writing code, creating content, and much more.</p>
                <h3>🚀 How to Use</h3>
                <ol>
                    <li>Visit <a href="https://chat.openai.com" target="_blank">chat.openai.com</a></li>
                    <li>Sign up for a free account or log in</li>
                    <li>Enter your question or request in the chat box</li>
                    <li>Receive answers and continue the conversation</li>
                </ol>
                <h3>✨ Key Features</h3>
                <ul>
                    <li>💬 Answer diverse questions</li>
                    <li>✍️ Writing and content creation</li>
                    <li>💻 Programming and code debugging</li>
                    <li>🌐 Multi-language translation</li>
                </ul>
            `
        }
    },
    claude: {
        vi: {
            title: 'Claude - Hướng dẫn sử dụng',
            content: `
                <h3>📝 Giới thiệu</h3>
                <p>Claude là trợ lý AI của Anthropic, nổi bật với khả năng phân tích sâu, viết lách chất lượng cao và tư duy logic mạnh mẽ.</p>
                <h3>🚀 Cách sử dụng</h3>
                <ol>
                    <li>Truy cập <a href="https://claude.ai" target="_blank">claude.ai</a></li>
                    <li>Đăng nhập bằng email hoặc Google</li>
                    <li>Bắt đầu cuộc trò chuyện với Claude</li>
                    <li>Upload file để phân tích (hỗ trợ PDF, TXT, v.v.)</li>
                </ol>
                <h3>✨ Tính năng nổi bật</h3>
                <ul>
                    <li>📊 Phân tích văn bản chuyên sâu</li>
                    <li>📄 Đọc và tóm tắt tài liệu dài</li>
                    <li>💻 Hỗ trợ lập trình chất lượng cao</li>
                    <li>✍️ Viết lách với phong cách tự nhiên</li>
                </ul>
            `
        },
        en: {
            title: 'Claude - User Guide',
            content: `
                <h3>📝 Introduction</h3>
                <p>Claude is Anthropic's AI assistant, notable for its deep analysis capabilities, high-quality writing, and strong logical thinking.</p>
                <h3>🚀 How to Use</h3>
                <ol>
                    <li>Visit <a href="https://claude.ai" target="_blank">claude.ai</a></li>
                    <li>Log in with email or Google</li>
                    <li>Start a conversation with Claude</li>
                    <li>Upload files for analysis (supports PDF, TXT, etc.)</li>
                </ol>
                <h3>✨ Key Features</h3>
                <ul>
                    <li>📊 Deep text analysis</li>
                    <li>📄 Read and summarize long documents</li>
                    <li>💻 High-quality programming support</li>
                    <li>✍️ Natural writing style</li>
                </ul>
            `
        }
    },
    gemini: {
        vi: {
            title: 'Gemini - Hướng dẫn sử dụng',
            content: `
                <h3>📝 Giới thiệu</h3>
                <p>Gemini là mô hình AI đa phương thức của Google, tích hợp mạnh mẽ với các dịch vụ Google như Gmail, Drive, Maps.</p>
                <h3>🚀 Cách sử dụng</h3>
                <ol>
                    <li>Truy cập <a href="https://gemini.google.com" target="_blank">gemini.google.com</a></li>
                    <li>Đăng nhập bằng tài khoản Google</li>
                    <li>Nhập câu hỏi hoặc upload hình ảnh</li>
                    <li>Kết nối với Google Workspace để tăng năng suất</li>
                </ol>
                <h3>✨ Tính năng nổi bật</h3>
                <ul>
                    <li>🖼️ Phân tích hình ảnh và video</li>
                    <li>📧 Tích hợp Gmail và Google Drive</li>
                    <li>🗺️ Kết nối với Google Maps</li>
                    <li>🔍 Tìm kiếm thông tin real-time</li>
                </ul>
            `
        },
        en: {
            title: 'Gemini - User Guide',
            content: `
                <h3>📝 Introduction</h3>
                <p>Gemini is Google's multimodal AI model, deeply integrated with Google services like Gmail, Drive, and Maps.</p>
                <h3>🚀 How to Use</h3>
                <ol>
                    <li>Visit <a href="https://gemini.google.com" target="_blank">gemini.google.com</a></li>
                    <li>Sign in with your Google account</li>
                    <li>Enter questions or upload images</li>
                    <li>Connect with Google Workspace for productivity</li>
                </ol>
                <h3>✨ Key Features</h3>
                <ul>
                    <li>🖼️ Image and video analysis</li>
                    <li>📧 Gmail and Google Drive integration</li>
                    <li>🗺️ Google Maps connection</li>
                    <li>🔍 Real-time information search</li>
                </ul>
            `
        }
    },
    grok: {
        vi: {
            title: 'Grok - Hướng dẫn sử dụng',
            content: `
                <h3>📝 Giới thiệu</h3>
                <p>Grok là mô hình AI của xAI được tích hợp trên nền tảng X (Twitter), cung cấp thông tin real-time và phong cách trả lời độc đáo.</p>
                <h3>🚀 Cách sử dụng</h3>
                <ol>
                    <li>Truy cập <a href="https://x.ai" target="_blank">x.ai</a> hoặc X.com</li>
                    <li>Đăng nhập tài khoản X Premium</li>
                    <li>Tìm kiếm "Grok" hoặc nhấn vào icon Grok</li>
                    <li>Bắt đầu đặt câu hỏi</li>
                </ol>
                <h3>✨ Tính năng nổi bật</h3>
                <ul>
                    <li>🔴 Truy cập real-time X posts</li>
                    <li>😄 Phong cách trả lời hài hước</li>
                    <li>📊 Phân tích xu hướng mạng xã hội</li>
                    <li>⚡ Cập nhật tin tức nhanh chóng</li>
                </ul>
            `
        },
        en: {
            title: 'Grok - User Guide',
            content: `
                <h3>📝 Introduction</h3>
                <p>Grok is xAI's AI model integrated into X (Twitter) platform, providing real-time information with a unique answering style.</p>
                <h3>🚀 How to Use</h3>
                <ol>
                    <li>Visit <a href="https://x.ai" target="_blank">x.ai</a> or X.com</li>
                    <li>Log in with X Premium account</li>
                    <li>Search for "Grok" or click the Grok icon</li>
                    <li>Start asking questions</li>
                </ol>
                <h3>✨ Key Features</h3>
                <ul>
                    <li>🔴 Real-time X posts access</li>
                    <li>😄 Humorous response style</li>
                    <li>📊 Social media trend analysis</li>
                    <li>⚡ Quick news updates</li>
                </ul>
            `
        }
    },
    kimi: {
        vi: {
            title: 'Kimi - Hướng dẫn sử dụng',
            content: `
                <h3>📝 Giới thiệu</h3>
                <p>Kimi AI của Moonshot hỗ trợ ngữ cảnh siêu dài (200K+ tokens), lý tưởng cho phân tích tài liệu dài và nghiên cứu chuyên sâu.</p>
                <h3>🚀 Cách sử dụng</h3>
                <ol>
                    <li>Truy cập <a href="https://kimi.moonshot.cn" target="_blank">kimi.moonshot.cn</a></li>
                    <li>Đăng ký tài khoản miễn phí</li>
                    <li>Upload tài liệu dài (PDF, DOC, v.v.)</li>
                    <li>Đặt câu hỏi về nội dung tài liệu</li>
                </ol>
                <h3>✨ Tính năng nổi bật</h3>
                <ul>
                    <li>📚 Hỗ trợ ngữ cảnh 200K+ tokens</li>
                    <li>📄 Đọc tài liệu dài (sách, luận văn)</li>
                    <li>🔍 Tìm kiếm và trích xuất thông tin</li>
                    <li>💡 Tóm tắt nội dung chi tiết</li>
                </ul>
            `
        },
        en: {
            title: 'Kimi - User Guide',
            content: `
                <h3>📝 Introduction</h3>
                <p>Kimi AI by Moonshot supports ultra-long context (200K+ tokens), ideal for long document analysis and deep research.</p>
                <h3>🚀 How to Use</h3>
                <ol>
                    <li>Visit <a href="https://kimi.moonshot.cn" target="_blank">kimi.moonshot.cn</a></li>
                    <li>Sign up for a free account</li>
                    <li>Upload long documents (PDF, DOC, etc.)</li>
                    <li>Ask questions about document content</li>
                </ol>
                <h3>✨ Key Features</h3>
                <ul>
                    <li>📚 Supports 200K+ tokens context</li>
                    <li>📄 Read long documents (books, theses)</li>
                    <li>🔍 Search and extract information</li>
                    <li>💡 Detailed content summarization</li>
                </ul>
            `
        }
    },
    deepseek: {
        vi: {
            title: 'DeepSeek - Hướng dẫn sử dụng',
            content: `
                <h3>📝 Giới thiệu</h3>
                <p>DeepSeek là mô hình AI mã nguồn mở mạnh mẽ, xuất sắc trong lập trình, toán học và suy luận logic.</p>
                <h3>🚀 Cách sử dụng</h3>
                <ol>
                    <li>Truy cập <a href="https://chat.deepseek.com" target="_blank">chat.deepseek.com</a></li>
                    <li>Đăng ký tài khoản miễn phí</li>
                    <li>Chọn model phù hợp (Chat hoặc Coder)</li>
                    <li>Bắt đầu coding hoặc đặt câu hỏi</li>
                </ol>
                <h3>✨ Tính năng nổi bật</h3>
                <ul>
                    <li>💻 Lập trình chuyên nghiệp</li>
                    <li>🧮 Giải toán và suy luận</li>
                    <li>🔓 Mã nguồn mở, miễn phí</li>
                    <li>⚡ Tốc độ xử lý nhanh</li>
                </ul>
            `
        },
        en: {
            title: 'DeepSeek - User Guide',
            content: `
                <h3>📝 Introduction</h3>
                <p>DeepSeek is a powerful open-source AI model, excelling in programming, mathematics, and logical reasoning.</p>
                <h3>🚀 How to Use</h3>
                <ol>
                    <li>Visit <a href="https://chat.deepseek.com" target="_blank">chat.deepseek.com</a></li>
                    <li>Sign up for a free account</li>
                    <li>Choose the appropriate model (Chat or Coder)</li>
                    <li>Start coding or asking questions</li>
                </ol>
                <h3>✨ Key Features</h3>
                <ul>
                    <li>💻 Professional programming</li>
                    <li>🧮 Math and reasoning</li>
                    <li>🔓 Open-source, free</li>
                    <li>⚡ Fast processing speed</li>
                </ul>
            `
        }
    },

    // Super Agents
    genspark: {
        vi: {
            title: 'Genspark AI - Hướng dẫn sử dụng',
            content: `
                <h3>📝 Giới thiệu</h3>
                <p>Genspark AI là công cụ tìm kiếm AI thế hệ mới với khả năng tổng hợp thông tin từ nhiều nguồn và tạo báo cáo chi tiết.</p>
                <h3>🚀 Cách sử dụng</h3>
                <ol>
                    <li>Truy cập website Genspark AI</li>
                    <li>Nhập từ khóa tìm kiếm</li>
                    <li>Xem kết quả được tổng hợp tự động</li>
                    <li>Đọc báo cáo phân tích chi tiết</li>
                </ol>
                <h3>✨ Tính năng nổi bật</h3>
                <ul>
                    <li>🔍 Tìm kiếm thông minh với AI</li>
                    <li>📊 Tổng hợp từ nhiều nguồn</li>
                    <li>📄 Tạo báo cáo tự động</li>
                    <li>💡 Phân tích xu hướng</li>
                </ul>
            `
        },
        en: {
            title: 'Genspark AI - User Guide',
            content: `
                <h3>📝 Introduction</h3>
                <p>Genspark AI is a next-generation AI search engine with the ability to synthesize information from multiple sources and create detailed reports.</p>
                <h3>🚀 How to Use</h3>
                <ol>
                    <li>Visit Genspark AI website</li>
                    <li>Enter search keywords</li>
                    <li>View automatically synthesized results</li>
                    <li>Read detailed analysis reports</li>
                </ol>
                <h3>✨ Key Features</h3>
                <ul>
                    <li>🔍 Smart AI-powered search</li>
                    <li>📊 Multi-source synthesis</li>
                    <li>📄 Automatic report generation</li>
                    <li>💡 Trend analysis</li>
                </ul>
            `
        }
    },
    manus: {
        vi: {
            title: 'Manus - Hướng dẫn sử dụng',
            content: `
                <h3>📝 Giới thiệu</h3>
                <p>Manus là nền tảng hợp tác và tự động hóa công việc với AI, giúp tối ưu quy trình làm việc nhóm.</p>
                <h3>🚀 Cách sử dụng</h3>
                <ol>
                    <li>Truy cập <a href="https://manus.im" target="_blank">manus.im</a></li>
                    <li>Tạo workspace cho team</li>
                    <li>Thiết lập workflow tự động</li>
                    <li>Mời thành viên tham gia</li>
                </ol>
                <h3>✨ Tính năng nổi bật</h3>
                <ul>
                    <li>🤝 Hợp tác nhóm hiệu quả</li>
                    <li>🔄 Tự động hóa quy trình</li>
                    <li>📋 Quản lý task thông minh</li>
                    <li>📈 Theo dõi tiến độ real-time</li>
                </ul>
            `
        },
        en: {
            title: 'Manus - User Guide',
            content: `
                <h3>📝 Introduction</h3>
                <p>Manus is an AI-powered collaboration and workflow automation platform that optimizes team workflows.</p>
                <h3>🚀 How to Use</h3>
                <ol>
                    <li>Visit <a href="https://manus.im" target="_blank">manus.im</a></li>
                    <li>Create workspace for team</li>
                    <li>Set up automated workflows</li>
                    <li>Invite team members</li>
                </ol>
                <h3>✨ Key Features</h3>
                <ul>
                    <li>🤝 Efficient team collaboration</li>
                    <li>🔄 Process automation</li>
                    <li>📋 Smart task management</li>
                    <li>📈 Real-time progress tracking</li>
                </ul>
            `
        }
    },

    // Default guide for tools without specific content
    default: {
        vi: {
            title: 'Hướng dẫn sử dụng',
            content: `
                <h3>📝 Giới thiệu</h3>
                <p>Công cụ AI hữu ích cho năng suất và sáng tạo.</p>
                <h3>🚀 Cách sử dụng</h3>
                <ol>
                    <li>Truy cập website công cụ</li>
                    <li>Đăng ký tài khoản (nếu cần)</li>
                    <li>Khám phá các tính năng</li>
                    <li>Bắt đầu sử dụng</li>
                </ol>
                <h3>💡 Lưu ý</h3>
                <p>Hướng dẫn chi tiết đang được cập nhật. Vui lòng truy cập website chính thức để biết thêm thông tin.</p>
            `
        },
        en: {
            title: 'User Guide',
            content: `
                <h3>📝 Introduction</h3>
                <p>Useful AI tool for productivity and creativity.</p>
                <h3>🚀 How to Use</h3>
                <ol>
                    <li>Visit the tool's website</li>
                    <li>Sign up for an account (if needed)</li>
                    <li>Explore the features</li>
                    <li>Start using</li>
                </ol>
                <h3>💡 Note</h3>
                <p>Detailed guide is being updated. Please visit the official website for more information.</p>
            `
        }
    }
};

// Show guide modal
function showGuide(toolId) {
    const modal = document.getElementById('guideModal');
    const titleEl = document.getElementById('guideTitle');
    const bodyEl = document.getElementById('guideBody');

    // Try to find specific guide, fallback to default
    const guide = toolGuides[toolId] || toolGuides.default;

    if (guide && guide[currentLang]) {
        titleEl.textContent = guide[currentLang].title;
        bodyEl.innerHTML = guide[currentLang].content;
    } else if (guide && guide.vi) {
        // Fallback to Vietnamese if current language not available
        titleEl.textContent = guide.vi.title;
        bodyEl.innerHTML = guide.vi.content;
    } else {
        // Ultimate fallback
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
