import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default function CoursesPage() {
  return (
    <>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <SignedIn>
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-4xl font-bold mb-2">My Courses</h1>
                <p className="text-muted-foreground">
                  Create and manage your flashcard courses
                </p>
              </div>
              <Button size="lg">
                + New Course
              </Button>
            </div>

            <div className="text-center py-12 border-2 border-dashed rounded-lg">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-2xl font-semibold mb-2">No courses yet</h3>
              <p className="text-muted-foreground mb-6">
                Create your first course to get started with flashcards
              </p>
              <Button>Create Your First Course</Button>
            </div>
          </div>
        </div>
      </SignedIn>
    </>
  );
}

