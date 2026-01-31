import { connectDB } from "@/app/lib/db";
import { Contact } from "@/app/models/Contact";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();
    await connectDB();
    
    const newMessage = await Contact.create({ name, email, message });

    return NextResponse.json({ message: "Sent successfully!", id: newMessage._id }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}