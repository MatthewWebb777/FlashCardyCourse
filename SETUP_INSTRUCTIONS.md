# 🚀 Quick Setup Instructions

## Step 1: Create Environment File

Create a new file called `.env.local` in the root of your project and add:

```env
# Clerk Authentication Keys (get from https://dashboard.clerk.com)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key_here
CLERK_SECRET_KEY=your_secret_key_here

# Clerk URLs (optional)
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/

# Neon Database Connection
DATABASE_URL=postgresql://neondb_owner:npg_EjWGP28qvdlo@ep-late-cake-a9doh6p1-pooler.gwc.azure.neon.tech/neondb?sslmode=require
```

## Step 2: Initialize Database

Push your schema to the Neon database:

```bash
npm run db:push
```

This will create all tables in your database.

## Step 3: Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your app!

## Step 4: Open Database Studio (Optional)

To visually inspect your database:

```bash
npm run db:studio
```

## ✅ You're All Set!

Your FlashCardy Course app now has:
- ✅ Clerk authentication with themed modals
- ✅ Light/Dark mode toggle
- ✅ Drizzle ORM connected to Neon Postgres
- ✅ Complete database schema for flashcards

## 📚 Next Steps

1. Get your Clerk API keys from https://dashboard.clerk.com
2. Test the authentication flow
3. Start building features with the database!

See `DATABASE_SETUP.md` for detailed database documentation.
See `CLERK_THEME_SETUP.md` for Clerk theming documentation.

