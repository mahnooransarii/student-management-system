import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET = jab koi saare students maange (list dikhane ke liye)
export async function GET() {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// POST = jab naya student add karna ho
export async function POST(request: Request) {
  const body = await request.json();

  const { data, error } = await supabase
    .from("students")
    .insert([body])
    .select();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data[0], { status: 201 });
}