import { Suspense } from "react";
import { AppClient } from "@/components/AppClient";
import { CommunityStats, CommunityStories } from "@/components/Community";

export const revalidate = 300;

export default function Page() {
  return (
    <AppClient
      stats={<Suspense fallback={null}><CommunityStats /></Suspense>}
      stories={<CommunityStories />}
    />
  );
}
