# Database Rules

## Drizzle ORM
This project uses Drizzle ORM for all database interactions.

### Requirements
- **ALWAYS** use the Drizzle schema definitions for database operations
- **ALWAYS** use Drizzle queries for all database interactions
- **NEVER** write raw SQL queries unless absolutely necessary
- **NEVER** bypass the Drizzle schema

### Best Practices
- Define all tables and relationships in the Drizzle schema
- Use Drizzle's type-safe query builder for all CRUD operations
- Leverage Drizzle's relations for handling foreign keys and joins
- Use transactions when performing multiple related operations
- Follow Drizzle's migration patterns for schema changes

### Example Patterns
```typescript
// ✅ CORRECT - Using Drizzle schema and queries
import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

const user = await db.select().from(users).where(eq(users.id, userId));

// ❌ INCORRECT - Raw SQL
const user = await db.execute('SELECT * FROM users WHERE id = ?', [userId]);
```

### Schema Location
Database schema files should be organized under `lib/db/schema/` or similar structure as defined in the project.

## Data Validation with Zod
**CRITICAL**: All data passed to the server MUST be validated using Zod.

### Requirements
- **ALWAYS** validate data with Zod before any database operation
- **ALWAYS** use TypeScript types (NEVER use FormData as a type)
- **ALWAYS** use `z.infer<typeof schema>` to derive TypeScript types from Zod schemas
- Define Zod schemas for all input data structures
- Use Zod's built-in validation methods for type safety

### Validation Pattern
```typescript
// ✅ CORRECT - Zod validation with TypeScript types
'use server';

import { z } from 'zod';

// Define schema
const updateDeckSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional()
});

// Derive TypeScript type from schema
type UpdateDeckInput = z.infer<typeof updateDeckSchema>;

export async function updateDeck(data: UpdateDeckInput) {
  // Validate input
  const validated = updateDeckSchema.parse(data);
  
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');
  
  // Verify ownership
  const deck = await db.query.decks.findFirst({
    where: and(
      eq(decks.id, validated.id),
      eq(decks.userId, userId)
    )
  });
  
  if (!deck) throw new Error('Deck not found');
  
  // Perform update
  await db.update(decks)
    .set(validated)
    .where(eq(decks.id, validated.id));
  
  revalidatePath('/decks');
}

// ❌ WRONG - Using FormData as type
export async function updateDeck(formData: FormData) {
  const name = formData.get('name');
  // No validation, no type safety
}

// ❌ WRONG - No validation
export async function updateDeck(data: any) {
  await db.update(decks).set(data);
}
```

### Validation Best Practices
1. **Place schemas near their usage** - Co-locate schemas with Server Actions
2. **Reuse schemas** - Share schemas between client and server when needed
3. **Use descriptive error messages** - Provide clear validation errors
4. **Validate nested objects** - Use Zod's object nesting for complex structures
5. **Use safe parse** - Use `safeParse()` when you need to handle errors gracefully

```typescript
// Safe parsing for error handling
const result = updateDeckSchema.safeParse(data);
if (!result.success) {
  return { error: result.error.message };
}
// Use result.data (validated data)
```

### Common Zod Patterns
```typescript
// String validations
z.string().min(1).max(100)
z.string().email()
z.string().url()
z.string().uuid()

// Number validations
z.number().int().positive()
z.number().min(0).max(100)

// Array validations
z.array(z.string())
z.array(flashcardSchema).min(1)

// Optional and nullable
z.string().optional()
z.string().nullable()
z.string().optional().default('default value')

// Union types
z.union([z.string(), z.number()])
z.enum(['draft', 'published', 'archived'])

// Transformations
z.string().transform(val => val.toLowerCase())
z.string().datetime().transform(val => new Date(val))
```

