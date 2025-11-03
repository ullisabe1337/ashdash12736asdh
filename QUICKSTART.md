# Quick Start Guide

## Быстрый старт

1. **Установите зависимости:**
```bash
npm install
```

2. **Запустите MongoDB:**
   - Убедитесь, что MongoDB установлена и запущена
   - По умолчанию ожидается на `mongodb://localhost:27017/gate2pay`

3. **Создайте администратора (опционально):**
```bash
npm run create-admin
```
Или с параметрами:
```bash
npm run create-admin admin@example.com password123 admin
```

4. **Запустите проект:**
```bash
npm run dev
```

5. **Откройте в браузере:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Первый вход

1. Зарегистрируйтесь через интерфейс на `/register`
2. Или войдите как администратор (если создали через скрипт)
3. Для доступа к админ-панели у пользователя должна быть роль `admin`

## Изменение роли пользователя на admin

Если нужно сделать существующего пользователя администратором:

1. Откройте MongoDB Compass или другой клиент
2. Подключитесь к базе `gate2pay`
3. В коллекции `users` найдите нужного пользователя
4. Измените поле `role` на `admin`

Или через MongoDB shell:
```javascript
use gate2pay
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

## Структура URL

- `/` - Главная страница (Landing)
- `/login` - Вход
- `/register` - Регистрация
- `/dashboard` - Панель пользователя
- `/admin` - Панель администратора

## Важно

⚠️ Все данные фиктивные! Это демонстрационная платформа без реальных платежей.

