import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { name, email, password, role, restaurantId } = await req.json();

  await connectDB();

  const exists = await User.findOne({ email });
  if (exists) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }

  const hashed = await bcrypt.hash(password, 12);

  const user = await User.create({
    name, email,
    password: hashed,
    role: role || "waiter",
    restaurantId: restaurantId || "rest_001",
  });

  return NextResponse.json({ message: "User created", id: user._id }, { status: 201 });
}
