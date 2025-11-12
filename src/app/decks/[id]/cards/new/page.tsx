import { auth } from "@clerk/nextjs/server";
import { RedirectToSignIn } from "@clerk/nextjs";
import { getDeckByIdAndUserId } from "@/db/queries";
import { notFound } from "next/navigation";
import { CardForm } from "./card-form";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface NewCardPageProps {
  params: Promise<{ id: string }>;
}

export default async function NewCardPage({ params }: NewCardPageProps) {
  const { userId } = await auth();
  const { id } = await params;

  if (!userId) {
    return <RedirectToSignIn />;
  }

  const deckId = parseInt(id);
  if (isNaN(deckId)) {
    notFound();
  }

  // Verify the deck exists and belongs to the user
  const deck = await getDeckByIdAndUserId(deckId, userId);

  if (!deck) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Link href={`/decks/${deckId}`}>
          <Button variant="ghost" className="mb-4">
            ← Back to {deck.title}
          </Button>
        </Link>
        
        <h1 className="text-4xl font-bold mb-2">Add New Card</h1>
        <p className="text-muted-foreground mb-8">
          Create a flashcard for "{deck.title}" 📝
        </p>
        
        <CardForm deckId={deckId} />
      </div>
    </div>
  );
}


