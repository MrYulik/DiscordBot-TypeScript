import { SlashCommandBuilder } from 'discord.js';
import { BaseCommand } from '../BaseCommand';

export class PingCommand extends BaseCommand {
    constructor() {
        super(
            new SlashCommandBuilder()
                .setName('ping')
                .setDescription('Replies with Pong!')
        );
    }

    public async execute(interaction: any): Promise<void> {
        await interaction.reply('Pong!');
    }
}