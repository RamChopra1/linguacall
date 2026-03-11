export interface RetellWebhookPayload {
    event: string;
    call?: {
        call_id: string;
        agent_id: string;
        call_status: string;
        transcript: string;
        start_timestamp: number;
        end_timestamp: number;
        metadata?: {
            user_id?: string;
        };
        [key: string]: unknown;
    };
    [key: string]: unknown;
}
