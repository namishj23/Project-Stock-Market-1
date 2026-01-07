import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function getAuthenticatedUser() {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return { user: null, session: null };
    }

    const { prisma } = await import("@/lib/prisma");
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    return { user, session };
  } catch (error) {
    console.error("Error getting authenticated user:", error);
    return { user: null, session: null };
  }
}

export function handleApiError(error: unknown, message = "Internal server error") {
  console.error(message, error);
  return NextResponse.json(
    { error: message },
    { status: 500 }
  );
}

export function unauthorizedResponse() {
  return NextResponse.json(
    { error: "Unauthorized" },
    { status: 401 }
  );
}

