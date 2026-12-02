
import { checkBotId } from "botid/server";
import { NextRequest, NextResponse } from "next/server";
import { sendBookingEmails } from "@/lib/email";

export async function POST(req: NextRequest) {
  // Check whether the request is from a bot
  const verification = await checkBotId();

  if (verification.isBot) {
    return NextResponse.json(
      { success: false, error: "Access denied" },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();

    await sendBookingEmails(body);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Booking email error:", error);

    return NextResponse.json(
      { success: false, error: "Failed to send emails" },
      { status: 500 }
    );
  }
}
