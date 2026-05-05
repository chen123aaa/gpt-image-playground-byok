# Fork Notice / 二开说明

本仓库基于开源项目：

- Upstream: https://github.com/alasano/gpt-image-playground
- License: MIT

## 二开目标

这个分支主要用于公开部署的 GPT Image Web Playground，重点是支持 BYOK（Bring Your Own Key）：每个访问者可以在前端填写自己的 API Key 和 Base URL。

## 主要改动

- 增加 Dockerfile 和 Docker Compose 部署
- 增加前端 API 设置弹窗
- 默认 Base URL 改为 `https://rotree.cloud/v1`
- 增加 `https://rotree.cloud/keys` 获取 API Key 链接
- 固定模型为 `gpt-image-2`
- 增加中文 / English 切换，默认中文
- 增加生成等待实时计时
- 历史价格展示固定为 `$0.50 / 张`
- 移除详细 token 成本明细展示

## 许可证

原项目采用 MIT License，本仓库继续采用 MIT License。

本仓库保留原项目版权声明，并在二开代码基础上继续开源。
