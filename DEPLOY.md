# Деплой через SCP на solarezz.dev

## Быстрая инструкция

### 1. На локальной машине - соберите проект
```bash
npm install
npm run build
```

### 2. Скопируйте весь проект на сервер через SCP
```bash
scp -r . user@solarezz.dev:/tmp/autofolio
```

### 3. На сервере - установите Nginx (если еще нет)
```bash
ssh user@solarezz.dev

sudo apt update
sudo apt install nginx certbot python3-certbot-nginx -y
```

### 4. На сервере - переместите файлы
```bash
sudo mkdir -p /var/www/autofolio
sudo mv /tmp/autofolio/dist /var/www/autofolio/
sudo chown -R www-data:www-data /var/www/autofolio
```

### 5. На сервере - настройте Nginx
```bash
sudo nano /etc/nginx/sites-available/autofolio
```

Вставьте содержимое из файла `nginx.conf` (который вы скопировали):
```nginx
server {
    listen 80;
    listen [::]:80;
    server_name solarezz.dev www.solarezz.dev;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name solarezz.dev www.solarezz.dev;

    ssl_certificate /etc/letsencrypt/live/solarezz.dev/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/solarezz.dev/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    root /var/www/autofolio/dist;
    index index.html;

    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }

    location = /index.html {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
        expires 0;
    }
}
```

Активируйте конфиг:
```bash
sudo ln -s /etc/nginx/sites-available/autofolio /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default  # удалите default если нужно
sudo nginx -t
```

### 6. Получите SSL сертификат
```bash
sudo certbot --nginx -d solarezz.dev -d www.solarezz.dev
```

Certbot автоматически настроит SSL в nginx.

### 7. Запустите Nginx
```bash
sudo systemctl restart nginx
sudo systemctl enable nginx
```

### 8. Проверьте
Откройте в браузере:
- https://solarezz.dev/en/
- https://solarezz.dev/ru/
- https://solarezz.dev/de/

---

## Обновление сайта в будущем

Просто соберите и скопируйте только папку dist:

```bash
# На локальной машине
npm run build
scp -r dist/* user@solarezz.dev:/var/www/autofolio/dist/

# На сервере (опционально, если изменения не видны)
ssh user@solarezz.dev "sudo systemctl reload nginx"
```

---

## Решение проблем

### Ошибка 403 Forbidden
```bash
sudo chown -R www-data:www-data /var/www/autofolio
sudo chmod -R 755 /var/www/autofolio
```

### Не работают маршруты /ru/, /de/
Убедитесь, что в nginx есть:
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### Просмотр логов
```bash
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log
```

### Firewall (UFW)
```bash
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

---

## Готово! 🎉

Ваш сайт доступен: **https://solarezz.dev**
