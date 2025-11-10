# Drizzle + Neon Setup - Updated to Official Documentation

## ✅ What Changed

The setup has been updated to follow the **official Drizzle + Neon documentation** exactly.

### Key Changes:

#### 1. **Driver Change**
- ❌ **Before**: Used `postgres` driver (`postgres-js`)
- ✅ **Now**: Using `@neondatabase/serverless` driver (Neon HTTP)

**Why?** The Neon serverless driver is optimized for:
- Serverless environments (Vercel, Netlify, etc.)
- Edge functions
- HTTP-based queries (faster for single transactions)
- No TCP connections needed

#### 2. **Database Connection**

**Before:**
```typescript
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const client = postgres(process.env.DATABASE_URL);
export const db = drizzle(client);
```

**Now:**
```typescript
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);
export const db = drizzle({ client: sql });
```

#### 3. **Configuration File**

**Before:**
```typescript
import type { Config } from "drizzle-kit";
export default { ... } satisfies Config;
```

**Now:**
```typescript
import { defineConfig } from "drizzle-kit";
export default defineConfig({ ... });
```

## 📦 Installed Packages

```bash
npm i drizzle-orm @neondatabase/serverless dotenv
npm i -D drizzle-kit tsx
```

### What Each Package Does:

- **`drizzle-orm`** - TypeScript ORM with excellent type safety
- **`@neondatabase/serverless`** - Neon's HTTP/WebSocket driver for serverless
- **`dotenv`** - Load environment variables from `.env.local`
- **`drizzle-kit`** - CLI for migrations and Drizzle Studio
- **`tsx`** - Run TypeScript files directly (for seeding)

## 🗂️ Project Structure

Following the official documentation structure:

```
📦 project-root
 ├ 📂 drizzle/              # Generated migration files
 ├ 📂 src/
 │   ├ 📂 db/
 │   │  ├ 📜 index.ts       # Database connection
 │   │  ├ 📜 schema.ts      # Table definitions
 │   │  ├ 📜 queries.ts     # Helper queries
 │   │  └ 📜 seed.ts        # Seed script
 │   └ 📂 app/              # Next.js app
 ├ 📜 .env.local            # Environment variables
 ├ 📜 drizzle.config.ts     # Drizzle Kit config
 ├ 📜 package.json
 └ 📜 tsconfig.json
```

## 🚀 Quick Start

### 1. Create `.env.local`

```env
DATABASE_URL=postgresql://neondb_owner:npg_EjWGP28qvdlo@ep-late-cake-a9doh6p1-pooler.gwc.azure.neon.tech/neondb?sslmode=require
```

### 2. Push Schema to Database

```bash
npm run db:push
```

This creates all tables in your Neon database.

### 3. (Optional) Seed with Test Data

```bash
npm run db:seed
```

Creates sample data: a test user, course, and flashcards.

### 4. Explore Your Database

```bash
npm run db:studio
```

Opens Drizzle Studio at `https://local.drizzle.studio`

## 📊 Database Schema

Your FlashCardy app has these tables:

### `users`
```typescript
{
  id: serial (primary key)
  clerkId: varchar(255) unique
  email: varchar(255)
  name: varchar(255)
  createdAt: timestamp
  updatedAt: timestamp
}
```

### `courses`
```typescript
{
  id: serial (primary key)
  userId: varchar(255)
  title: varchar(255)
  description: text
  createdAt: timestamp
  updatedAt: timestamp
}
```

### `flashcards`
```typescript
{
  id: serial (primary key)
  courseId: serial (foreign key → courses)
  question: text
  answer: text
  difficulty: varchar(50)
  createdAt: timestamp
  updatedAt: timestamp
}
```

### `study_sessions`
```typescript
{
  id: serial (primary key)
  userId: varchar(255)
  courseId: serial (foreign key → courses)
  flashcardId: serial (foreign key → flashcards)
  correct: boolean
  completedAt: timestamp
}
```

## 💻 Usage Examples

### Query Data

```typescript
import { db } from "@/db";
import { users, courses, flashcards } from "@/db/schema";
import { eq } from "drizzle-orm";

// Get all courses for a user
const userCourses = await db
  .select()
  .from(courses)
  .where(eq(courses.userId, userId));

// Get flashcards with course info
const cardsWithCourse = await db
  .select()
  .from(flashcards)
  .innerJoin(courses, eq(flashcards.courseId, courses.id))
  .where(eq(courses.userId, userId));
```

### Insert Data

```typescript
// Create a new course
const [newCourse] = await db
  .insert(courses)
  .values({
    userId: user.clerkId,
    title: "JavaScript Basics",
    description: "Learn JS fundamentals"
  })
  .returning();

// Create flashcards
await db.insert(flashcards).values([
  {
    courseId: newCourse.id,
    question: "What is a closure?",
    answer: "A function with access to parent scope"
  },
  {
    courseId: newCourse.id,
    question: "What is hoisting?",
    answer: "Variable declarations moved to top"
  }
]);
```

### Update Data

```typescript
await db
  .update(courses)
  .set({ title: "Advanced JavaScript" })
  .where(eq(courses.id, courseId));
```

### Delete Data

```typescript
await db
  .delete(flashcards)
  .where(eq(flashcards.id, flashcardId));
```

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm run db:push` | Push schema to database (development) |
| `npm run db:generate` | Generate migration files |
| `npm run db:migrate` | Apply migrations |
| `npm run db:studio` | Open Drizzle Studio (database GUI) |
| `npm run db:seed` | Seed database with test data |

## 🔄 Development Workflow

### Option 1: Quick Prototyping (Recommended for Development)

```bash
# Make changes to schema.ts
# Push directly to database
npm run db:push
```

**Pros:** Fast, no migration files needed
**Cons:** No migration history

### Option 2: Production Workflow

```bash
# 1. Make changes to schema.ts
# 2. Generate migration
npm run db:generate

# 3. Review generated SQL in drizzle/ folder
# 4. Apply migration
npm run db:migrate
```

**Pros:** Full migration history, production-ready
**Cons:** Extra step

## 🌟 Benefits of Neon Serverless Driver

1. **HTTP-based** - Works in edge environments
2. **Fast cold starts** - No TCP connection overhead
3. **Serverless-optimized** - Perfect for Vercel, Netlify
4. **Connection pooling** - Built-in by Neon
5. **No connection limits** - HTTP doesn't hold connections

## 📚 Documentation Links

- [Drizzle ORM Docs](https://orm.drizzle.team/docs/overview)
- [Drizzle + Neon Guide](https://orm.drizzle.team/docs/get-started-postgresql#neon)
- [Neon Documentation](https://neon.tech/docs/introduction)
- [Drizzle Kit Commands](https://orm.drizzle.team/kit-docs/overview)

## 🎯 Next Steps

1. ✅ Database is configured
2. ✅ Schema is defined
3. ✅ Helper queries are ready

**Now you can:**
- Build API routes that use the database
- Create pages that display data
- Implement CRUD operations for courses and flashcards
- Add user authentication sync with Clerk

Everything is set up according to official best practices! 🚀

