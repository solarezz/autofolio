#!/bin/bash

# Скрипт для быстрого деплоя на solarezz.dev
# Использование: ./deploy.sh

set -e  # Остановить при ошибке

echo "🚀 Начинаем деплой на solarezz.dev..."

# Переменные (измените под свой сервер)
SERVER_USER="your-username"
SERVER_HOST="solarezz.dev"
SERVER_PATH="/var/www/autofolio/dist"

# 1. Собираем production билд
echo "📦 Сборка production билда..."
npm run build

# 2. Загружаем на сервер через rsync
echo "📤 Загрузка файлов на сервер..."
rsync -avz --delete dist/ ${SERVER_USER}@${SERVER_HOST}:${SERVER_PATH}/

# 3. Перезагружаем nginx (опционально)
echo "🔄 Перезагрузка nginx..."
ssh ${SERVER_USER}@${SERVER_HOST} "sudo systemctl reload nginx"

echo "✅ Деплой завершен успешно!"
echo "🌐 Сайт доступен по адресу: https://solarezz.dev"
