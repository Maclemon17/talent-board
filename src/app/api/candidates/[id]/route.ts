import { NextRequest, NextResponse } from "next/server";
import type { Candidate } from "@/types";

// Shared in-memory store reference (in production: import db client)
// Note: this is for demonstration; use a DB or shared module in real apps.
declare const candidates: Candidate[];

type Params = { params: { id: string } };

// ─── GET /api/candidates/:id ──────────────────────────────────────────────────

export async function GET(_req: NextRequest, { params }: Params) {
  const candidate = candidates.find((c) => c.id === params.id);
  if (!candidate) {
    return NextResponse.json(
      { message: "Candidate not found", success: false },
      { status: 404 }
    );
  }
  return NextResponse.json({ data: candidate, success: true });
}

// ─── PATCH /api/candidates/:id ────────────────────────────────────────────────

export async function PATCH(req: NextRequest, { params }: Params) {
  const idx = candidates.findIndex((c) => c.id === params.id);
  if (idx === -1) {
    return NextResponse.json(
      { message: "Candidate not found", success: false },
      { status: 404 }
    );
  }

  const body = await req.json();
  candidates[idx] = { ...candidates[idx], ...body };

  return NextResponse.json({
    data:    candidates[idx],
    message: "Application updated",
    success: true,
  });
}

// ─── DELETE /api/candidates/:id ───────────────────────────────────────────────

export async function DELETE(_req: NextRequest, { params }: Params) {
  const idx = candidates.findIndex((c) => c.id === params.id);
  if (idx === -1) {
    return NextResponse.json(
      { message: "Candidate not found", success: false },
      { status: 404 }
    );
  }

  candidates.splice(idx, 1);

  return NextResponse.json({
    data:    null,
    message: "Application deleted",
    success: true,
  });
}
