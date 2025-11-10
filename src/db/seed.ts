import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { decks, cards } from "./schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const sql = neon(process.env.DATABASE_URL);
const db = drizzle({ client: sql });

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Note: In production, userId would come from Clerk
    // For seeding purposes, we'll use a test Clerk user ID
    const testUserId = "user_test123"; // This would be a real Clerk user ID

    // Example: Create test decks
    const testDecks = [
      {
        userId: testUserId,
        title: "Indonesian from English",
        description: "Learn basic Indonesian vocabulary",
      },
      {
        userId: testUserId,
        title: "British History",
        description: "Important dates and events in British history",
      },
    ];

    console.log("Creating test decks...");
    const [indonesianDeck, historyDeck] = await db.insert(decks).values(testDecks).returning();
    console.log("✓ Test decks created");

    // Example: Create test cards for Indonesian deck
    const indonesianCards = [
      {
        deckId: indonesianDeck.id,
        front: "Dog",
        back: "Anjing",
      },
      {
        deckId: indonesianDeck.id,
        front: "Cat",
        back: "Kucing",
      },
      {
        deckId: indonesianDeck.id,
        front: "Hello",
        back: "Halo",
      },
      {
        deckId: indonesianDeck.id,
        front: "Thank you",
        back: "Terima kasih",
      },
    ];

    // Example: Create test cards for History deck
    const historyCards = [
      {
        deckId: historyDeck.id,
        front: "When was the Battle of Hastings?",
        back: "1066",
      },
      {
        deckId: historyDeck.id,
        front: "Who signed the Magna Carta?",
        back: "King John",
      },
      {
        deckId: historyDeck.id,
        front: "When did World War II end?",
        back: "1945",
      },
    ];

    console.log("Creating test cards...");
    await db.insert(cards).values([...indonesianCards, ...historyCards]);
    console.log("✓ Test cards created");

    console.log("🎉 Seeding completed successfully!");
    console.log(`Created ${testDecks.length} decks with ${indonesianCards.length + historyCards.length} cards`);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    throw error;
  }
}

// Run the seed function
seed()
  .then(() => {
    console.log("Database seeding finished");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Database seeding failed:", error);
    process.exit(1);
  });

