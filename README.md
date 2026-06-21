# Gemini 思源宋体 + Source Serif 4

> 将 Gemini 网页版（gemini.google.com）的 AI 回答字体替换为**思源宋体（中文）+ Source Serif 4（英文）** 的 Chrome 扩展。

## 效果

- **中文** → 思源宋体 (Source Han Serif CN) Medium
- **英文** → Source Serif 4 Regular
- **加粗文字** → 对应字体的 Bold 字重（渲染 `**markdown**` 加粗正确）
- **LaTeX 公式** → 保持 KaTeX 原生渲染，积分号自适应大小
- **图标** → 跳过 Material Icons / SVG 图标，不受影响

## 安装

1. 下载本仓库，或从 [Releases](../../releases) 获取 zip 包
2. 打开 Chrome → `chrome://extensions/`
3. 右上角开启 **开发者模式**
4. 点击 **加载已解压的扩展程序** → 选择本仓库目录
5. 访问 [gemini.google.com](https://gemini.google.com)，发送一条消息

## 从源码构建

```bash
# 克隆仓库
git clone https://github.com/Flymetothemoon/gemini-wenkai.git
# 直接加载即可（无需构建工具）
```

## 文件结构

```
├── manifest.json                    # Chrome Extension Manifest V3
├── content.js                       # 注入字体、排除图标和 LaTeX
├── SourceHanSerifCN-Medium.otf      # 思源宋体 Medium（中文常规）
├── SourceHanSerifCN-Bold.otf        # 思源宋体 Bold（中文加粗）
├── SourceSerif4-Regular.ttf         # Source Serif 4 Regular（英文常规）
└── SourceSerif4-Bold.ttf            # Source Serif 4 Bold（英文加粗）
```

## 自定义

编辑 `content.js` 中的字体名称和文件路径即可更换字体。支持 TTF / OTF 格式，字体文件放在扩展根目录，并在 `manifest.json` 的 `web_accessible_resources` 中声明。

## 字体来源

- **思源宋体** (Source Han Serif) — [Adobe Fonts](https://github.com/adobe-fonts/source-han-serif) / SIL OFL 1.1
- **Source Serif 4** — [Adobe Fonts](https://github.com/adobe-fonts/source-serif) / SIL OFL 1.1

## License

MIT
