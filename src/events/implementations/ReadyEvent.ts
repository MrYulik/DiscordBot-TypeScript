import { Client } from 'discord.js';
import { BaseEvent } from '../BaseEvent';
import { LoggerService } from '../../services/LoggerService';

export class ReadyEvent extends BaseEvent {
    constructor() {
        super('ready', true);
    }

    public async execute(client: Client): Promise<void> {
        const logger = LoggerService.getInstance();
        logger.info(`Logged in as ${client.user?.tag}!`);
    }
}