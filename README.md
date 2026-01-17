# 🤖 Telegram LTE Photo Shop

Complete e-commerce solution for selling Limited Time Exclusive photos via Telegram.

## 🚀 Quick Start

```bash
# 1. Clone repository
git clone https://github.com/roxboris/pibot.git
cd pibot

# 2. Configure environment
cp .env.example .env
# Edit .env with your TELEGRAM_BOT_TOKEN

# 3. Start services
docker-compose up -d

# 4. Initialize database
docker-compose exec api npx prisma migrate dev --name init
docker-compose exec api npm run prisma:seed

# 5. Check logs
docker-compose logs -f
```

## 📋 Features

- 🤖 Multi-role bot (Customer, Admin, Operator)
- 💳 Telegram Payments integration
- 🖼️ Image processing with watermarks
- 📊 Analytics dashboard
- 🔐 RBAC (Role-Based Access Control)
- 📦 Order management
- 💬 Support system

## 🛠️ Tech Stack

- Node.js + TypeScript + Express
- PostgreSQL + Prisma ORM
- Redis (sessions)
- Docker + Docker Compose
- Sharp (image processing)
- Jest (testing)

## 📖 Documentation

See `/docs` folder for detailed documentation.

## 🧪 Testing

```bash
cd packages/api
npm test
```

## 📝 License

MIT
