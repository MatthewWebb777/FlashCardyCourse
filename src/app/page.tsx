import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default function Home() {
  // Note: Authenticated users are redirected to /dashboard via middleware
  return (
    <div className="flex min-h-[calc(100vh-73px)] items-center justify-center">
      <main className="text-center space-y-6 px-4">
        <h1 className="text-6xl md:text-7xl font-bold text-foreground">
          Flashy Cardy
        </h1>
        <p className="text-2xl text-muted-foreground">
          Your personal Flashcard platform
        </p>
        
        <div className="flex gap-4 justify-center pt-8">
          <SignInButton mode="modal">
            <Button size="lg">
              Sign In
            </Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button variant="outline" size="lg">
              Sign Up
            </Button>
          </SignUpButton>
        </div>
      </main>
    </div>
  );
}
