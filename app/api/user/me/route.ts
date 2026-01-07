import { NextResponse } from "next/server";
import { getAuthenticatedUser, handleApiError, unauthorizedResponse } from "@/lib/utils/api";

export async function GET() {
  try {
    const { user, session } = await getAuthenticatedUser();
    
    if (!user || !session) {
      return unauthorizedResponse();
    }

    const accuracy =
      user.totalPredictions > 0
        ? (user.correctPredictions / user.totalPredictions) * 100
        : 0;

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        image: user.image,
        totalWins: user.totalWins,
        totalPredictions: user.totalPredictions,
        correctPredictions: user.correctPredictions,
        accuracy,
        is18PlusConfirmed: user.is18PlusConfirmed,
      },
    });
  } catch (error) {
    return handleApiError(error, "Failed to fetch user data");
  }
}
