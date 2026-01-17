import TelegramBot, { Message } from 'node-telegram-bot-api';
import { AxiosInstance } from 'axios';

export class CustomerBot {
  constructor(private bot: TelegramBot, private api: AxiosInstance) {}

  async handleMessage(msg: Message, user: any): Promise<void> {
    const chatId = msg.chat.id;
    const text = msg.text;

    if (text === '/start') {
      await this.showMainMenu(chatId);
    }
  }

  private async showMainMenu(chatId: number): Promise<void> {
    const keyboard = {
      inline_keyboard: [
        [{ text: '🖼️ Browse Photos', callback_data: 'browse' }],
        [{ text: '📦 My Orders', callback_data: 'my_orders' }]
      ]
    };

    await this.bot.sendMessage(
      chatId,
      '🏪 *Welcome to LTE Photo Shop!*\n\nChoose an option:',
      { parse_mode: 'Markdown', reply_markup: keyboard }
    );
  }
}
