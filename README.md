# THE PHILOSOPHY PROJECT

Premium minimalist course platform for **Old Questions for Modern Lives**.

## Tech stack
Next.js App Router, TypeScript, Tailwind CSS, Markdown content, Vercel-ready.

## Local setup
1. `npm install`
2. Copy `.env.example` to `.env.local`
3. `npm run dev`

## Environment variables
See `.env.example`.

## Content editing
Course modules live in `content/modules/*.md` with frontmatter and section headings.

## Deployment (Vercel)
1. Push to GitHub.
2. Import project in Vercel.
3. Add environment variables.
4. Deploy.

## Future Stripe integration notes
TODO:
- Create Stripe products
- Add checkout session route
- Add webhook to sync subscription status
- Protect dashboard based on subscription

## Future Supabase integration notes
TODO:
- Connect Supabase Auth
- Add user profile table
- Add subscription status table
- Add RLS policies
- Protect /dashboard and /modules routes
