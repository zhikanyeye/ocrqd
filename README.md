# ✨ 自习室座位二维码生成器

一个为自习室座位设计的、界面精美、响应迅速的二维码生成网站。

## 🌟 项目特色

- **精美 UI**: 采用 Tailwind CSS 构建，界面现代化且美观，并带有可爱的动漫风格。
- **流畅动画**: 集成 Animate.css，提供流畅的加载和交互动画。
- **响应式设计**:完美适配桌面、平板和手机等不同尺寸的设备。
- **纯静态实现**: 使用原生 HTML, CSS, 和 JavaScript，无需后端，加载速度极快。
- **核心功能**:
    - 动态生成自习室和座位选项。
    - 一键生成、预览和下载二维码。
    - 浏览器本地历史记录，方便快速访问。
- **轻松部署**: 专为 Cloudflare Pages 等静态托管平台设计，可实现一键免费部署和全球 CDN 加速。

## 🚀 如何使用

1.  访问网站链接。
2.  在弹出的欢迎教程中了解基本用法。
3.  从下拉菜单中选择 **自习室** 和 **座位号**。
4.  点击 **“生成二维码”**。
5.  可以直接用 App 扫描屏幕上的二维码，或点击 **“保存到本地”** 后再从相册扫描。

## 🛠️ 技术栈

- **HTML5**
- **CSS3**
    - [Tailwind CSS](https://tailwindcss.com/)
    - [Animate.css](https://animate.style/)
- **JavaScript (ES6+)**
    - [QRCode.js](https://github.com/davidshimjs/qrcodejs)

## 部署

该项目已准备好通过 [Cloudflare Pages](https://pages.cloudflare.com/) 进行部署。

1.  将此仓库 Fork 到您自己的 GitHub 账户。
2.  登录 Cloudflare，进入 `Workers & Pages`。
3.  创建一个新的 Pages 项目，并连接到您 Fork 的仓库。
4.  构建设置选择：
    - **Framework preset**: `None`
    - **Build command**: (留空)
    - **Build output directory**: (留空)
5.  保存并部署。

---
祝您使用愉快！