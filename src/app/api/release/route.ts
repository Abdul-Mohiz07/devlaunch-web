import { NextResponse } from "next/server";

import { getReleaseFeed } from "@/lib/releases";

export const dynamic = "force-dynamic";

/** Live release status used by the Retry button on the download page. */
export async function GET() {
  const feed = await getReleaseFeed({ fresh: true });
  return NextResponse.json(feed, {
    headers: { "Cache-Control": "no-store" },
  });
}
