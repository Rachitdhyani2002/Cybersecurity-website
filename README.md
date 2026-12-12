# Cyber Academy

A responsive cybersecurity learning platform built with Next.js App Router.

## What's included

- Dark responsive homepage and 15 cybersecurity learning domains
- Search across the lesson catalogue
- Beginner / Intermediate / Advanced category filters
- Individual static lesson pages with simple explanations, analogies, real-world examples, practical exercises, interview questions and interactive quizzes
- Category pages and learning roadmap
- No database or paid API required

## Deploy directly to Vercel

1. Download and extract this ZIP.
2. Upload the extracted project to a new GitHub repository.
3. Sign in to Vercel with GitHub and import that repository.
4. Vercel should detect Next.js automatically. Keep the defaults and deploy.

No environment variables are required.

## Run locally (optional)

Use Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To test a production build:

```bash
npm run build
```

## Add lessons

Edit `data/content.js`. Add an object to the `lessons` array with a unique `slug`, an existing category slug, intro, analogy, sections, example, practical exercises, interview questions and quiz. New lessons are automatically included in static route generation and the homepage search.

## Important content note

This is a functional learning-platform foundation with starter lessons. The curriculum is expandable; it does not claim to contain every cybersecurity concept. Practical exercises are intended for owned systems, isolated labs or explicitly authorized environments.
