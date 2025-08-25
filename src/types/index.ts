import type {SlashCommandBuilder} from "discord.js";
import {ChatInputCommandInteraction} from "discord.js";

export interface CommandOptions {
    data: SlashCommandBuilder;
    execute: (interaction: ChatInputCommandInteraction) => Promise<void>;
}

export interface EventOptions {
    name: string;
    once?: boolean;
    execute: (...args: any[]) => Promise<void>;
}

export interface BotConfig {
    token: string;
    clientId: string;
    guildId?: string;
    environment: 'development' | 'production'
}