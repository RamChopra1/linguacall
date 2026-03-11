export interface Correction {
    wrong: string;
    correct: string;
    explanation: string;
}

export interface NewWord {
    word: string;
    definition: string;
    example: string;
}

export interface ClaudeAnalysisResult {
    overall_score: number;
    pronunciation_score: number;
    vocabulary_score: number;
    fluency_score: number;
    corrections: Correction[];
    new_words: NewWord[];
    ai_feedback: string;
}
