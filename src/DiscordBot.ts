import { Client, GatewayIntentBits, Collection } from 'discord.js';
import { BotConfig } from './types';
import { LoggerService } from './services/LoggerService';
import { CommandRegistry } from './commands/CommandRegistry';
import { EventRegistry } from './events/EventRegistry';

export class DiscordBot {
    private config: BotConfig;
    private logger: LoggerService;
    private readonly client: Client;
    private readonly commandRegistry: CommandRegistry;
    private readonly eventRegistry: EventRegistry;

    constructor(config: BotConfig) {
        this.config = config;
        this.logger = LoggerService.getInstance();

        this.client = new Client({
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.MessageContent,
            ],
        });

        this.commandRegistry = new CommandRegistry(config.token);
        this.eventRegistry = new EventRegistry();
    }

    public getClient(): Client {
        return this.client;
    }

    public getCommandRegistry(): CommandRegistry {
        return this.commandRegistry;
    }

    public getEventRegistry(): EventRegistry {
        return this.eventRegistry;
    }

    public async start(): Promise<void> {
        try {
            await this.client.login(this.config.token);

            // Deploy commands
            await this.commandRegistry.deployCommands(
                this.config.clientId,
                this.config.environment === 'development' ? this.config.guildId : undefined
            );

        } catch (error) {
            this.logger.error('Failed to start bot', error);
            process.exit(1);
        }
    }

    public async stop(): Promise<void> {
        this.logger.info('Shutting down bot...');
        await this.client.destroy();
    }
}