import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { config } from 'dotenv';
import { AppConfig } from '../core/app.config';

// 1. Загружаем переменные окружения из .env файла, так как вне NestJS они могут не подгрузиться автоматически
config();

// 2. Создаем инстанс ConfigService для передачи в AppConfig
const configService = new ConfigService();

// создаем и валидируем наш AppConfig вручную
// при создании вызовется constructor с validateSync, и если в .env чего-то не хватает — скрипт сразу упадет с понятной ошибкой
const appConfig = new AppConfig(configService);

export default new DataSource({
    // используем POSTGRES_URI из класса AppConfig
    url: appConfig.POSTGRES_URI,
    type: 'postgres',
    ssl: {
        rejectUnauthorized: false, // Необходим для Neon/Supabase
    },
    synchronize: false,
    migrations: [__dirname + '/migrations/**/*{.ts, .js}'],
    entities: ['src/**/*.entity.ts, .js'],
});