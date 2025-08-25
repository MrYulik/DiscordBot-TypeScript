import { Collection, REST, Routes, SlashCommandBuilder } from 'discord.js';
import { BaseCommand } from './BaseCommand';
import { LoggerService } from '../services/LoggerService';

export class CommandRegistry {
    private commands = new Collection<string, BaseCommand>();
    private logger = LoggerService.getInstance();
    private rest: REST;

    constructor(token: string) {
        this.rest = new REST({ version: '10' }).setToken(token);
    }

    public register(command: BaseCommand): void {
        this.commands.set(command.data.name, command);
        this.logger.info(`Command registered: ${command.data.name}`);
    }

    public get(name: string): BaseCommand | undefined {
        return this.commands.get(name);
    }

    public getAll(): Collection<string, BaseCommand> {
        return this.commands;
    }

    public async deployCommands(clientId: string, guildId?: string): Promise<void> {
        try {
            const commands = this.commands.map(command => command.data.toJSON());

            this.logger.info(`Started refreshing ${commands.length} application (/) commands.`);

            const route = guildId
                ? Routes.applicationGuildCommands(clientId, guildId)
                : Routes.applicationCommands(clientId);

            await this.rest.put(route, { body: commands });

            this.logger.info(`Successfully reloaded ${commands.length} application (/) commands.`);
        } catch (error) {
            this.logger.error('Error deploying commands', error);
        }
    }
}