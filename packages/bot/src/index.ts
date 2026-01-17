import TelegramBot from 'node-telegram-bot-api';
import axios from 'axios';
import { config } from './config';
import { CustomerBot } from './bots/CustomerBot';
import { AdminBot } from './bots/AdminBot';
import { OperatorBot } from './bots/OperatorBot';

const bot = new TelegramBot(config.TELEGRAM_BOT_TOKEN, { polling: true });
const apiClient = axios.create({ baseURL: config.API_URL });

const customerBot = new CustomerBot(bot, apiClient);
const adminBot = new AdminBot(bot, apiClient);
const operatorBot = new OperatorBot(bot, apiClient);

bot.on('message', async (msg) => {
  try {
    const userId = msg.from?.id;
    if (!userId) return;

    const response = await apiClient.post('/api/users/ensure', {
      telegramId: userId,
      username: msg.from?.username,
      firstName: msg.from?.first_name,
      lastName: msg.from?.last_name
    });

    const user = response.data;

    switch (user.role) {
      case 'ADMIN':
        await adminBot.handleMessage(msg, user);
        break;
      case 'OPERATOR':
        await operatorBot.handleMessage(msg, user);
        break;
      default:
        await customerBot.handleMessage(msg, user);
    }
  } catch (error) {
    console.error('Error:', error);
    bot.sendMessage(msg.chat.id, '❌ An error occurred.');
  }
});

console.log('✅ Bot started successfully!');
