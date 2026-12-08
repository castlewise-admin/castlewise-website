import { NextResponse } from "next/server";

const UPSTREAM =
  process.env.CASTLEWISE_API_BASE?.replace(/\/$/, "") ?? "http://localhost:3001";

const FALLBACK = {
  success: true as const,
  data: {
    societyMemberCount: 978,
    developerCount: 41,
    societyCount: 178,
  },
  stale: true as const,
};

export async function GET() {
  try {
    const res = await fetch(`${UPSTREAM}/api/public/stats`, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      return NextResponse.json(FALLBACK, { status: 200 });
    }

    const json = (await res.json()) as {
      success?: boolean;
      data?: {
        societyMemberCount?: number;
        developerCount?: number;
        societyCount?: number;
      };
    };

    if (!json?.success || !json.data) {
      return NextResponse.json(FALLBACK, { status: 200 });
    }

    return NextResponse.json({
      success: true,
      data: {
        societyMemberCount: Number(json.data.societyMemberCount) || 0,
        developerCount: Number(json.data.developerCount) || 0,
        societyCount: Number(json.data.societyCount) || 0,
      },
    });
  } catch {
    return NextResponse.json(FALLBACK, { status: 200 });
  }
}
