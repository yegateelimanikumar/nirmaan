import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { user } from "@/lib/schema";
import { eq } from "drizzle-orm";

// GET /api/credits - Get user's current credits
export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const [currentUser] = await db
      .select({ credits: user.credits })
      .from(user)
      .where(eq(user.id, session.user.id));

    if (!currentUser) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      credits: currentUser.credits,
    });
  } catch (error) {
    console.error("Error fetching credits:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/credits - Update user's credits (deduct or add)
export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { amount, operation } = await request.json();

    if (typeof amount !== "number" || !["add", "deduct"].includes(operation)) {
      return NextResponse.json(
        { error: "Invalid amount or operation" },
        { status: 400 }
      );
    }

    // Get current credits
    const [currentUser] = await db
      .select({ credits: user.credits })
      .from(user)
      .where(eq(user.id, session.user.id));

    if (!currentUser) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Calculate new credits
    let newCredits = currentUser.credits;
    if (operation === "add") {
      newCredits += amount;
    } else if (operation === "deduct") {
      newCredits -= amount;
      if (newCredits < 0) {
        return NextResponse.json(
          { error: "Insufficient credits" },
          { status: 400 }
        );
      }
    }

    // Update credits in database
    await db
      .update(user)
      .set({
        credits: newCredits,
        updatedAt: new Date()
      })
      .where(eq(user.id, session.user.id));

    return NextResponse.json({
      success: true,
      credits: newCredits,
    });
  } catch (error) {
    console.error("Error updating credits:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}