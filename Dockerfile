# 基础镜像：PHP FPM
FROM php:8.2-fpm

# 安装系统依赖和 PHP 扩展
RUN apt-get update && apt-get install -y \
    git curl libpng-dev libjpeg-dev libfreetype6-dev libonig-dev libxml2-dev zip unzip nodejs npm \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd \
    && npm install -g npm@latest

# 安装 Composer
COPY --from=composer:2.6 /usr/bin/composer /usr/bin/composer

# 设置工作目录
WORKDIR /var/www/html

# 复制 Laravel + Vue 项目文件
COPY . .

# 安装 Laravel 依赖
RUN composer install --no-dev --optimize-autoloader

# 安装 Node 依赖 (Vue / Vite)
RUN npm install && npm run build

# 设置 Laravel storage 和 cache 目录权限
RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache

# 默认启动 PHP-FPM
CMD ["php-fpm"]

EXPOSE 9000
