import type {ChatInputCommandInteraction, SlashCommandBuilder} from "discord.js";

export abstract class BaseCommand {
    public readonly data: SlashCommandBuilder;
    public readonly cooldown?: number;

    constructor(data: SlashCommandBuilder, cooldown?: number) {
        this.data = data;
        this.cooldown = cooldown;
    }

    public abstract execute(interaction: ChatInputCommandInteraction): Promise<void>;
}