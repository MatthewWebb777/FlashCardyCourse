import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-[calc(100vh-73px)] items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="text-center space-y-6 px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
          Welcome to FlashCardy! 🎓
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Master any subject with intelligent flashcards. Create courses, study efficiently, and track your progress.
        </p>
        
        <div className="flex gap-4 justify-center pt-4">
          <SignedOut>
            <SignInButton mode="modal">
              <Button size="lg">
                Get Started
              </Button>
            </SignInButton>
            <Button variant="outline" size="lg" asChild>
              <Link href="#features">Learn More</Link>
            </Button>
          </SignedOut>
          
          <SignedIn>
            <Button size="lg" asChild>
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/courses">My Courses</Link>
            </Button>
          </SignedIn>
        </div>

        <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto pt-16" id="features">
          <div className="p-6 bg-card border rounded-lg">
            <div className="text-4xl mb-3">📚</div>
            <h3 className="text-lg font-semibold mb-2">Create Courses</h3>
            <p className="text-sm text-muted-foreground">
              Organize flashcards into courses for any subject
            </p>
          </div>
          
          <div className="p-6 bg-card border rounded-lg">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="text-lg font-semibold mb-2">Study Smart</h3>
            <p className="text-sm text-muted-foreground">
              Practice with an intelligent study mode
            </p>
          </div>
          
          <div className="p-6 bg-card border rounded-lg">
            <div className="text-4xl mb-3">📊</div>
            <h3 className="text-lg font-semibold mb-2">Track Progress</h3>
            <p className="text-sm text-muted-foreground">
              Monitor your learning journey with statistics
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
