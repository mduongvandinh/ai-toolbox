// Language Data for Vietnamese and English
const translations = {
    vi: {
        // Meta
        'meta-description': 'AI Toolbox - công cụ AI năng suất hàng đầu',
        'meta-title': 'AI Toolbox - Trang điều hướng công cụ AI',

        // Header
        'subtitle': 'Công cụ AI năng suất hàng đầu',
        'tagline': 'Tất cả công cụ đều được chọn lọc kỹ lưỡng: Hạn mức miễn phí nhiều, Thân thiện với người mới, Dễ sử dụng, Tăng năng suất cực đại',

        // Navigation
        'nav-super-agent': '🚀 Super Agent',
        'nav-writing': '✍️ Viết lách',
        'nav-visual': '🎨 Hình ảnh',
        'nav-career': '💼 Nghề nghiệp',
        'nav-learning': '📚 Học tập',
        'nav-documents': '📄 Tài liệu',
        'nav-operations': '📊 Vận hành',
        'nav-code': '💻 Lập trình',
        'nav-tools': '🔧 Công cụ',

        // Section Titles
        'section-general': '🤖 Mô hình AI đa năng',
        'section-super-agent': '🚀 Super Agent',
        'section-writing': '✍️ Viết lách & Nội dung',
        'section-translation': '🌍 Dịch thuật & Ngôn ngữ',
        'section-video': '🎬 Tạo video AI',
        'section-visual': '🎨 Tạo ảnh / Thiết kế',
        'section-image-editing': '✨ Chỉnh sửa ảnh / Ảnh chân dung',
        'section-documents': '📄 Tài liệu / PPT / PDF',
        'section-career': '💼 Nghề nghiệp / CV / Phỏng vấn',
        'section-learning': '📚 Học tập / Tiếng Anh',
        'section-code': '💻 Lập trình / Website / Tự động hóa',
        'section-operations': '📊 Vận hành / Mạng xã hội',
        'section-tools': '🔧 Công cụ hữu ích khác',

        // Common
        'visit': 'Truy cập',
        'search-placeholder': '🔍 Tìm kiếm công cụ...',
        'view-grid': 'Lưới',
        'view-list': 'Danh sách',

        // Tool Descriptions - General Models
        'desc-chatgpt': 'Trợ lý AI đối thoại mạnh mẽ của OpenAI',
        'desc-claude': 'Trợ lý thông minh của Anthropic, xuất sắc trong phân tích và viết lách',
        'desc-gemini': 'Mô hình AI đa phương thức của Google',
        'desc-grok': 'Mô hình AI của xAI, được tích hợp trên nền tảng X',
        'desc-kimi': 'Trợ lý AI của Moonshot, hỗ trợ ngữ cảnh siêu dài',
        'desc-flowith': 'Nền tảng hợp tác đa tác nhân, hỗ trợ phân tích tác vụ phức tạp',

        // Tool Descriptions - Super Agent
        'desc-genspark': 'Công cụ tìm kiếm AI thế hệ mới với khả năng tổng hợp thông tin',
        'desc-manus': 'Nền tảng hợp tác và tự động hóa công việc với AI',

        // Tool Descriptions - Writing
        'desc-jasper': 'Công cụ tạo nội dung marketing chuyên nghiệp',
        'desc-copyai': 'Tạo nội dung sáng tạo nhanh chóng',
        'desc-writesonic': 'Nền tảng sáng tạo nội dung được hỗ trợ bởi AI',
        'desc-grammarly': 'Trợ lý ngữ pháp và viết lách thông minh',

        // Tool Descriptions - Translation
        'desc-deepl': 'Dịch thuật chất lượng cao với mạng neural',
        'desc-googletranslate': 'Công cụ dịch thuật được sử dụng rộng rãi nhất toàn cầu',
        'desc-papago': 'Dịch vụ dịch thuật chuyên về ngôn ngữ châu Á',

        // Tool Descriptions - Video
        'desc-runway': 'Nền tảng chỉnh sửa và tạo video AI',
        'desc-synthesia': 'Tạo video với người dẫn ảo AI',
        'desc-pictory': 'Công cụ chuyển văn bản thành video',
        'desc-descript': 'Công cụ chỉnh sửa video và podcast',

        // Tool Descriptions - Visual
        'desc-midjourney': 'Công cụ tạo nghệ thuật AI hàng đầu',
        'desc-dalle': 'Mô hình tạo ảnh của OpenAI',
        'desc-stablediffusion': 'Tạo ảnh AI mã nguồn mở',
        'desc-canva': 'Tính năng AI của nền tảng thiết kế trực tuyến',

        // Tool Descriptions - Image Editing
        'desc-removebg': 'Công cụ xóa phông nền AI tự động',
        'desc-photorai': 'Tạo ảnh chân dung AI',
        'desc-remini': 'Nâng cao và phục hồi ảnh',

        // Tool Descriptions - Documents
        'desc-gamma': 'Tạo bài thuyết trình với AI',
        'desc-beautiful': 'Trợ lý thiết kế PPT thông minh',
        'desc-chatpdf': 'Trò chuyện với PDF, trích xuất thông tin nhanh chóng',
        'desc-notion': 'Ghi chú thông minh và quản lý tài liệu',

        // Tool Descriptions - Career
        'desc-resumeio': 'Công cụ tạo CV chuyên nghiệp',
        'desc-kickresume': 'Tạo CV và thư xin việc bằng AI',
        'desc-interviewai': 'Nền tảng luyện tập phỏng vấn mô phỏng',

        // Tool Descriptions - Learning
        'desc-elsa': 'Luyện phát âm tiếng Anh với AI',
        'desc-duolingo': 'Ứng dụng học ngôn ngữ được hỗ trợ bởi AI',
        'desc-quizlet': 'Thẻ học tập thông minh và bài kiểm tra',
        'desc-khan': 'Nền tảng học trực tuyến miễn phí',

        // Tool Descriptions - Code
        'desc-copilot': 'Trợ lý hoàn thiện mã AI',
        'desc-cursor': 'Trình soạn thảo mã được hỗ trợ bởi AI',
        'desc-claudecode': 'Trợ lý AI lập trình mạnh mẽ từ Anthropic, hỗ trợ viết code, debug và refactor',
        'desc-replit': 'Môi trường lập trình cộng tác trực tuyến',
        'desc-wix': 'Công cụ thiết kế website AI',
        'desc-zapier': 'Nền tảng tự động hóa quy trình làm việc',

        // Tool Descriptions - Operations
        'desc-buffer': 'Công cụ quản lý mạng xã hội',
        'desc-hootsuite': 'Nền tảng lên lịch và phân tích mạng xã hội',
        'desc-lately': 'Tạo nội dung mạng xã hội bằng AI',

        // Tool Descriptions - Other Tools
        'desc-aiva': 'Công cụ sáng tác nhạc AI',
        'desc-perplexity': 'Công cụ tìm kiếm AI',
        'desc-datarobot': 'Nền tảng máy học tự động',
        'desc-otter': 'Ghi chép và phiên âm cuộc họp AI',

        // Footer
        'footer-main': '🎯 AI Toolbox - Đang cập nhật liên tục',
        'footer-note': 'Tất cả công cụ trên trang này đều là dịch vụ của bên thứ ba, vui lòng chú ý bảo vệ quyền riêng tư khi sử dụng'
    },
    en: {
        // Meta
        'meta-description': 'AI Toolbox - Top AI Productivity Tools',
        'meta-title': 'AI Toolbox - AI Tools Navigation',

        // Header
        'subtitle': 'Top AI Productivity Tools',
        'tagline': 'All tools are carefully selected: Generous free tiers, Beginner-friendly, Ready to use, Maximize productivity',

        // Navigation
        'nav-super-agent': '🚀 Super Agent',
        'nav-writing': '✍️ Writing',
        'nav-visual': '🎨 Visual',
        'nav-career': '💼 Career',
        'nav-learning': '📚 Learning',
        'nav-documents': '📄 Documents',
        'nav-operations': '📊 Operations',
        'nav-code': '💻 Code',
        'nav-tools': '🔧 Tools',

        // Section Titles
        'section-general': '🤖 General AI Models',
        'section-super-agent': '🚀 Super Agent',
        'section-writing': '✍️ Writing & Content',
        'section-translation': '🌍 Translation & Language',
        'section-video': '🎬 Video Generation',
        'section-visual': '🎨 Image Generation / Design',
        'section-image-editing': '✨ Image Editing / ID Photos',
        'section-documents': '📄 Documents / PPT / PDF',
        'section-career': '💼 Career / Resume / Interview',
        'section-learning': '📚 Learning / English',
        'section-code': '💻 Code / Website / Automation',
        'section-operations': '📊 Operations / Social Media',
        'section-tools': '🔧 Other Useful Tools',

        // Common
        'visit': 'Visit',
        'search-placeholder': '🔍 Search tools...',
        'view-grid': 'Grid',
        'view-list': 'List',

        // Tool Descriptions - General Models
        'desc-chatgpt': 'Powerful conversational AI assistant by OpenAI',
        'desc-claude': 'Intelligent assistant by Anthropic, excels in analysis and writing',
        'desc-gemini': 'Google\'s multimodal AI model',
        'desc-grok': 'xAI\'s AI model, integrated on X platform',
        'desc-kimi': 'Moonshot\'s AI assistant, supports ultra-long context',
        'desc-flowith': 'Multi-agent collaboration platform, supports complex task decomposition',

        // Tool Descriptions - Super Agent
        'desc-genspark': 'Next-generation AI search engine with information synthesis capabilities',
        'desc-manus': 'AI-powered collaboration and workflow automation platform',

        // Tool Descriptions - Writing
        'desc-jasper': 'Professional marketing copy generation tool',
        'desc-copyai': 'Generate creative copy quickly',
        'desc-writesonic': 'AI-powered content creation platform',
        'desc-grammarly': 'Smart grammar and writing assistant',

        // Tool Descriptions - Translation
        'desc-deepl': 'High-quality neural network translation',
        'desc-googletranslate': 'Most widely used translation tool globally',
        'desc-papago': 'Translation service focused on Asian languages',

        // Tool Descriptions - Video
        'desc-runway': 'AI video editing and generation platform',
        'desc-synthesia': 'Create videos with AI virtual presenters',
        'desc-pictory': 'Text-to-video conversion tool',
        'desc-descript': 'Video and podcast editing tool',

        // Tool Descriptions - Visual
        'desc-midjourney': 'Top AI art generation tool',
        'desc-dalle': 'OpenAI\'s image generation model',
        'desc-stablediffusion': 'Open-source AI image generation',
        'desc-canva': 'AI features of online design platform',

        // Tool Descriptions - Image Editing
        'desc-removebg': 'Automatic AI background removal tool',
        'desc-photorai': 'AI ID photo generation',
        'desc-remini': 'Photo enhancement and restoration',

        // Tool Descriptions - Documents
        'desc-gamma': 'AI-powered presentation creation',
        'desc-beautiful': 'Smart PPT design assistant',
        'desc-chatpdf': 'Chat with PDFs, quickly extract information',
        'desc-notion': 'Smart notes and document management',

        // Tool Descriptions - Career
        'desc-resumeio': 'Professional resume creation tool',
        'desc-kickresume': 'AI resume and cover letter generation',
        'desc-interviewai': 'Mock interview practice platform',

        // Tool Descriptions - Learning
        'desc-elsa': 'AI English pronunciation practice',
        'desc-duolingo': 'AI-powered language learning app',
        'desc-quizlet': 'Smart flashcards and tests',
        'desc-khan': 'Free online learning platform',

        // Tool Descriptions - Code
        'desc-copilot': 'AI code completion assistant',
        'desc-cursor': 'AI-powered code editor',
        'desc-claudecode': 'Powerful AI coding assistant from Anthropic, supports writing, debugging and refactoring code',
        'desc-replit': 'Online collaborative coding environment',
        'desc-wix': 'AI website design tool',
        'desc-zapier': 'Workflow automation platform',

        // Tool Descriptions - Operations
        'desc-buffer': 'Social media management tool',
        'desc-hootsuite': 'Social media scheduling and analytics platform',
        'desc-lately': 'AI social media content generation',

        // Tool Descriptions - Other Tools
        'desc-aiva': 'AI music composition tool',
        'desc-perplexity': 'AI search engine',
        'desc-datarobot': 'Automated machine learning platform',
        'desc-otter': 'AI meeting transcription and notes',

        // Footer
        'footer-main': '🎯 Luffy\'s AI Toolbox - Continuously updating',
        'footer-note': 'All tools on this site are third-party services, please pay attention to privacy protection when using'
    }
};
