# 🎓 FlashCardy Course

A modern, AI-powered flashcard learning platform built with Next.js 15, featuring **free AI card generation** powered by Google Gemini.

## ✨ Features

- 🤖 **AI Card Generation** - Create flashcards instantly with free AI
- 🔐 **Secure Authentication** - Powered by Clerk
- 📚 **Deck Management** - Create, edit, and organize flashcard decks
- ✏️ **Card CRUD** - Full create, read, update, delete for flashcards
- 🎨 **Modern UI** - Beautiful interface with Tailwind CSS and shadcn/ui
- ⚡ **Fast Database** - Neon Serverless PostgreSQL with Drizzle ORM
- 📱 **Responsive Design** - Works on all devices

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- A free [Neon Database](https://neon.tech) account
- A free [Clerk](https://clerk.com) account
- A free [Google AI Studio](https://aistudio.google.com) API key

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd FlashCardyCourse
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```bash
# Database
DATABASE_URL=your_neon_database_url_here

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Google Gemini AI (Free!)
GEMINI_API_KEY=your_gemini_api_key
```

4. **Set up the database**
```bash
npm run db:push
```

5. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app! 🎉

## 🤖 AI Card Generation Setup

Get your **FREE** Google Gemini API key in 2 minutes:

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in and click "Get API Key"
3. Add to `.env.local`: `GEMINI_API_KEY=your_key`
4. Restart dev server

**Free Tier:** 1,500 card generations per day!

See [AI_SETUP.md](./AI_SETUP.md) for detailed instructions and tips.

## 📖 Usage

### Creating Decks with AI

1. Click **"Create New Deck"**
2. Enter topic (e.g., "Grade 9 Math - Algebra")
3. Add description (optional but helps AI)
4. Check **"Generate cards with AI"**
5. Choose number of cards (5-50)
6. Click Create - cards appear in 10-15 seconds!

### Adding Cards to Existing Decks

1. Open any deck
2. Click **"Generate Cards with AI"**
3. Choose number of cards
4. Click Generate
5. New cards added instantly!

### Manual Card Creation

1. Open a deck
2. Click **"Add Card"**
3. Enter front (question) and back (answer)
4. Click Create

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Database:** Neon PostgreSQL (Serverless)
- **ORM:** Drizzle
- **Authentication:** Clerk
- **AI:** Google Gemini 1.5 Flash (Free)
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui
- **Icons:** Lucide React
- **Validation:** Zod

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── actions/           # Server actions
│   ├── dashboard/         # Dashboard page
│   ├── decks/            # Deck pages
│   └── layout.tsx        # Root layout
├── components/
│   └── ui/               # Reusable UI components
├── db/
│   ├── schema.ts         # Database schema
│   ├── queries.ts        # Database query helpers
│   └── index.ts          # Database connection
└── lib/
    └── ai/               # AI integration
        └── generate-cards.ts
```

## 🗃️ Database Scripts

```bash
npm run db:push          # Push schema changes to database
npm run db:generate      # Generate migrations
npm run db:migrate       # Run migrations
npm run db:studio        # Open Drizzle Studio
npm run db:seed          # Seed test data
npm run db:seed-examples # Seed example decks
```

## 📝 Documentation

- [AI Setup Guide](./AI_SETUP.md) - Detailed AI configuration
- [Database Setup](./DRIZZLE_NEON_SETUP.md) - Database configuration
- [Clerk Setup](./CLERK_THEME_SETUP.md) - Authentication setup

## 🎯 Roadmap

- [ ] Study mode with spaced repetition
- [ ] Card statistics and progress tracking
- [ ] Deck sharing and collaboration
- [ ] Export/import decks
- [ ] Mobile app (React Native)
- [ ] Deck categories and tags
- [ ] Image support for cards

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for learning or your own apps!

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org) - The React framework
- [Clerk](https://clerk.com) - Authentication
- [Neon](https://neon.tech) - Serverless PostgreSQL
- [Google AI](https://ai.google.dev) - Free AI capabilities
- [shadcn/ui](https://ui.shadcn.com) - Beautiful components
- [Drizzle ORM](https://orm.drizzle.team) - Type-safe database queries

---

Made with ❤️ and AI ✨
