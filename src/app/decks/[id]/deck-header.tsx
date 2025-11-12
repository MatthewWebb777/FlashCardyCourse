"use client";

import { useState } from "react";
import { Pencil, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { updateDeckAction, type CreateDeckInput } from "@/app/actions/deck-actions";

interface DeckHeaderProps {
  deck: {
    id: number;
    title: string;
    description: string | null;
  };
}

export function DeckHeader({ deck }: DeckHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editData, setEditData] = useState<CreateDeckInput>({
    title: deck.title,
    description: deck.description || "",
  });

  const handleEdit = () => {
    setIsEditing(true);
    setError(null);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setError(null);
    setEditData({
      title: deck.title,
      description: deck.description || "",
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError(null);

    const result = await updateDeckAction(deck.id, editData);

    if (result.success) {
      setIsEditing(false);
    } else {
      setError(result.error || "Failed to update deck");
    }
    setIsSaving(false);
  };

  if (isEditing) {
    return (
      <div className="p-6 border rounded-lg bg-card mb-8">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              Deck Title *
            </label>
            <Input
              value={editData.title}
              onChange={(e) => setEditData({ ...editData, title: e.target.value })}
              disabled={isSaving}
              maxLength={255}
              placeholder="e.g., Spanish Vocabulary"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              Description (Optional)
            </label>
            <Textarea
              value={editData.description}
              onChange={(e) => setEditData({ ...editData, description: e.target.value })}
              disabled={isSaving}
              rows={3}
              maxLength={1000}
              placeholder="Add a description for your deck..."
            />
          </div>

          {error && (
            <div className="p-2 text-sm text-destructive bg-destructive/10 border border-destructive rounded-md">
              {error}
            </div>
          )}

          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={handleSave}
              disabled={isSaving}
            >
              <Check className="h-4 w-4 mr-1" />
              Save
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleCancelEdit}
              disabled={isSaving}
            >
              <X className="h-4 w-4 mr-1" />
              Cancel
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative mb-8">
      <div className="flex justify-between items-start">
        <div className="flex-1 pr-4">
          <div className="flex items-start gap-3">
            <h1 className="text-4xl font-bold mb-2">{deck.title}</h1>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleEdit}
              className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 text-muted-foreground hover:text-foreground mt-1"
              aria-label="Edit deck"
            >
              <Pencil className="h-4 w-4" />
            </Button>
          </div>
          {deck.description && (
            <p className="text-muted-foreground">{deck.description}</p>
          )}
        </div>
      </div>
    </div>
  );
}

