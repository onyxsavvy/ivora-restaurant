import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const data = await req.json();
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    console.log("Subscription received:", data);

    return NextResponse.json({ success: true, message: "Subscribed successfully!" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Invalid request" }, { status: 400 });
  }
}
