const API_BASE = "https://api.github.com";

export interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  blog: string | null;
  created_at: string;
}

export interface GitHubRepo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export interface GitHubEvent {
  type: string;
  repo: { name: string };
  created_at: string;
  payload: {
    commits?: Array<{ message: string }>;
    ref?: string;
    ref_type?: string;
  };
}

export interface LanguageStats {
  [language: string]: number;
}

export interface GitHubData {
  user: GitHubUser;
  repos: GitHubRepo[];
  languages: LanguageStats;
  events: GitHubEvent[];
  totalStars: number;
  totalForks: number;
}

async function githubFetch<T>(path: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "GitHubFolioUltra",
  };

  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    headers,
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

export async function fetchUser(username: string): Promise<GitHubUser> {
  return githubFetch<GitHubUser>(`/users/${username}`);
}

export async function fetchRepos(username: string): Promise<GitHubRepo[]> {
  return githubFetch<GitHubRepo[]>(
    `/users/${username}/repos?sort=stars&direction=desc&per_page=100`
  );
}

export async function fetchLanguages(
  username: string,
  repos: GitHubRepo[]
): Promise<LanguageStats> {
  const topRepos = repos
    .filter((r) => !r.fork)
    .slice(0, 20);

  const languageMaps = await Promise.all(
    topRepos.map((repo) =>
      githubFetch<Record<string, number>>(
        `/repos/${username}/${repo.name}/languages`
      ).catch(() => ({}) as Record<string, number>)
    )
  );

  const merged: LanguageStats = {};
  for (const langMap of languageMaps) {
    for (const [lang, bytes] of Object.entries(langMap)) {
      merged[lang] = (merged[lang] ?? 0) + bytes;
    }
  }

  return merged;
}

export async function fetchEvents(username: string): Promise<GitHubEvent[]> {
  const events = await githubFetch<GitHubEvent[]>(
    `/users/${username}/events/public?per_page=50`
  );

  return events.filter(
    (e) => e.type === "PushEvent" || e.type === "CreateEvent"
  );
}

export async function fetchAllData(username: string): Promise<GitHubData> {
  const [user, repos, events] = await Promise.all([
    fetchUser(username),
    fetchRepos(username),
    fetchEvents(username),
  ]);

  const languages = await fetchLanguages(username, repos);

  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);

  return { user, repos, languages, events, totalStars, totalForks };
}
