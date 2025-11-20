# 🎯 AI Toolbox

Trang điều hướng công cụ AI một trang - 100+ công cụ AI năng suất hàng đầu được tuyển chọn

## 📋 Giới thiệu dự án

Dự án này tập hợp hơn 100 công cụ AI năng suất được chọn lọc kỹ lưỡng, bao gồm các lĩnh vực: viết lách, thiết kế hình ảnh, lập trình, học tập và nhiều hơn nữa.

### ✨ Tính năng nổi bật

- 🎨 **Thiết kế hiện đại** - Giao diện tối (dark theme), màu sắc gradient, hiệu ứng mượt mà
- 📱 **Hoàn toàn responsive** - Tương thích hoàn hảo trên mobile, tablet và desktop
- 🌐 **Đa ngôn ngữ** - **Hỗ trợ Tiếng Việt và Tiếng Anh**, chuyển đổi dễ dàng
- 🔍 **Tìm kiếm thông minh** - Tính năng tìm kiếm real-time, nhanh chóng định vị công cụ
- 🚀 **Tối ưu hiệu suất** - Website tĩnh hoàn toàn, tốc độ tải nhanh
- 🎭 **Tương tác phong phú** - Cuộn mượt, hiệu ứng hover, nút quay về đầu trang, v.v.
- 💾 **Lưu lựa chọn ngôn ngữ** - Tự động nhớ ngôn ngữ đã chọn

## 📁 Cấu trúc file

```
ai-toolbox/
├── index.html              # Trang chính
├── css/
│   └── styles.css         # File CSS với styles cho nút đổi ngôn ngữ
├── js/
│   ├── lang-data.js       # Dữ liệu đa ngôn ngữ (VI/EN)
│   └── script.js          # Chức năng JavaScript & logic chuyển ngôn ngữ
├── assets/
│   └── images/            # Thư mục chứa hình ảnh
└── README.md              # Tài liệu hướng dẫn
```

## 🚀 Hướng dẫn sử dụng

### Phương pháp 1: Mở trực tiếp

1. Tải xuống hoặc clone dự án này
2. Double-click vào file `index.html` để mở trong trình duyệt

### Phương pháp 2: Sử dụng local server (Khuyến nghị)

**Sử dụng Python:**

```bash
# Python 3.x
cd ai-toolbox
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000` trong trình duyệt

**Sử dụng Node.js http-server:**

```bash
# Cài đặt http-server
npm install -g http-server

# Khởi động server
cd ai-toolbox
http-server -p 8000
```

**Sử dụng VS Code Live Server:**

1. Cài đặt extension Live Server
2. Click chuột phải vào `index.html`
3. Chọn "Open with Live Server"

## 🌐 Chức năng đa ngôn ngữ

### Cách chuyển đổi ngôn ngữ

1. **Nút chuyển ngôn ngữ**: Click vào nút 🌐 ở góc trên bên phải
2. **Ngôn ngữ mặc định**: Tiếng Việt
3. **Ngôn ngữ hỗ trợ**:
   - 🇻🇳 Tiếng Việt (Vietnamese)
   - 🇬🇧 Tiếng Anh (English)

### Tính năng

- ✅ Chuyển đổi toàn bộ nội dung trang (tiêu đề, mô tả, nút bấm)
- ✅ Tự động lưu lựa chọn ngôn ngữ (localStorage)
- ✅ Ghi nhớ ngôn ngữ khi tải lại trang
- ✅ Hiệu ứng chuyển đổi mượt mà
- ✅ Nút toggle với animation đẹp mắt

## 🎨 Danh mục công cụ

Công cụ được sắp xếp theo các danh mục sau:

### 🤖 Mô hình AI đa năng
- ChatGPT, Claude, Gemini, Grok, Kimi...

### 🚀 Super Agent
- Genspark AI, Manus...

### ✍️ Viết lách & Nội dung
- Jasper AI, Copy.ai, Writesonic, Grammarly...

### 🌍 Dịch thuật & Ngôn ngữ
- DeepL, Google Translate, Papago...

### 🎬 Tạo video AI
- Runway, Synthesia, Pictory, Descript...

### 🎨 Tạo ảnh / Thiết kế
- Midjourney, DALL-E 3, Stable Diffusion, Canva AI...

### ✨ Chỉnh sửa ảnh
- Remove.bg, Photor AI, Remini...

### 📄 Tài liệu / PPT / PDF
- Gamma, Beautiful.ai, ChatPDF, Notion AI...

### 💼 Nghề nghiệp / CV / Phỏng vấn
- Resume.io, Kickresume, InterviewAI...

### 📚 Học tập / Tiếng Anh
- Elsa Speak, Duolingo, Quizlet AI, Khan Academy...

### 💻 Lập trình / Website / Tự động hóa
- GitHub Copilot, Cursor, Claude Code, Replit, Wix ADI, Zapier...

### 📊 Vận hành / Mạng xã hội
- Buffer, Hootsuite, Lately...

### 🔧 Công cụ hữu ích khác
- Flowith, AIVA, Perplexity AI, DataRobot, Otter.ai...

## 🛠️ Công nghệ sử dụng

- **HTML5** - Cấu trúc semantic
- **CSS3** - Layout hiện đại (Grid, Flexbox), animations, gradients
- **JavaScript (ES6+)** - Vanilla JS, không phụ thuộc framework
- **Responsive Design** - Media queries
- **Web APIs** - Intersection Observer, Scroll Events, localStorage
- **i18n** - Hệ thống đa ngôn ngữ tự tạo

## 📝 Hướng dẫn tùy chỉnh

### Thêm ngôn ngữ mới

1. Mở file `js/lang-data.js`
2. Thêm object ngôn ngữ mới vào `translations`:

```javascript
const translations = {
    vi: { ... },
    en: { ... },
    // Thêm ngôn ngữ mới
    ja: {
        'subtitle': '日本語のサブタイトル',
        // ... các key khác
    }
};
```

3. Cập nhật logic trong `js/script.js` để hỗ trợ ngôn ngữ mới

### Thêm công cụ mới

Trong `index.html`, tìm section tương ứng và thêm:

```html
<div class="tool-card">
    <div class="tool-icon">🎯</div>
    <h3 class="tool-name">Tên công cụ</h3>
    <p class="tool-desc" data-lang="desc-tool-key">Mô tả công cụ</p>
    <a href="https://..." target="_blank" class="tool-link" data-lang="visit">Truy cập</a>
</div>
```

Sau đó thêm bản dịch vào `lang-data.js`:

```javascript
vi: {
    'desc-tool-key': 'Mô tả bằng tiếng Việt',
},
en: {
    'desc-tool-key': 'Description in English',
}
```

### Thay đổi màu sắc giao diện

Chỉnh sửa CSS variables trong `css/styles.css`:

```css
:root {
    --primary-color: #6366f1;      /* Màu chính */
    --secondary-color: #8b5cf6;    /* Màu phụ */
    --accent-color: #ec4899;       /* Màu nhấn */
    --bg-color: #0f172a;           /* Màu nền */
}
```

## 🎯 Tương thích trình duyệt

- ✅ Chrome (Khuyến nghị)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

**Yêu cầu:** Trình duyệt hiện đại hỗ trợ ES6+, CSS Grid, localStorage

## 📊 Tối ưu hiệu suất

- CSS Grid và Flexbox cho layout hiệu quả
- Intersection Observer API cho lazy loading animations
- Hoàn toàn CSS animations, không dùng thư viện JS animation
- Tối thiểu hóa DOM manipulation
- Event delegation cho event listeners
- localStorage để cache lựa chọn ngôn ngữ

## 🔒 Chính sách bảo mật

Website này là trang tĩnh hoàn toàn, **không thu thập bất kỳ dữ liệu người dùng nào**. Lựa chọn ngôn ngữ được lưu trữ cục bộ trong trình duyệt (localStorage). Tất cả các liên kết công cụ AI đều dẫn đến dịch vụ bên thứ ba - vui lòng chú ý đến chính sách bảo mật của từng nền tảng khi sử dụng.

## 📄 Giấy phép

Dự án này chỉ nhằm mục đích học tập và demo. Bản quyền website gốc thuộc về tác giả gốc tại https://flo.host/aOVs6b7/

## 🤝 Đóng góp

Chào mừng mọi đóng góp thông qua Issues và Pull Requests!

### Hướng dẫn đóng góp

1. Fork dự án này
2. Tạo feature branch (`git checkout -b feature/TinhNangMoi`)
3. Commit thay đổi (`git commit -m 'Thêm tính năng mới'`)
4. Push lên branch (`git push origin feature/TinhNangMoi`)
5. Mở Pull Request

## 📞 Liên hệ

Nếu có câu hỏi hoặc đề xuất, vui lòng:

- Tạo GitHub Issue
- Gửi email đến người bảo trì dự án

## 🙏 Lời cảm ơn

- Cảm ơn nền tảng Flowith đã cung cấp cảm hứng thiết kế website gốc
- Cảm ơn tất cả các nhà phát triển công cụ AI đã đóng góp vào việc nâng cao năng suất

## 📈 Lịch sử cập nhật

### v1.2.0 (2025-11-20)

- 🚀 **MỚI**: Thêm phần "Super Agent" với Genspark AI và Manus
- 🤖 **MỚI**: Thêm Kimi AI vào mục Mô hình AI đa năng
- ✨ **MỚI**: Thêm Grok (xAI) vào mục Mô hình AI đa năng
- 📊 **MỚI**: Chế độ hiển thị Grid/List view với nút toggle
- 🔄 Di chuyển Flowith từ Mô hình AI đa năng sang Công cụ hữu ích khác
- 💾 Tự động lưu chế độ hiển thị (Grid/List)
- 📝 Tổng cộng 49 công cụ AI

### v1.1.0 (2025-11-20)

- 🌐 **MỚI**: Thêm hỗ trợ đa ngôn ngữ (Tiếng Việt & Tiếng Anh)
- ✨ **MỚI**: Nút chuyển đổi ngôn ngữ với hiệu ứng đẹp mắt
- 💾 **MỚI**: Tự động lưu lựa chọn ngôn ngữ
- 🎨 Cải thiện giao diện và hiệu ứng
- 📝 Cập nhật toàn bộ nội dung sang Tiếng Việt (mặc định)

### v1.0.0 (2025-11-20)

- ✨ Phiên bản đầu tiên
- 🎨 Thiết kế responsive
- 🔍 Tính năng tìm kiếm
- 🚀 Tối ưu hiệu suất và animations
- 📱 Hoàn thiện responsive cho mobile

## 🔮 Kế hoạch tương lai

- [ ] Thêm hệ thống đánh giá công cụ
- [ ] Tính năng lưu công cụ yêu thích
- [ ] Chế độ sáng/tối (light/dark theme toggle)
- [ ] Hỗ trợ thêm ngôn ngữ (Tiếng Trung, Nhật, Hàn...)
- [ ] Thêm hướng dẫn sử dụng cho từng công cụ
- [ ] Tích hợp logo thật của các công cụ
- [ ] Tính năng lọc theo tags

## 🎮 Demo

**Server đang chạy tại:** `http://localhost:8000`

### Cách test chức năng đa ngôn ngữ:

1. Mở `http://localhost:8000` trong trình duyệt
2. Click vào nút 🌐 EN ở góc trên bên phải
3. Quan sát toàn bộ nội dung chuyển sang Tiếng Anh
4. Click lại để chuyển về Tiếng Việt
5. Reload trang - ngôn ngữ vẫn được giữ nguyên (localStorage)

---

**⭐ Nếu dự án này hữu ích, hãy cho một Star nhé!**

Made with ❤️ by Claude Code | Được tạo bằng ❤️ bởi Claude Code
