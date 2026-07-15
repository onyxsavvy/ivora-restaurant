import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const data = await req.json();
    
    // Simulate database delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    console.log("Reservation received:", data);

    return NextResponse.json({ success: true, message: "Reservation confirmed!" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Invalid request" }, { status: 400 });
  }
}
