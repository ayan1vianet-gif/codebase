
export type EventHandlerEntity =
    | ((event: Event) => void)
    | { handleEvent: (event: Event) => void };


export class EventBucket{
    public eventMap

    constructor(){
        this.eventMap = new Map<string, EventHandlerEntity[]>([
    ['frontend', {}],
    ['backend', ['Charlie']],]);
}

    public push(){

    }
}