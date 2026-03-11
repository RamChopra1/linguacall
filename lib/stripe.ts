import Stripe from 'stripe';
import { loadStripe } from '@stripe/stripe-js';

// Server-side Stripe client
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
    apiVersion: '2023-10-16', // Using the version matching 14.25.0 typings
    appInfo: {
        name: 'LinguaCall',
        version: '0.1.0'
    }
});

// Client-side Stripe promise (for checkout redirect)
let stripePromise: Promise<import('@stripe/stripe-js').Stripe | null>;
export const getStripe = () => {
    if (!stripePromise) {
        stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');
    }
    return stripePromise;
};

// Plan Constants
export const FREE_PLAN = {
    calls: 4, // 1 per week approx
    label: "Free"
};

export const PRO_PLAN = {
    calls: 8,
    label: "Pro",
    price: 19.99,
    priceId: process.env.STRIPE_PRO_PRICE_ID
};
