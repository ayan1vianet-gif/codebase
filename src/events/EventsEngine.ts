import { events } from "./Utils/events";

export type EventHandlerMap = {
    [K in keyof HTMLElementEventMap]?: (event: HTMLElementEventMap[K]) => void;
} & {
    '*'?: (event: Event) => void;
};

export class InteractionEventEngine {
    private registeredHandlers = new Map<string, Set<(event: Event) => void>>();
    private attachedRefs = new Set<HTMLElement>();

    constructor() {
        this.AllEventsHandler = this.AllEventsHandler.bind(this);
    }

    public attachHTML(ref: HTMLElement) {
        if (!ref || this.attachedRefs.has(ref)) return;
        this.attachedRefs.add(ref);

        for (const key in ref) {
            if (key.startsWith('on')) {
                const value = (ref as unknown as Record<string, unknown>)[key];
                if (value === null || typeof value === 'function') {
                    events.add(key.slice(2));
                }
            }
        }

        events.forEach((eventName) => {
            ref.addEventListener(eventName, this.AllEventsHandler, true);
        });
    }

    /**
     * registerEvents
     */
    public registerEvents(handlers: EventHandlerMap | Record<string, (event: Event) => void>) {
        
    }

    protected AllEventsHandler(event: Event) {
        this.registeredHandlers.get(event.type)?.forEach((handler) => handler(event));
        this.registeredHandlers.get('*')?.forEach((handler) => handler(event));

        if (event instanceof PointerEvent) {
            console.log('Pointer:', event.type, event.pointerType, event.clientX, event.clientY, event);
        } else if (event instanceof KeyboardEvent) {
            console.log('Keyboard:', event.type, event.key, event.code, event);
        } else {
            console.log('Event:', event.type, event);
        }
    }
}