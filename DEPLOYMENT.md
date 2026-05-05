# 部署指南

本文档说明如何把本项目部署到 Linux 服务器。

## 1. 准备服务器

推荐系统：Ubuntu 22.04 / 24.04 或 Debian 12。

安装 Docker：

```bash
curl -fsSL https://get.docker.com | bash
systemctl enable docker
systemctl start docker
```

检查：

```bash
docker --version
docker compose version
```

## 2. 获取代码

```bash
git clone https://github.com/chen123aaa/gpt-image-playground-byok.git /opt/gpt-image-playground-byok
cd /opt/gpt-image-playground-byok
```

## 3. 配置环境变量

```bash
cp docker.env.example .env.docker
nano .env.docker
```

推荐公开 BYOK 模式：

```env
NEXT_PUBLIC_IMAGE_STORAGE_MODE=fs
APP_PORT=3000
```

这种模式下，每个用户在前端 `API 设置` 里填写自己的 API Key。

如果你想提供服务端兜底 Key，可以配置：

```env
OPENAI_API_KEY=sk-xxx
OPENAI_API_BASE_URL=https://rotree.cloud/v1
```

## 4. 启动服务

```bash
docker compose --env-file .env.docker up -d --build
```

查看状态：

```bash
docker ps
```

查看日志：

```bash
docker logs -f gpt-image-playground
```

## 5. 访问

如果 `APP_PORT=3000`：

```text
http://服务器IP:3000
```

云服务器安全组、防火墙需要开放对应端口。

Ubuntu UFW 示例：

```bash
ufw allow 3000/tcp
```

## 6. Nginx 反向代理

示例域名：`image.example.com`

```nginx
server {
    listen 80;
    server_name image.example.com;

    client_max_body_size 50m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_read_timeout 900s;
        proxy_send_timeout 900s;
    }
}
```

重载 Nginx：

```bash
nginx -t
systemctl reload nginx
```

## 7. HTTPS

Certbot 示例：

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d image.example.com
```

## 8. 更新部署

```bash
cd /opt/gpt-image-playground-byok
git pull
docker compose --env-file .env.docker up -d --build
```

## 9. 数据持久化

生成图片默认保存到：

```text
./generated-images
```

该目录通过 Docker volume 映射到容器内：

```text
/app/generated-images
```

请定期清理或备份。
