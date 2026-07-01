import { NextResponse } from "next/server";
import { sendVerificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  const { email, name, token } = await request.json();

  try {
    await sendVerificationEmail(email, name, token);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "An error occurred while sending the email." },
      { status: 500 }
    );
  }
}