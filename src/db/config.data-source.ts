// // import 'tsconfig-paths/register';
// import { DataSource } from 'typeorm';
// import { ConfigService } from '@nestjs/config';
// import { config } from 'dotenv';
// import { AppConfig } from '../core/app.config.ts';
//
// // 1. Загружаем переменные окружения из .env файла, так как вне NestJS они могут не подгрузиться автоматически
// config();
//
// // 2. Создаем инстанс ConfigService для передачи в AppConfig
// const configService = new ConfigService();
//
// // создаем и валидируем наш AppConfig вручную
// // при создании вызовется constructor с validateSync, и если в .env чего-то не хватает — скрипт сразу упадет с понятной ошибкой
// const appConfig = new AppConfig(configService);
//
// export default new DataSource({
//     // используем POSTGRES_URI из класса AppConfig
//     url: appConfig.POSTGRES_URI,
//     type: 'postgres',
//     ssl: {
//         rejectUnauthorized: false, // Необходим для Neon/Supabase
//     },
//     synchronize: false,
//     migrations: [__dirname + '/migrations/**/*{.ts,.js}'],
//     entities: ['src/**/*.entity{.ts,.js}'],
// });

import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { join } from 'path';

const rootDir = process.cwd();
const nodeEnv = process.env.NODE_ENV;

const envFiles = [
    process.env.ENV_FILE_PATH ? process.env.ENV_FILE_PATH.trim() : null,
    nodeEnv ? join(rootDir, 'src', 'env', `.env.${nodeEnv}.local`) : null,
    nodeEnv ? join(rootDir, 'src', 'env', `.env.${nodeEnv}`) : null,
    join(rootDir, '.env.production'),
    join(rootDir, '.env'),
].filter(Boolean);

for (const envPath of envFiles) {
    if (envPath) {
        config({ path: envPath });
    }
}

if (!process.env.POSTGRES_URI) {
    throw new Error('Ошибка конфигурации: POSTGRES_URI не задан в .env');
}

export default new DataSource({
    url: process.env.POSTGRES_URI,
    type: 'postgres',
    ssl: { rejectUnauthorized: false },
    synchronize: false,
    migrations: [join(rootDir, 'src', 'db', 'migrations', '**/*{.ts,.js}')],
    entities: [join(rootDir, 'src', '**', '*.entity{.ts,.js}')],
});