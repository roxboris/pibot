import Redis from 'ioredis';

export class SessionManager {
  constructor(private redis: Redis) {}

  async get(userId: string): Promise<any> {
    const data = await this.redis.get(`session:${userId}`);
    return data ? JSON.parse(data) : null;
  }

  async set(userId: string, data: any, ttl: number = 3600): Promise<void> {
    await this.redis.setex(`session:${userId}`, ttl, JSON.stringify(data));
  }

  async delete(userId: string): Promise<void> {
    await this.redis.del(`session:${userId}`);
  }
}
