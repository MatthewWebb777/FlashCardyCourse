# Next.js Specific Rules

## Project Configuration
- Next.js 16 with App Router
- React 19
- TypeScript strict mode
- No Pages Router - App Router only

## Component Types
- **Server Components by default** (faster, better SEO, smaller bundle)
- Only use `'use client'` when you need:
  - React hooks (useState, useEffect, etc.)
  - Browser APIs (window, localStorage, etc.)
  - Event handlers (onClick, onChange, etc.)
  - Third-party libraries that require client-side

## File Conventions
- `page.tsx` - Route pages
- `layout.tsx` - Shared layouts
- `loading.tsx` - Loading states
- `error.tsx` - Error boundaries
- `not-found.tsx` - 404 pages

## Data Fetching
**CRITICAL**: All data retrieval MUST be done via Server Components.

- **ALWAYS** use async Server Components for data fetching
- **NEVER** fetch data in Client Components unless absolutely necessary
- Fetch data at the component level where it's needed
- Use React Server Components for initial data load
- Avoid client-side fetching (SWR/React Query) - prefer Server Components

```typescript
// ✅ CORRECT - Server Component fetching data
export default async function FlashcardsPage() {
  const { userId } = await auth();
  const flashcards = await db.query.flashcards.findMany({
    where: eq(flashcards.userId, userId)
  });
  
  return <FlashcardList flashcards={flashcards} />;
}

// ❌ WRONG - Client Component fetching data
'use client';
export default function FlashcardsPage() {
  const [flashcards, setFlashcards] = useState([]);
  useEffect(() => {
    fetch('/api/flashcards').then(/* ... */);
  }, []);
  // ...
}
```

## Metadata & SEO
- Always provide metadata for pages
- Use the Metadata API for dynamic metadata
- Include proper Open Graph tags
- Use semantic HTML for better SEO

## Performance
- Use Next.js `<Image>` component for all images
- Implement proper loading states
- Use dynamic imports for heavy components
- Leverage static generation when possible

## Routing
- Use Next.js Link component for navigation
- Implement proper route groups when needed
- Use parallel routes for complex layouts
- Leverage intercepting routes for modals

## Server Actions
**CRITICAL**: All database mutations (INSERT, UPDATE, DELETE) MUST be done via Server Actions.

- **ALWAYS** use Server Actions for create, update, and delete operations
- **NEVER** use API routes for database mutations
- Mark functions with `'use server'` directive
- Always validate input data with Zod before processing
- Return meaningful success/error responses

```typescript
// ✅ CORRECT - Server Action for mutations
'use server';

import { z } from 'zod';

const createFlashcardSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
  deckId: z.string()
});

export async function createFlashcard(data: z.infer<typeof createFlashcardSchema>) {
  // Validate with Zod
  const validated = createFlashcardSchema.parse(data);
  
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');
  
  // Perform database operation
  await db.insert(flashcards).values({
    ...validated,
    userId
  });
  
  revalidatePath('/flashcards');
}

// ❌ WRONG - Using API route for mutations
// app/api/flashcards/route.ts
export async function POST(request: Request) {
  const body = await request.json();
  // ...
}
```

## API Routes
- **Avoid API routes when possible** - prefer Server Actions for mutations
- Only use API routes for:
  - Webhooks from external services
  - Non-database operations (e.g., file uploads to third-party services)
  - Public APIs that need to be consumed by external clients
- Place in `app/api/` directory
- Implement proper error handling
- Always validate input data with Zod

