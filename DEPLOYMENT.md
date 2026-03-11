# Deployment Checklist

## Environment Variables (set in Vercel dashboard)
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `DATABASE_URL`
- `DIRECT_URL`
- `RETELL_API_KEY`
- `RETELL_ENGLISH_AGENT_ID`
- `RETELL_SPANISH_AGENT_ID`
- `RETELL_FRENCH_AGENT_ID`
- `RETELL_JAPANESE_AGENT_ID`
- `TWILIO_FROM_NUMBER`
- `ANTHROPIC_API_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_PRO_PRICE_ID`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `INNGEST_EVENT_KEY`
- `INNGEST_SIGNING_KEY`

## Steps
1. Push to GitHub main branch.
2. Connect repo to Vercel.
3. Add all env vars in Vercel dashboard.
4. Deploy the application.
5. Set Retell webhook URL to: `https://YOUR_DOMAIN/api/webhooks/retell`
6. Set Stripe webhook URL to: `https://YOUR_DOMAIN/api/webhooks/stripe`
7. Set Clerk redirect URLs to your Vercel domain in the Clerk Dashboard.
8. Set up Inngest using your deployed Vercel URL natively via Vercel integration or CLI sync.
9. Test signup → onboarding → test scheduled call bounds → check dashboard reporting.
