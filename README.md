# Gate2Pay - Payment Gateway Platform

Полнофункциональная платформа для имитации процессинговой системы для казино/ставок с современным UI и backend функционалом.

## Технологический стек

### Frontend
- React 18
- Tailwind CSS
- Framer Motion (анимации)
- Recharts (графики)
- React Router
- Axios

### Backend
- Node.js v20
- Express.js
- MongoDB
- JWT (аутентификация)
- bcryptjs (хэширование паролей)

## Структура проекта

```
gate2pay/
├── server/              # Backend
│   ├── index.js        # Точка входа сервера
│   ├── models/         # MongoDB модели
│   ├── routes/         # API маршруты
│   └── middleware/     # Middleware (auth)
├── src/                # Frontend
│   ├── components/     # React компоненты
│   ├── pages/          # Страницы
│   ├── contexts/       # React Context (Auth)
│   └── App.jsx         # Главный компонент
└── package.json        # Зависимости
```

## Установка

1. Клонируйте репозиторий или используйте текущую директорию

2. Установите зависимости:
```bash
npm install
```

3. Настройте переменные окружения:
   - Создайте файл `.env` в корне проекта (можете скопировать из `.env.example`)
   - Убедитесь, что MongoDB запущена (по умолчанию `mongodb://localhost:27017/gate2pay`)

4. Убедитесь, что MongoDB установлена и запущена:
   - Для Windows: скачайте MongoDB Community Server
   - Для Linux/Mac: `sudo systemctl start mongod` или `brew services start mongodb-community`

## Запуск

### Разработка (одновременно frontend и backend):
```bash
npm run dev
```

### Или отдельно:

Backend:
```bash
npm run server
```

Frontend:
```bash
npm run client
```

После запуска:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Создание администратора

Для создания администратора, вы можете:

1. Зарегистрировать обычного пользователя через интерфейс
2. В MongoDB изменить роль пользователя на `admin`:
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

Или используйте MongoDB Compass или другой клиент для изменения роли.

## Функциональность

### Публичная часть (Landing)
- Главная страница с Hero секцией
- О нас / Преимущества
- Тарифы
- FAQ
- Футер с контактами

### Панель пользователя (/dashboard)
- Dashboard с графиками и статистикой
- Управление транзакциями
- Генерация API ключей
- Создание платёжных ссылок
- Настройки профиля

### Панель администратора (/admin)
- Общая статистика платформы
- Управление пользователями (создание, удаление)
- Отчёты и аналитика
- Настройки платформы

## API Endpoints

### Аутентификация
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход

### Пользователь
- `GET /api/users/me` - Получить текущего пользователя
- `PUT /api/users/me` - Обновить профиль

### Транзакции
- `GET /api/transactions` - Получить транзакции пользователя
- `POST /api/transactions` - Создать тестовую транзакцию

### Админ
- `GET /api/admin/users` - Все пользователи
- `POST /api/admin/users` - Создать пользователя
- `DELETE /api/admin/users/:id` - Удалить пользователя
- `GET /api/admin/transactions` - Все транзакции
- `GET /api/admin/stats` - Статистика платформы

## Дизайн

- Цветовая схема: тёмная тема с неоновыми акцентами
- Основной цвет: #0F172A (тёмно-синий)
- Акцент: #00E5A0 (неоново-зелёный)
- Вторичный: #6366F1 (фиолетовый)
- Glassmorphism эффекты
- Плавные анимации (Framer Motion)

## Важные замечания

⚠️ **Это демонстрационная платформа!**
- Все данные являются фиктивными
- Никаких реальных платежей не обрабатывается
- Система предназначена только для демонстрации UI/UX

## Лицензия

ISC

## Автор

Gate2Pay Platform © 2025
