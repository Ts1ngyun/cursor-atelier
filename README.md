<div align="center">

# Cursor Atelier · 光标工作室

**轻量、纯本地处理的 Windows 鼠标指针（CUR / ANI）与完整指针方案制作工具**

[![Version](https://img.shields.io/badge/版本-v0.2.1-20674c?style=flat-square)](https://github.com/Ts1ngyun/cursor-atelier/releases)
[![Platform](https://img.shields.io/badge/平台-Web%20%7C%20Windows%20桌面版%20(Tauri%202)-2563eb?style=flat-square)](#windows-桌面版)
[![Stack](https://img.shields.io/badge/技术栈-React%2019%20%C2%B7%20TypeScript%20%C2%B7%20Vite%208-111827?style=flat-square)](package.json)
[![Offline](https://img.shields.io/badge/隐私-100%25%20本地处理%20·%20零上传-16a34a?style=flat-square)](#核心功能)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square)](LICENSE)

[核心功能](#核心功能) · [Windows 桌面版](#windows-桌面版) · [安装指针方案](#安装-windows-指针方案) · [本地开发](#本地开发与验证) · [格式与限制](#文件格式与安全限制) · [文档](#相关文档)

</div>

---

## 项目简介

**Cursor Atelier（光标工作室）** 是一个纯本地运行的 Windows 鼠标指针自定义工具，同时提供 **Web 网页端** 与基于 **Tauri 2** 的轻量 **Windows 桌面应用**。

所有图片解码、GIF 帧合成、Canvas 缩放、CUR / ANI 二进制编码与主题 ZIP 打包均在用户设备本地完成，**无需账号、无需服务器、文件绝不离开本机**。

---

## 核心功能

### 格式转换与编辑

| 能力 | 说明 |
| --- | --- |
| **静态指针（CUR）** | 支持导入 **PNG、JPG/JPEG、WebP** 静态图，或从 **GIF 动画** 中选取任意单帧导出 `.cur`。 |
| **动态指针（ANI）** | 支持导入 **GIF 动画**（完整处理 disposal 2/3 与局部帧合成）或 **多张 PNG 序列帧**，导出标准 `.ani`。 |
| **输出规格与缩放** | 支持 `32×32`、`48×48`、`64×64` 等比例居中缩放与透明画布补齐；提供**平滑缩放开关**（关闭后适配像素画）。 |
| **精准热点编辑** | 点击画布定位、聚焦后方向键逐像素微调、支持「左上 `(0,0)` / 顶中 / 居中」快捷预设；切换输出尺寸时热点自动按比例同步缩放。 |
| **实时预览与测试** | Canvas 动画预览支持全局倍速（`0.5×`–`2×`）、播放/暂停与帧计数；画布与浏览器指针测试区支持**浅色底 / 深色底**一键切换，便于检视浅色或发光指针。 |

### 基础版与进阶版（完整 15 状态主题）

- **基础版（单个指针）**：快速导入图片或动画，调整尺寸、热点与速度后一键下载单个 `.cur` 或 `.ani`。
- **进阶版（Windows 完整指针方案）**：
  - 完整覆盖 Windows 15 个经典指针状态（正常选择、帮助、后台运行、忙、精确选择、文本选择、手写、不可用、垂直/水平/对角线调整、移动、候选、链接选择）。
  - 各状态卡片展示实时缩略图与 `CUR` / `ANI` 类型标记，支持单独清空与**「用正常选择一键补齐空白状态」**，各状态的热点、平滑缩放与倍速互不干扰。
  - 一键打包导出主题 **ZIP**，内含全部 15 个 `.cur` / `.ani` 文件、UTF-16LE 编码的 `install.inf` 及中英双语 `README.txt` 安装说明。

---

## Windows 桌面版

仓库内置轻量的 **Tauri 2** Windows 桌面封装，复用同一套 React / Canvas 代码，导出时直接调用 Windows 原生“另存为”对话框（自动匹配 `.cur` / `.ani` / `.zip` 扩展名过滤），所有处理仍在本地完成。

- **下载安装**：前往 [**GitHub Releases**](https://github.com/Ts1ngyun/cursor-atelier/releases) 下载最新的 `*-setup.exe` 安装包（由 GitHub Actions 在 Windows 环境自动构建）。
- **安装向导语言**：NSIS 安装向导内置简体中文与英文可选，发行者元数据署名为 `Ts1ngyun`。
- **SmartScreen 提示说明**：当前开源构建**未附带付费代码签名证书**，Windows SmartScreen 首次运行时可能提示“未知发布者”或风险警告；请确认下载链接来自本仓库 Releases 后再自行决定安装。

---

## 安装 Windows 指针方案

1. 在进阶版中为全部 15 个状态导入素材（可先配置“正常选择”，再用“补齐空白状态”快速填充后逐一替换），输入方案名称并点击 **下载主题 ZIP**。
2. **先完整解压 ZIP**，不要直接在压缩包内运行。
3. 右键点击解压目录中的 **`install.inf`**，选择 **“安装”**（Windows 11 可能需要先点击“显示更多选项”）。
4. 打开 **控制面板 → 鼠标 → 指针**（或运行 `main.cpl`），在 **“方案”** 下拉框中选择刚导入的方案，点击 **“应用”** 即可生效。

> [!NOTE]
> Windows 指针方案安装脚本扩展名为 **`.inf`**（不是 `.ini`）。`install.inf` 会将指针文件复制到当前系统的 `Cursors\CursorAtelier\` 子目录并在 `HKCU` 下注册指针方案，但不会强制自动切换当前系统方案。

---

## 本地开发与验证

### Web 端开发

环境要求：**Node.js 22.12+ 或 24+**。

```bash
npm install
npm run dev
```

运行完整单元测试、代码检查与生产构建：

```bash
npm test
npm run lint
npm run build
```

生成无版权本地烟雾测试素材（输出至已被 Git 忽略的 `samples-private/`）：

```bash
node scripts/generate-smoke-fixtures.mjs
```

### Tauri 桌面端本地构建

仅开发 Web 端时不需要 Rust；如需本机构建 Windows 桌面安装包，请安装 **Rust**、**Microsoft C++ Build Tools** 与 **Node.js**：

```bash
npx @tauri-apps/cli@^2 dev
npx @tauri-apps/cli@^2 build
```

> 发布新版本时，请保持 `package.json`、`package-lock.json`、`src-tauri/Cargo.toml` 与 `src-tauri/tauri.conf.json` 中的版本号一致。

---

## 项目结构

```text
├── .github/workflows/
│   ├── ci.yml                     # PR / push 自动运行 test + lint + build
│   └── release-windows.yml        # Windows NSIS 安装包构建与 Release 发布
├── docs/                          # 格式说明、Windows 验证清单与演示脚本
├── scripts/                       # 本地烟雾测试素材生成脚本
├── src/
│   ├── components/                # 画布编辑器、动画预览、指针测试区、帧条与状态缩略图
│   ├── cursor/                    # 自研 CUR / ANI 二进制编码器与热点计算
│   ├── export/                    # 零依赖 ZIP 打包与 Web / Tauri 双端保存
│   ├── image/                     # GIF 帧合成解码、静图解码与 Canvas 缓存渲染
│   └── theme/                     # Windows 15 状态定义与 UTF-16LE install.inf 生成
└── src-tauri/                     # Tauri 2 桌面壳层与原生保存对话框命令
```

---

## 文件格式与安全限制

### 二进制格式实现

- **CUR**：由自研 `encodeCur()` 生成标准 `ICONDIR` + 单 PNG 负载，精确写入宽高与热点坐标。
- **ANI**：由自研 `encodeAni()` 生成标准 RIFF `ACON` 容器（含 `anih`、`rate` 与 `LIST fram`），按自然顺序播放，自动将毫秒延迟换算为 `1/60` 秒 jiffies。
- **GIF 解码**：使用 MIT 许可的 `gifuct-js` 解析帧块，由本项目自主实现透明度合成、disposal 2/3 还原与完整画布拼接。

### 安全与输入限制

- 单个文件大小上限：**20 MB**；静图宽高上限：**4096×4096**（总像素 ≤ 1,600 万）。
- 多张 PNG 序列最多 **120 帧**；GIF 最多 **240 帧**，并限制解码后总像素量以防止内存溢出。
- 用户素材请勿提交至仓库，本地测试样本请放入 `samples-private/`。

---

## 相关文档

- [CUR / ANI 格式实现说明](docs/FORMAT_NOTES.md)
- [Windows 10 / 11 真机验证清单](docs/WINDOWS_VALIDATION.md)
- [第三方开源声明](THIRD_PARTY_NOTICES.md)
- [宣传视频中文脚本](docs/VIDEO_SCRIPT_ZH.md)

## License

本项目采用 [MIT License](LICENSE) 开源许可。
