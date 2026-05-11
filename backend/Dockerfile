# Используем официальный образ Node.js 18 на Alpine Linux (лёгкий)
FROM node:18-alpine

# Устанавливаем рабочую директорию внутри контейнера
WORKDIR /app

# Копируем package.json и package-lock.json (если есть)
COPY package*.json ./

# Устанавливаем зависимости
# --production: только зависимости для production
# --no-cache: не сохранять кэш npm для уменьшения размера образа
RUN npm install --production --no-cache

# Копируем код приложения
COPY . .

# Документируем порт, который будет использовать контейнер
EXPOSE 3000

# Задаём переменные окружения по умолчанию
ENV NODE_ENV=production

# Команда запуска приложения
# Используем CMD, так как она может быть переопределена при запуске
CMD ["npm", "start"]