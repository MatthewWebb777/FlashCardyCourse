# Authentication & Authorization Rules

## Authentication Provider
- **Clerk** is used for all authentication in this application
- Never implement custom authentication logic
- Use Clerk's built-in components and hooks

## Data Access Security
**CRITICAL**: Users can ONLY access their own data. This is a fundamental security requirement.

### Implementation Requirements
1. **Always filter by user ID**: Every database query must filter by the authenticated user's ID
2. **Verify ownership**: Before any update/delete operation, verify the resource belongs to the user
3. **No cross-user data access**: Users must never see or access data belonging to other users
4. **Server-side validation**: Always validate user ownership on the server, never trust client-side checks alone

### Database Queries
```typescript
// ✅ CORRECT - Always filter by userId
const flashcards = await db.query.flashcards.findMany({
  where: eq(flashcards.userId, userId)
});

// ❌ WRONG - Missing userId filter
const flashcards = await db.query.flashcards.findMany();
```

### API Routes & Server Actions
- Always get the userId from Clerk's `auth()` helper
- Check authentication before any data operation
- Return 401 for unauthenticated requests
- Return 403 for unauthorized access attempts

```typescript
// ✅ CORRECT Pattern
import { auth } from "@clerk/nextjs/server";

export async function getFlashcards() {
  const { userId } = await auth();
  
  if (!userId) {
    throw new Error("Unauthorized");
  }
  
  return db.query.flashcards.findMany({
    where: eq(flashcards.userId, userId)
  });
}
```

### Middleware
- Use Clerk middleware to protect routes
- Define public routes explicitly
- All other routes should require authentication by default

## Best Practices
1. **Never trust client input** for userId - always get it from Clerk's `auth()`
2. **Double-check before delete** - Verify ownership before any destructive operation
3. **Audit data access** - Log suspicious access patterns
4. **Test security** - Always test that users cannot access other users' data

## Common Pitfalls to Avoid
- ❌ Using userId from request body or URL params without verification
- ❌ Filtering data on the client side only
- ❌ Assuming authentication means authorization
- ❌ Forgetting to check ownership before updates/deletes

