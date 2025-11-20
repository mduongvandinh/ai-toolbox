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
        'desc-deepseek': 'Mô hình AI mã nguồn mở mạnh mẽ, hỗ trợ lập trình và suy luận',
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
        'desc-deepseek': 'Powerful open-source AI model, excels in coding and reasoning',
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
    },
    zh: {
        // Meta
        'meta-description': 'AI工具箱 - 顶级AI生产力工具',
        'meta-title': 'AI工具箱 - AI工具导航',

        // Header
        'subtitle': '顶级AI生产力工具',
        'tagline': '所有工具均经过精心筛选：免费额度丰富、新手友好、即开即用、效率拉满',

        // Navigation
        'nav-super-agent': '🚀 超级智能体',
        'nav-writing': '✍️ 写作',
        'nav-visual': '🎨 视觉',
        'nav-career': '💼 职业',
        'nav-learning': '📚 学习',
        'nav-documents': '📄 文档',
        'nav-operations': '📊 运营',
        'nav-code': '💻 编程',
        'nav-tools': '🔧 工具',

        // Section Titles
        'section-general': '🤖 通用AI大模型',
        'section-super-agent': '🚀 超级智能体',
        'section-writing': '✍️ 写作与内容',
        'section-translation': '🌍 翻译与语言',
        'section-video': '🎬 视频生成',
        'section-visual': '🎨 图像生成 / 设计',
        'section-image-editing': '✨ 图像编辑 / 证件照',
        'section-documents': '📄 文档 / PPT / PDF',
        'section-career': '💼 职业 / 简历 / 面试',
        'section-learning': '📚 学习 / 英语',
        'section-code': '💻 编程 / 网站 / 自动化',
        'section-operations': '📊 运营 / 社交媒体',
        'section-tools': '🔧 其他实用工具',

        // Common
        'visit': '访问',
        'search-placeholder': '🔍 搜索工具...',
        'view-grid': '网格',
        'view-list': '列表',

        // Tool Descriptions - General Models
        'desc-chatgpt': 'OpenAI开发的强大对话AI助手',
        'desc-claude': 'Anthropic的智能助手，擅长分析和写作',
        'desc-gemini': '谷歌的多模态AI模型',
        'desc-grok': 'xAI的AI模型，集成在X平台上',
        'desc-kimi': 'Moonshot的AI助手，支持超长上下文',
        'desc-deepseek': '强大的开源AI模型，擅长编程和推理',
        'desc-flowith': '多智能体协作平台，支持复杂任务分解',

        // Tool Descriptions - Super Agent
        'desc-genspark': '新一代AI搜索引擎，具有信息综合能力',
        'desc-manus': 'AI驱动的协作和工作流自动化平台',

        // Tool Descriptions - Writing
        'desc-jasper': '专业营销文案生成工具',
        'desc-copyai': '快速生成创意文案',
        'desc-writesonic': 'AI驱动的内容创作平台',
        'desc-grammarly': '智能语法和写作助手',

        // Tool Descriptions - Translation
        'desc-deepl': '高质量神经网络翻译',
        'desc-googletranslate': '全球使用最广泛的翻译工具',
        'desc-papago': '专注于亚洲语言的翻译服务',

        // Tool Descriptions - Video
        'desc-runway': 'AI视频编辑和生成平台',
        'desc-synthesia': '使用AI虚拟主持人创建视频',
        'desc-pictory': '文本转视频工具',
        'desc-descript': '视频和播客编辑工具',

        // Tool Descriptions - Visual
        'desc-midjourney': '顶级AI艺术生成工具',
        'desc-dalle': 'OpenAI的图像生成模型',
        'desc-stablediffusion': '开源AI图像生成',
        'desc-canva': '在线设计平台的AI功能',

        // Tool Descriptions - Image Editing
        'desc-removebg': '自动AI背景去除工具',
        'desc-photorai': 'AI证件照生成',
        'desc-remini': '照片增强和修复',

        // Tool Descriptions - Documents
        'desc-gamma': 'AI驱动的演示文稿创建',
        'desc-beautiful': '智能PPT设计助手',
        'desc-chatpdf': '与PDF对话，快速提取信息',
        'desc-notion': '智能笔记和文档管理',

        // Tool Descriptions - Career
        'desc-resumeio': '专业简历创建工具',
        'desc-kickresume': 'AI简历和求职信生成',
        'desc-interviewai': '模拟面试练习平台',

        // Tool Descriptions - Learning
        'desc-elsa': 'AI英语发音练习',
        'desc-duolingo': 'AI驱动的语言学习应用',
        'desc-quizlet': '智能抽认卡和测试',
        'desc-khan': '免费在线学习平台',

        // Tool Descriptions - Code
        'desc-copilot': 'AI代码补全助手',
        'desc-cursor': 'AI驱动的代码编辑器',
        'desc-claudecode': 'Anthropic的强大AI编程助手，支持编写、调试和重构代码',
        'desc-replit': '在线协作编程环境',
        'desc-wix': 'AI网站设计工具',
        'desc-zapier': '工作流自动化平台',

        // Tool Descriptions - Operations
        'desc-buffer': '社交媒体管理工具',
        'desc-hootsuite': '社交媒体调度和分析平台',
        'desc-lately': 'AI社交媒体内容生成',

        // Tool Descriptions - Other Tools
        'desc-aiva': 'AI音乐创作工具',
        'desc-perplexity': 'AI搜索引擎',
        'desc-datarobot': '自动化机器学习平台',
        'desc-otter': 'AI会议转录和笔记',

        // Footer
        'footer-main': '🎯 AI工具箱 - 持续更新中',
        'footer-note': '本站所有工具均为第三方服务，使用时请注意隐私保护'
    },
    ja: {
        // Meta
        'meta-description': 'AIツールボックス - トップAI生産性ツール',
        'meta-title': 'AIツールボックス - AIツールナビゲーション',

        // Header
        'subtitle': 'トップAI生産性ツール',
        'tagline': 'すべてのツールは慎重に選択されています：豊富な無料枠、初心者向け、すぐに使える、生産性を最大化',

        // Navigation
        'nav-super-agent': '🚀 スーパーエージェント',
        'nav-writing': '✍️ ライティング',
        'nav-visual': '🎨 ビジュアル',
        'nav-career': '💼 キャリア',
        'nav-learning': '📚 学習',
        'nav-documents': '📄 ドキュメント',
        'nav-operations': '📊 運用',
        'nav-code': '💻 コード',
        'nav-tools': '🔧 ツール',

        // Section Titles
        'section-general': '🤖 汎用AIモデル',
        'section-super-agent': '🚀 スーパーエージェント',
        'section-writing': '✍️ ライティング＆コンテンツ',
        'section-translation': '🌍 翻訳＆言語',
        'section-video': '🎬 動画生成',
        'section-visual': '🎨 画像生成 / デザイン',
        'section-image-editing': '✨ 画像編集 / 証明写真',
        'section-documents': '📄 ドキュメント / PPT / PDF',
        'section-career': '💼 キャリア / 履歴書 / 面接',
        'section-learning': '📚 学習 / 英語',
        'section-code': '💻 プログラミング / ウェブサイト / 自動化',
        'section-operations': '📊 運用 / ソーシャルメディア',
        'section-tools': '🔧 その他の便利なツール',

        // Common
        'visit': '訪問',
        'search-placeholder': '🔍 ツールを検索...',
        'view-grid': 'グリッド',
        'view-list': 'リスト',

        // Tool Descriptions - General Models
        'desc-chatgpt': 'OpenAIが開発した強力な対話型AIアシスタント',
        'desc-claude': 'Anthropicのインテリジェントアシスタント、分析とライティングに優れる',
        'desc-gemini': 'Googleのマルチモーダルモデル',
        'desc-grok': 'xAIのAIモデル、Xプラットフォームに統合',
        'desc-kimi': 'MoonshotのAIアシスタント、超長コンテキストをサポート',
        'desc-deepseek': '強力なオープンソースAIモデル、コーディングと推論に優れる',
        'desc-flowith': 'マルチエージェント協業プラットフォーム、複雑なタスク分解をサポート',

        // Tool Descriptions - Super Agent
        'desc-genspark': '情報統合能力を持つ次世代AI検索エンジン',
        'desc-manus': 'AI駆動の協業とワークフロー自動化プラットフォーム',

        // Tool Descriptions - Writing
        'desc-jasper': 'プロフェッショナルなマーケティングコピー生成ツール',
        'desc-copyai': '迅速にクリエイティブなコピーを生成',
        'desc-writesonic': 'AI駆動のコンテンツ作成プラットフォーム',
        'desc-grammarly': 'スマートな文法とライティングアシスタント',

        // Tool Descriptions - Translation
        'desc-deepl': '高品質なニューラルネットワーク翻訳',
        'desc-googletranslate': '世界で最も広く使用されている翻訳ツール',
        'desc-papago': 'アジア言語に特化した翻訳サービス',

        // Tool Descriptions - Video
        'desc-runway': 'AI動画編集と生成プラットフォーム',
        'desc-synthesia': 'AIバーチャルプレゼンターで動画を作成',
        'desc-pictory': 'テキストから動画への変換ツール',
        'desc-descript': '動画とポッドキャスト編集ツール',

        // Tool Descriptions - Visual
        'desc-midjourney': 'トップAIアート生成ツール',
        'desc-dalle': 'OpenAIの画像生成モデル',
        'desc-stablediffusion': 'オープンソースAI画像生成',
        'desc-canva': 'オンラインデザインプラットフォームのAI機能',

        // Tool Descriptions - Image Editing
        'desc-removebg': '自動AI背景除去ツール',
        'desc-photorai': 'AI証明写真生成',
        'desc-remini': '写真の強化と復元',

        // Tool Descriptions - Documents
        'desc-gamma': 'AI駆動のプレゼンテーション作成',
        'desc-beautiful': 'スマートPPTデザインアシスタント',
        'desc-chatpdf': 'PDFとチャット、迅速に情報を抽出',
        'desc-notion': 'スマートノートとドキュメント管理',

        // Tool Descriptions - Career
        'desc-resumeio': 'プロフェッショナルな履歴書作成ツール',
        'desc-kickresume': 'AI履歴書とカバーレター生成',
        'desc-interviewai': '模擬面接練習プラットフォーム',

        // Tool Descriptions - Learning
        'desc-elsa': 'AI英語発音練習',
        'desc-duolingo': 'AI駆動の言語学習アプリ',
        'desc-quizlet': 'スマートフラッシュカードとテスト',
        'desc-khan': '無料オンライン学習プラットフォーム',

        // Tool Descriptions - Code
        'desc-copilot': 'AIコード補完アシスタント',
        'desc-cursor': 'AI駆動のコードエディター',
        'desc-claudecode': 'Anthropicの強力なAIコーディングアシスタント、コードの記述、デバッグ、リファクタリングをサポート',
        'desc-replit': 'オンライン協業プログラミング環境',
        'desc-wix': 'AIウェブサイトデザインツール',
        'desc-zapier': 'ワークフロー自動化プラットフォーム',

        // Tool Descriptions - Operations
        'desc-buffer': 'ソーシャルメディア管理ツール',
        'desc-hootsuite': 'ソーシャルメディアスケジューリングと分析プラットフォーム',
        'desc-lately': 'AIソーシャルメディアコンテンツ生成',

        // Tool Descriptions - Other Tools
        'desc-aiva': 'AI音楽作曲ツール',
        'desc-perplexity': 'AI検索エンジン',
        'desc-datarobot': '自動機械学習プラットフォーム',
        'desc-otter': 'AI会議転写とノート',

        // Footer
        'footer-main': '🎯 AIツールボックス - 継続的に更新中',
        'footer-note': 'このサイトのすべてのツールはサードパーティサービスです。使用時はプライバシー保護にご注意ください'
    },
    ko: {
        // Meta
        'meta-description': 'AI 도구상자 - 최고의 AI 생산성 도구',
        'meta-title': 'AI 도구상자 - AI 도구 내비게이션',

        // Header
        'subtitle': '최고의 AI 생산성 도구',
        'tagline': '모든 도구는 신중하게 선택되었습니다: 풍부한 무료 플랜, 초보자 친화적, 바로 사용 가능, 생산성 극대화',

        // Navigation
        'nav-super-agent': '🚀 슈퍼 에이전트',
        'nav-writing': '✍️ 작문',
        'nav-visual': '🎨 비주얼',
        'nav-career': '💼 커리어',
        'nav-learning': '📚 학습',
        'nav-documents': '📄 문서',
        'nav-operations': '📊 운영',
        'nav-code': '💻 코드',
        'nav-tools': '🔧 도구',

        // Section Titles
        'section-general': '🤖 범용 AI 모델',
        'section-super-agent': '🚀 슈퍼 에이전트',
        'section-writing': '✍️ 작문 및 콘텐츠',
        'section-translation': '🌍 번역 및 언어',
        'section-video': '🎬 비디오 생성',
        'section-visual': '🎨 이미지 생성 / 디자인',
        'section-image-editing': '✨ 이미지 편집 / 증명사진',
        'section-documents': '📄 문서 / PPT / PDF',
        'section-career': '💼 커리어 / 이력서 / 면접',
        'section-learning': '📚 학습 / 영어',
        'section-code': '💻 프로그래밍 / 웹사이트 / 자동화',
        'section-operations': '📊 운영 / 소셜 미디어',
        'section-tools': '🔧 기타 유용한 도구',

        // Common
        'visit': '방문',
        'search-placeholder': '🔍 도구 검색...',
        'view-grid': '그리드',
        'view-list': '목록',

        // Tool Descriptions - General Models
        'desc-chatgpt': 'OpenAI가 개발한 강력한 대화형 AI 어시스턴트',
        'desc-claude': 'Anthropic의 지능형 어시스턴트, 분석 및 작문에 탁월',
        'desc-gemini': 'Google의 멀티모달 AI 모델',
        'desc-grok': 'xAI의 AI 모델, X 플랫폼에 통합',
        'desc-kimi': 'Moonshot의 AI 어시스턴트, 초장문 컨텍스트 지원',
        'desc-deepseek': '강력한 오픈소스 AI 모델, 코딩 및 추론에 탁월',
        'desc-flowith': '멀티 에이전트 협업 플랫폼, 복잡한 작업 분해 지원',

        // Tool Descriptions - Super Agent
        'desc-genspark': '정보 통합 기능을 갖춘 차세대 AI 검색 엔진',
        'desc-manus': 'AI 기반 협업 및 워크플로우 자동화 플랫폼',

        // Tool Descriptions - Writing
        'desc-jasper': '전문 마케팅 카피 생성 도구',
        'desc-copyai': '빠르게 창의적인 카피 생성',
        'desc-writesonic': 'AI 기반 콘텐츠 제작 플랫폼',
        'desc-grammarly': '스마트 문법 및 작문 어시스턴트',

        // Tool Descriptions - Translation
        'desc-deepl': '고품질 신경망 번역',
        'desc-googletranslate': '전 세계에서 가장 널리 사용되는 번역 도구',
        'desc-papago': '아시아 언어에 특화된 번역 서비스',

        // Tool Descriptions - Video
        'desc-runway': 'AI 비디오 편집 및 생성 플랫폼',
        'desc-synthesia': 'AI 가상 프레젠터로 비디오 제작',
        'desc-pictory': '텍스트에서 비디오로 변환 도구',
        'desc-descript': '비디오 및 팟캐스트 편집 도구',

        // Tool Descriptions - Visual
        'desc-midjourney': '최고의 AI 아트 생성 도구',
        'desc-dalle': 'OpenAI의 이미지 생성 모델',
        'desc-stablediffusion': '오픈소스 AI 이미지 생성',
        'desc-canva': '온라인 디자인 플랫폼의 AI 기능',

        // Tool Descriptions - Image Editing
        'desc-removebg': '자동 AI 배경 제거 도구',
        'desc-photorai': 'AI 증명사진 생성',
        'desc-remini': '사진 개선 및 복원',

        // Tool Descriptions - Documents
        'desc-gamma': 'AI 기반 프레젠테이션 제작',
        'desc-beautiful': '스마트 PPT 디자인 어시스턴트',
        'desc-chatpdf': 'PDF와 대화, 빠르게 정보 추출',
        'desc-notion': '스마트 노트 및 문서 관리',

        // Tool Descriptions - Career
        'desc-resumeio': '전문 이력서 작성 도구',
        'desc-kickresume': 'AI 이력서 및 자기소개서 생성',
        'desc-interviewai': '모의 면접 연습 플랫폼',

        // Tool Descriptions - Learning
        'desc-elsa': 'AI 영어 발음 연습',
        'desc-duolingo': 'AI 기반 언어 학습 앱',
        'desc-quizlet': '스마트 플래시카드 및 테스트',
        'desc-khan': '무료 온라인 학습 플랫폼',

        // Tool Descriptions - Code
        'desc-copilot': 'AI 코드 완성 어시스턴트',
        'desc-cursor': 'AI 기반 코드 편집기',
        'desc-claudecode': 'Anthropic의 강력한 AI 코딩 어시스턴트, 코드 작성, 디버깅 및 리팩터링 지원',
        'desc-replit': '온라인 협업 프로그래밍 환경',
        'desc-wix': 'AI 웹사이트 디자인 도구',
        'desc-zapier': '워크플로우 자동화 플랫폼',

        // Tool Descriptions - Operations
        'desc-buffer': '소셜 미디어 관리 도구',
        'desc-hootsuite': '소셜 미디어 스케줄링 및 분석 플랫폼',
        'desc-lately': 'AI 소셜 미디어 콘텐츠 생성',

        // Tool Descriptions - Other Tools
        'desc-aiva': 'AI 음악 작곡 도구',
        'desc-perplexity': 'AI 검색 엔진',
        'desc-datarobot': '자동 기계 학습 플랫폼',
        'desc-otter': 'AI 회의 전사 및 노트',

        // Footer
        'footer-main': '🎯 AI 도구상자 - 지속적으로 업데이트 중',
        'footer-note': '이 사이트의 모든 도구는 제3자 서비스입니다. 사용 시 개인정보 보호에 주의하세요'
    }
};
