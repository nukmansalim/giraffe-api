import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
    private readonly redisClient: Redis;
    constructor() {
        this.redisClient = new Redis()
    }

    onModuleInit() {
        console.log('mesin redis baru saja terhubung')
    }

    onModuleDestroy() {
        console.log('mesin redis baru saja terputus')
        this.redisClient.disconnect()
    }

    getClient(): Redis {
        return this.redisClient;
    }
}
