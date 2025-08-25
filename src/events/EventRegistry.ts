import { Client } from 'discord.js';
import { BaseEvent } from './BaseEvent';
import { LoggerService } from '../services/LoggerService';

export class EventRegistry {
    private events: BaseEvent[] = [];
    private logger = LoggerService.getInstance();

    public register(event: BaseEvent): void {
        this.events.push(event);
        this.logger.info(`Event registered: ${event.name}`);
    }

    public initialize(client: Client): void {
        this.events.forEach(event => {
            if (event.once) {
                client.once(event.name, (...args) => event.execute(...args));
            } else {
                client.on(event.name, (...args) => event.execute(...args));
            }
        });
    }
}