# MarkFlex

MarkFlex 是一个在浏览器中运行的 Markdown 排版与富文本导出工具：左侧输入 Markdown，中间实时预览，右侧调整排版样式，再将预览内容复制为富文本或保存为 PNG 图片。它适合把 Markdown 内容排版后粘贴到微信公众号编辑器等富文本编辑器中。

> MarkFlex is a browser-based Markdown typesetting and rich-text export tool. Write Markdown, preview it live, tune typography on the right, then copy styled rich text or export a PNG image locally.

## 功能

- **Markdown 编辑与实时预览**：使用 `react-markdown` 渲染，并通过 `remark-breaks` 将单个换行渲染为 `<br />`。支持标题、段落、强调、列表、引用、代码块、链接、图片等 CommonMark 基础语法。
- **三栏工作区**：编辑区、预览区和设置面板并排显示；编辑区滚动、点击或按键时，预览区会按 Markdown 块进行启发式滚动同步。
- **粘贴图片**：在编辑区粘贴剪贴板中的图片时，图片会以 data URL 保存在当前页面内存中，并在预览中按 `![img-...](img-...)` 显示。
- **排版设置**：
  - 3 种布局主题：经典（Classic）、优雅（Elegant）、简洁（Clean）；
  - 3 种字体：无衬线、衬线、等宽；
  - 5 档字号（12px / 14px / 16px / 18px / 22px）；
  - 11 种预设主题色与自定义取色器；
  - 段落两端对齐开关；
  - 应用浅色/深色模式。
- **富文本复制**：点击预览区浮动工具栏中的“复制全部 / Copy All”，会把预览内容克隆到临时可编辑节点，为标题、段落、加粗、引用和图片补充内联样式后写入剪贴板。
- **保存为图片**：点击“保存为图片 / Save as Image”，使用 `html2canvas` 以 375px 宽度和 4 倍缩放渲染预览内容，下载为 `markdown-preview.png`。
- **中英文界面**：右上角可切换中文/英文界面与默认示例。尚未编辑默认示例时，切换语言会同步切换示例内容；已编辑的内容不会被覆盖。

## 技术栈

- React 18 + Create React App（`react-scripts` 5.0.1）
- `styled-components` 5
- `react-markdown` 8 + `remark-breaks` 3
- `html2canvas` 1.4

项目是纯前端单页应用，不包含后端服务、账号系统或数据库。

## 目录结构

```text
src/
  App.js                    应用状态、三栏布局与样式注入
  components/
    Editor.js               Markdown 文本输入区
    Preview.js              预览区与复制/保存图片工具栏
    SettingsPanel.js        排版设置面板
    ButtonGroup.js          选项按钮组
    LanguageSwitch.js       中英文切换
  config/
    styleConfig.js          字体、字号、主题色与明暗主题预设
    defaultContent.js       中英文默认示例文档
  hooks/
    useRichTextExport.js    复制富文本与保存为图片
    useScrollSync.js        编辑区/预览区滚动同步
  utils/
    markdownUtils.js        Markdown 块解析与预览元素匹配
  translations/index.js     界面文案
public/                     页面模板与静态资源
vercel.json / zeabur.json   部署配置
App.js                      根目录旧版单文件实现（当前入口未引用，不参与构建）
```

当前应用入口为 `src/index.js`，它引用 `src/App.js`。

## 运行

环境要求：Node.js 与 npm。本次整理使用 Node.js 20.18.3、npm 10.8.2 验证。

```bash
npm ci
npm start        # 开发模式，打开 http://localhost:3000
npm run build    # 生产构建，输出到 build/
npm test         # Create React App 的 Jest 测试运行器（见下方“测试”）
```

仓库附带 `vercel.json` 与 `zeabur.json` 部署配置。Zeabur 配置使用的构建命令为 `npm install && npm run build`，输出目录为 `build`。

### 测试

当前仓库只有 Create React App 模板自带的 `src/App.test.js`，而它依赖的 `@testing-library/react` 与 `@testing-library/jest-dom` 未在 `package.json` 中声明。因此执行 `CI=true npm test -- --watchAll=false` 会在 `src/setupTests.js` 报错 `Cannot find module '@testing-library/jest-dom'`，测试无法运行。本次整理没有修改测试或补充这些依赖；在补充真实测试前，请以 `npm run build` 作为可用验证。

## 使用方式

1. 在左侧输入或粘贴 Markdown 文本。
2. 在中间预览区查看实时渲染结果；将图片直接粘贴到编辑区可插入图片。
3. 在右侧设置面板切换布局、字体、字号、主题色、两端对齐和深色模式。
4. 点击预览区顶部的“复制全部”把带内联样式的富文本复制到剪贴板，再粘贴到目标编辑器；或点击“保存为图片”下载 PNG。
5. 在右上角切换中文/英文界面。

## 已知限制

- **不持久化**：没有后端、数据库或本地存储逻辑；刷新页面后编辑内容、粘贴的图片和排版设置都会恢复默认。
- **图片仅驻留内存**：粘贴的图片保存为当前页面的 data URL，不会上传服务器，也不会写入磁盘；刷新后丢失。读取剪贴板图片与复制富文本都受浏览器权限和 API 支持情况影响。
- **复制依赖已废弃的 API**：富文本复制使用 `document.execCommand('copy')` 和临时 `contentEditable` 节点；部分浏览器或目标编辑器可能过滤内联样式、忽略图片或拒绝复制。复制后的最终效果取决于目标编辑器。
- **图片导出范围有限**：固定 375px 宽度、4 倍缩放；跨域图片可能触发 canvas 安全限制而导致导出失败，超长文档也可能受浏览器 canvas 尺寸上限影响。
- **Markdown 子集**：未启用 GFM 扩展（如表格、任务列表、删除线），也没有代码语法高亮；仅支持 `react-markdown` 默认渲染与 `remark-breaks` 单换行。
- **滚动同步为近似匹配**：按 Markdown 块类型和文本相似度查找预览元素，不是逐像素同步。
- **桌面布局**：三栏固定网格（`1fr 1fr 400px`），未针对移动端小屏做响应式折叠适配。
- **依赖告警**：Create React App 5 的依赖树较旧，`npm ci` 会报告已知的传递依赖漏洞；升级工具链不在本次整理范围内。

## 许可

[MIT](./LICENSE) © 2026 haosizheng
