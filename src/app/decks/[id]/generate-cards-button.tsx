"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { generateCardsForDeckAction } from "@/app/actions/ai-actions";
import { Sparkles, Loader2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useRouter } from "next/navigation";

interface GenerateCardsButtonProps {
  deckId: number;
  deckTitle: string;
  deckDescription: string | null;
  count?: number;
}

export function GenerateCardsButton({ 
  deckId, 
  deckTitle,
  deckDescription,
  count = 20 
}: GenerateCardsButtonProps) {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [showValidationDialog, setShowValidationDialog] = useState(false);

  const handleGenerate = async () => {
    // Validate that deck has both title and description
    if (!deckTitle.trim() || !deckDescription?.trim()) {
      setShowValidationDialog(true);
      return;
    }

    setIsGenerating(true);
    setMessage(null);
    
    try {
      const result = await generateCardsForDeckAction(deckId, count);
      
      if (result.success) {
        setMessage({
          type: "success",
          text: result.message || `Successfully generated ${result.count} cards!`,
        });
      } else {
        setMessage({
          type: "error",
          text: result.error || "Failed to generate cards",
        });
      }
    } catch (error) {
      console.error("Error generating cards:", error);
      setMessage({
        type: "error",
        text: "An unexpected error occurred while generating cards",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEditDeck = () => {
    setShowValidationDialog(false);
    // Navigate to edit page or you could implement inline editing
    router.push(`/decks/${deckId}`);
  };

  return (
    <>
      <div className="flex flex-col gap-2">
        <Button
          onClick={handleGenerate}
          disabled={isGenerating}
          variant="outline"
          className="gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating {count} cards...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate {count} Cards with AI
            </>
          )}
        </Button>
        
        {message && (
          <div
            className={`text-sm px-3 py-2 rounded-md ${
              message.type === "success"
                ? "text-green-700 bg-green-50 border border-green-200"
                : "text-destructive bg-destructive/10 border border-destructive"
            }`}
          >
            {message.text}
          </div>
        )}
      </div>

      <AlertDialog open={showValidationDialog} onOpenChange={setShowValidationDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Description Required for AI Generation</AlertDialogTitle>
            <AlertDialogDescription className="space-y-2">
              <p>
                To generate high-quality flashcards, the AI needs context about your deck.
              </p>
              <p className="font-semibold">
                Please add a description to your deck before using AI generation.
              </p>
              <div className="mt-4 p-3 bg-muted rounded-md text-sm">
                <p className="font-semibold mb-1">Tips for a good description:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Specify the topic or subject area</li>
                  <li>Mention the difficulty level (beginner, intermediate, advanced)</li>
                  <li>Include any specific focus areas or themes</li>
                  <li>Example: "Basic Spanish verbs in present tense for beginners"</li>
                </ul>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleEditDeck}>
              Add Description
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
