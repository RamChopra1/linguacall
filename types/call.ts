import { Correction, NewWord } from "./analysis";

export interface Call {
    id: string;
    user_id: string;
    retell_call_id: string;
    status: string;
    transcript: string | null;
    started_at: string;
    ended_at: string | null;
    duration_secs: number;
    created_at: string;
    analysis?: CallAnalysis | null;
    user?: {
        target_language: string;
    };
}

export interface CallAnalysis {
    id: string;
    call_id: string;
    overall_score: number;
    pronunciation_score: number;
    vocabulary_score: number;
    fluency_score: number;
    corrections: Correction[];
    new_words: NewWord[];
    ai_feedback: string;
    created_at: string;
}
