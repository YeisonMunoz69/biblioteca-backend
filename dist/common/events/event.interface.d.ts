export interface Event {
    name: string;
    data: any;
    timestamp: Date;
    aggregateId?: string | number;
}
