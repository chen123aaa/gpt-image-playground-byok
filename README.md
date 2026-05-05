# GPT Image Playground BYOK

一个基于 [alasano/gpt-image-playground](https://github.com/alasano/gpt-image-playground) 二次开发的 GPT Image Web Playground。

本仓库保留原项目的核心能力，并增加了更适合公开部署的 **BYOK（Bring Your Own Key）** 使用方式：每个访问者可以在前端填写自己的 API Key 和 Base URL，服务器不需要统一配置共享 Key。

> 二开说明：本项目不是 OpenAI 官方项目，也不是原作者的官方分支。原项目许可证为 MIT，本仓库继续遵循 MIT License，并保留原始版权声明。

## 功能特性

- 固定使用 `gpt-image-2`
- 文生图与图像编辑
- 前端 API 设置
  - 每个用户填写自己的 API Key
  - 默认 Base URL：`https://rotree.cloud/v1`
  - 提供“获取 API Key”链接：<https://rotree.cloud/keys>
- 中文 / English 切换
- Docker / Docker Compose 部署
- 生成等待实时计时
- 历史图片固定展示价格：`$0.50 / 张`
- 文件系统持久化保存生成图片

## 与上游项目的主要区别

| 项目 | 上游版本 | 本仓库二开版本 |
| --- | --- | --- |
| 模型选择 | 支持多个 GPT Image 模型 | 固定 `gpt-image-2` |
| API Key | 主要通过服务端环境变量 | 支持每个用户在前端配置自己的 Key |
| Base URL | 可通过环境变量配置 | 前端默认 `https://rotree.cloud/v1` |
| 语言 | 英文为主 | 支持中文 / English 切换，默认中文 |
| 部署 | 本地/Vercel 为主 | 增加 Docker Compose 部署 |
| 价格展示 | 展示 token 成本明细 | 固定展示 `$0.50 / 张`，不展示 token 明细 |

## 快速开始：Docker 本地运行

```bash
git clone https://github.com/chen123aaa/gpt-image-playground-byok.git
cd gpt-image-playground-byok
cp docker.env.example .env.docker
docker compose --env-file .env.docker up -d --build
```

默认访问：

```text
http://localhost:3000
```

如果要改端口，编辑 `.env.docker`：

```env
APP_PORT=3020
```

然后重启：

```bash
docker compose --env-file .env.docker up -d --build
```

## 前端 API 设置

打开页面右上角的 `API 设置`：

- `API Key`：填写你自己的 Key
- `API Base URL`：默认 `https://rotree.cloud/v1`
- 点击 `获取 API Key` 会打开 <https://rotree.cloud/keys>

配置保存在当前浏览器的 `localStorage`，不会写入服务器文件。

请求流程：

```text
浏览器填写 Key → 请求本项目后端 → 后端代理调用 OpenAI 兼容接口 → 返回图片
```

注意：后端在请求过程中会接触到用户提交的 Key，但本项目不会持久化保存，也不会主动写入日志。

## 服务器部署

详见：[`DEPLOYMENT.md`](./DEPLOYMENT.md)

核心命令：

```bash
cd /opt/gpt-image-playground-byok
cp docker.env.example .env.docker
docker compose --env-file .env.docker up -d --build
```

如果使用 Nginx 反代，请务必增加较长的超时时间，因为图片生成可能需要数分钟：

```nginx
proxy_read_timeout 900s;
proxy_send_timeout 900s;
client_max_body_size 50m;
```

## 环境变量

见 [`docker.env.example`](./docker.env.example)。

常用配置：

```env
NEXT_PUBLIC_IMAGE_STORAGE_MODE=fs
APP_PORT=3000
```

可选服务端兜底 Key：

```env
OPENAI_API_KEY=sk-xxx
OPENAI_API_BASE_URL=https://rotree.cloud/v1
```

如果你希望每个用户都用自己的 Key，可以不配置服务端 `OPENAI_API_KEY`。

## 开发模式

```bash
npm install
cp docker.env.example .env.local
npm run dev
```

访问：

```text
http://localhost:3000
```

## 上游与许可证

- 上游项目：[alasano/gpt-image-playground](https://github.com/alasano/gpt-image-playground)
- 原始许可证：MIT
- 本仓库许可证：MIT

更多二开说明见：[`FORK_NOTICE.md`](./FORK_NOTICE.md)
