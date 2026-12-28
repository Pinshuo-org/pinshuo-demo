# Pinshuo Demo - 代理说明

面向人的介绍见 `README.md`。上层规范见 mono 根仓库 `pinshuo-mono`。

## 项目背景

拼说(Pinshuo)的网页演示,部署在 Cloudflare Worker `pinshuo-demo` 上,地址 <https://pinshuo-demo.hagicode.com/>。产品代码在 `Pinshuo-org/pinshuo`,本仓库只放演示。

## 布局

- `index.html`、`src/ui/`、`src/ime/`、`src/pinyin/`:照产品复刻的打字和语音体验。
- `records/`、`src/records/`:记录中心。页面源码是产品仓库的 `records/web`,原样编进来,接口由 `mock.ts` 用假数据回答。
- `src/tours.ts`:导览;`src/shell.ts`:演示栏和导览(`@hagicode/ui` 的 `demo-bar`、`demo-tour`)。导览 id 是公开链接的一部分,不改名。
- `public/pinyin.txt`:从万象拼音抽的词库(CC BY 4.0),由 `scripts/build-dict.py` 生成,不手改。
- `.pinshuo/`:产品源码,`pnpm run setup` 生成(链接到 `../pinshuo`,没有就克隆),不提交。不要在这里改产品代码,去 `pinshuo` 仓库改。

## 部署

`.github/workflows/demo-deploy-gh-pages.yml` 把 `dist/` 和 `.github/gh-pages/wrangler.jsonc` 发布到 `gh-pages` 分支,Cloudflare Workers Builds 从该分支用 `npx wrangler deploy` 部署(做法同 `Pinshuo.Docs`)。`gh-pages` 由工作流生成,不手改。

## 命令

```bash
pnpm install && pnpm run setup
pnpm test
pnpm build
```

## 约定

- 语音和数据都是编的,不录音,不放任何真实输入内容。
- 别的站点链到本演示:文档站(首页、侧边栏、产品概览、记录中心的 `/records/`、自定义主题的 `?tour=card-themes`、语音输入的 `?tour=voice-choice`)、组织主页和产品仓库 README。改路径或导览 id 要同步改它们。
- 产品改了候选窗、按键、语音选择卡、记录中心接口或内置主题时,跟着改这里并跑测试。
- NAS 上的仓库是源,推 `origin` 的 `main`,由 `.gitea/workflows/sync-main.yml` 同步到 GitHub;不要直接推 GitHub,不要强推。
- 构建产物和密钥不提交。
