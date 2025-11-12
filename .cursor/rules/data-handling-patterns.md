# Data Handling Patterns

## CRITICAL: Query Organization Policy
**ALL data fetching and mutations MUST be done via helper functions in the `src/db/queries.ts` file.**

### Absolute Rules:
- ❌ **NO direct database queries in Server Components, Server Actions, or API routes**
- ❌ **NO inline Drizzle queries outside of `src/db/queries.ts`**
- ❌ **NO importing `db` directly in pages or components**
- ✅ **ONLY use helper functions from `src/db/queries.ts`**
- ✅ **ALL database operations must go through query helper functions**

---

## File Structure

### `src/db/queries.ts` - Central Query Location
This is the **ONLY** file where direct database queries should exist.

**Purpose:**
- Define all data fetching functions (SELECT queries)
- Define all mutation functions (INSERT, UPDATE, DELETE)
- Handle complex queries and joins
- Provide reusable, testable database operations

**Example Structure:**
```typescript
// src/db/queries.ts
import { eq, desc } from "drizzle-orm";
import { db } from "./index";
import { decks, cards } from "./schema";

// ✅ CORRECT - Query functions defined here
export const getDecksByUserId = async (userId: string) => {
  return await db
    .select()
    .from(decks)
    .where(eq(decks.userId, userId))
    .orderBy(desc(decks.createdAt));
};

export const createDeck = async (data: {
  userId: string;
  title: string;
  description?: string;
}) => {
  const result = await db.insert(decks).values(data).returning();
  return result[0];
};
```

---

## Usage in Server Components

**✅ CORRECT Pattern:**
```typescript
// app/dashboard/page.tsx
import { auth } from "@clerk/nextjs/server";
import { getDecksByUserId } from "@/db/queries";

export default async function DashboardPage() {
  const { userId } = await auth();
  
  // ✅ Use query helper function
  const decks = await getDecksByUserId(userId!);
  
  return <div>{/* Render decks */}</div>;
}
```

**❌ WRONG Pattern:**
```typescript
// app/dashboard/page.tsx
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { decks } from "@/db/schema";
import { eq } from "drizzle-orm";

export default async function DashboardPage() {
  const { userId } = await auth();
  
  // ❌ NEVER do inline queries in components
  const userDecks = await db
    .select()
    .from(decks)
    .where(eq(decks.userId, userId!));
  
  return <div>{/* Render decks */}</div>;
}
```

---

## Usage in Server Actions

**✅ CORRECT Pattern:**
```typescript
// app/actions/deck-actions.ts
'use server';

import { auth } from "@clerk/nextjs/server";
import { createDeck, updateDeck, deleteDeck } from "@/db/queries";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const createDeckSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
});

export async function createDeckAction(data: z.infer<typeof createDeckSchema>) {
  const validated = createDeckSchema.parse(data);
  const { userId } = await auth();
  
  if (!userId) throw new Error("Unauthorized");
  
  // ✅ Use query helper function
  const deck = await createDeck({
    userId,
    ...validated,
  });
  
  revalidatePath("/dashboard");
  return { success: true, deck };
}
```

**❌ WRONG Pattern:**
```typescript
// app/actions/deck-actions.ts
'use server';

import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { decks } from "@/db/schema";

export async function createDeckAction(data: any) {
  const { userId } = await auth();
  
  // ❌ NEVER do inline mutations in actions
  const result = await db
    .insert(decks)
    .values({ ...data, userId })
    .returning();
  
  return result[0];
}
```

---

## Benefits of This Pattern

### 1. **Single Source of Truth**
- All database logic in one place
- Easy to find and update queries
- Consistent patterns across the application

### 2. **Reusability**
- Same query function used across multiple pages/actions
- No code duplication
- DRY (Don't Repeat Yourself) principle

### 3. **Testability**
- Query functions can be unit tested
- Mock query functions for component testing
- Easier to debug database issues

### 4. **Security**
- Centralized access control checks
- Consistent authorization patterns
- Easier to audit data access

### 5. **Type Safety**
- Return types defined once
- TypeScript inference works better
- Easier refactoring

### 6. **Performance**
- Optimize queries in one place
- Add caching at query level
- Monitor and profile database operations

---

## Query Function Guidelines

### Naming Conventions
- **Fetching:** `get[Entity]By[Criteria]` (e.g., `getDecksByUserId`, `getCardById`)
- **Creating:** `create[Entity]` (e.g., `createDeck`, `createCard`)
- **Updating:** `update[Entity]` (e.g., `updateDeck`, `updateCard`)
- **Deleting:** `delete[Entity]` (e.g., `deleteDeck`, `deleteCard`)

### Parameter Patterns
```typescript
// ✅ Good - Explicit parameters
export const getDeckById = async (deckId: number) => { ... }

// ✅ Good - Object for multiple parameters
export const createDeck = async (data: {
  userId: string;
  title: string;
  description?: string;
}) => { ... }

// ❌ Bad - Too many individual parameters
export const createDeck = async (
  userId: string,
  title: string,
  description?: string,
  isPublic?: boolean,
  tags?: string[]
) => { ... }
```

### Return Patterns
```typescript
// ✅ Good - Return single entity or null
export const getDeckById = async (deckId: number) => {
  const result = await db.select().from(decks).where(eq(decks.id, deckId)).limit(1);
  return result[0] || null;
};

// ✅ Good - Return array
export const getDecksByUserId = async (userId: string) => {
  return await db.select().from(decks).where(eq(decks.userId, userId));
};

// ✅ Good - Return with .returning() for mutations
export const createDeck = async (data: DeckInput) => {
  const result = await db.insert(decks).values(data).returning();
  return result[0];
};
```

---

## Adding New Query Functions

### Step 1: Define the function in `src/db/queries.ts`
```typescript
export const getPublicDecks = async () => {
  return await db
    .select()
    .from(decks)
    .where(eq(decks.isPublic, true))
    .orderBy(desc(decks.createdAt));
};
```

### Step 2: Use it in your Server Component or Server Action
```typescript
import { getPublicDecks } from "@/db/queries";

export default async function PublicDecksPage() {
  const decks = await getPublicDecks();
  return <div>{/* Render decks */}</div>;
}
```

---

## Migration Strategy

If you find inline database queries in your codebase:

1. **Extract the query logic** to `src/db/queries.ts`
2. **Create a well-named helper function**
3. **Add proper TypeScript types**
4. **Replace the inline query** with the helper function
5. **Test to ensure it works**

---

## Exceptions

**The ONLY places where direct database queries are allowed:**

1. ✅ **`src/db/queries.ts`** - All query helper functions
2. ✅ **`src/db/seed.ts`** or **`src/db/seed-*.ts`** - Database seeding scripts
3. ✅ **Migration scripts** - Schema changes only

**Everywhere else = Use query helper functions**

---

## Enforcement Checklist

Before committing code, verify:

- [ ] No `import { db }` in Server Components
- [ ] No `import { db }` in Server Actions (except via queries.ts)
- [ ] No `import { db }` in API routes (except via queries.ts)
- [ ] All database operations use functions from `@/db/queries`
- [ ] New database operations have corresponding query functions
- [ ] Query functions follow naming conventions
- [ ] Query functions include proper TypeScript types

---

## Example: Complete Data Flow

### 1. Define Query Function
```typescript
// src/db/queries.ts
export const getDeckWithCards = async (deckId: number, userId: string) => {
  const deck = await db.query.decks.findFirst({
    where: and(eq(decks.id, deckId), eq(decks.userId, userId)),
    with: {
      cards: true,
    },
  });
  return deck;
};
```

### 2. Use in Server Component
```typescript
// app/decks/[id]/page.tsx
import { getDeckWithCards } from "@/db/queries";

export default async function DeckPage({ params }) {
  const { userId } = await auth();
  const { id } = await params;
  
  const deck = await getDeckWithCards(parseInt(id), userId!);
  
  return <div>{/* Render deck and cards */}</div>;
}
```

### 3. Use in Server Action
```typescript
// app/actions/card-actions.ts
'use server';

import { createCard } from "@/db/queries";

export async function createCardAction(deckId: number, data: CardInput) {
  const card = await createCard({ deckId, ...data });
  revalidatePath(`/decks/${deckId}`);
  return { success: true, card };
}
```

---

## Summary

**Remember:**
- **ONE file** for database queries: `src/db/queries.ts`
- **ALWAYS** use query helper functions
- **NEVER** import `db` directly in pages/components/actions
- **Consistent** naming and patterns
- **Reusable** and **testable** code

This pattern ensures maintainable, secure, and performant data handling across your entire application.

