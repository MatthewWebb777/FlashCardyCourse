import { auth } from "@clerk/nextjs/server";
import { RedirectToSignIn } from "@clerk/nextjs";
import { CreateDeckForm } from "./create-deck-form";

export default async function NewDeckPage() {
  const { userId } = await auth();

  if (!userId) {
    return <RedirectToSignIn />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Create New Deck</h1>
        <p className="text-muted-foreground mb-8">
          Create a new flashcard deck to organize your learning materials 📚
        </p>
        
        <CreateDeckForm />
      </div>
    </div>
  );
}

