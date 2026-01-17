import TelegramBot, { Message } from 'node-telegram-bot-api';
import { AxiosInstance } from 'axios';

export class AdminBot {
  constructor(private bot: TelegramBot, private api: AxiosInstance) {}

  async handleMessage(msg: Message, user: any): Promise<void> {
    const chatId = msg.chat.id;

    if (msg.text === '/admin') {
      await this.showAdminPanel(chatId);
    }
  }

  private async showAdminPanel(chatId: number): Promise<void> {
    const keyboard = {
      inline_keyboard: [
        [{ text: '➕ Add Photo', callback_data: 'add_photo' }],
        [{ text: '🖼️ Manage Photos', callback_data: 'manage_photos' }],
        [{ text: '📊 Analytics', callback_data: 'analytics' }]
      ]
    };

    await this.bot.sendMessage(
      chatId,
      '👑 *Admin Panel*\n\nChoose an action:',
      { parse_mode: 'Markdown', reply_markup: keyboard }
    );
  }
}
