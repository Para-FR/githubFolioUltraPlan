import { fetchAllData } from "@/lib/github";
import Portfolio from "./portfolio";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  return {
    title: `${username} — GitHub Folio Ultra`,
    description: `Animated portfolio for GitHub user ${username}`,
  };
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  try {
    const data = await fetchAllData(username);
    return <Portfolio data={data} />;
  } catch {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="glass glow-cyan rounded-2xl p-8 text-center max-w-md">
          <h1 className="text-2xl font-bold text-red-400 mb-2">User not found</h1>
          <p className="text-gray-400 mb-4">
            Could not fetch GitHub data for <span className="text-white font-mono">@{username}</span>
          </p>
          <a
            href="/"
            className="inline-block px-6 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Try another username
          </a>
        </div>
      </main>
    );
  }
}
