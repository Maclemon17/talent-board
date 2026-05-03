import { NextRequest, NextResponse } from "next/server";
import type { Candidate } from "@/types";

// ─── In-memory store (replace with DB in production) ─────────────────────────

let candidates: Candidate[] = [
  {
    id: "1",
    fullName: "Amara Osei",
    email: "amara@example.com",
    phone: "+44 7700 900123",
    role: "Frontend Developer",
    experience: 4,
    portfolioUrl: "https://github.com/amara",
    coverLetter:
      "I'm a frontend developer with 4 years of experience building React applications. I'm passionate about performance, accessibility, and great user experiences.",
    status: "reviewing",
    appliedAt: "2026-04-28T10:30:00Z",
  },
  {
    id: "2",
    fullName: "Kwame Asante",
    email: "kwame@example.com",
    phone: "+233 20 000 0000",
    role: "Full Stack Developer",
    experience: 6,
    coverLetter:
      "Six years of full stack development, primarily with Node.js and React. I thrive in fast-paced environments and love tackling complex engineering challenges.",
    status: "interview",
    appliedAt: "2026-04-27T09:00:00Z",
  },
  {
    id: "3",
    fullName: "Fatima Al-Hassan",
    email: "fatima@example.com",
    phone: "+234 801 234 5678",
    role: "UI/UX Designer",
    experience: 3,
    portfolioUrl: "https://fatima.design",
    coverLetter:
      "Designer with a focus on product thinking and systems. I bring strong Figma skills and a deep love for accessible, beautiful interfaces.",
    status: "pending",
    appliedAt: "2026-04-30T14:15:00Z",
  },
  {
    id: "4",
    fullName: "Amara Osei",
    email: "amara@example.com",
    phone: "+44 7700 900123",
    role: "Frontend Developer",
    experience: 4,
    portfolioUrl: "https://github.com/amara",
    coverLetter:
      "I'm a frontend developer with 4 years of experience building React applications. I'm passionate about performance, accessibility, and great user experiences.",
    status: "reviewing",
    appliedAt: "2026-04-28T10:30:00Z",
  },
  {
    id: "5",
    fullName: "Kwame Asante",
    email: "kwame@example.com",
    phone: "+233 20 000 0000",
    role: "Full Stack Developer",
    experience: 6,
    coverLetter:
      "Six years of full stack development, primarily with Node.js and React. I thrive in fast-paced environments and love tackling complex engineering challenges.",
    status: "interview",
    appliedAt: "2026-04-27T09:00:00Z",
  },
  {
    id: "6",
    fullName: "Fatima Al-Hassan",
    email: "fatima@example.com",
    phone: "+234 801 234 5678",
    role: "UI/UX Designer",
    experience: 3,
    portfolioUrl: "https://fatima.design",
    coverLetter:
      "Designer with a focus on product thinking and systems. I bring strong Figma skills and a deep love for accessible, beautiful interfaces.",
    status: "pending",
    appliedAt: "2026-04-30T14:15:00Z",
  },
  {
    id: "7",
    fullName: "Amara Osei",
    email: "amara@example.com",
    phone: "+44 7700 900123",
    role: "Frontend Developer",
    experience: 4,
    portfolioUrl: "https://github.com/amara",
    coverLetter:
      "I'm a frontend developer with 4 years of experience building React applications. I'm passionate about performance, accessibility, and great user experiences.",
    status: "reviewing",
    appliedAt: "2026-04-28T10:30:00Z",
  },
  {
    id: "8",
    fullName: "Kwame Asante",
    email: "kwame@example.com",
    phone: "+233 20 000 0000",
    role: "Full Stack Developer",
    experience: 6,
    coverLetter:
      "Six years of full stack development, primarily with Node.js and React. I thrive in fast-paced environments and love tackling complex engineering challenges.",
    status: "interview",
    appliedAt: "2026-04-27T09:00:00Z",
  },
  {
    id: "9",
    fullName: "Fatima Al-Hassan",
    email: "fatima@example.com",
    phone: "+234 801 234 5678",
    role: "UI/UX Designer",
    experience: 3,
    portfolioUrl: "https://fatima.design",
    coverLetter:
      "Designer with a focus on product thinking and systems. I bring strong Figma skills and a deep love for accessible, beautiful interfaces.",
    status: "pending",
    appliedAt: "2026-04-30T14:15:00Z",
  },
];

// ─── GET /api/candidates ──────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page    = parseInt(searchParams.get("page")    ?? "1",  10);
  const perPage = parseInt(searchParams.get("perPage") ?? "10", 10);

  const start = (page - 1) * perPage;
  const slice = candidates.slice(start, start + perPage);

  return NextResponse.json({
    data:    slice,
    total:   candidates.length,
    page,
    perPage,
  });
}

// ─── POST /api/candidates ─────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const body = await req.json();

  const newCandidate: Candidate = {
    id:          crypto.randomUUID(),
    fullName:    body.fullName,
    email:       body.email,
    phone:       body.phone,
    role:        body.role,
    experience:  Number(body.experience),
    portfolioUrl: body.portfolioUrl ?? undefined,
    coverLetter: body.coverLetter,
    status:      "pending",
    appliedAt:   new Date().toISOString(),
  };

  candidates = [newCandidate, ...candidates];

  return NextResponse.json(
    { data: newCandidate, message: "Application submitted", success: true },
    { status: 201 }
  );
}
