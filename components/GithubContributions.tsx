import ContributionGraph, { type Day } from "@/components/ContributionGraph";

// GitHub contributions for the last 12 months, like the map on a GitHub profile
// (after newa.sh). GitHub has no public API for this map, so the counts come from
// github-contributions-api.jogruber.de, which reads them off the public profile.
// They're fetched on the server and refreshed at most once an hour, so visitors
// never call the service themselves. If it's down, the map is simply left out.
export default async function GithubContributions({ user }: { user: string }) {
  let days: Day[] = [];
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const data: { contributions: Day[] } = await res.json();
      days = data.contributions;
    }
  } catch {}
  if (!days.length) return null;
  return <ContributionGraph days={days} user={user} />;
}
