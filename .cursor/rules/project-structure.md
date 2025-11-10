# Project Structure Rules

## Directory Organization

```
FlashCardyCourse/
├── .cursor/              # Cursor AI rules and configuration
│   └── rules/           # Individual rule files
├── public/              # Static assets
├── src/
│   ├── app/            # Next.js App Router pages
│   │   ├── (routes)/   # Route groups
│   │   ├── api/        # API routes
│   │   ├── layout.tsx  # Root layout
│   │   ├── page.tsx    # Home page
│   │   └── globals.css # Global styles
│   ├── components/      # React components
│   │   ├── ui/         # shadcn components (auto-generated)
│   │   ├── features/   # Feature-specific components
│   │   └── shared/     # Shared/common components
│   ├── lib/            # Utility functions and helpers
│   │   └── utils.ts    # Common utilities (cn, etc.)
│   ├── hooks/          # Custom React hooks
│   ├── types/          # TypeScript type definitions
│   ├── constants/      # App constants and configuration
│   └── config/         # App configuration files
├── components.json      # shadcn configuration
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## File Naming Conventions
- **Components**: PascalCase (`FlashCard.tsx`, `StudyMode.tsx`)
- **Utilities**: camelCase (`formatDate.ts`, `apiClient.ts`)
- **Hooks**: camelCase with `use` prefix (`useFlashCards.ts`)
- **Types**: PascalCase (`User.ts`, `FlashCard.ts`)
- **Constants**: UPPER_SNAKE_CASE in camelCase files (`apiConstants.ts`)

## Component Organization

### Feature Components (`src/components/features/`)
Components specific to application features:
- `flashcards/` - Flashcard related components
- `study/` - Study mode components
- `courses/` - Course management components
- Each feature folder can have its own subcomponents

### Shared Components (`src/components/shared/`)
Reusable components used across features:
- `Header.tsx`
- `Footer.tsx`
- `Navigation.tsx`
- `LoadingSpinner.tsx`

### UI Components (`src/components/ui/`)
**DO NOT manually create files here** - this is for shadcn components only

## Route Organization

### App Directory (`src/app/`)
```
app/
├── (marketing)/      # Marketing pages (landing, about)
│   ├── page.tsx     # Home page
│   └── about/
├── (app)/           # Main application (protected)
│   ├── dashboard/
│   ├── study/
│   └── courses/
├── api/             # API routes
│   └── flashcards/
├── layout.tsx       # Root layout
└── globals.css      # Global styles
```

## Import Conventions

### Import Order
1. External libraries (React, Next.js, etc.)
2. Internal absolute imports (`@/components`, `@/lib`)
3. Relative imports (`./`, `../`)
4. Type imports (with `type` keyword)
5. CSS imports

### Example
```typescript
import { useState } from 'react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useFlashCards } from '@/hooks/useFlashCards'
import { formatDate } from '@/lib/utils'

import { FlashCardItem } from './FlashCardItem'

import type { FlashCard } from '@/types/flashcard'
```

## Type Definitions (`src/types/`)
- One file per domain entity
- Use `type` for unions, `interface` for objects
- Export all types

```typescript
// src/types/flashcard.ts
export interface FlashCard {
  id: string
  question: string
  answer: string
  courseId: string
}

export type FlashCardStatus = 'new' | 'learning' | 'mastered'
```

## Utility Functions (`src/lib/`)
- Keep utilities pure and testable
- Group related utilities in files
- Export individual functions

```typescript
// src/lib/date-utils.ts
export function formatDate(date: Date): string {
  // ...
}

export function isToday(date: Date): boolean {
  // ...
}
```

## Constants (`src/constants/`)
- Define app-wide constants
- Group by domain

```typescript
// src/constants/app.ts
export const APP_NAME = 'FlashCardy Course'
export const MAX_CARDS_PER_DECK = 100
```

## When to Create New Directories
- Create new directories when you have 3+ related files
- Keep flat structure until complexity demands organization
- Don't over-organize prematurely

## Path Aliases
Use the `@/` alias for absolute imports:
- `@/components` → `src/components`
- `@/lib` → `src/lib`
- `@/types` → `src/types`
- `@/hooks` → `src/hooks`

