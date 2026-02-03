<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# 悬案档案室 | Suspense Archive

Suspense Archive 是一个基于 Google Gemini API 的悬案档案室应用，通过 AI 技术为用户提供案件分析和推理功能。

此项目从 Google AI Studio 导出，已配置 GitHub Actions 自动部署到 GitHub Pages。

View your app in AI Studio: https://ai.studio/apps/drive/1z98GUoVaU3X5wddvPcjwAIvShtvCH-VW

## 部署到 GitHub Pages

此项目已配置 GitHub Actions 自动部署到 GitHub Pages。按照以下步骤完成部署：

1. 将此项目推送到您的 GitHub 仓库
2. 在 GitHub 仓库设置中启用 GitHub Pages
3. 确保在 `Settings > Pages > Source` 中选择 `Deploy from a branch`
4. 选择 `gh-pages` 分支
5. 推送代码到 `main` 分支，GitHub Actions 将自动构建并部署到 GitHub Pages

## 本地开发

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
