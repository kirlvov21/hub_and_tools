# Hub & Tools

Мобильное приложение на Expo React Native (New Architecture) — партнёрский портал с брендовыми WebView, трекером баланса и локальным чеклистом задач.

## Требования

- Node.js 20+
- npm
- Expo Go либо Android / iOS симулятор / устройство

## Установка

```bash
npm install
```

## Запуск

```bash
npm run start
```

Далее:

- нажмите `a` для Android или `i` для iOS; либо
- отсканируйте QR-код в Expo Go

Скрипты платформ напрямую:

```bash
npm run android
npm run ios
```

## Проверки качества

```bash
npm run typecheck
npm run lint
npm run format
```

## Редиректы в WebView — как они остаются внутри приложения

**Проблема:** часть ссылок на сайтах (`target="_blank"`, `window.open`, Android `intent://`) открывала системный браузер телефона вместо нашего WebView.

**Решение** (файл `src/screens/WebViewScreen/ui/index.tsx`):

1. **`setSupportMultipleWindows={false}`**  
   Навигация через `_blank` / `window.open` остаётся в том же WebView, а не уходит в новое окно (особенно важно на Android).

2. **`originWhitelist={['http://*', 'https://*', 'about:blank']}`**  
   Ограничивает допустимые схемы загрузки.

3. **`onShouldStartLoadWithRequest`**  
   - Разрешает `http://`, `https://` и `about:blank`.  
   - Блокирует кастомные схемы (`tel:`, `mailto:`, «сырой» `intent:` и т.п.), чтобы они не выводили пользователя из приложения.  
   - Для Android `intent://…` извлекает HTTP(S)-адрес из `S.browser_fallback_url` или из пары `scheme` + path и загружает его внутри WebView.

4. **`onOpenWindow`**  
   Перехватывает оставшиеся запросы «открыть новое окно» и выполняет переход через `window.location.href` в текущем WebView.

В итоге обычные редиректы партнёрских сайтов остаются внутри приложения; системный браузер для них не используется.
