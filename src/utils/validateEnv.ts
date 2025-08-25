import type {BotConfig} from "../types";

export function validateEnv() : BotConfig {
    const requiredEnvVars = ['DISCORD_TOKEN', 'CLIENT_ID'];

    for(const varName of requiredEnvVars) {
        if(!process.env[varName]) {
            throw new Error(`Missing required environment variable: ${varName}`);
        }
    }

    return {
        token: process.env.DISCORD_TOKEN!,
        clientId: process.env.CLIENT_ID!,
        guildId: process.env.GUILD_ID,
        environment: (process.env.NODE_ENV as 'development' | 'production') || 'development',
    };
}