import TelegramBot, { Message } from 'node-telegram-bot-api';
import { AxiosInstance } from 'axios';

export class OperatorBot {
  constructor(private bot: TelegramBot, private api: AxiosInstance) {}

  async handleMessage(msg: Message, user: any): Promise<void> {
    const chatId = msg.chat.id;

    if (msg.text === '/operator') {
      await this.showOperatorPanel(chatId);
    }
  }

  private async showOperatorPanel(chatId: number): Promise<void> {
    const keyboard = {
      inline_keyboard: [
        [{ text: '📦 Pending Orders', callback_data: 'pending_orders' }],
        [{ text: '💬 Support Tickets', callback_data: 'tickets' }]
      ]
    };

    await this.bot.sendMessage(
      chatId,
      '🎯 *Operator Panel*\n\nChoose an action:',
      { parse_mode: 'Markdown', reply_markup: keyboard }
    );
  }
}
