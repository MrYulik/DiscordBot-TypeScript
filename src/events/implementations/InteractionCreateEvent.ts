import { BaseEvent } from '../BaseEvent';
import { LoggerService } from '../../services/LoggerService';
import { CommandRegistry } from '../../commands/CommandRegistry';

export class InteractionCreateEvent extends BaseEvent {
    private commandRegistry: CommandRegistry;

    constructor(commandRegistry: CommandRegistry) {
        super('interactionCreate');
        this.commandRegistry = commandRegistry;
    }

    public async execute(interaction: any): Promise<void> {
        const logger = LoggerService.getInstance();

        if (!interaction.isChatInputCommand()) return;

        const command = this.commandRegistry.get(interaction.commandName);
        if (!command) {
            logger.error(`No command matching ${interaction.commandName} was found.`);
            return;
        }

        try {
            await command.execute(interaction);
        } catch (error) {
            logger.error(`Error executing ${interaction.commandName}`, error);

            const replyOptions = {
                content: 'There was an error while executing this command!',
                ephemeral: true,
            };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(replyOptions);
            } else {
                await interaction.reply(replyOptions);
            }
        }
    }
}
