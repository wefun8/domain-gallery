# 域名展示网站部署与维护说明

这是一个使用 Vite + React + TypeScript 构建的静态网站。生产环境部署时，不建议用 `npm run dev` 长期运行网站；`npm run dev` 只适合本地开发和预览。

生产环境推荐做法是：

- 用 Git 管理源码。
- 在 VPS 上执行 `npm run build` 生成静态文件。
- 用 Nginx 或 Caddy 对外服务 `dist/` 构建产物。
- 用 `releases/` 版本目录和 `current` 软链接管理发布、回滚和删除。

## 推荐目录结构

建议在 VPS 上使用类似下面的目录：

```text
/srv/domain-gallery/
  repo/          # 项目源码仓库
  releases/      # 每次构建后的静态文件版本
    20260515-001/
    20260515-002/
  current -> /srv/domain-gallery/releases/20260515-002
```

Nginx 或 Caddy 只需要指向：

```text
/srv/domain-gallery/current
```

这样每次更新网站时，只需要创建一个新的 release 目录，再把 `current` 软链接切换过去。回滚时也只需要把 `current` 指回旧版本。

## 首次部署

以下示例以 Ubuntu / Debian VPS、Nginx、域名 `example.com` 为例。请把路径、域名和仓库地址替换成你自己的。

### 1. 安装依赖

```bash
sudo apt update
sudo apt install -y git nginx nodejs npm
```

建议使用较新的 Node.js LTS 版本。如果系统源里的 Node.js 太旧，可以改用 NodeSource、nvm 或发行版推荐方式安装。

### 2. 拉取项目源码

```bash
sudo mkdir -p /srv/domain-gallery
sudo chown -R "$USER":"$USER" /srv/domain-gallery

cd /srv/domain-gallery
git clone <你的 GitHub 仓库地址> repo
```

### 3. 安装依赖并构建

```bash
cd /srv/domain-gallery/repo
npm ci
npm run build
```

### 4. 创建第一个发布版本

```bash
mkdir -p /srv/domain-gallery/releases/20260515-001
cp -r dist/* /srv/domain-gallery/releases/20260515-001/
ln -sfn /srv/domain-gallery/releases/20260515-001 /srv/domain-gallery/current
```

### 5. 配置 Nginx

创建站点配置：

```bash
sudo nano /etc/nginx/sites-available/domain-gallery.conf
```

写入：

```nginx
server {
    listen 80;
    server_name example.com www.example.com;

    root /srv/domain-gallery/current;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|svg|ico|webp)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

启用站点并重载 Nginx：

```bash
sudo ln -sfn /etc/nginx/sites-available/domain-gallery.conf /etc/nginx/sites-enabled/domain-gallery.conf
sudo nginx -t
sudo systemctl reload nginx
```

### 6. 配置 HTTPS

推荐使用 Certbot：

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d www.example.com
```

## 修改网站并发布新版本

以后每次修改网站，推荐按下面流程发布。

### 1. 在本地修改并提交

在你的开发电脑上修改代码，确认构建通过后提交并推送：

```bash
npm test
npm run build
git add .
git commit -m "Update website"
git push
```

### 2. 在 VPS 上拉取最新代码

```bash
cd /srv/domain-gallery/repo
git pull
npm ci
npm run build
```

### 3. 创建新的 release

建议用时间戳作为版本目录名：

```bash
RELEASE=$(date +%Y%m%d-%H%M%S)
mkdir -p /srv/domain-gallery/releases/$RELEASE
cp -r dist/* /srv/domain-gallery/releases/$RELEASE/
```

### 4. 切换 current 到新版本

```bash
ln -sfn /srv/domain-gallery/releases/$RELEASE /srv/domain-gallery/current
sudo nginx -t
sudo systemctl reload nginx
```

如果 Nginx 配置没有变化，通常不 reload 也能访问新版本；但执行 reload 可以让流程更明确。

## 回滚到旧版本

如果新版本有问题，可以查看已有 release：

```bash
ls -lah /srv/domain-gallery/releases
```

把 `current` 指回旧版本：

```bash
ln -sfn /srv/domain-gallery/releases/20260515-001 /srv/domain-gallery/current
sudo nginx -t
sudo systemctl reload nginx
```

这就是使用 `current` 软链接的好处：回滚不需要重新构建，只需要切换指向。

## 删除网站

如果要彻底删除这个网站，分三步处理：停止 Web 配置、删除文件、处理 DNS。

### 1. 移除 Nginx 站点配置

```bash
sudo rm -f /etc/nginx/sites-enabled/domain-gallery.conf
sudo nginx -t
sudo systemctl reload nginx
```

如果你不再需要配置文件，也可以删除：

```bash
sudo rm -f /etc/nginx/sites-available/domain-gallery.conf
```

### 2. 删除网站文件

确认路径无误后再执行：

```bash
rm -rf /srv/domain-gallery
```

如果目录属于 root，使用：

```bash
sudo rm -rf /srv/domain-gallery
```

### 3. 删除或修改 DNS 记录

到你的域名 DNS 管理后台，删除或修改指向这台 VPS 的记录，例如：

- `A` 记录
- `AAAA` 记录
- `CNAME` 记录

如果 DNS 仍然指向 VPS，但 Nginx 配置已经删除，访问域名可能会显示默认站点或错误页面。

## 为什么不要用 npm run dev 部署

`npm run dev` 是开发服务器，主要用于本地调试：

- 不适合承受生产访问。
- 进程关闭后网站就停止。
- 不方便回滚。
- 不适合长期用 systemd 管理。
- 性能和缓存策略不如 Nginx / Caddy 服务静态文件。

这个项目构建后是纯静态文件，因此生产环境最稳妥的方式是：

```bash
npm run build
```

然后只部署生成的：

```text
dist/
```

## 常用命令速查

本地开发：

```bash
npm install
npm run dev
```

本地测试与构建：

```bash
npm test
npm run build
```

VPS 更新：

```bash
cd /srv/domain-gallery/repo
git pull
npm ci
npm run build
RELEASE=$(date +%Y%m%d-%H%M%S)
mkdir -p /srv/domain-gallery/releases/$RELEASE
cp -r dist/* /srv/domain-gallery/releases/$RELEASE/
ln -sfn /srv/domain-gallery/releases/$RELEASE /srv/domain-gallery/current
sudo nginx -t
sudo systemctl reload nginx
```

VPS 回滚：

```bash
ln -sfn /srv/domain-gallery/releases/<旧版本目录> /srv/domain-gallery/current
sudo nginx -t
sudo systemctl reload nginx
```

VPS 删除：

```bash
sudo rm -f /etc/nginx/sites-enabled/domain-gallery.conf
sudo nginx -t
sudo systemctl reload nginx
sudo rm -rf /srv/domain-gallery
```
