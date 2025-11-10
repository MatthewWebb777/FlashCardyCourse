# Database Setup with Drizzle ORM & Neon

## ✅ Installation Complete

Drizzle ORM has been successfully installed and configured for your FlashCardy Course project!

### Installed Packages

- `drizzle-orm` - The ORM library
- `@neondatabase/serverless` - Neon's serverless HTTP driver (optimized for edge)
- `drizzle-kit` - CLI tool for migrations and studio
- `dotenv` - Environment variable management
- `tsx` - TypeScript execution tool

## 📁 Project Structure

```
src/
  db/
    ├── index.ts      # Database connection
    └── schema.ts     # Database tables schema
drizzle.config.ts     # Drizzle configuration
```

## 🔧 Setup Steps

### 1. Create Environment File

Create a `.env.local` file in your project root:

```bash
# .env.local
DATABASE_URL=postgresql://neondb_owner:npg_EjWGP28qvdlo@ep-late-cake-a9doh6p1-pooler.gwc.azure.neon.tech/neondb?sslmode=require
```

**⚠️ Important:** Never commit this file to Git! It's already in `.gitignore`.

### 2. Push Schema to Database

Run this command to sync your schema with Neon:

```bash
npm run db:push
```

This will create all tables in your Neon database.

### 3. Verify Database Schema

You can use Drizzle Studio to visually inspect your database:

```bash
npm run db:studio
```

This opens a web interface at `https://local.drizzle.studio`

## 📊 Database Schema

The initial schema includes:

### Users Table
- Stores user information synced with Clerk authentication
- Fields: id, clerkId, email, name, timestamps

### Courses Table
- Stores course information
- Fields: id, userId, title, description, timestamps

### Flashcards Table
- Stores flashcard questions and answers
- Fields: id, courseId, question, answer, difficulty, timestamps
- Has foreign key to courses (cascade delete)

### Study Sessions Table
- Tracks user study progress
- Fields: id, userId, courseId, flashcardId, correct, completedAt
- Has foreign keys to courses and flashcards

## 🚀 Available Commands

```bash
# Push schema changes to database (for development)
npm run db:push

# Generate migrations (for production)
npm run db:generate

# Run migrations
npm run db:migrate

# Open Drizzle Studio (database GUI)
npm run db:studio

# Seed database with test data
npm run db:seed
```

## 💻 Using the Database in Your Code

### Import the database instance:

```typescript
import { db } from "@/db";
import { users, courses, flashcards } from "@/db/schema";
```

### Example Queries:

```typescript
// Insert a new user
await db.insert(users).values({
  clerkId: user.id,
  email: user.email,
  name: user.name,
});

// Get all courses for a user
const userCourses = await db
  .select()
  .from(courses)
  .where(eq(courses.userId, userId));

// Get flashcards with course info
const flashcardsWithCourse = await db
  .select()
  .from(flashcards)
  .innerJoin(courses, eq(flashcards.courseId, courses.id));
```

## 🔄 Next Steps

1. **Create `.env.local`** with your database connection string
2. **Run `npm run db:push`** to create tables in Neon
3. **Start building features** using the database!

### Recommended: Sync Users with Clerk

You'll want to create a Clerk webhook to sync users to your database when they sign up. This ensures your `users` table stays in sync with Clerk.

## 📚 Documentation

- [Drizzle ORM Docs](https://orm.drizzle.team/docs/overview)
- [Neon Docs](https://neon.tech/docs/introduction)
- [Drizzle with Next.js](https://orm.drizzle.team/docs/tutorials/drizzle-with-neon)

## 🎯 Schema Customization

Feel free to modify `src/db/schema.ts` to add more tables or fields as needed for your flashcard application!

After making changes, run `npm run db:push` to sync with the database.

