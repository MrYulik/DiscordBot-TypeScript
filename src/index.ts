import * as dotenv from 'dotenv';
import { validateEnv } from './utils/validateEnv';
import { DiscordBot } from './DiscordBot';
import { PingCommand } from './commands/implementations/PingCommand';
import { ReadyEvent } from './events/implementations/ReadyEvent';
import { InteractionCreateEvent } from './events/implementations/InteractionCreateEvent';

async function main() {
    dotenv.config();

    const config = validateEnv();
    const bot = new DiscordBot(config);

    bot.getCommandRegistry().register(new PingCommand());
    bot.getEventRegistry().register(new ReadyEvent());
    bot.getEventRegistry().register(new InteractionCreateEvent(bot.getCommandRegistry()));
    bot.getEventRegistry().initialize(bot.getClient());
    await bot.start();

    process.on('SIGINT', async () => {
        await bot.stop();
        process.exit(0);
    });

    process.on('SIGTERM', async () => {
        await bot.stop();
        process.exit(0);
    });
}

main().catch(console.error);