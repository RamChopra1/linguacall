export interface Word {
    id: string;
    user_id: string;
    word: string;
    translation: string;
    example: string;
    mastered: boolean;
    times_missed: number;
    last_seen_at: string;
    created_at: string;
}
