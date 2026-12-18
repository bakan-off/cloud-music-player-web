# Cloud Music Player Web

Веб-версия персонального облачного плеера для Google Диска на React, Tailwind CSS и Web Audio API.

## Быстрый запуск на GitHub Pages

1. Создайте новый репозиторий на GitHub и загрузите туда файлы из архива.
2. В настройках репозитория откройте **Settings → Pages → Source** и выберите **GitHub Actions**.
3. После пуша в ветку `main` сайт соберется и опубликуется автоматически.

## Получение бесплатного Google Drive API Key

1. Откройте [Google Cloud Console](https://console.cloud.google.com/) и создайте проект.
2. В разделе **APIs & Services → Library** включите **Google Drive API**.
3. В разделе **APIs & Services → Credentials** нажмите **Create Credentials → API key**.
4. Ограничьте ключ: в **API restrictions** выберите только **Google Drive API**, а в **Website restrictions** укажите домен вашего сайта на GitHub Pages.
5. Вставьте ключ во вкладке **Источники** внутри плеера и добавьте ссылку на открытую папку Google Диска.

## Горячие клавиши

- `Space` — Play / Pause
- `←` / `→` — перемотка на 5 секунд
- `Shift + ←` / `Shift + →` — предыдущий и следующий трек
- `M` — выключить звук
- `1`–`5` — быстрая оценка текущего трека
