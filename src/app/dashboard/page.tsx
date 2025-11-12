import { auth } from "@clerk/nextjs/server";
import { RedirectToSignIn } from "@clerk/nextjs";
import { getDecksWithCardCounts } from "@/db/queries";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DeckCard } from "./deck-card";

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    return <RedirectToSignIn />;
  }

  // Fetch user's decks with card counts using query helper
  const userDecks = await getDecksWithCardCounts(userId);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome to your FlashCardy Course dashboard! 🎓
            </p>
          </div>
          <Button asChild>
            <Link href="/decks/new">Create New Deck</Link>
          </Button>
        </div>

        {userDecks.length === 0 ? (
          <div className="text-center py-12 border rounded-lg bg-card">
            <h3 className="text-xl font-semibold mb-2">No Decks Yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first deck to get started!
            </p>
            <Button asChild>
              <Link href="/decks/new">Create Deck</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {userDecks.map((deck) => (
              <DeckCard key={deck.id} deck={deck} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

