"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { createDeckAction, type CreateDeckInput } from "@/app/actions/deck-actions";
import Link from "next/link";

export function CreateDeckForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<CreateDeckInput>({
    title: "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const deckResult = await createDeckAction(formData);

    if (!deckResult.success) {
      setError(deckResult.error || "Failed to create deck");
      setIsSubmitting(false);
      return;
    }

    // Navigate to the new deck
    router.push(`/decks/${deckResult.deckId}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Deck Title *</Label>
        <Input
          id="title"
          type="text"
          placeholder="e.g., Spanish Vocabulary"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          maxLength={255}
          disabled={isSubmitting}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description (optional)</Label>
        <Textarea
          id="description"
          placeholder="What is this deck about?"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          maxLength={1000}
          disabled={isSubmitting}
          rows={4}
        />
      </div>

      {error && (
        <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive rounded-md">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create Deck"}
        </Button>
        <Button
          type="button"
          variant="outline"
          asChild
          disabled={isSubmitting}
        >
          <Link href="/dashboard">Cancel</Link>
        </Button>
      </div>
    </form>
  );
}

