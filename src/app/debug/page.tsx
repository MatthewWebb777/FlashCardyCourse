import { auth, currentUser } from "@clerk/nextjs/server";

export default async function DebugPage() {
  const { userId } = await auth();
  const user = await currentUser();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Debug Info</h1>
      <div className="p-6 border rounded-lg bg-card">
        <p className="mb-2"><strong>User ID:</strong> {userId || "Not signed in"}</p>
        <p className="mb-2"><strong>Email:</strong> {user?.emailAddresses[0]?.emailAddress || "N/A"}</p>
        <p className="mb-2"><strong>Name:</strong> {user?.firstName} {user?.lastName}</p>
      </div>
    </div>
  );
}

