import { NextResponse } from "next/server";

const UPSTREAM = "https://platform.castlewise.in/api/public/stats";

const FALLBACK = {
  success: true as const,
  data: {
    societyMemberCount: 978,
    developerCount: 41,
    societyCount: 178,
    builtUpArea: 48,
  },
  stale: true as const,
};

export async function GET() {
  try {
    const res = await fetch(UPSTREAM, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      return NextResponse.json(FALLBACK, {
        status: 200,
        headers: { "Cache-Control": "no-store, max-age=0" },
      });
    }

    const json = (await res.json()) as {
      success?: boolean;
      data?: {
        societyMemberCount?: number;
        developerCount?: number;
        societyCount?: number;
        builtUpArea?: number;
      };
    };

    if (!json?.success || !json.data) {
      return NextResponse.json(FALLBACK, {
        status: 200,
        headers: { "Cache-Control": "no-store, max-age=0" },
      });
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          societyMemberCount: Number(json.data.societyMemberCount) || 0,
          developerCount: Number(json.data.developerCount) || 0,
          societyCount: Number(json.data.societyCount) || 0,
          builtUpArea:
            Number(json.data.builtUpArea) || FALLBACK.data.builtUpArea,
        },
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  } catch {
    return NextResponse.json(FALLBACK, {
      status: 200,
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  }
}
