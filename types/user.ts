export interface CallSchedule {
    id: string;
    user_id: string;
    days_of_week: string[];
    time_of_day_utc: string;
    timezone: string;
    is_active: boolean;
}

export interface UserProfile {
    id: string;
    clerk_id: string;
    email: string;
    full_name: string | null;
    phone_number: string | null;
    target_language: string;
    target_accent: string | null;
    proficiency: string | null;
    subscription_tier: string;
    stripe_customer_id: string | null;
    call_schedules?: CallSchedule[];
}
