# AI Integration Rules

## AI Provider: OpenAI

This project uses **OpenAI** (via `openai` npm package) for AI features in this app.

### Environment Configuration

- **Required**: `OPENAI_API_KEY` environment variable must be set
- Model used: `gpt-3.5-turbo` (cost-effective and fast)
- Temperature: 0.7 for creative but focused outputs
- JSON mode enabled for structured output

### Primary Use Case: AI Flashcard Generation

The main AI feature is generating flashcards based on deck titles and descriptions.

## Implementation Pattern

### Server Actions (src/app/actions/ai-actions.ts)

All AI generation must go through server actions following Next.js patterns:

```typescript
'use server';

import { generateCardsForDeckAction } from "@/app/actions/ai-actions";

// Generate 20 cards for a deck
const result = await generateCardsForDeckAction(deckId, 20);

if (result.success) {
  // Cards were generated and saved
  console.log(`Generated ${result.count} cards`);
} else {
  // Handle error
  console.error(result.error);
}
```

### AI Library (src/lib/ai/generate-cards.ts)

The core AI logic uses OpenAI with JSON mode and Zod validation:

```typescript
import OpenAI from "openai";
import { z } from "zod";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

const GeneratedCardsSchema = z.object({
  cards: z.array(
    z.object({
      front: z.string(),
      back: z.string(),
    })
  ),
});

export async function generateFlashcards(
  topic: string,
  description: string | undefined,
  count: number = 10
): Promise<Array<{ front: string; back: string }>> {
  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: "You are a helpful educational assistant that generates flashcards. Always respond with valid JSON only.",
      },
      {
        role: "user",
        content: `Generate ${count} educational flashcards about "${topic}". Return JSON: {"cards": [{"front": "question", "back": "answer"}]}`,
      },
    ],
    temperature: 0.7,
    response_format: { type: "json_object" },
  });

  const content = completion.choices[0]?.message?.content;
  const jsonData = JSON.parse(content!);
  const parsed = GeneratedCardsSchema.parse(jsonData);
  
  return parsed.cards;
}
```

## Best Practices

1. **Always use Zod schemas** to validate AI-generated JSON responses
2. **Be specific in prompts** - include exact count and format requirements
3. **Handle errors gracefully** - wrap AI calls in try-catch blocks
4. **Check API key** - verify `OPENAI_API_KEY` exists before making calls
5. **Use environment variables** for API keys (never commit them)
6. **Use JSON mode** - set `response_format: { type: "json_object" }` for structured output
7. **Validate structure** - always parse and validate AI responses with Zod
8. **Log thoroughly** - use console logs for debugging AI generation steps
9. **Choose the right model** - `gpt-3.5-turbo` for speed/cost, `gpt-4` for quality

## Client Component Pattern

When creating UI for AI generation, use client components with loading states:

```typescript
"use client";

import { useState } from "react";
import { generateCardsForDeckAction } from "@/app/actions/ai-actions";

export function GenerateCardsButton({ deckId, count = 20 }) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateCardsForDeckAction(deckId, count);
      // Handle result
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button onClick={handleGenerate} disabled={isGenerating}>
      {isGenerating ? "Generating..." : `Generate ${count} Cards with AI`}
    </button>
  );
}
```

## Integration with Database

After generating flashcards, the server action automatically:
1. Saves all cards to the database using `createCard()` from `@/db/queries`
2. Updates the deck's `updatedAt` timestamp
3. Revalidates the deck page to show new cards
4. Returns success/error status with card count

## Alternative: Vercel AI SDK (Future Enhancement)

For future enhancements, consider migrating to Vercel AI SDK's `generateObject` for even better structured output generation:

```typescript
import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';

const { object } = await generateObject({
  model: openai('gpt-3.5-turbo'),
  schema: z.object({
    flashcards: z.array(
      z.object({
        front: z.string(),
        back: z.string(),
      })
    ),
  }),
  prompt: 'Generate 20 flashcards about JavaScript closures.',
});

// Access the generated flashcards
const flashcards = object.flashcards;
```

### Benefits of Vercel AI SDK:
- **Built-in type safety** - Zod schemas automatically generate TypeScript types
- **Multi-provider support** - easily switch between OpenAI, Anthropic, Google, etc.
- **Streaming support** - stream responses for better UX
- **Better error handling** - standardized error types across providers
- **Structured output validation** - automatic validation with detailed error messages
- **Retries and fallbacks** - built-in retry logic and provider fallbacks

### Migration Steps:
1. Install: `npm install ai @ai-sdk/openai`
2. Replace direct OpenAI calls with `generateObject`
3. Update schemas to match Vercel AI SDK patterns
4. Test thoroughly with existing prompts

