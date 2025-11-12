"use client";

import { useState } from "react";
import { Pencil, Trash2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { updateCardAction, deleteCardAction, type CardInput } from "@/app/actions/card-actions";

interface CardItemProps {
  card: {
    id: number;
    deckId: number;
    front: string;
    back: string;
  };
}

export function CardItem({ card }: CardItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editData, setEditData] = useState<CardInput>({
    front: card.front,
    back: card.back,
  });

  const handleEdit = () => {
    setIsEditing(true);
    setError(null);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setError(null);
    setEditData({
      front: card.front,
      back: card.back,
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError(null);

    const result = await updateCardAction(card.id, card.deckId, editData);

    if (result.success) {
      setIsEditing(false);
    } else {
      setError(result.error || "Failed to update card");
    }
    setIsSaving(false);
  };

  const handleDeleteClick = () => {
    setShowDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    setShowDeleteDialog(false);
    
    const result = await deleteCardAction(card.id, card.deckId);

    if (!result.success) {
      alert(result.error || "Failed to delete card");
      setIsDeleting(false);
    }
    // If successful, the page will revalidate automatically
  };

  if (isEditing) {
    return (
      <div className="p-6 border rounded-lg bg-card">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              Front (Question)
            </label>
            <Textarea
              value={editData.front}
              onChange={(e) => setEditData({ ...editData, front: e.target.value })}
              disabled={isSaving}
              rows={3}
              maxLength={5000}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              Back (Answer)
            </label>
            <Textarea
              value={editData.back}
              onChange={(e) => setEditData({ ...editData, back: e.target.value })}
              disabled={isSaving}
              rows={3}
              maxLength={5000}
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
    <div className="group relative p-6 border rounded-lg bg-card hover:border-primary transition-colors">
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleEdit}
          disabled={isDeleting}
          className="h-8 w-8 text-muted-foreground hover:text-foreground"
          aria-label="Edit card"
        >
          <Pencil className="h-4 w-4" />
        </Button>
        
        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDeleteClick}
              disabled={isDeleting}
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
              aria-label="Delete card"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Card?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this card? This action cannot be undone.
              </AlertDialogDescription>
              <div className="mt-4 p-4 border rounded-lg bg-gray-100 dark:bg-gray-800">
                <p className="text-sm font-medium mb-1 text-gray-900 dark:text-gray-100">Front:</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">{card.front}</p>
              </div>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleConfirmDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Delete Card
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <div className="grid md:grid-cols-2 gap-6 pr-20">
        <div>
          <div className="text-sm font-medium text-muted-foreground mb-2">
            Front
          </div>
          <div className="text-lg whitespace-pre-wrap">{card.front}</div>
        </div>
        <div>
          <div className="text-sm font-medium text-muted-foreground mb-2">
            Back
          </div>
          <div className="text-lg whitespace-pre-wrap">{card.back}</div>
        </div>
      </div>
    </div>
  );
}


