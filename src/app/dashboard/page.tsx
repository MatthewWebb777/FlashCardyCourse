import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";

export default function DashboardPage() {
  return (
    <>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <SignedIn>
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">Dashboard</h1>
            <p className="text-muted-foreground mb-8">
              Welcome to your FlashCardy Course dashboard! 🎓
            </p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="p-6 border rounded-lg bg-card">
                <h3 className="text-xl font-semibold mb-2">My Courses</h3>
                <p className="text-muted-foreground">
                  Create and manage your flashcard courses
                </p>
              </div>

              <div className="p-6 border rounded-lg bg-card">
                <h3 className="text-xl font-semibold mb-2">Study Mode</h3>
                <p className="text-muted-foreground">
                  Practice with your flashcards
                </p>
              </div>

              <div className="p-6 border rounded-lg bg-card">
                <h3 className="text-xl font-semibold mb-2">Statistics</h3>
                <p className="text-muted-foreground">
                  Track your learning progress
                </p>
              </div>
            </div>
          </div>
        </div>
      </SignedIn>
    </>
  );
}

