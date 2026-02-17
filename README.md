Технологічний стек проєкту: 
-backend:Node.js, Express 
-frontend: React

Запуск проєкту:

*Backend (/backend): 
-встановлення залежностей (npm install) 
-створення файлу .env з необхідними змінними. Змінні з мого проєкту для підключення до supabase:

# Connect to Supabase via connection pooling
DATABASE_URL="postgresql://postgres.xjfxgmzryetktajrdste:AdminDBpass12345@aws-1-eu-central-1.pooler.supabase.com:5432/postgres"

# Direct connection to the database. Used for migrations
DIRECT_URL="postgresql://postgres.xjfxgmzryetktajrdste:AdminDBpass12345@aws-1-eu-central-1.pooler.supabase.com:5432/postgres"

-команда запуску бекенду: npm run dev

*Frontend (/frontend): 
-встановлення залежностей (npm install) 
-команда запуску фронтенду: npm run start
