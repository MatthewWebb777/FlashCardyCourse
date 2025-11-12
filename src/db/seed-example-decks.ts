import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { decks, cards } from "./schema";

// Load environment variables from .env.local
config({ path: ".env.local" });

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql);

const userId = "user_35JzHzgxDWWGK87P7ah0dhhCGFb";

async function seedExampleDecks() {
  console.log("🌱 Seeding example decks and cards...");

  try {
    // Deck 1: Spanish Vocabulary
    console.log("📚 Creating Spanish Vocabulary deck...");
    const [spanishDeck] = await db.insert(decks).values({
      userId,
      title: "Spanish Vocabulary - Common Words",
      description: "Learn essential Spanish words and phrases for everyday conversation",
    }).returning();

    const spanishCards = [
      { front: "Hello", back: "Hola" },
      { front: "Goodbye", back: "Adiós" },
      { front: "Please", back: "Por favor" },
      { front: "Thank you", back: "Gracias" },
      { front: "Yes", back: "Sí" },
      { front: "No", back: "No" },
      { front: "Good morning", back: "Buenos días" },
      { front: "Good night", back: "Buenas noches" },
      { front: "Water", back: "Agua" },
      { front: "Food", back: "Comida" },
      { front: "Friend", back: "Amigo/Amiga" },
      { front: "House", back: "Casa" },
      { front: "Love", back: "Amor" },
      { front: "Time", back: "Tiempo" },
      { front: "How are you?", back: "¿Cómo estás?" },
    ];

    await db.insert(cards).values(
      spanishCards.map(card => ({
        deckId: spanishDeck.id,
        front: card.front,
        back: card.back,
      }))
    );
    console.log(`✅ Added ${spanishCards.length} Spanish vocabulary cards`);

    // Deck 2: British History
    console.log("🏰 Creating British History deck...");
    const [historyDeck] = await db.insert(decks).values({
      userId,
      title: "British History - Key Events",
      description: "Important dates and facts from British history",
    }).returning();

    const historyCards = [
      { front: "When was the Battle of Hastings?", back: "1066" },
      { front: "Who signed the Magna Carta?", back: "King John in 1215" },
      { front: "When did the Great Fire of London occur?", back: "1666" },
      { front: "Who was the first Tudor monarch?", back: "Henry VII" },
      { front: "When did Queen Victoria reign?", back: "1837-1901" },
      { front: "When did World War I begin for Britain?", back: "1914" },
      { front: "When did World War II end?", back: "1945" },
      { front: "Who was Britain's first female Prime Minister?", back: "Margaret Thatcher (1979)" },
      { front: "When did the English Civil War take place?", back: "1642-1651" },
      { front: "What year did the Battle of Waterloo occur?", back: "1815" },
      { front: "When was the Act of Union between England and Scotland?", back: "1707" },
      { front: "Who were the monarchs during the Spanish Armada?", back: "Elizabeth I (England) and Philip II (Spain)" },
      { front: "When did the Industrial Revolution begin in Britain?", back: "Around 1760" },
      { front: "What year did Britain join the European Economic Community?", back: "1973" },
      { front: "When did Queen Elizabeth II ascend to the throne?", back: "1952" },
    ];

    await db.insert(cards).values(
      historyCards.map(card => ({
        deckId: historyDeck.id,
        front: card.front,
        back: card.back,
      }))
    );
    console.log(`✅ Added ${historyCards.length} British history cards`);

    // Deck 3: Star Trek Trivia
    console.log("🖖 Creating Star Trek Trivia deck...");
    const [trekDeck] = await db.insert(decks).values({
      userId,
      title: "Star Trek Trivia",
      description: "Test your knowledge of the Star Trek universe",
    }).returning();

    const trekCards = [
      { front: "What is the registry number of the USS Enterprise (Original Series)?", back: "NCC-1701" },
      { front: "Who was the first captain of the USS Enterprise-D?", back: "Jean-Luc Picard" },
      { front: "What is Spock's famous Vulcan greeting?", back: "Live long and prosper" },
      { front: "What species are Worf and his son Alexander?", back: "Klingon" },
      { front: "What is the name of Data's evil brother?", back: "Lore" },
      { front: "What does the Prime Directive prohibit?", back: "Interference with less advanced civilizations" },
      { front: "What is the maximum speed classification in Star Trek?", back: "Warp 10 (infinite velocity)" },
      { front: "What is the Vulcan nerve pinch used for?", back: "To render someone unconscious" },
      { front: "Who is the chief engineer on the USS Enterprise (TNG)?", back: "Geordi La Forge" },
      { front: "What species is Seven of Nine originally from?", back: "Human (assimilated by the Borg)" },
      { front: "What does 'LLAP' stand for?", back: "Live Long And Prosper" },
      { front: "Who said 'Resistance is futile'?", back: "The Borg" },
      { front: "What is the name of Kirk's famous opening line?", back: "Space: the final frontier" },
      { front: "What color is Mr. Spock's blood?", back: "Green (copper-based)" },
      { front: "What does 'NCC' stand for in starship registries?", back: "Naval Construction Contract" },
    ];

    await db.insert(cards).values(
      trekCards.map(card => ({
        deckId: trekDeck.id,
        front: card.front,
        back: card.back,
      }))
    );
    console.log(`✅ Added ${trekCards.length} Star Trek trivia cards`);

    console.log("\n🎉 Successfully seeded all example decks!");
    console.log(`\n📊 Summary:`);
    console.log(`   - Spanish Vocabulary: ${spanishCards.length} cards`);
    console.log(`   - British History: ${historyCards.length} cards`);
    console.log(`   - Star Trek Trivia: ${trekCards.length} cards`);
    console.log(`   - Total: ${spanishCards.length + historyCards.length + trekCards.length} cards across 3 decks\n`);

  } catch (error) {
    console.error("❌ Error seeding example decks:", error);
    throw error;
  }
}

seedExampleDecks()
  .then(() => {
    console.log("✅ Seeding complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  });

