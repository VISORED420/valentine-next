import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const FEEDBACK_FILE = path.join(DATA_DIR, "feedback.json");

interface FeedbackEntry {
  answer: string;
  noCount: number;
  timestamp: string;
}

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(FEEDBACK_FILE)) {
    fs.writeFileSync(FEEDBACK_FILE, "[]", "utf-8");
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: FeedbackEntry = await request.json();

    // Validate input
    if (!body.answer || typeof body.noCount !== "number" || !body.timestamp) {
      return NextResponse.json(
        { error: "Invalid feedback data" },
        { status: 400 }
      );
    }

    ensureDataFile();

    // Read existing feedback
    const raw = fs.readFileSync(FEEDBACK_FILE, "utf-8");
    const entries: FeedbackEntry[] = JSON.parse(raw);

    // Append new entry
    entries.push({
      answer: body.answer,
      noCount: body.noCount,
      timestamp: body.timestamp,
    });

    // Write back
    fs.writeFileSync(FEEDBACK_FILE, JSON.stringify(entries, null, 2), "utf-8");

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to log feedback" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    ensureDataFile();
    const raw = fs.readFileSync(FEEDBACK_FILE, "utf-8");
    const entries = JSON.parse(raw);
    return NextResponse.json(entries);
  } catch {
    return NextResponse.json(
      { error: "Failed to read feedback" },
      { status: 500 }
    );
  }
}
