export type CommitEntry = {
  sha: string;
  message: string;
  date: string;
  url: string;
};

/** Recent commits on this site's own repo — the build log is the proof. */
export async function fetchRecentCommits(): Promise<CommitEntry[]> {
  try {
    const res = await fetch(
      "https://api.github.com/repos/Zoro-01x/samc3-site/commits?per_page=8",
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as Array<{
      sha: string;
      html_url: string;
      commit: { message: string; committer: { date: string } };
    }>;
    return data.map((c) => ({
      sha: c.sha.slice(0, 7),
      url: c.html_url,
      date: c.commit.committer.date,
      // Strip conventional-commit prefixes ("feat(site):") for non-tech readers.
      message: c.commit.message
        .split("\n")[0]
        .replace(/^[a-z]+(\([^)]*\))?!?:\s*/, ""),
    }));
  } catch {
    return [];
  }
}
